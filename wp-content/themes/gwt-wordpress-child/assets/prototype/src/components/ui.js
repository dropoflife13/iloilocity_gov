import { esc } from "../core/utils.js";

export const ICONS = {
  pdf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></svg>',
  dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 4v11"/><path d="M7 11l5 5 5-5"/><path d="M5 20h14"/></svg>',
  fold: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 6a2 2 0 012-2h5l2 2h7a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>',
  cv: '<svg class="cv" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 6h14M5 12h14M5 18h9"/></svg>',
  steps: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 18h5v-5h5V8h6"/></svg>',
  srch: '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="9" cy="9" r="6"/><path d="M14 14l4 4"/></svg>',
  bldg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6h6v6"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3l7 3v5c0 5-3.2 8.2-7 10-3.8-1.8-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z"/></svg>',
  trSeal: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 5-3.2 8.2-7 10-3.8-1.8-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg>',
  trLgsf: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M8 17v-4M12 17v-6M16 17v-2"/></svg>',
  trCharter: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12l2 2 4-4M9 17h6"/></svg>',
  trBac: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2"/><path d="M3 12h18"/></svg>',
  trPpp: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18M5 21V7l7-4 7 4v14"/><path d="M9 21v-4h6v4M9 10h1M14 10h1M9 14h1M14 14h1"/></svg>',
  emgAlert: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3.5v5.5c0 4.8-3.4 8-8 9.5-4.6-1.5-8-4.7-8-9.5V6.5L12 3z"/><path d="M12 8.5v4.5M12 16h.01"/></svg>',
  emgFire: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5c1.5 3 4.5 4.8 4.5 8.5 0 2.5-1.5 4-2.5 4.5.5-1.5 0-3-1.5-4-1.5 1.5-2 3-1.5 4.5-1.8-.8-3-2.8-3-5 0-3.2 2.2-5.8 4-8.5z"/><path d="M6.5 13.5a5.5 5.5 0 0011 0c0 4-2.5 7.5-5.5 7.5s-5.5-3.5-5.5-7.5z"/></svg>',
  emgPolice: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 5-3.2 8.2-7 10-3.8-1.8-7-5-7-10V6l7-3z"/><path d="M12 8l1.2 2.4 2.6.4-1.9 1.8.5 2.6L12 14l-2.4 1.2.5-2.6-1.9-1.8 2.6-.4L12 8z"/></svg>',
  emgMed: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/></svg>',
  emgCoast: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="5.5" r="2.2"/><path d="M12 7.7V20M8 11h8M5 14a7 7 0 0014 0"/></svg>',
  emgPhone: '<svg class="emg-phone-ico" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z"/></svg>'
};

export function pgHead(crumb, title, subtitle) {
  return (
    '<div class="pghd"><div class="w">' +
    '<div class="crumb"><a href="#home">Home</a> / ' + esc(crumb) + "</div>" +
    "<h1>" + esc(title) + "</h1>" +
    (subtitle ? "<p>" + esc(subtitle) + "</p>" : "") +
    "</div></div>"
  );
}

export function docRow(label, meta) {
  return (
    '<button type="button" class="dr" style="width:100%;text-align:left;cursor:pointer" data-doc-title="' + esc(label) + '">' +
    '<span class="di">' + ICONS.pdf + "</span>" +
    "<span><b>" + esc(label) + "</b>" + (meta ? "<small>" + esc(meta) + "</small>" : "") + "</span>" +
    '<span class="dd" aria-hidden="true">' + ICONS.dl + "</span>" +
    "</button>"
  );
}

export function accordion(title, bodyHtml, isOpen) {
  return (
    '<details class="ac"' + (isOpen ? " open" : "") + ">" +
    "<summary>" + ICONS.fold + "<span>" + esc(title) + "</span>" + ICONS.cv + "</summary>" +
    '<div class="acb">' + bodyHtml + "</div>" +
    "</details>"
  );
}

export function bindDocNotice(root) {
  const notice = root.querySelector("#doc-notice");
  if (!notice) return;
  root.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-doc-title]");
    if (!btn) return;
    const docTitle = btn.getAttribute("data-doc-title") || "Document";
    notice.hidden = false;
    notice.innerHTML =
      "<strong>" + esc(docTitle) + "</strong> — Official PDF forms and public copies are available through the Iloilo City Hall Records &amp; Information Desk " +
      '(<a class="lk" style="margin-top:0" href="tel:+63333331111">(033) 333-1111</a>) or via <a class="lk" style="margin-top:0" href="#contact">Contact Us</a>.';
  });
}
