/**
 * Home view interactive widgets: PST clock, bulletin marquee pause toggle,
 * officials preview grid, news media tabs, Bantay Iloilo City (HIL/EN),
 * subtle scroll reveals, and sentinel-driven back-to-top button.
 */

import { esc, renderAvatar, safeUrl } from "../core/utils.js";
import { COUNCILORS } from "../data/officials.js";
import { BANTAY_DATA, BULLETINS, NEWS_MEDIA } from "../data/portal.js";

const PAUSE_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><path d="M9 5v14M15 5v14"/></svg>';
const PLAY_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 5l12 7-12 7V5z"/></svg>';

function initClock() {
  const el = document.getElementById("clock");
  if (!el) return;

  const fmt = new Intl.DateTimeFormat("en-PH", {
    timeZone: "Asia/Manila",
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });

  const tick = () => {
    el.textContent = fmt.format(new Date());
  };

  tick();
  window.setInterval(tick, 1000);
}

function initBulletin() {
  const track = document.getElementById("bulletin-track");
  if (track && !track.children.length && BULLETINS.length) {
    const groupMarkup = BULLETINS.map(
      (msg) => `<span class="bulletin-item">${esc(msg)}</span>`
    ).join("");
    track.innerHTML =
      `<div class="bulletin-group">${groupMarkup}</div>` +
      `<div class="bulletin-group" aria-hidden="true">${groupMarkup}</div>`;
  }

  const toggle = document.getElementById("bulletin-toggle");
  const bar = toggle ? toggle.closest(".bulletin") : document.querySelector(".bulletin");
  if (!toggle || !bar) return;

  let paused = false;
  const sync = () => {
    bar.classList.toggle("is-paused", paused);
    toggle.setAttribute("aria-pressed", paused ? "true" : "false");
    toggle.setAttribute("aria-label", paused ? "Play announcements" : "Pause announcements");
    toggle.setAttribute("title", paused ? "Play announcements" : "Pause announcements");
    toggle.innerHTML = paused ? PLAY_ICON : PAUSE_ICON;
  };

  sync();
  toggle.addEventListener("click", () => {
    paused = !paused;
    sync();
  });
}

function initOfficialsPreview() {
  const grid = document.getElementById("og");
  if (!grid) return;

  grid.innerHTML = COUNCILORS.map(
    (c) =>
      `<a class="oc" href="#official?slug=${encodeURIComponent(c.slug)}">` +
      renderAvatar(c.photo, c.name, c.shortName || c.name, "div") +
      `<div class="nm">${esc(c.name)}<small>${esc(
        c.leadership ? `${c.role} · ${c.leadership}` : c.role
      )}</small></div>` +
      `</a>`
  ).join("");
}

function initNewsTabs() {
  const tabsWrap = document.getElementById("news-tabs");
  const body = document.getElementById("news-media-body");
  if (!tabsWrap || !body) return;

  const buttons = Array.from(tabsWrap.querySelectorAll("[data-tab]"));
  if (!buttons.length) return;

  const renderTab = (key) => {
    const item = NEWS_MEDIA[key] || NEWS_MEDIA.photos;
    if (!item) return;

    buttons.forEach((btn) => {
      const selected = btn.getAttribute("data-tab") === key;
      btn.setAttribute("aria-selected", selected ? "true" : "false");
      btn.classList.toggle("on", selected);
    });

    const extAttrs = item.external ? ' target="_blank" rel="noopener noreferrer"' : "";
    const highlights = Array.isArray(item.tiles) && item.tiles.length
      ? `<p class="news-meta">${item.tiles.map((t) => esc(t)).join(" · ")}</p>`
      : "";

    body.innerHTML =
      `<h3>${esc(item.heading)}</h3>` +
      `<p>${esc(item.desc)}</p>` +
      highlights +
      `<a class="news-btn" href="${esc(safeUrl(item.ctaHref))}"${extAttrs}>${esc(item.ctaLabel)}</a>`;
  };

  tabsWrap.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-tab]");
    if (!btn) return;
    renderTab(btn.getAttribute("data-tab") || "photos");
  });

  renderTab("photos");
}

function initBantay() {
  const btnHil = document.getElementById("lang-hil");
  const btnEn = document.getElementById("lang-en");
  const statusEl = document.getElementById("bantay-status");
  const tabsEl = document.getElementById("pulse-tabs");
  const panelEl = document.getElementById("pc");
  if (!statusEl || !tabsEl || !panelEl) return;

  let lang = "en";
  let activeIdx = 0;

  const renderStatus = () => {
    const st = BANTAY_DATA.status[lang] || BANTAY_DATA.status.en;
    statusEl.innerHTML =
      `<span class="bantay-date">${esc(st.date)}</span>` +
      `<h3><span>${esc(st.badge)}</span> — ${esc(st.heading)}</h3>` +
      `<p>${esc(st.summary)}</p>`;
  };

  const renderPanel = () => {
    const ch = BANTAY_DATA.channels[activeIdx] || BANTAY_DATA.channels[0];
    if (!ch) return;
    const copy = ch[lang] || ch.en;
    panelEl.innerHTML =
      `<div class="pi" aria-hidden="true">` +
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">` +
      `<path d="${esc(ch.icon)}"/>` +
      `</svg>` +
      `</div>` +
      `<div>` +
      `<h4>${esc(copy.title)}</h4>` +
      `<p>${esc(copy.desc)}</p>` +
      `<a href="${esc(safeUrl(ch.href))}">${esc(copy.cta)} &rarr;</a>` +
      `</div>`;
  };

  const renderTabs = () => {
    tabsEl.innerHTML = BANTAY_DATA.channels
      .map((ch, idx) => {
        const copy = ch[lang] || ch.en;
        const selected = idx === activeIdx;
        return (
          `<button type="button" role="tab" aria-selected="${selected ? "true" : "false"}"` +
          ` class="${selected ? "on" : ""}" data-pulse="${idx}">${esc(copy.tab)}</button>`
        );
      })
      .join("");
  };

  const syncLangButtons = () => {
    if (btnHil) {
      btnHil.setAttribute("aria-pressed", lang === "hil" ? "true" : "false");
      btnHil.classList.toggle("on", lang === "hil");
    }
    if (btnEn) {
      btnEn.setAttribute("aria-pressed", lang === "en" ? "true" : "false");
      btnEn.classList.toggle("on", lang === "en");
    }
  };

  const renderAll = () => {
    syncLangButtons();
    renderStatus();
    renderTabs();
    renderPanel();
  };

  if (btnHil) {
    btnHil.addEventListener("click", () => {
      if (lang === "hil") return;
      lang = "hil";
      renderAll();
    });
  }

  if (btnEn) {
    btnEn.addEventListener("click", () => {
      if (lang === "en") return;
      lang = "en";
      renderAll();
    });
  }

  tabsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-pulse]");
    if (!btn) return;
    const idx = Number(btn.getAttribute("data-pulse"));
    if (!Number.isInteger(idx) || idx < 0 || idx >= BANTAY_DATA.channels.length) return;
    activeIdx = idx;
    renderTabs();
    renderPanel();
  });

  renderAll();
}

function initReveals() {
  const nodes = Array.from(document.querySelectorAll(".reveal"));
  if (!nodes.length) return;

  const reduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
    nodes.forEach((n) => n.classList.add("is-in"));
    return;
  }

  document.documentElement.classList.add("js");

  const observer = new window.IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );

  nodes.forEach((n) => {
    const rect = n.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      n.classList.add("is-in");
    } else {
      observer.observe(n);
    }
  });
}

function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;

  const scrollToTop = () => {
    const reduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  btn.addEventListener("click", scrollToTop);

  if (!("IntersectionObserver" in window)) {
    btn.hidden = false;
    btn.classList.add("is-visible");
    return;
  }

  let sentinel = document.getElementById("top-sentinel");
  if (!sentinel) {
    sentinel = document.createElement("div");
    sentinel.id = "top-sentinel";
    sentinel.setAttribute("aria-hidden", "true");
    sentinel.style.cssText =
      "position:absolute;top:0;left:0;width:1px;height:420px;pointer-events:none;opacity:0;";
    document.body.prepend(sentinel);
  }

  const observer = new window.IntersectionObserver(
    (entries) => {
      const visibleAtTop = entries.some((entry) => entry.isIntersecting);
      btn.hidden = visibleAtTop;
      btn.classList.toggle("is-visible", !visibleAtTop);
    },
    { threshold: 0 }
  );

  observer.observe(sentinel);
}

/**
 * Initialize all home page widgets and ambient observers.
 */
export function initHomeWidgets() {
  initClock();
  initBulletin();
  initOfficialsPreview();
  initNewsTabs();
  initBantay();
  initReveals();
  initBackToTop();
}
