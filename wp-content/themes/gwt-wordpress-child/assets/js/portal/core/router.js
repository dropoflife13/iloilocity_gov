/**
 * Hash-based SPA router with route-level dynamic ES module loading.
 */

import { esc, safeUrl } from "./utils.js";

const HOME_TITLE = "Iloilo City Government — Official Portal";
const HOME_KEYS = new Set([
  "",
  "home",
  "services",
  "officials",
  "news",
  "bantay",
  "hero",
  "bulletin",
  "main"
]);

const ROUTE_LOADERS = {
  governance: () => import("../pages/governance.js").then((m) => m.GOVERNANCE_PAGES),
  departments: () => import("../pages/governance.js").then((m) => m.GOVERNANCE_PAGES),
  councilors: () => import("../pages/governance.js").then((m) => m.GOVERNANCE_PAGES),
  committees: () => import("../pages/governance.js").then((m) => m.GOVERNANCE_PAGES),
  official: () => import("../pages/governance.js").then((m) => m.GOVERNANCE_PAGES),

  seal: () => import("../pages/transparency.js").then((m) => m.TRANSPARENCY_PAGES),
  lgsf: () => import("../pages/transparency.js").then((m) => m.TRANSPARENCY_PAGES),
  charter: () => import("../pages/transparency.js").then((m) => m.TRANSPARENCY_PAGES),
  bac: () => import("../pages/transparency.js").then((m) => m.TRANSPARENCY_PAGES),
  ppp: () => import("../pages/transparency.js").then((m) => m.TRANSPARENCY_PAGES),

  permits: () => import("../pages/civic.js").then((m) => m.CIVIC_PAGES),
  obo: () => import("../pages/civic.js").then((m) => m.CIVIC_PAGES),
  history: () => import("../pages/civic.js").then((m) => m.CIVIC_PAGES),
  contact: () => import("../pages/civic.js").then((m) => m.CIVIC_PAGES),

  search: () => import("../components/search.js").then((m) => ({ search: m.SEARCH_PAGE }))
};

function scrollTopInstant() {
  const rootEl = document.documentElement;
  const prevBehavior = rootEl.style.scrollBehavior;
  rootEl.style.scrollBehavior = "auto";
  window.scrollTo(0, 0);
  window.requestAnimationFrame(() => {
    window.scrollTo(0, 0);
    rootEl.style.scrollBehavior = prevBehavior;
  });
}

function parseHash() {
  const raw = (window.location.hash || "#home").slice(1);
  const qIdx = raw.indexOf("?");
  const key = (qIdx >= 0 ? raw.slice(0, qIdx) : raw).trim().toLowerCase();
  const rawQuery = qIdx >= 0 ? raw.slice(qIdx + 1) : "";
  return { key, rawQuery };
}

function ensureAnnouncer() {
  let el = document.getElementById("route-announcer");
  if (!el && document.body) {
    el = document.createElement("div");
    el.id = "route-announcer";
    el.className = "sr-only";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    el.setAttribute("aria-atomic", "true");
    document.body.appendChild(el);
  }
  return el;
}

function announceRoute(title) {
  const announcer = ensureAnnouncer();
  if (!announcer || !title) return;
  announcer.textContent = `Navigated to ${title}`;
}

function focusSubpageHeading(subView) {
  if (!subView) return;
  const h1 = subView.querySelector("h1");
  if (!h1) return;
  h1.setAttribute("tabindex", "-1");
  if (typeof h1.focus === "function") {
    try {
      h1.focus({ preventScroll: true });
    } catch {
      h1.focus();
    }
  }
}

/**
 * Initialize SPA hash routing and dynamic subpage module loading.
 * @param {object} [options]
 * @param {(routeKey: string) => void} [options.onRouteChange]
 * @returns {{ route: () => Promise<void>, navigate: (hash: string) => void }}
 */
export function initRouter({ onRouteChange } = {}) {
  const homeView = document.querySelector('[data-v="home"]');
  const subView = document.getElementById("sub-view");
  const wpDefaultRoute = subView
    ? String(subView.getAttribute("data-wp-route") || "").trim().toLowerCase()
    : "";
  const bundlePromises = new Map();

  let routeToken = 0;
  let wasSubView = false;
  let hasNavigated = false;

  ensureAnnouncer();

  const notifyRoute = (key) => {
    if (typeof onRouteChange === "function") {
      onRouteChange(key);
    }
  };

  const showHome = (anchorKey) => {
    if (!homeView && wpDefaultRoute && ROUTE_LOADERS[wpDefaultRoute]) {
      renderSubRoute(wpDefaultRoute, "", ++routeToken);
      return;
    }

    document.documentElement.classList.remove("is-subpage-boot");
    if (document.body) {
      document.body.classList.remove("is-subpage");
    }
    if (homeView) {
      homeView.hidden = false;
      homeView.removeAttribute("hidden");
    }
    if (subView) {
      subView.hidden = true;
      subView.setAttribute("hidden", "");
      subView.innerHTML = "";
    }
    document.title = HOME_TITLE;
    if (hasNavigated || wasSubView) {
      announceRoute(HOME_TITLE);
    }
    notifyRoute("home");

    if (anchorKey && anchorKey !== "home" && anchorKey !== "main") {
      const target = document.getElementById(anchorKey);
      if (target) {
        window.requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    } else if (wasSubView) {
      scrollTopInstant();
    }

    wasSubView = false;
    hasNavigated = true;
  };

  const loadBundleForKey = (key) => {
    const loader = ROUTE_LOADERS[key];
    if (!loader) return null;
    if (!bundlePromises.has(loader)) {
      bundlePromises.set(
        loader,
        loader().catch((err) => {
          bundlePromises.delete(loader);
          throw err;
        })
      );
    }
    return bundlePromises.get(loader);
  };

  const renderSubRoute = async (key, rawQuery, token) => {
    const bundlePromise = loadBundleForKey(key);
    if (!bundlePromise || !subView) {
      if (!homeView && wpDefaultRoute && key !== wpDefaultRoute && ROUTE_LOADERS[wpDefaultRoute]) {
        await renderSubRoute(wpDefaultRoute, "", token);
        return;
      }
      if (homeView) showHome("home");
      return;
    }

    let pages;
    try {
      pages = await bundlePromise;
    } catch (err) {
      if (token !== routeToken) return;
      if (document.body) {
        document.body.classList.add("is-subpage");
      }
      document.documentElement.classList.remove("is-subpage-boot");
      if (homeView) homeView.hidden = true;
      subView.innerHTML =
        `<div class="pg">` +
        `<div class="empty-state">` +
        `<h3>Unable to load section</h3>` +
        `<p>There was a problem loading this page module (${esc(
          err && err.message ? err.message : "network error"
        )}).</p>` +
        `<a class="btn-p" href="#home">Return to Home</a>` +
        `</div>` +
        `</div>`;
      subView.hidden = false;
      subView.removeAttribute("hidden");
      wasSubView = true;
      notifyRoute(key);
      scrollTopInstant();
      return;
    }

    if (token !== routeToken) return;

    const page = pages && pages[key];
    if (!page || typeof page.render !== "function") {
      if (homeView) showHome("home");
      return;
    }

    const routeParam =
      key === "search"
        ? new URLSearchParams(rawQuery).get("q") || ""
        : rawQuery;

    const rendered = String(page.render(routeParam) || "");
    const wrapped = rendered.includes('class="pghd"')
      ? rendered
      : `<div class="pghd"><div class="w"><div class="crumb"><a href="#home">Home</a><span>&rsaquo;</span><span>${esc(
          page.crumb || page.title || ""
        )}</span></div><h1>${esc(page.title || "")}</h1></div></div><div class="pg">${rendered}</div>`;

    if (document.body) {
      document.body.classList.add("is-subpage");
    }
    if (homeView) homeView.hidden = true;
    subView.innerHTML = wrapped;
    subView.hidden = false;
    subView.removeAttribute("hidden");
    document.documentElement.classList.remove("is-subpage-boot");
    wasSubView = true;

    const pageTitle = page.title ? `${page.title} — Iloilo City Government` : HOME_TITLE;
    document.title = pageTitle;

    if (typeof page.mount === "function") {
      page.mount(subView, routeParam);
    }

    announceRoute(page.title || HOME_TITLE);
    focusSubpageHeading(subView);
    hasNavigated = true;
    notifyRoute(key);
    scrollTopInstant();
  };

  const route = async () => {
    const token = ++routeToken;
    const { key, rawQuery } = parseHash();

    if (HOME_KEYS.has(key)) {
      if (!homeView && wpDefaultRoute && ROUTE_LOADERS[wpDefaultRoute]) {
        await renderSubRoute(wpDefaultRoute, "", token);
      } else {
        showHome(key);
      }
      return;
    }

    await renderSubRoute(key, rawQuery, token);
  };

  const navigate = (hash) => {
    const safe = safeUrl(hash);
    if (window.location.hash === safe) {
      route();
    } else {
      window.location.hash = safe;
    }
  };

  window.addEventListener("hashchange", () => {
    route();
  });

  route();
  return { route, navigate };
}
