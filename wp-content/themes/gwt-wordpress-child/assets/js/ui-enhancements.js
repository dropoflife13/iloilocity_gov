/**
 * Iloilo City Government (GWT Child) UI Enhancements
 * Vanilla JS enhancements layered cleanly over DICT GWT WordPress 27.0.0.
 * Never unbinds or overrides GWT's native accessibility or Foundation handlers.
 */
(function () {
  "use strict";

  var A11Y_ITEMS = [
    {
      selector: "#accessibility-statement, .toggle-statement",
      label: "Statement",
      title: "Accessibility Statement"
    },
    {
      selector: "#accessibility-contrast, .toggle-contrast",
      label: "High Contrast",
      title: "Toggle High Contrast"
    },
    {
      selector: "#accessibility-grayscale, .toggle-grayscale",
      label: "Grayscale",
      title: "Toggle Grayscale"
    },
    {
      selector: "#accessibility-fontsize, .toggle-fontsize",
      label: "Text Size",
      title: "Toggle Larger Font Size"
    },
    {
      selector: "#accessibility-skip-content",
      label: "Main Content",
      title: "Skip to Main Content"
    },
    {
      selector: "#accessibility-skip-footer",
      label: "Footer",
      title: "Skip to Footer"
    }
  ];

  function enhanceAccessibilityControls() {
    var a11yBtn = document.getElementById("accessibility-button");
    var a11yItem = a11yBtn ? a11yBtn.closest("li") : null;
    var a11yMenu = a11yItem ? a11yItem.querySelector("ul.menu") : null;

    if (a11yBtn) {
      if (!a11yBtn.getAttribute("aria-label")) {
        a11yBtn.setAttribute("aria-label", "Accessibility Options");
      }
      if (!a11yBtn.getAttribute("title")) {
        a11yBtn.setAttribute("title", "Accessibility Options");
      }
      a11yBtn.setAttribute("aria-haspopup", "true");
      if (!a11yBtn.hasAttribute("aria-expanded")) {
        a11yBtn.setAttribute("aria-expanded", "false");
      }
    }

    for (var i = 0; i < A11Y_ITEMS.length; i += 1) {
      var spec = A11Y_ITEMS[i];
      var nodes = document.querySelectorAll(spec.selector);
      for (var j = 0; j < nodes.length; j += 1) {
        var el = nodes[j];
        if (!el.getAttribute("title")) {
          el.setAttribute("title", spec.title);
        }
        el.setAttribute("data-a11y-tooltip", spec.title);
        el.classList.add("gwt-a11y-item");

        if (!el.querySelector(".gwt-a11y-label")) {
          var lbl = document.createElement("span");
          lbl.className = "gwt-a11y-label";
          lbl.setAttribute("aria-hidden", "true");
          lbl.textContent = spec.label;
          el.appendChild(lbl);
        }
      }
    }

    if (!a11yBtn || !a11yItem || !a11yMenu) {
      return;
    }

    function isA11yMenuOpen() {
      return (
        a11yItem.classList.contains("is-active") ||
        a11yItem.classList.contains("open") ||
        a11yMenu.classList.contains("js-dropdown-active") ||
        a11yBtn.getAttribute("aria-expanded") === "true"
      );
    }

    function closeA11yMenu(restoreFocus) {
      if (!isA11yMenuOpen()) return;
      a11yItem.classList.remove("is-active", "open");
      a11yMenu.classList.remove("js-dropdown-active");
      a11yBtn.setAttribute("aria-expanded", "false");
      if (restoreFocus && typeof a11yBtn.focus === "function") {
        a11yBtn.focus();
      }
    }

    a11yBtn.addEventListener("click", function () {
      window.requestAnimationFrame(function () {
        var open =
          a11yItem.classList.contains("is-active") ||
          a11yMenu.classList.contains("js-dropdown-active");
        if (!open) {
          var next = !a11yItem.classList.contains("open");
          a11yItem.classList.toggle("open", next);
          a11yBtn.setAttribute("aria-expanded", next ? "true" : "false");
        } else {
          a11yBtn.setAttribute("aria-expanded", "true");
        }
      });
    });

    document.addEventListener("click", function (e) {
      if (!a11yItem.contains(e.target)) {
        closeA11yMenu(false);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isA11yMenuOpen()) {
        closeA11yMenu(true);
      }
    });
  }

  function hideEmptyAuxiliaryHeadings() {
    var headings = document.querySelectorAll(
      ".widget-title, .widgettitle, #auxiliary h2, #auxiliary h3, #aux-main .menu-title"
    );
    for (var i = 0; i < headings.length; i += 1) {
      var h = headings[i];
      if (!h.textContent || !h.textContent.trim()) {
        h.setAttribute("hidden", "");
        h.style.display = "none";
      }
    }

    var auxMainList = document.querySelector("#aux-main ul.menu");
    var auxWrap = document.getElementById("auxiliary");
    if (auxMainList && auxWrap && auxMainList.children.length === 0) {
      auxWrap.setAttribute("hidden", "");
    }

    var auxOffHeading = document.getElementById("aux-offmenu");
    if (auxOffHeading && !auxOffHeading.nextElementSibling) {
      auxOffHeading.setAttribute("hidden", "");
    }
  }

  function initStickyNavState() {
    var mainNav = document.getElementById("main-nav");
    if (!mainNav) return;

    function syncScrolled(scrolled) {
      mainNav.classList.toggle("is-scrolled", scrolled);
      document.body.classList.toggle("has-scrolled-nav", scrolled);
    }

    if ("IntersectionObserver" in window && mainNav.parentNode) {
      var sentinel = document.createElement("div");
      sentinel.className = "gwt-nav-sentinel";
      sentinel.setAttribute("aria-hidden", "true");
      sentinel.style.cssText =
        "position:relative;width:100%;height:1px;margin:0;padding:0;pointer-events:none;";
      mainNav.parentNode.insertBefore(sentinel, mainNav);

      var observer = new window.IntersectionObserver(
        function (entries) {
          var atTop = entries[0] ? entries[0].isIntersecting : true;
          syncScrolled(!atTop);
        },
        { threshold: 0 }
      );
      observer.observe(sentinel);
      return;
    }

    var ticking = false;
    window.addEventListener(
      "scroll",
      function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
          syncScrolled((window.scrollY || window.pageYOffset || 0) > 12);
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  function getTargetNavGroup(pathname, hash) {
    var path = String(pathname || "/").toLowerCase();
    var rawHash = String(hash || "").toLowerCase();
    var hashKey = rawHash.replace(/^#/, "").split("?")[0].trim();

    if (
      hashKey === "governance" ||
      hashKey === "departments" ||
      hashKey === "councilors" ||
      hashKey === "committees" ||
      hashKey === "official"
    ) {
      return "governance";
    }
    if (hashKey === "seal") {
      return "transparency";
    }
    if (hashKey === "bac" || hashKey === "ppp" || hashKey === "lgsf") {
      return "procurement";
    }
    if (
      hashKey === "services" ||
      hashKey === "permits" ||
      hashKey === "obo" ||
      hashKey === "charter"
    ) {
      return "services";
    }
    if (hashKey === "contact" || hashKey === "history") {
      return "more";
    }
    if (
      hashKey === "officials" ||
      hashKey === "news" ||
      hashKey === "bantay" ||
      hashKey === "hero" ||
      hashKey === "bulletin"
    ) {
      return "home";
    }

    if (path.indexOf("/transparency-seal") !== -1) {
      return "transparency";
    }
    if (path.indexOf("/bids-and-awards-committee") !== -1) {
      return "procurement";
    }
    if (
      path.indexOf("/business-permit") !== -1 ||
      path.indexOf("/citizens-charter") !== -1
    ) {
      return "services";
    }
    if (path.indexOf("/contact-us") !== -1) return "more";

    return "home";
  }

  function matchNavGroupForItem(li, group) {
    var directLink = null;
    for (var i = 0; i < li.children.length; i += 1) {
      if (li.children[i].tagName === "A") {
        directLink = li.children[i];
        break;
      }
    }
    if (!directLink) return false;

    var label = (directLink.textContent || "").trim().toLowerCase();
    var href = (directLink.getAttribute("href") || "").toLowerCase();

    if (group === "home") {
      return label === "home" || (href !== "" && href.slice(-1) === "/" && href.indexOf("#") === -1);
    }
    if (group === "governance") {
      return label.indexOf("governance") !== -1 || href.indexOf("#governance") !== -1;
    }
    if (group === "transparency") {
      return (
        label.indexOf("transparency") !== -1 ||
        href.indexOf("transparency-seal") !== -1 ||
        href.indexOf("#seal") !== -1
      );
    }
    if (group === "procurement") {
      return (
        label.indexOf("procurement") !== -1 ||
        href.indexOf("bids-and-awards-committee") !== -1 ||
        href.indexOf("#bac") !== -1
      );
    }
    if (group === "services") {
      return (
        label.indexOf("services") !== -1 ||
        href.indexOf("#services") !== -1 ||
        href.indexOf("business-permit") !== -1 ||
        href.indexOf("citizens-charter") !== -1
      );
    }
    if (group === "more" || group === "contact") {
      return (
        label === "more" ||
        label.indexOf("more") === 0 ||
        label.indexOf("contact") !== -1 ||
        href.indexOf("contact-us") !== -1 ||
        href.indexOf("#contact") !== -1
      );
    }
    return false;
  }

  function syncWordPressNavActive(overrideHash) {
    var mainNav = document.getElementById("main-nav");
    if (!mainNav) return;

    var activeHash =
      typeof overrideHash === "string" ? overrideHash : window.location.hash;
    var group = getTargetNavGroup(window.location.pathname, activeHash);

    var allItems = mainNav.querySelectorAll("li");
    for (var i = 0; i < allItems.length; i += 1) {
      allItems[i].classList.remove("is-wp-active", "current-menu-item");
    }

    var allLinks = mainNav.querySelectorAll("a[aria-current]");
    for (var j = 0; j < allLinks.length; j += 1) {
      allLinks[j].removeAttribute("aria-current");
    }

    var topItems = mainNav.querySelectorAll(
      ".top-bar-left > ul > li, .top-bar-right > ul > li"
    );
    for (var k = 0; k < topItems.length; k += 1) {
      var li = topItems[k];
      if (
        li.classList.contains("name") ||
        li.classList.contains("search") ||
        (typeof li.querySelector === "function" && li.querySelector("#accessibility-button"))
      ) {
        continue;
      }

      if (matchNavGroupForItem(li, group)) {
        li.classList.add("is-wp-active");
        for (var c = 0; c < li.children.length; c += 1) {
          if (li.children[c].tagName === "A") {
            li.children[c].setAttribute("aria-current", "page");
            break;
          }
        }
        break;
      }
    }
  }

  function initWordPressNavSync() {
    var mainNav = document.getElementById("main-nav");
    if (!mainNav) return;

    syncWordPressNavActive();
    window.addEventListener("hashchange", function () {
      syncWordPressNavActive();
    });

    mainNav.addEventListener("click", function (e) {
      var link = e.target && typeof e.target.closest === "function" ? e.target.closest("a") : null;
      if (!link) return;

      var href = (link.getAttribute("href") || "").trim();
      var hashIdx = href.indexOf("#");

      // Prevent dropdown parent triggers (href="#") from resetting location.hash to "#"
      // which would otherwise trigger hashchange and jump the SPA back to Home.
      if (href === "#" || (hashIdx !== -1 && href.slice(hashIdx) === "#")) {
        e.preventDefault();
        return;
      }

      // Close open Foundation dropdown submenus after choosing a submenu option
      var openSubmenus = mainNav.querySelectorAll(".is-dropdown-submenu.js-dropdown-active, ul.submenu.js-dropdown-active");
      for (var s = 0; s < openSubmenus.length; s += 1) {
        openSubmenus[s].classList.remove("js-dropdown-active");
        if (openSubmenus[s].parentElement) {
          openSubmenus[s].parentElement.classList.remove("is-active");
        }
      }

      if (hashIdx === -1) return;

      var targetHash = href.slice(hashIdx);

      if (targetHash === "#services") {
        var homeView = document.querySelector('[data-v="home"]');
        var servicesEl = document.getElementById("services");
        if (homeView && servicesEl) {
          e.preventDefault();
          if (window.location.hash !== "#services") {
            window.location.hash = "#services";
          } else {
            servicesEl.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      }

      window.requestAnimationFrame(function () {
        syncWordPressNavActive(targetHash);
      });
    });
  }

  function initDarkModeSync() {
    var THEME_KEY = "iloilo_theme_v1";

    function readSavedTheme() {
      try {
        return window.localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
      } catch (_err) {
        return "light";
      }
    }

    function writeSavedTheme(mode) {
      try {
        window.localStorage.setItem(THEME_KEY, mode);
      } catch (_err) {
        /* ignore storage errors */
      }
    }

    function syncGwtHighContrastGuard() {
      if (!document.body) return;
      var hasGwtContrast = document.body.classList.contains("contrast");
      document.documentElement.classList.toggle("gwt-hc-active", hasGwtContrast);
    }

    function applyDarkMode(enabled) {
      if (enabled) {
        document.documentElement.setAttribute("data-iloilo-theme", "dark");
      } else {
        document.documentElement.removeAttribute("data-iloilo-theme");
      }
      if (document.body) {
        document.body.classList.toggle("iloilo-dark-mode", enabled);
      }
      var btn = document.getElementById("iloilo-dark-mode-toggle");
      if (btn) {
        btn.setAttribute("aria-pressed", enabled ? "true" : "false");
        btn.setAttribute("title", enabled ? "Switch to Daylight Mode" : "Switch to Dark Mode");
        btn.setAttribute("aria-label", enabled ? "Switch to Daylight Mode" : "Switch to Dark Mode");
        var txt = btn.querySelector(".iloilo-theme-label");
        var ico = btn.querySelector(".iloilo-theme-icon");
        if (txt) txt.textContent = enabled ? "Daylight" : "Dark";
        if (ico) ico.textContent = enabled ? "\u2600" : "\u263E";
      }
      syncGwtHighContrastGuard();
    }

    function injectDarkModeButton() {
      if (document.getElementById("iloilo-dark-mode-toggle")) return;
      var rightList = document.querySelector("#main-nav .top-bar-right > ul");
      if (!rightList) return;

      var li = document.createElement("li");
      li.className = "iloilo-theme-item";

      var btn = document.createElement("button");
      btn.type = "button";
      btn.id = "iloilo-dark-mode-toggle";
      btn.className = "iloilo-theme-btn";
      btn.setAttribute("aria-pressed", "false");

      var ico = document.createElement("span");
      ico.className = "iloilo-theme-icon";
      ico.setAttribute("aria-hidden", "true");
      ico.textContent = "\u263E";

      var lbl = document.createElement("span");
      lbl.className = "iloilo-theme-label";
      lbl.textContent = "Dark";

      btn.appendChild(ico);
      btn.appendChild(lbl);
      li.appendChild(btn);

      var a11yLi = rightList.querySelector("li:has(#accessibility-button)");
      if (a11yLi && a11yLi.parentNode === rightList) {
        rightList.insertBefore(li, a11yLi);
      } else {
        rightList.appendChild(li);
      }

      btn.addEventListener("click", function () {
        var nextDark = document.documentElement.getAttribute("data-iloilo-theme") !== "dark";
        writeSavedTheme(nextDark ? "dark" : "light");
        applyDarkMode(nextDark);
      });
    }

    injectDarkModeButton();
    applyDarkMode(readSavedTheme() === "dark");

    if (typeof window.MutationObserver === "function" && document.body) {
      var observer = new window.MutationObserver(function () {
        syncGwtHighContrastGuard();
      });
      observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    }
  }

  function initTransparencySectionTabs() {
    var layout = document.querySelector(".wp-transparency-layout");
    if (!layout) return;

    var buttons = layout.querySelectorAll(".wp-dict-nav-link[data-ts-panel]");
    var panels = layout.querySelectorAll(".wp-transparency-main > [data-ts-panel]");
    if (!buttons.length || !panels.length) return;

    function activatePanel(targetKey) {
      for (var i = 0; i < buttons.length; i += 1) {
        var btn = buttons[i];
        var isMatch = btn.getAttribute("data-ts-panel") === targetKey;
        btn.classList.toggle("is-active", isMatch);
        if (isMatch) {
          btn.setAttribute("aria-current", "page");
        } else {
          btn.removeAttribute("aria-current");
        }
      }

      for (var j = 0; j < panels.length; j += 1) {
        var panel = panels[j];
        var show = panel.getAttribute("data-ts-panel") === targetKey;
        if (show) {
          panel.removeAttribute("hidden");
        } else {
          panel.setAttribute("hidden", "");
        }
      }
    }

    for (var k = 0; k < buttons.length; k += 1) {
      buttons[k].addEventListener("click", function () {
        var key = this.getAttribute("data-ts-panel") || "seal";
        activatePanel(key);
      });
    }
  }

  function enhanceParentGwtA11y() {
    var menuBtn = document.querySelector(".title-bar-right button.menu-icon, button.menu-icon[data-open]");
    if (menuBtn && !menuBtn.getAttribute("aria-label")) {
      menuBtn.setAttribute("aria-label", "Open navigation menu");
    }

    var backToTop = document.getElementById("back-to-top");
    if (backToTop && !backToTop.getAttribute("aria-label")) {
      backToTop.setAttribute("aria-label", "Back to top");
    }

    var gwtFooterFrame = document.getElementById("footer-gwt-frame");
    if (gwtFooterFrame && !gwtFooterFrame.getAttribute("title")) {
      gwtFooterFrame.setAttribute("title", "Official Government Website Template Footer");
    }

    var offCanvas = document.getElementById("offCanvasRight");
    if (offCanvas) {
      var syncInert = function () {
        if (offCanvas.getAttribute("aria-hidden") === "true") {
          offCanvas.setAttribute("inert", "");
        } else {
          offCanvas.removeAttribute("inert");
        }
      };
      syncInert();
      if (typeof window.MutationObserver === "function") {
        var obs = new window.MutationObserver(syncInert);
        obs.observe(offCanvas, { attributes: true, attributeFilter: ["aria-hidden"] });
      }
    }
  }

  function boot() {
    enhanceAccessibilityControls();
    enhanceParentGwtA11y();
    initDarkModeSync();
    initTransparencySectionTabs();
    hideEmptyAuxiliaryHeadings();
    initStickyNavState();
    initWordPressNavSync();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
