/**
 * Application entry point for the Iloilo City Government ES module portal.
 * Static import of a11y.js runs FOUC-free root class hydration immediately
 * before HTML partials finish loading.
 */

import { initA11y } from "./components/a11y.js";
import { initHomeWidgets } from "./components/home-widgets.js";
import { initNavbar } from "./components/navbar.js";
import { initSearch } from "./components/search.js";
import { loadComponents } from "./core/include.js";
import { initRouter } from "./core/router.js";

async function bootstrap() {
  await loadComponents(document);

  let a11y = null;
  let navbar = null;
  let search = null;
  let router = null;

  const closeOverlays = (except) => {
    if (except !== "navbar" && navbar) navbar.closeAll();
    if (except !== "a11y" && a11y) a11y.close();
    if (except !== "search" && search) search.closeSuggest();
  };

  a11y = initA11y(() => closeOverlays("a11y"));
  navbar = initNavbar(() => closeOverlays("navbar"));
  initHomeWidgets();

  search = initSearch({
    onBeforeOpen: () => closeOverlays("search"),
    onNavigate: (hash) => {
      closeOverlays("navigate");
      if (router) {
        router.navigate(hash);
      } else {
        window.location.hash = hash;
      }
    }
  });

  router = initRouter({
    onRouteChange: (key) => {
      closeOverlays("route");
      if (navbar) {
        navbar.updateActiveNav(key);
      }
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    bootstrap();
  }, { once: true });
} else {
  bootstrap();
}
