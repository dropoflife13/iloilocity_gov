import { esc, initials, assetUrl, renderAvatar, readParam } from "../core/utils.js";
import {
  LEADERSHIP,
  DEPARTMENTS,
  DEPT_CATEGORIES,
  COUNCILORS,
  COMMITTEES,
  findOfficialBySlug
} from "../data/officials.js";

const ICONS = {
  search:
    '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="9" cy="9" r="6"/><path d="M14 14l4 4"/></svg>',
  arrow:
    '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg>',
  building:
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 20V9l8-5 8 5v11M9 20v-6h6v6"/></svg>',
  phone:
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z"/></svg>'
};

function renderBreadcrumb(trail) {
  let html = '<a href="#home">Home</a>';
  for (const item of trail) {
    if (item.href) {
      html += ` / <a href="${esc(item.href)}">${esc(item.label)}</a>`;
    } else {
      html += ` / <span aria-current="page">${esc(item.label)}</span>`;
    }
  }
  return html;
}

function renderPageHeader(trail, title, subtitle) {
  return (
    '<div class="pghd"><div class="w">' +
    '<nav class="crumb" aria-label="Breadcrumb">' +
    renderBreadcrumb(trail) +
    "</nav>" +
    `<h1>${esc(title)}</h1>` +
    `<p>${esc(subtitle)}</p>` +
    "</div></div>"
  );
}

/* ------------------------------------------------------------------ *
 * ROUTE 1: #governance — City Governance & Organizational Hierarchy
 * ------------------------------------------------------------------ */
function renderGovernancePage() {
  const mayor = LEADERSHIP.mayor;
  const vm = LEADERSHIP.viceMayor;

  const tier1 =
    '<div class="org-tier" aria-label="Tier 1: Executive Office">' +
    '<article class="org-node org-node--mayor">' +
    renderAvatar(mayor.photo, `${mayor.name}, ${mayor.title}`, mayor.name, "span") +
    '<div style="flex:1;min-width:0">' +
    `<span class="org-tier-label">Tier 1 · ${esc(mayor.branch)}</span>` +
    `<h2><a href="#official?slug=${encodeURIComponent(mayor.slug)}" style="color:inherit;text-decoration:none">${esc(mayor.name)}</a></h2>` +
    `<p><strong>${esc(mayor.title)}</strong></p>` +
    `<p style="margin-top:8px">${esc(mayor.mandate)}</p>` +
    `<p style="margin-top:10px"><small>Executive Clusters: ${esc(mayor.clusters.join(" · "))}</small></p>` +
    `<p style="margin-top:6px"><small>${esc(mayor.office)} · ${esc(mayor.phone)}</small></p>` +
    '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:14px">' +
    `<a class="btn-p" href="#departments"><span>16 Executive Departments</span><span class="btn-ico" aria-hidden="true">${ICONS.arrow}</span></a>` +
    `<a class="btn-s" href="#official?slug=${encodeURIComponent(mayor.slug)}">Official Profile</a>` +
    '<a class="btn-s" href="#contact">City Hall Directory</a>' +
    "</div>" +
    "</div>" +
    "</article>" +
    "</div>";

  const tier2 =
    '<div class="org-tier" aria-label="Tier 2: Legislative Branch">' +
    '<article class="org-node org-node--vm">' +
    `<span class="monogram" aria-hidden="true">${esc(initials(vm.name))}</span>` +
    '<div style="flex:1;min-width:0">' +
    `<span class="org-tier-label">Tier 2 · ${esc(vm.branch)}</span>` +
    `<h2><a href="#official?slug=${encodeURIComponent(vm.slug)}" style="color:inherit;text-decoration:none">${esc(vm.name)}</a></h2>` +
    `<p><strong>${esc(vm.title)} · Presiding Officer</strong></p>` +
    `<p style="margin-top:8px">${esc(vm.mandate)}</p>` +
    `<p style="margin-top:10px"><small>Floor Leader: ${esc(LEADERSHIP.floorLeader)} · Assistant Floor Leader: ${esc(LEADERSHIP.assistantFloorLeader)} · ABC &amp; SK Ex-Officio Leadership</small></p>` +
    `<p style="margin-top:6px"><small>${esc(vm.office)}</small></p>` +
    '<div class="org-branch-links" style="margin-top:14px;flex-direction:row;flex-wrap:wrap">' +
    `<a href="#official?slug=${encodeURIComponent(vm.slug)}" style="flex:1 1 180px"><span>Official Profile</span>${ICONS.arrow}</a>` +
    `<a href="#councilors" style="flex:1 1 200px"><span>Sangguniang Panlungsod (14)</span>${ICONS.arrow}</a>` +
    `<a href="#committees" style="flex:1 1 200px"><span>24 Standing Committees</span>${ICONS.arrow}</a>` +
    "</div>" +
    "</div>" +
    "</article>" +
    "</div>";

  const tier3 =
    '<div class="org-tier" aria-label="Tier 3: Operational, Legislative and Oversight Branches">' +
    '<div class="org-branches">' +
    '<article class="org-node org-branch">' +
    '<span class="org-tier-label">Tier 3 · Executive Pillar</span>' +
    "<h3>Office of the City Mayor &amp; Departments</h3>" +
    "<p><strong>16 Executive Departments</strong> coordinated through the City Administrator (Mr. Melchor U. Tan) across Executive, Finance, Infrastructure, Social &amp; Health, and Public Safety units.</p>" +
    '<div class="org-branch-links">' +
    `<a href="#departments"><span>16 Executive Departments</span>${ICONS.arrow}</a>` +
    `<a href="#permits"><span>Business Permits &amp; Licensing</span>${ICONS.arrow}</a>` +
    `<a href="#obo"><span>Office of the Building Official</span>${ICONS.arrow}</a>` +
    "</div>" +
    "</article>" +
    '<article class="org-node org-branch">' +
    '<span class="org-tier-label">Tier 3 · Legislative Pillar</span>' +
    "<h3>Sangguniang Panlungsod</h3>" +
    "<p><strong>12 Elected Councilors + 2 Ex-Officio</strong> (Hon. Irene Ong, Liga ng mga Barangay; Hon. Jelma Crystel Implica, SK Federation) enacting ordinances across <strong>24 Standing Committees</strong>.</p>" +
    '<div class="org-branch-links">' +
    `<a href="#councilors"><span>14 City Councilors</span>${ICONS.arrow}</a>` +
    `<a href="#committees"><span>24 Standing Committees</span>${ICONS.arrow}</a>` +
    "</div>" +
    "</article>" +
    '<article class="org-node org-branch">' +
    '<span class="org-tier-label">Tier 3 · Oversight Pillar</span>' +
    "<h3>Oversight &amp; Transparency Boards</h3>" +
    "<p>Public procurement accountability, published turnaround commitments, and statutory financial disclosure under R.A. 10155 and DBM Circular 542.</p>" +
    '<div class="org-branch-links">' +
    `<a href="#bac"><span>Bids and Awards Committee</span>${ICONS.arrow}</a>` +
    `<a href="#charter"><span>Citizen’s Charter</span>${ICONS.arrow}</a>` +
    `<a href="#seal"><span>Philippine Transparency Seal</span>${ICONS.arrow}</a>` +
    "</div>" +
    "</article>" +
    "</div>" +
    "</div>";

  const editorialChecks =
    '<section class="sp" aria-labelledby="checks-heading">' +
    '<h2 id="checks-heading">Checks, Balances &amp; Functional Reporting Lines</h2>' +
    '<div class="g2">' +
    '<div class="bezel"><div class="bezel-in" style="padding:22px">' +
    '<h3 style="margin:0 0 8px;font-family:var(--font-serif);color:var(--navy)">Separation of Executive &amp; Legislative Authority</h3>' +
    '<p style="margin:0 0 10px;color:var(--ink-2)">Under the Local Government Code of 1991 (R.A. 7160), City Mayor Hon. Raisa S. Treñas exercises chief executive supervision over city programs, public services, and department operations, while the Sangguniang Panlungsod—presided over by City Vice Mayor Hon. Lady Julie Grace L. Baronda—serves as the independent local legislature.</p>' +
    '<p style="margin:0;color:var(--ink-2)">Proposed city budgets, revenue ordinances, and public-private partnerships undergo committee deliberation and plenary voting before executive implementation.</p>' +
    "</div></div>" +
    '<div class="bezel"><div class="bezel-in" style="padding:22px">' +
    '<h3 style="margin:0 0 8px;font-family:var(--font-serif);color:var(--navy)">Accountability &amp; Citizen Reporting Channels</h3>' +
    '<p style="margin:0 0 10px;color:var(--ink-2)">Department heads report operationally through the Office of the City Administrator to the Mayor while remaining accountable to the Sangguniang Panlungsod’s 24 Standing Committees—including the Blue Ribbon Committee on Good Government and Public Accountability.</p>' +
    '<p style="margin:0;color:var(--ink-2)">Citizens can inspect active procurement notices via the <a href="#bac" style="text-decoration:underline">Bids and Awards Committee</a>, review turnaround times in the <a href="#charter" style="text-decoration:underline">Citizen’s Charter</a>, or contact City Hall at <a href="tel:+63333331111" style="text-decoration:underline">(033) 333-1111</a>.</p>' +
    "</div></div>" +
    "</div>" +
    "</section>";

  return (
    renderPageHeader(
      [{ label: "Governance" }],
      "City Governance & Organizational Hierarchy",
      `Official executive, legislative, and transparency structure of the City Government of Iloilo (${LEADERSHIP.term}).`
    ) +
    '<div class="pg wide">' +
    '<section class="org-tree" aria-label="Iloilo City Organizational Hierarchy Tree">' +
    tier1 +
    '<div class="org-connectors" aria-hidden="true"></div>' +
    tier2 +
    '<div class="org-connectors org-connectors--split" aria-hidden="true"></div>' +
    tier3 +
    "</section>" +
    editorialChecks +
    "</div>"
  );
}

/* ------------------------------------------------------------------ *
 * ROUTE 2: #departments — All 16 City Departments + Filters
 * ------------------------------------------------------------------ */
function filterDepartments(query, category) {
  const q = String(query || "").trim().toLowerCase();
  const cat = category || "All";
  return DEPARTMENTS.filter((d) => {
    const catMatch = cat === "All" || d.category === cat;
    if (!catMatch) return false;
    if (!q) return true;
    const haystack = [d.name, d.role, d.head, d.location, d.category, d.description]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

function renderSingleDepartmentCard(d) {
  const badgeSrc = assetUrl(d.badge || "img/offices/city-of-iloilo.jpg");
  return (
    `<article class="card dp" data-dept-id="${esc(d.id)}" data-category="${esc(d.category)}">` +
    '<div class="dp-hd">' +
    `<span class="dp-badge"><img src="${esc(badgeSrc)}" alt="${esc(d.name)} official seal" width="52" height="52" loading="lazy" decoding="async"></span>` +
    '<div class="dp-hd-meta">' +
    `<span class="dp-cat">${esc(d.category)}</span>` +
    `<h3>${esc(d.name)}</h3>` +
    "</div>" +
    "</div>" +
    (d.head ? `<p><strong>${esc(d.head)}</strong>${d.role ? ` · ${esc(d.role)}` : ""}</p>` : "") +
    `<p>${esc(d.description)}</p>` +
    `<p><strong>Location:</strong> ${esc(d.location)}</p>` +
    '<div class="ln">' +
    `<a href="${esc(d.telHref)}">${esc(d.phone)}</a>` +
    (d.facebook ? `<a href="${esc(d.facebook)}" target="_blank" rel="noopener noreferrer">Facebook</a>` : "") +
    '<a href="#contact">Directory</a>' +
    '<a href="#governance">Hierarchy</a>' +
    "</div>" +
    "</article>"
  );
}

function renderDepartmentCards(items) {
  if (!items.length) {
    return (
      '<div class="card">' +
      "<h3>No matching departments found</h3>" +
      `<p>Try another keyword or clear the active category filter to view all ${esc(DEPARTMENTS.length)} City Hall departments and offices.</p>` +
      `<button type="button" class="btn-p" data-dept-reset="true" style="margin-top:14px;border-color:var(--line-strong)"><span>Show all ${esc(DEPARTMENTS.length)} offices</span><span class="btn-ico" aria-hidden="true">${ICONS.arrow}</span></button>` +
      "</div>"
    );
  }

  const mainOffices = items.filter((d) => d.building !== "legislative");
  const legOffices = items.filter((d) => d.building === "legislative");
  // Ensure Office of the Building Official appears first in Legislative Building section
  legOffices.sort((a, b) => {
    const order = {
      "office-of-the-building-official": 0,
      "liga-ng-mga-barangay": 1,
      "office-of-the-city-agriculturist": 2,
      "city-council-acap-office": 3,
      "city-council-duron-office": 4,
      "office-of-the-sangguniang-kabataan": 5,
      "city-council-malabor-office": 6,
      "office-of-the-vice-mayor": 7
    };
    const oa = order[a.id] !== undefined ? order[a.id] : 99;
    const ob = order[b.id] !== undefined ? order[b.id] : 99;
    return oa - ob;
  });

  let html = "";
  if (mainOffices.length) {
    html += `<div class="g3">${mainOffices.map(renderSingleDepartmentCard).join("")}</div>`;
  }
  if (legOffices.length) {
    html +=
      '<section class="dept-building-section" aria-labelledby="legislative-building-heading">' +
      '<div class="dept-building-hd"><h2 id="legislative-building-heading">Legislative Building</h2></div>' +
      `<div class="g3">${legOffices.map(renderSingleDepartmentCard).join("")}</div>` +
      "</section>";
  }
  return html;
}

function renderDepartmentsPage(routeParam) {
  const initQ = readParam(routeParam, "q");
  let initCat = readParam(routeParam, "cat") || "All";
  if (!DEPT_CATEGORIES.includes(initCat)) initCat = "All";
  const filtered = filterDepartments(initQ, initCat);

  const chipsHtml = DEPT_CATEGORIES.map((cat) => {
    const pressed = cat === initCat ? "true" : "false";
    return `<button type="button" data-dept-cat="${esc(cat)}" aria-pressed="${pressed}">${esc(cat)}</button>`;
  }).join("");

  return (
    renderPageHeader(
      [{ label: "Governance", href: "#governance" }, { label: "Departments & Offices" }],
      "Iloilo City Department Offices",
      `All ${DEPARTMENTS.length} executive departments, administrative divisions, and public service offices of Iloilo City Hall.`
    ) +
    '<div class="pg wide">' +
    '<div class="tb">' +
    `<div class="chips" id="dept-cats" role="group" aria-label="Filter departments by category">${chipsHtml}</div>` +
    `<label class="sb" for="dept-filter">${ICONS.search}<input id="dept-filter" type="search" value="${esc(initQ)}" placeholder="Search departments, heads, or floors" aria-label="Search departments"></label>` +
    "</div>" +
    `<p class="cnt" id="dept-count" role="status" aria-live="polite">Showing ${esc(filtered.length)} of ${esc(DEPARTMENTS.length)} departments</p>` +
    `<div id="dept-grid">${renderDepartmentCards(filtered)}</div>` +
    "</div>"
  );
}

function mountDepartmentsPage(rootEl, routeParam) {
  if (!rootEl) return;
  const pgEl = rootEl.querySelector(".pg") || rootEl;
  const input = rootEl.querySelector("#dept-filter");
  const grid = rootEl.querySelector("#dept-grid");
  const countEl = rootEl.querySelector("#dept-count");
  const catWrap = rootEl.querySelector("#dept-cats");
  if (!input || !grid || !countEl || !catWrap) return;

  let activeCat = readParam(routeParam, "cat") || "All";
  if (!DEPT_CATEGORIES.includes(activeCat)) activeCat = "All";

  function update() {
    const q = input.value || "";
    const items = filterDepartments(q, activeCat);
    grid.innerHTML = renderDepartmentCards(items);
    countEl.textContent =
      `Showing ${items.length} of ${DEPARTMENTS.length} departments` +
      (activeCat !== "All" ? ` in ${activeCat}` : "");
    for (const btn of catWrap.querySelectorAll("[data-dept-cat]")) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-dept-cat") === activeCat ? "true" : "false");
    }
  }

  input.addEventListener("input", update);

  pgEl.addEventListener("click", (ev) => {
    const catBtn = ev.target.closest("[data-dept-cat]");
    if (catBtn && catWrap.contains(catBtn)) {
      activeCat = catBtn.getAttribute("data-dept-cat") || "All";
      update();
      return;
    }
    const resetBtn = ev.target.closest("[data-dept-reset]");
    if (resetBtn) {
      activeCat = "All";
      input.value = "";
      update();
      input.focus();
    }
  });
}

/* ------------------------------------------------------------------ *
 * ROUTE 3: #councilors — Sangguniang Panlungsod Roster
 * ------------------------------------------------------------------ */
function filterCouncilors(query, group) {
  const q = String(query || "").trim().toLowerCase();
  const grp = group || "all";
  return COUNCILORS.filter((c) => {
    const groupMatch = grp === "all" || c.type === grp;
    if (!groupMatch) return false;
    if (!q) return true;
    const haystack = [c.name, c.role, c.leadership, c.committees, c.office]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

function renderCouncilorCard(c) {
  const badgeText = c.leadership ? c.leadership : c.role;
  return (
    `<a class="card cn cn--link" href="#official?slug=${encodeURIComponent(c.slug)}" data-councilor-type="${esc(c.type)}">` +
    renderAvatar(c.photo, c.name, c.shortName || c.name, "div") +
    '<div style="min-width:0">' +
    `<small>${esc(badgeText)}</small>` +
    `<b>${esc(c.name)}</b>` +
    (c.leadership && c.leadership !== c.role ? `<p>${esc(c.role)}</p>` : "") +
    `<p>${esc(c.committees)}</p>` +
    `<p>${esc(c.office)}</p>` +
    "</div>" +
    "</a>"
  );
}

function renderCouncilorsBody(items) {
  if (!items.length) {
    return (
      '<div class="card">' +
      "<h3>No councilors match your filter</h3>" +
      "<p>Clear your search query or switch back to all 14 Sangguniang Panlungsod members.</p>" +
      `<button type="button" class="btn-p" data-councilor-reset="true" style="margin-top:14px;border-color:var(--line-strong)"><span>Show all 14 members</span><span class="btn-ico" aria-hidden="true">${ICONS.arrow}</span></button>` +
      "</div>"
    );
  }

  const elected = items.filter((c) => c.type === "elected");
  const exOfficio = items.filter((c) => c.type === "ex-officio");

  let out = "";
  if (elected.length) {
    out +=
      '<section class="sp" aria-labelledby="elected-heading">' +
      `<h2 id="elected-heading">Elected City Councilors (${esc(elected.length)})</h2>` +
      `<div class="g3">${elected.map(renderCouncilorCard).join("")}</div>` +
      "</section>";
  }
  if (exOfficio.length) {
    out +=
      '<section class="sp" aria-labelledby="exofficio-heading">' +
      `<h2 id="exofficio-heading">Ex-Officio Members (${esc(exOfficio.length)})</h2>` +
      `<div class="g2">${exOfficio.map(renderCouncilorCard).join("")}</div>` +
      "</section>";
  }
  return out;
}

function renderCouncilorsPage(routeParam) {
  const initQ = readParam(routeParam, "q");
  const filtered = filterCouncilors(initQ, "all");
  const mayor = LEADERSHIP.mayor;
  const vm = LEADERSHIP.viceMayor;

  const leadershipHeader =
    '<section aria-label="City Executive and Legislative Leadership" style="margin-bottom:22px">' +
    '<div class="g2">' +
    `<a class="bezel cn--link" href="#official?slug=${encodeURIComponent(mayor.slug)}" style="text-decoration:none;color:inherit"><div class="bezel-in" style="padding:18px 20px;display:flex;gap:14px;align-items:center">` +
    renderAvatar(mayor.photo, `${mayor.name}, ${mayor.title}`, mayor.name, "span") +
    '<div style="min-width:0">' +
    '<small style="display:block;font-size:0.75rem;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--gold)">Chief Executive · Office of the City Mayor</small>' +
    `<h2 style="margin:2px 0 4px;font-family:var(--font-serif);font-size:1.15rem;color:var(--navy)">${esc(mayor.name)}</h2>` +
    `<p style="margin:0;font-size:0.88rem;color:var(--ink-2)">${esc(mayor.title)} · Coordinates legislative priorities with the Sangguniang Panlungsod.</p>` +
    "</div>" +
    "</div></a>" +
    `<a class="bezel cn--link" href="#official?slug=${encodeURIComponent(vm.slug)}" style="text-decoration:none;color:inherit"><div class="bezel-in" style="padding:18px 20px;display:flex;gap:14px;align-items:center">` +
    `<span class="monogram" aria-hidden="true">${esc(initials(vm.name))}</span>` +
    '<div style="min-width:0">' +
    '<small style="display:block;font-size:0.75rem;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--gold)">Presiding Officer · Sangguniang Panlungsod</small>' +
    `<h2 style="margin:2px 0 4px;font-family:var(--font-serif);font-size:1.15rem;color:var(--navy)">${esc(vm.name)}</h2>` +
    `<p style="margin:0;font-size:0.88rem;color:var(--ink-2)">Floor Leader: ${esc(LEADERSHIP.floorLeader)} · Assistant Floor Leader: ${esc(LEADERSHIP.assistantFloorLeader)}</p>` +
    "</div>" +
    "</div></a>" +
    "</div>" +
    "</section>";

  return (
    renderPageHeader(
      [{ label: "Governance", href: "#governance" }, { label: "City Councilors" }],
      "Iloilo City Sangguniang Panlungsod",
      `Complete roster of 12 Elected City Councilors and 2 Ex-Officio Members (${LEADERSHIP.term}).`
    ) +
    '<div class="pg wide">' +
    leadershipHeader +
    '<div class="tb">' +
    '<div class="chips" id="councilor-groups" role="group" aria-label="Filter councilors by membership type">' +
    '<button type="button" data-councilor-group="all" aria-pressed="true">All (14)</button>' +
    '<button type="button" data-councilor-group="elected" aria-pressed="false">Elected (12)</button>' +
    '<button type="button" data-councilor-group="ex-officio" aria-pressed="false">Ex-Officio (2)</button>' +
    "</div>" +
    `<label class="sb" for="councilor-filter">${ICONS.search}<input id="councilor-filter" type="search" value="${esc(initQ)}" placeholder="Search councilors or sector roles" aria-label="Search city councilors"></label>` +
    "</div>" +
    `<p class="cnt" id="councilor-count" role="status" aria-live="polite">Showing ${esc(filtered.length)} of ${esc(COUNCILORS.length)} councilors · <a href="#committees" style="text-decoration:underline">View all 24 Standing Committees</a></p>` +
    `<div id="councilor-list">${renderCouncilorsBody(filtered)}</div>` +
    "</div>"
  );
}

function mountCouncilorsPage(rootEl) {
  if (!rootEl) return;
  const pgEl = rootEl.querySelector(".pg") || rootEl;
  const input = rootEl.querySelector("#councilor-filter");
  const listEl = rootEl.querySelector("#councilor-list");
  const countEl = rootEl.querySelector("#councilor-count");
  const groupWrap = rootEl.querySelector("#councilor-groups");
  if (!input || !listEl || !countEl || !groupWrap) return;

  let activeGroup = "all";

  function update() {
    const q = input.value || "";
    const items = filterCouncilors(q, activeGroup);
    listEl.innerHTML = renderCouncilorsBody(items);
    countEl.innerHTML =
      `Showing ${esc(items.length)} of ${esc(COUNCILORS.length)} councilors · ` +
      '<a href="#committees" style="text-decoration:underline">View all 24 Standing Committees</a>';
    for (const b of groupWrap.querySelectorAll("[data-councilor-group]")) {
      b.setAttribute("aria-pressed", b.getAttribute("data-councilor-group") === activeGroup ? "true" : "false");
    }
  }

  input.addEventListener("input", update);

  pgEl.addEventListener("click", (ev) => {
    const grpBtn = ev.target.closest("[data-councilor-group]");
    if (grpBtn && groupWrap.contains(grpBtn)) {
      activeGroup = grpBtn.getAttribute("data-councilor-group") || "all";
      update();
      return;
    }
    const resetBtn = ev.target.closest("[data-councilor-reset]");
    if (resetBtn) {
      activeGroup = "all";
      input.value = "";
      update();
      input.focus();
    }
  });
}

/* ------------------------------------------------------------------ *
 * ROUTE 4: #committees — All 24 Standing Committees
 * ------------------------------------------------------------------ */
function filterCommittees(query) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return COMMITTEES.slice();
  return COMMITTEES.filter((c) => `${c.name} ${c.number} ${c.scope}`.toLowerCase().includes(q));
}

function renderCommitteesBody(items, viewMode) {
  if (!items.length) {
    return (
      '<div class="card">' +
      "<h3>No standing committees match your search</h3>" +
      "<p>Try another keyword or reset to display all 24 Standing Committees of the Sangguniang Panlungsod.</p>" +
      `<button type="button" class="btn-p" data-committee-reset="true" style="margin-top:14px;border-color:var(--line-strong)"><span>Show all 24 committees</span><span class="btn-ico" aria-hidden="true">${ICONS.arrow}</span></button>` +
      "</div>"
    );
  }

  if (viewMode === "table") {
    const rows = items
      .map((c) => (
        "<tr>" +
        `<td>${esc(c.number < 10 ? `0${c.number}` : String(c.number))}</td>` +
        `<td><strong>${esc(c.name)}</strong></td>` +
        "<td>Standing Committee</td>" +
        "</tr>"
      ))
      .join("");
    return (
      '<div class="tbl-wrap">' +
      '<table class="tbl">' +
      '<thead><tr><th scope="col">#</th><th scope="col">Standing Committee</th><th scope="col">Classification</th></tr></thead>' +
      `<tbody>${rows}</tbody>` +
      "</table>" +
      "</div>"
    );
  }

  return (
    '<div class="g3">' +
    items
      .map((c) => (
        '<article class="card cm">' +
        `<div class="ico" aria-hidden="true">${ICONS.building}</div>` +
        "<div>" +
        `<b>${esc(c.name)}</b>` +
        `<small>Standing Committee · #${esc(c.number < 10 ? `0${c.number}` : String(c.number))}</small>` +
        "</div>" +
        "</article>"
      ))
      .join("") +
    "</div>"
  );
}

function renderCommitteesPage(routeParam) {
  const initQ = readParam(routeParam, "q");
  const filtered = filterCommittees(initQ);

  const leadershipCard =
    '<div class="bezel" style="margin-bottom:20px"><div class="bezel-in" style="padding:20px 22px">' +
    `<h2 style="margin:0 0 6px;font-family:var(--font-serif);font-size:1.25rem;color:var(--navy)">Chairmanship of the Standing Committees of the Sangguniang Panlungsod, ${esc(LEADERSHIP.term)}</h2>` +
    `<p style="margin:0;color:var(--ink-2)">Presiding Officer: <strong>${esc(LEADERSHIP.viceMayor.name)}</strong> &nbsp;|&nbsp; Floor Leader: <strong>${esc(LEADERSHIP.floorLeader)}</strong> &nbsp;|&nbsp; Assistant Floor Leader: <strong>${esc(LEADERSHIP.assistantFloorLeader)}</strong></p>` +
    "</div></div>";

  return (
    renderPageHeader(
      [{ label: "Governance", href: "#governance" }, { label: "SP Standing Committees" }],
      "SP Standing Committees",
      `All 24 Standing Committees of the Iloilo City Sangguniang Panlungsod (${LEADERSHIP.term}).`
    ) +
    '<div class="pg wide">' +
    leadershipCard +
    '<div class="tb">' +
    '<div class="chips" id="committee-views" role="group" aria-label="Choose committee layout">' +
    '<button type="button" data-comm-view="grid" aria-pressed="true">Card Grid</button>' +
    '<button type="button" data-comm-view="table" aria-pressed="false">Directory Table</button>' +
    "</div>" +
    `<label class="sb" for="committee-filter">${ICONS.search}<input id="committee-filter" type="search" value="${esc(initQ)}" placeholder="Search all 24 standing committees" aria-label="Search standing committees"></label>` +
    "</div>" +
    `<p class="cnt" id="committee-count" role="status" aria-live="polite">Showing ${esc(filtered.length)} of ${esc(COMMITTEES.length)} standing committees</p>` +
    `<div id="committee-list">${renderCommitteesBody(filtered, "grid")}</div>` +
    "</div>"
  );
}

function mountCommitteesPage(rootEl) {
  if (!rootEl) return;
  const pgEl = rootEl.querySelector(".pg") || rootEl;
  const input = rootEl.querySelector("#committee-filter");
  const listEl = rootEl.querySelector("#committee-list");
  const countEl = rootEl.querySelector("#committee-count");
  const viewWrap = rootEl.querySelector("#committee-views");
  if (!input || !listEl || !countEl || !viewWrap) return;

  let viewMode = "grid";

  function update() {
    const q = input.value || "";
    const items = filterCommittees(q);
    listEl.innerHTML = renderCommitteesBody(items, viewMode);
    countEl.textContent = `Showing ${items.length} of ${COMMITTEES.length} standing committees`;
    for (const b of viewWrap.querySelectorAll("[data-comm-view]")) {
      b.setAttribute("aria-pressed", b.getAttribute("data-comm-view") === viewMode ? "true" : "false");
    }
  }

  input.addEventListener("input", update);

  pgEl.addEventListener("click", (ev) => {
    const viewBtn = ev.target.closest("[data-comm-view]");
    if (viewBtn && viewWrap.contains(viewBtn)) {
      viewMode = viewBtn.getAttribute("data-comm-view") || "grid";
      update();
      return;
    }
    const resetBtn = ev.target.closest("[data-committee-reset]");
    if (resetBtn) {
      input.value = "";
      update();
      input.focus();
    }
  });
}

/* ------------------------------------------------------------------ *
 * ROUTE 5: #official?slug=... — Official Profile Detail Page
 * ------------------------------------------------------------------ */
function renderOfficialPage(routeParam) {
  let rawSlug = readParam(routeParam, "slug");
  if (!rawSlug && typeof routeParam === "string" && !routeParam.includes("=")) {
    rawSlug = routeParam;
  }
  const official = findOfficialBySlug(rawSlug);

  if (!official) {
    return (
      renderPageHeader(
        [
          { label: "Governance", href: "#governance" },
          { label: "Councilors", href: "#councilors" },
          { label: "Official Not Found" }
        ],
        "Official Profile Not Found",
        "We could not find a city official profile matching that link."
      ) +
      '<div class="pg">' +
      '<div class="card">' +
      "<h2>Browse Elected &amp; Ex-Officio Officials</h2>" +
      "<p>Select an official from the Sangguniang Panlungsod roster or view the full Iloilo City Governance Hierarchy.</p>" +
      '<div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:16px">' +
      `<a class="btn-p" href="#councilors"><span>View Sangguniang Panlungsod</span><span class="btn-ico" aria-hidden="true">${ICONS.arrow}</span></a>` +
      '<a class="b2" href="#governance">View Governance Hierarchy</a>' +
      "</div>" +
      "</div>" +
      "</div>"
    );
  }

  const trail =
    official.kind === "mayor" || official.kind === "viceMayor"
      ? [{ label: "Governance", href: "#governance" }, { label: official.name }]
      : [
          { label: "Governance", href: "#governance" },
          { label: "Councilors", href: "#councilors" },
          { label: official.name }
        ];

  const avatarHtml = official.photo
    ? '<div class="profile-avatar">' +
      `<img src="${esc(assetUrl(official.photo))}" alt="${esc(`${official.name}, ${official.role}`)}" loading="eager" decoding="async">` +
      "</div>"
    : `<div class="profile-avatar profile-avatar--monogram" aria-hidden="true"><span>${esc(initials(official.name))}</span></div>`;

  const badgesHtml =
    '<div class="profile-badges">' +
    `<span class="dp-cat">${esc(official.eyebrow)}</span>` +
    (official.leadership ? `<span class="dp-cat">${esc(official.leadership)}</span>` : "") +
    `<span class="dp-cat">${esc(LEADERSHIP.term)} Term</span>` +
    "</div>";

  const heroCard =
    '<section class="profile-hero" aria-label="Official Profile Summary">' +
    avatarHtml +
    '<div class="profile-meta">' +
    badgesHtml +
    `<h2>${esc(official.name)}</h2>` +
    `<p class="profile-role">${esc(official.role)}</p>` +
    `<p class="profile-summary">${esc(official.mandate)}</p>` +
    "</div>" +
    "</section>";

  const contactCard =
    '<article class="card">' +
    "<h2>Official Contact Details</h2>" +
    '<ul class="profile-detail-list">' +
    `<li><strong>Office Location</strong><span>${esc(official.office)}</span></li>` +
    `<li><strong>Trunkline</strong><span><a href="${esc(official.telHref)}">${ICONS.phone} ${esc(official.phone)}</a></span></li>` +
    "<li><strong>Office Hours</strong><span>Monday–Friday, 8:00 AM – 5:00 PM</span></li>" +
    "<li><strong>City Hall Address</strong><span>Plaza Libertad, Iloilo City 5000</span></li>" +
    "</ul>" +
    "</article>";

  const clustersList = official.clusters.length
    ? `<p style="margin-top:10px"><strong>Executive Clusters:</strong> ${esc(official.clusters.join(" · "))}</p>`
    : "";

  const assignmentsCard =
    '<article class="card">' +
    "<h2>Mandate &amp; Committee Assignments</h2>" +
    `<p>${esc(official.committees)}</p>` +
    clustersList +
    '<div class="org-branch-links" style="margin-top:16px;flex-direction:row;flex-wrap:wrap">' +
    (official.kind === "mayor"
      ? `<a href="#departments" style="flex:1 1 180px"><span>16 Executive Departments</span>${ICONS.arrow}</a>`
      : `<a href="#committees" style="flex:1 1 180px"><span>24 Standing Committees</span>${ICONS.arrow}</a>`) +
    `<a href="#councilors" style="flex:1 1 160px"><span>All Councilors</span>${ICONS.arrow}</a>` +
    `<a href="#governance" style="flex:1 1 180px"><span>Governance Hierarchy</span>${ICONS.arrow}</a>` +
    "</div>" +
    "</article>";

  return (
    renderPageHeader(trail, official.name, `${official.eyebrow} · ${LEADERSHIP.term} Term`) +
    '<div class="pg wide">' +
    heroCard +
    '<div class="g2">' +
    contactCard +
    assignmentsCard +
    "</div>" +
    "</div>"
  );
}

export const GOVERNANCE_PAGES = {
  governance: {
    title: "City Governance & Organizational Hierarchy",
    crumb: "Governance",
    render: renderGovernancePage
  },
  departments: {
    title: "Iloilo City Department Offices",
    crumb: "Governance / Departments & Offices",
    render: renderDepartmentsPage,
    mount: mountDepartmentsPage
  },
  councilors: {
    title: "Iloilo City Sangguniang Panlungsod",
    crumb: "Governance / City Councilors",
    render: renderCouncilorsPage,
    mount: mountCouncilorsPage
  },
  committees: {
    title: "SP Standing Committees",
    crumb: "Governance / SP Standing Committees",
    render: renderCommitteesPage,
    mount: mountCommitteesPage
  },
  official: {
    title: "Official Profile",
    crumb: "Governance / Councilors",
    render: renderOfficialPage
  }
};
