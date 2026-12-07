const A11Y_KEY = "iloilo_a11y_v1";

function readA11yPrefs() {
  const fallback = { lg: false, hc: false };
  try {
    const raw = window.localStorage.getItem(A11Y_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return fallback;
    return {
      lg: Boolean(parsed.lg),
      hc: Boolean(parsed.hc)
    };
  } catch (_err) {
    return fallback;
  }
}

function writeA11yPrefs(prefs) {
  try {
    window.localStorage.setItem(
      A11Y_KEY,
      JSON.stringify({ lg: Boolean(prefs.lg), hc: Boolean(prefs.hc) })
    );
  } catch (_err) {
    /* Storage blocked or unavailable: continue with in-memory root classes */
  }
}

function applyA11yClasses(prefs) {
  const root = document.documentElement;
  root.classList.toggle("a11y-lg", Boolean(prefs.lg));
  root.classList.toggle("a11y-hc", Boolean(prefs.hc));
}

/* Apply saved accessibility preferences immediately to minimize FOUC */
applyA11yClasses(readA11yPrefs());

export function initA11y(onBeforeOpen) {
  const a11yBtn = document.getElementById("a11y-btn");
  const a11yPop = document.getElementById("a11y-pop") || document.querySelector(".a11y-pop");
  let prefs = readA11yPrefs();

  function syncA11yButtons() {
    applyA11yClasses(prefs);
    document.querySelectorAll('[data-a11y="lg"]').forEach((b) => {
      b.setAttribute("aria-pressed", prefs.lg ? "true" : "false");
    });
    document.querySelectorAll('[data-a11y="hc"]').forEach((b) => {
      b.setAttribute("aria-pressed", prefs.hc ? "true" : "false");
    });
  }

  function setPopOpen(open, returnFocus = false) {
    if (!a11yPop || !a11yBtn) return;
    a11yPop.hidden = !open;
    a11yBtn.setAttribute("aria-expanded", open ? "true" : "false");
    if (!open && returnFocus) {
      a11yBtn.focus();
    }
  }

  syncA11yButtons();

  if (a11yBtn && a11yPop) {
    a11yBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (typeof onBeforeOpen === "function") onBeforeOpen();
      setPopOpen(a11yPop.hidden, false);
    });

    a11yPop.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        setPopOpen(false, false);
      }
    });
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-a11y]");
    if (btn) {
      const action = btn.getAttribute("data-a11y");
      if (action === "lg") {
        prefs.lg = !prefs.lg;
      } else if (action === "hc") {
        prefs.hc = !prefs.hc;
      } else if (action === "reset") {
        prefs = { lg: false, hc: false };
      }
      writeA11yPrefs(prefs);
      syncA11yButtons();
      return;
    }

    if (a11yPop && !a11yPop.hidden && !e.target.closest(".a11y") && !a11yPop.contains(e.target)) {
      setPopOpen(false, false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && a11yPop && !a11yPop.hidden) {
      setPopOpen(false, true);
    }
  });

  window.addEventListener("storage", (e) => {
    if (e.key === A11Y_KEY) {
      prefs = readA11yPrefs();
      syncA11yButtons();
    }
  });

  return {
    close: (returnFocus = false) => setPopOpen(false, returnFocus)
  };
}
