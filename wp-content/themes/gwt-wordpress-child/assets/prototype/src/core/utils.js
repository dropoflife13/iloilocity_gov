/**
 * Shared sanitization, avatar, and route-query helpers for the Iloilo City portal.
 */

/**
 * Escape untrusted text before interpolating into HTML strings.
 * @param {unknown} str
 * @returns {string}
 */
export function esc(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Allow only safe navigation and contact URLs in rendered href attributes.
 * @param {unknown} url
 * @returns {string}
 */
export function safeUrl(url) {
  const s = String(url == null ? "" : url).trim();
  if (
    s.startsWith("#") ||
    s.startsWith("https://") ||
    s.startsWith("tel:") ||
    s.startsWith("mailto:")
  ) {
    return s;
  }
  return "#home";
}

/**
 * Build a 2-letter editorial monogram from an official's name.
 * @param {string} name
 * @returns {string}
 */
export function initials(name) {
  const clean = String(name || "")
    .replace(/\b(Hon|Atty|Mr|Ms|Mrs|Dr|Sr|Jr)\.?/gi, " ")
    .replace(/\b(II|III|IV)\b/g, " ")
    .replace(/[^A-Za-zÀ-ÿ\s-]/g, " ")
    .trim();
  const parts = clean.split(/\s+/).filter((p) => p.length > 1);
  if (!parts.length) return "IC";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  const first = parts[0].charAt(0);
  const last = parts[parts.length - 1].charAt(0);
  return (first + last).toUpperCase();
}

/**
 * Resolve a relative prototype asset path against window.ILOILO_PROTO_BASE when embedded in WordPress.
 * @param {string} relPath
 * @returns {string}
 */
export function assetUrl(relPath) {
  const s = String(relPath == null ? "" : relPath).trim();
  if (!s) return "";
  if (/^(https?:|data:|\/)/i.test(s)) return s;
  const clean = s.replace(/^\.?\//, "");
  const base =
    typeof window !== "undefined" && typeof window.ILOILO_PROTO_BASE === "string" && window.ILOILO_PROTO_BASE
      ? window.ILOILO_PROTO_BASE.replace(/\/$/, "") + "/"
      : "";
  return base + clean;
}

/**
 * Render a circular portrait avatar when photo exists, or a monogram fallback.
 * @param {string} photo
 * @param {string} altText
 * @param {string} fallbackText
 * @param {string} [tagName="span"]
 * @returns {string}
 */
export function renderAvatar(photo, altText, fallbackText, tagName = "span") {
  const tag = tagName === "div" ? "div" : "span";
  if (photo) {
    return (
      `<${tag} class="monogram monogram--photo">` +
      `<img src="${esc(assetUrl(photo))}" alt="${esc(altText)}" loading="lazy" decoding="async">` +
      `</${tag}>`
    );
  }
  return (
    `<${tag} class="monogram" aria-hidden="true">` +
    esc(initials(fallbackText || altText)) +
    `</${tag}>`
  );
}

/**
 * Extract an initial search/category/slug param from routeParam if present.
 * @param {unknown} param
 * @param {string} key
 * @returns {string}
 */
export function readParam(param, key) {
  if (!param) return "";
  if (typeof param === "object") {
    return typeof param[key] === "string" ? param[key] : "";
  }
  const raw = String(param);
  if (!raw.includes("=")) {
    return key === "q" ? raw : "";
  }
  try {
    const qs = raw.startsWith("?") ? raw.slice(1) : raw;
    const sp = new URLSearchParams(qs);
    return sp.get(key) || "";
  } catch {
    return "";
  }
}
