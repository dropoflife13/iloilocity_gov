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
      label: "Contrast",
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
    if (hashKey === "bac" || hashKey === "ppp" || hashKey === "lgsf" || hashKey === "seal") {
      return "transparency";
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

    if (path.indexOf("/bids-and-awards-committee") !== -1 || path.indexOf("/transparency-seal") !== -1) {
      return "transparency";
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

  function boot() {
    enhanceAccessibilityControls();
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
