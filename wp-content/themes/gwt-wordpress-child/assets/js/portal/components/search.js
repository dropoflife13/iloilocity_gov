/**
 * Portal-wide search index, #search subpage, and header typeahead controller.
 */

import { esc, readParam, safeUrl } from "../core/utils.js";
import { LEADERSHIP, DEPARTMENTS, COUNCILORS, COMMITTEES } from "../data/officials.js";
import { BIDS, OBO_FORMS, PPP_DATA, LGSF_DATA, PAGE_DIRECTORY } from "../data/portal.js";
import { ICONS, pgHead } from "./ui.js";

const QUICK_TOPICS = [
  "Building Permit",
  "Transparency Seal",
  "City Council",
  "BAC Bids",
  "Emergency",
  "City Charter"
];

let cachedSources = null;

function getSearchSources() {
  if (cachedSources) return cachedSources;

  const list = [];

  PAGE_DIRECTORY.forEach((p) => {
    list.push({
      group: "Pages & Portals",
      title: p.title,
      meta: p.cat || "Portal Section",
      snippet: p.desc,
      hash: p.hash,
      keywords: `${p.title} ${p.cat || ""} ${p.desc}`
    });
  });

  if (LEADERSHIP.mayor) {
    list.push({
      group: "City Officials",
      title: LEADERSHIP.mayor.name,
      meta: LEADERSHIP.mayor.title,
      snippet: LEADERSHIP.mayor.office,
      hash: `#official?slug=${encodeURIComponent(LEADERSHIP.mayor.slug)}`,
      keywords: `${LEADERSHIP.mayor.name} ${LEADERSHIP.mayor.title} mayor executive`
    });
  }

  if (LEADERSHIP.viceMayor) {
    list.push({
      group: "City Officials",
      title: LEADERSHIP.viceMayor.name,
      meta: LEADERSHIP.viceMayor.title,
      snippet: LEADERSHIP.viceMayor.office,
      hash: `#official?slug=${encodeURIComponent(LEADERSHIP.viceMayor.slug)}`,
      keywords: `${LEADERSHIP.viceMayor.name} ${LEADERSHIP.viceMayor.title} vice mayor legislative`
    });
  }

  COUNCILORS.forEach((c) => {
    list.push({
      group: "City Officials",
      title: c.name,
      meta: c.leadership ? `${c.role} · ${c.leadership}` : c.role,
      snippet: c.committees,
      hash: `#official?slug=${encodeURIComponent(c.slug)}`,
      keywords: `${c.name} ${c.shortName} ${c.role} ${c.leadership || ""} ${c.committees} ${c.office}`
    });
  });

  DEPARTMENTS.forEach((d) => {
    list.push({
      group: "Departments",
      title: d.name,
      meta: `${d.category} · ${d.head}`,
      snippet: d.description,
      hash: `#departments?q=${encodeURIComponent(d.name)}`,
      keywords: `${d.name} ${d.head} ${d.category} ${d.location} ${d.description}`
    });
  });

  COMMITTEES.forEach((c) => {
    list.push({
      group: "SP Committees",
      title: `Committee ${c.number}: ${c.name}`,
      meta: "Sangguniang Panlungsod Standing Committee",
      snippet: c.scope,
      hash: `#committees?q=${encodeURIComponent(c.name)}`,
      keywords: `committee ${c.number} ${c.name} sangguniang panlungsod`
    });
  });

  OBO_FORMS.forEach((f) => {
    list.push({
      group: "OBO & Permits",
      title: f.name,
      meta: `Office of the Building Official · ${f.code}`,
      snippet: f.note,
      hash: "#obo",
      keywords: `${f.name} ${f.code} ${f.note} obo building permit form`
    });
  });

  BIDS.forEach(([no, title, prNo, category, posted, deadline]) => {
    list.push({
      group: "Bids & Awards",
      title: `Bid #${no} — ${title}`,
      meta: `PR ${prNo} · ${category}`,
      snippet: `Posted ${posted} · Deadline ${deadline}`,
      hash: "#bac",
      keywords: `bid ${no} ${title} ${prNo} ${category} ${posted} ${deadline} bac procurement itb`
    });
  });

  PPP_DATA.forEach(([title, docs]) => {
    const docList = Array.isArray(docs) ? docs.join(", ") : "";
    list.push({
      group: "PPP & Infrastructure",
      title,
      meta: "Public-Private Partnership",
      snippet: docList ? `Available disclosures: ${docList}` : "PPP project disclosure",
      hash: "#ppp",
      keywords: `${title} ${docList} ppp public private partnership`
    });
  });

  LGSF_DATA.forEach((quarter) => {
    list.push({
      group: "Transparency Reports",
      title: `LGSF-FUR — ${quarter}`,
      meta: "Local Government Support Fund",
      snippet: "Quarterly Fund Utilization Report (LGSF-FUR) for public accountability.",
      hash: "#lgsf",
      keywords: `lgsf fur ${quarter} fund utilization report transparency`
    });
  });

  cachedSources = list;
  return list;
}

/**
 * Search across portal pages, officials, departments, committees, permits, and BAC bids.
 * @param {string} query
 * @param {number} [limit=30]
 * @returns {{ total: number, items: Array<object> }}
 */
export function matchPortalSearch(query, limit = 30) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return { total: 0, items: [] };

  const terms = q.split(/\s+/).filter(Boolean);
  const sources = getSearchSources();
  const scored = [];

  for (let i = 0; i < sources.length; i += 1) {
    const item = sources[i];
    const titleLower = item.title.toLowerCase();
    const metaLower = item.meta.toLowerCase();
    const hay = `${titleLower} ${metaLower} ${item.snippet.toLowerCase()} ${item.keywords.toLowerCase()}`;

    let allMatch = true;
    for (let t = 0; t < terms.length; t += 1) {
      if (!hay.includes(terms[t])) {
        allMatch = false;
        break;
      }
    }
    if (!allMatch) continue;

    let score = 1;
    if (titleLower === q) score += 120;
    else if (titleLower.startsWith(q)) score += 70;
    else if (titleLower.includes(q)) score += 45;
    if (item.group === "Pages & Portals") score += 25;
    if (item.group === "City Officials") score += 15;
    if (metaLower.includes(q)) score += 10;

    scored.push({ score, item });
  }

  scored.sort((a, b) => b.score - a.score);
  return {
    total: scored.length,
    items: scored.slice(0, limit).map((entry) => entry.item)
  };
}

function renderSearchResultsMarkup(query) {
  const clean = String(query || "").trim();
  if (!clean) {
    return (
      `<div class="empty-state">` +
      `<div class="empty-state-ico" aria-hidden="true">${ICONS.srch}</div>` +
      `<h3>Search the Iloilo City Portal</h3>` +
      `<p>Type a department, councilor, standing committee, OBO form, BAC bid number, or service topic above.</p>` +
      `<div class="chip-row" aria-label="Suggested search topics">` +
      QUICK_TOPICS.map(
        (topic) =>
          `<button class="chip" type="button" data-search-topic="${esc(topic)}">${esc(topic)}</button>`
      ).join("") +
      `</div>` +
      `</div>`
    );
  }

  const { total, items } = matchPortalSearch(clean, 48);
  if (!total) {
    return (
      `<div class="empty-state">` +
      `<div class="empty-state-ico" aria-hidden="true">${ICONS.srch}</div>` +
      `<h3>No matching records for &ldquo;${esc(clean)}&rdquo;</h3>` +
      `<p>Try a broader keyword such as <strong>Mayor</strong>, <strong>Business Permit</strong>, <strong>378</strong>, or pick one of the popular topics below.</p>` +
      `<div class="chip-row" aria-label="Suggested search topics">` +
      QUICK_TOPICS.map(
        (topic) =>
          `<button class="chip" type="button" data-search-topic="${esc(topic)}">${esc(topic)}</button>`
      ).join("") +
      `</div>` +
      `</div>`
    );
  }

  const grouped = new Map();
  items.forEach((item) => {
    if (!grouped.has(item.group)) grouped.set(item.group, []);
    grouped.get(item.group).push(item);
  });

  let html = `<p class="count" role="status" aria-live="polite">Showing <b>${total}</b> ${
    total === 1 ? "result" : "results"
  } for &ldquo;${esc(clean)}&rdquo;${total > items.length ? ` (top ${items.length})` : ""}</p>`;

  grouped.forEach((groupItems, groupName) => {
    html += `<div class="search-group">`;
    html += `<h2 class="search-group-title">${esc(groupName)} <span class="badge">${groupItems.length}</span></h2>`;
    html += `<div class="grid g2">`;
    groupItems.forEach((item) => {
      html +=
        `<a class="card card-link" href="${esc(safeUrl(item.hash))}">` +
        `<div class="card-top"><span class="badge">${esc(item.group)}</span><span class="badge">${esc(item.meta)}</span></div>` +
        `<h3>${esc(item.title)}</h3>` +
        `<p>${esc(item.snippet)}</p>` +
        `</a>`;
    });
    html += `</div></div>`;
  });

  return html;
}

export const SEARCH_PAGE = {
  title: "Search Portal",
  crumb: "Search",
  render(queryStr) {
    const q = readParam(queryStr, "q");
    return (
      pgHead(
        "Portal Search",
        "Search City Portal",
        "Find City Hall departments, elected councilors, SP committees, OBO forms, BAC bids, and transparency records."
      ) +
      `<div class="pg">` +
      `<form class="search-page-form" id="pg-search-form" role="search" aria-label="Search portal records">` +
      `<label class="skip" for="pg-search-input">Search keyword</label>` +
      `<input class="inp" id="pg-search-input" type="search" value="${esc(q)}" placeholder="Search departments, officials, permits, ITB numbers, or topics..." autocomplete="off">` +
      `<button class="btn-p" type="submit">${ICONS.srch}<span>Search</span></button>` +
      `</form>` +
      `<div id="pg-search-results">${renderSearchResultsMarkup(q)}</div>` +
      `</div>`
    );
  },
  mount(root) {
    const form = root.querySelector("#pg-search-form");
    const input = root.querySelector("#pg-search-input");
    const results = root.querySelector("#pg-search-results");
    if (!form || !input || !results) return;

    const applyQuery = (nextQ, updateHash) => {
      const clean = String(nextQ || "").trim();
      input.value = clean;
      results.innerHTML = renderSearchResultsMarkup(clean);
      if (updateHash) {
        const target = clean ? `#search?q=${encodeURIComponent(clean)}` : "#search";
        if (window.location.hash !== target) {
          window.history.replaceState(null, "", target);
        }
      }
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      applyQuery(input.value, true);
    });

    input.addEventListener("input", () => {
      applyQuery(input.value, false);
    });

    results.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-search-topic]");
      if (!btn) return;
      applyQuery(btn.getAttribute("data-search-topic") || "", true);
    });
  }
};

/**
 * Bind header search typeahead (#site-search) and mobile search form.
 * @param {object} [options]
 * @param {(hash: string) => void} [options.onNavigate]
 * @param {(source: string) => void} [options.onBeforeOpen]
 * @returns {{ closeSuggest: () => void }}
 */
export function initSearch({ onNavigate, onBeforeOpen } = {}) {
  const form = document.getElementById("site-search");
  const input = document.getElementById("site-search-input");
  const suggest = document.getElementById("search-suggest");
  const mobileForm = document.querySelector('[data-search-form="mobile"]');

  let activeIdx = -1;
  let currentMatches = [];

  const goTo = (hash) => {
    const safe = safeUrl(hash);
    if (typeof onNavigate === "function") {
      onNavigate(safe);
    } else {
      window.location.hash = safe;
    }
  };

  const closeSuggest = () => {
    if (!suggest || !input) return;
    suggest.hidden = true;
    suggest.innerHTML = "";
    activeIdx = -1;
    currentMatches = [];
    input.setAttribute("aria-expanded", "false");
    input.removeAttribute("aria-activedescendant");
  };

  const syncActiveOption = () => {
    if (!suggest || !input) return;
    const opts = suggest.querySelectorAll(".search-suggest-item");
    opts.forEach((opt, i) => {
      const active = i === activeIdx;
      opt.classList.toggle("is-active", active);
      opt.setAttribute("aria-selected", active ? "true" : "false");
      if (active) {
        input.setAttribute("aria-activedescendant", opt.id);
      }
    });
    if (activeIdx < 0) {
      input.removeAttribute("aria-activedescendant");
    }
  };

  const renderSuggest = (raw) => {
    if (!suggest || !input) return;
    const q = String(raw || "").trim();
    if (!q) {
      closeSuggest();
      return;
    }

    const { total, items } = matchPortalSearch(q, 6);
    currentMatches = items;
    activeIdx = -1;

    if (typeof onBeforeOpen === "function") {
      onBeforeOpen("search");
    }

    if (!items.length) {
      suggest.innerHTML =
        `<div class="search-suggest-empty">` +
        `No instant match for &ldquo;${esc(q)}&rdquo;. Press Enter for full portal search.` +
        `</div>`;
      suggest.hidden = false;
      input.setAttribute("aria-expanded", "true");
      return;
    }

    const rows = items
      .map(
        (item, idx) =>
          `<a class="search-suggest-item" id="search-opt-${idx}" role="option" aria-selected="false" href="${esc(safeUrl(item.hash))}">` +
          `<span class="search-suggest-title">${esc(item.title)}</span>` +
          `<span class="search-suggest-meta">${esc(item.group)} · ${esc(item.meta)}</span>` +
          `</a>`
      )
      .join("");

    const footer =
      `<a class="search-suggest-all" href="#search?q=${encodeURIComponent(q)}">` +
      `View all ${total} ${total === 1 ? "result" : "results"} for &ldquo;${esc(q)}&rdquo;` +
      `</a>`;

    suggest.innerHTML = rows + footer;
    suggest.hidden = false;
    input.setAttribute("aria-expanded", "true");
    syncActiveOption();
  };

  if (form && input) {
    input.setAttribute("role", "combobox");
    input.setAttribute("aria-autocomplete", "list");
    input.setAttribute("aria-expanded", "false");
    if (suggest) {
      input.setAttribute("aria-controls", suggest.id);
    }

    input.addEventListener("input", () => {
      renderSuggest(input.value);
    });

    input.addEventListener("focus", () => {
      if (input.value.trim()) {
        renderSuggest(input.value);
      }
    });

    input.addEventListener("keydown", (e) => {
      if (!suggest || suggest.hidden) return;
      if (e.key === "ArrowDown") {
        if (!currentMatches.length) return;
        e.preventDefault();
        activeIdx = (activeIdx + 1) % currentMatches.length;
        syncActiveOption();
      } else if (e.key === "ArrowUp") {
        if (!currentMatches.length) return;
        e.preventDefault();
        activeIdx = activeIdx <= 0 ? currentMatches.length - 1 : activeIdx - 1;
        syncActiveOption();
      } else if (e.key === "Escape") {
        e.preventDefault();
        closeSuggest();
      } else if (e.key === "Enter" && activeIdx >= 0 && currentMatches[activeIdx]) {
        e.preventDefault();
        const chosen = currentMatches[activeIdx];
        closeSuggest();
        goTo(chosen.hash);
      }
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = input.value.trim();
      closeSuggest();
      goTo(q ? `#search?q=${encodeURIComponent(q)}` : "#search");
    });
  }

  if (suggest) {
    suggest.addEventListener("click", (e) => {
      const link = e.target.closest("a[href]");
      if (!link) return;
      closeSuggest();
    });
  }

  document.addEventListener("click", (e) => {
    if (!form || form.contains(e.target)) return;
    closeSuggest();
  });

  if (mobileForm) {
    mobileForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const mobInput = mobileForm.querySelector('input[type="search"], input[name="q"]');
      const q = mobInput ? mobInput.value.trim() : "";
      if (typeof onBeforeOpen === "function") {
        onBeforeOpen("search");
      }
      goTo(q ? `#search?q=${encodeURIComponent(q)}` : "#search");
    });
  }

  return { closeSuggest };
}
