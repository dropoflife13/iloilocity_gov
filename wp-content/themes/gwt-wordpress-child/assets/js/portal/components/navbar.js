export function initNavbar(onBeforeOpen) {
  const nav = document.getElementById("nav");
  const burgerBtn = document.getElementById("burger-btn");
  const mobDrawer = document.getElementById("mob-drawer") || document.querySelector(".mob-drawer");
  let hoverOpenAt = 0;

  function closeDesktopMenus(focusTrigger = false) {
    if (!nav) return;
    nav.querySelectorAll(".nav-item.open, .item.open").forEach((item) => {
      item.classList.remove("open");
      const trig = item.querySelector("button");
      if (trig) {
        trig.setAttribute("aria-expanded", "false");
        if (focusTrigger && item.contains(document.activeElement)) {
          trig.focus();
        }
      }
    });
  }

  function openDesktopItem(targetItem) {
    if (!nav || !targetItem) return;
    nav.querySelectorAll(".nav-item.open, .item.open").forEach((other) => {
      if (other !== targetItem) {
        other.classList.remove("open");
        const otherTrig = other.querySelector("button");
        if (otherTrig) otherTrig.setAttribute("aria-expanded", "false");
      }
    });
    targetItem.classList.add("open");
    const trig = targetItem.querySelector(":scope > button");
    if (trig) trig.setAttribute("aria-expanded", "true");
  }

  function getDrawerFocusables() {
    if (!burgerBtn || !mobDrawer || mobDrawer.hidden) return [];
    const inside = Array.from(
      mobDrawer.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => !el.closest("[hidden]"));
    return [burgerBtn, ...inside];
  }

  function setDrawerOpen(open, returnFocus = false) {
    if (!burgerBtn || !mobDrawer) return;
    const wasInside = !open && mobDrawer.contains(document.activeElement);
    mobDrawer.hidden = !open;
    mobDrawer.classList.toggle("open", open);
    burgerBtn.setAttribute("aria-expanded", open ? "true" : "false");
    if (!open && (returnFocus || wasInside)) {
      burgerBtn.focus();
    }
  }

  if (nav) {
    nav.querySelectorAll(".nav-item.has-menu, .item").forEach((item) => {
      const trigger = item.querySelector(":scope > button");
      const menu = item.querySelector(":scope > .menu, :scope > .dropdown");
      if (!trigger || !menu) return;

      item.addEventListener("mouseenter", () => {
        if (window.innerWidth <= 980) return;
        hoverOpenAt = Date.now();
        if (typeof onBeforeOpen === "function") onBeforeOpen();
        openDesktopItem(item);
      });

      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = item.classList.contains("open");
        if (typeof onBeforeOpen === "function") onBeforeOpen();
        if (isOpen && Date.now() - hoverOpenAt >= 300) {
          closeDesktopMenus(false);
        } else {
          openDesktopItem(item);
        }
      });

      trigger.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          openDesktopItem(item);
          const firstLink = menu.querySelector("a");
          if (firstLink) firstLink.focus();
        }
      });

      menu.addEventListener("keydown", (e) => {
        const links = Array.from(menu.querySelectorAll("a"));
        const idx = links.indexOf(document.activeElement);
        if (e.key === "ArrowDown") {
          e.preventDefault();
          const next = links[(idx + 1) % links.length];
          if (next) next.focus();
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          const prev = links[(idx - 1 + links.length) % links.length];
          if (prev) prev.focus();
        }
      });

      menu.addEventListener("click", (e) => {
        if (e.target.closest("a")) {
          closeDesktopMenus(false);
          if (document.activeElement && menu.contains(document.activeElement)) {
            document.activeElement.blur();
          }
        }
      });
    });

    nav.addEventListener("mouseleave", () => {
      if (window.innerWidth <= 980) return;
      closeDesktopMenus(false);
    });
  }

  if (burgerBtn && mobDrawer) {
    burgerBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (typeof onBeforeOpen === "function") onBeforeOpen();
      setDrawerOpen(mobDrawer.hidden, false);
    });

    mobDrawer.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        setDrawerOpen(false, false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 980 && !mobDrawer.hidden) {
        setDrawerOpen(false, false);
      }
    });
  }

  document.addEventListener("click", (e) => {
    if (nav && !e.target.closest("#nav")) {
      closeDesktopMenus(false);
    }
    if (
      mobDrawer &&
      !mobDrawer.hidden &&
      !mobDrawer.contains(e.target) &&
      (!burgerBtn || !burgerBtn.contains(e.target))
    ) {
      setDrawerOpen(false, false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Tab" && mobDrawer && !mobDrawer.hidden) {
      const focusables = getDrawerFocusables();
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      const insideDrawerOrToggle =
        active === burgerBtn || mobDrawer.contains(active);

      if (e.shiftKey) {
        if (!insideDrawerOrToggle || active === first) {
          e.preventDefault();
          last.focus();
        }
      } else if (!insideDrawerOrToggle || active === last) {
        e.preventDefault();
        first.focus();
      }
      return;
    }

    if (e.key !== "Escape") return;
    if (mobDrawer && !mobDrawer.hidden) {
      setDrawerOpen(false, true);
    }
    closeDesktopMenus(true);
  });

  function updateActiveNav(routeKey) {
    if (!nav) return;
    nav.querySelectorAll(".nav-item, .item").forEach((item) => {
      item.classList.remove("on", "active", "is-active");
    });
    nav.querySelectorAll("a[href]").forEach((a) => {
      a.removeAttribute("aria-current");
    });

    let lookupKey = routeKey || "home";
    if (
      lookupKey === "officials" ||
      lookupKey === "news" ||
      lookupKey === "bantay" ||
      lookupKey === "services"
    ) {
      lookupKey = "home";
    } else if (lookupKey === "official") {
      lookupKey = "governance";
    }

    const match = nav.querySelector('a[href="#' + lookupKey + '"]');
    if (match) {
      match.setAttribute("aria-current", "page");
      const parentItem = match.closest(".nav-item, .item");
      if (parentItem) {
        parentItem.classList.add("on", "active", "is-active");
      }
    }
  }

  return {
    closeAll() {
      closeDesktopMenus(false);
      setDrawerOpen(false, false);
    },
    updateActiveNav
  };
}
