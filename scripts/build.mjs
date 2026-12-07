/**
 * Zero-dependency static production builder for the Iloilo City Government portal.
 * Usage: node scripts/build.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");

const CSS_ORDER = [
  "styles/tokens.css",
  "styles/layout.css",
  "styles/home.css",
  "styles/pages.css"
];

const STATIC_DIRS = ["assets", "src"];
const STATIC_ROOT_FILES = ["robots.txt", "sitemap.xml", "_headers"];
const VALID_COMPONENT = /^components\/[a-z0-9-]+\.html$/;

/**
 * Minify CSS while preserving quoted string literals (including SVG data URIs).
 * @param {string} css
 * @returns {string}
 */
function minifyCss(css) {
  let out = "";
  let i = 0;
  let buf = "";

  const flushSegment = (seg) => {
    if (!seg) return;
    let s = seg
      .replace(/\s+/g, " ")
      .replace(/\s*([{};,])\s*/g, "$1")
      .replace(/:\s+/g, ":")
      .replace(/;}/g, "}");
    out += s;
  };

  while (i < css.length) {
    const ch = css[i];
    const next = css[i + 1];

    if (ch === "/" && next === "*") {
      flushSegment(buf);
      buf = "";
      const end = css.indexOf("*/", i + 2);
      if (end === -1) break;
      i = end + 2;
      continue;
    }

    if (ch === '"' || ch === "'") {
      flushSegment(buf);
      buf = "";
      const quote = ch;
      let j = i + 1;
      while (j < css.length) {
        if (css[j] === "\\") {
          j += 2;
          continue;
        }
        if (css[j] === quote) {
          j += 1;
          break;
        }
        j += 1;
      }
      out += css.slice(i, j);
      i = j;
      continue;
    }

    buf += ch;
    i += 1;
  }

  flushSegment(buf);
  return out.trim();
}

function countBracesOutsideStrings(css) {
  let open = 0;
  let close = 0;
  let i = 0;

  while (i < css.length) {
    const ch = css[i];
    if (ch === "/" && css[i + 1] === "*") {
      const end = css.indexOf("*/", i + 2);
      if (end === -1) break;
      i = end + 2;
      continue;
    }
    if (ch === '"' || ch === "'") {
      const quote = ch;
      i += 1;
      while (i < css.length) {
        if (css[i] === "\\") {
          i += 2;
          continue;
        }
        if (css[i] === quote) {
          i += 1;
          break;
        }
        i += 1;
      }
      continue;
    }
    if (ch === "{") open += 1;
    else if (ch === "}") close += 1;
    i += 1;
  }

  return { open, close };
}

function countFiles(dirPath) {
  let total = 0;
  let bytes = 0;
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      const sub = countFiles(full);
      total += sub.total;
      bytes += sub.bytes;
    } else if (entry.isFile()) {
      total += 1;
      bytes += fs.statSync(full).size;
    }
  }
  return { total, bytes };
}

function build() {
  const indexSrcPath = path.join(ROOT, "index.html");
  if (!fs.existsSync(indexSrcPath)) {
    throw new Error("Missing index.html at workspace root");
  }

  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(path.join(DIST, "styles"), { recursive: true });

  /* 1. Inline HTML partials and replace stylesheet links in dist/index.html */
  let html = fs.readFileSync(indexSrcPath, "utf8");
  let inlinedCount = 0;

  html = html.replace(
    /<div\s+data-component="([^"]+)"\s*>\s*<\/div>/gi,
    (_match, relPath) => {
      if (!VALID_COMPONENT.test(relPath)) {
        throw new Error(`Unsafe or invalid data-component path: ${relPath}`);
      }
      const partialPath = path.join(ROOT, relPath);
      if (!fs.existsSync(partialPath)) {
        throw new Error(`Missing component partial: ${relPath}`);
      }
      inlinedCount += 1;
      return fs.readFileSync(partialPath, "utf8").trim();
    }
  );

  if (/data-component=/i.test(html)) {
    throw new Error("Unresolved data-component attribute remains in dist/index.html");
  }

  let cssLinksReplaced = 0;
  let insertedBundleLink = false;
  for (const cssRel of CSS_ORDER) {
    const escaped = cssRel.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const linkRe = new RegExp(
      `([ \\t]*)<link\\s+rel=["']stylesheet["']\\s+href=["']${escaped}["']\\s*\\/?>\\r?\\n?`,
      "i"
    );
    if (!linkRe.test(html)) {
      throw new Error(`Expected stylesheet link not found in index.html: ${cssRel}`);
    }
    html = html.replace(linkRe, (_m, indent) => {
      cssLinksReplaced += 1;
      if (!insertedBundleLink) {
        insertedBundleLink = true;
        return `${indent}<link rel="stylesheet" href="styles/bundle.min.css">\n`;
      }
      return "";
    });
  }

  const distIndexPath = path.join(DIST, "index.html");
  fs.writeFileSync(distIndexPath, html, "utf8");

  /* 2. Concatenate and minify CSS bundle */
  let rawCssBytes = 0;
  const cssParts = CSS_ORDER.map((cssRel) => {
    const full = path.join(ROOT, cssRel);
    if (!fs.existsSync(full)) {
      throw new Error(`Missing stylesheet: ${cssRel}`);
    }
    const content = fs.readFileSync(full, "utf8");
    rawCssBytes += Buffer.byteLength(content, "utf8");
    return content;
  });

  const bundledCss = minifyCss(cssParts.join("\n"));
  const braces = countBracesOutsideStrings(bundledCss);
  if (braces.open === 0 || braces.open !== braces.close) {
    throw new Error(
      `Unbalanced CSS braces after minification (open=${braces.open}, close=${braces.close})`
    );
  }

  const distCssPath = path.join(DIST, "styles", "bundle.min.css");
  fs.writeFileSync(distCssPath, bundledCss, "utf8");

  /* 3. Copy static assets, ES modules, and SEO/security metadata */
  const copiedDirs = {};
  for (const dirName of STATIC_DIRS) {
    const srcDir = path.join(ROOT, dirName);
    const dstDir = path.join(DIST, dirName);
    if (!fs.existsSync(srcDir)) {
      throw new Error(`Missing required directory: ${dirName}`);
    }
    fs.cpSync(srcDir, dstDir, { recursive: true });
    copiedDirs[dirName] = countFiles(dstDir);
  }

  for (const fileName of STATIC_ROOT_FILES) {
    const srcFile = path.join(ROOT, fileName);
    if (!fs.existsSync(srcFile)) {
      throw new Error(`Missing required root file: ${fileName}`);
    }
    fs.copyFileSync(srcFile, path.join(DIST, fileName));
  }

  const distTotals = countFiles(DIST);
  const minCssBytes = Buffer.byteLength(bundledCss, "utf8");
  const distIndexBytes = fs.statSync(distIndexPath).size;
  const savedPct = (((rawCssBytes - minCssBytes) / rawCssBytes) * 100).toFixed(1);

  console.log("Build completed -> dist/");
  console.log(`- HTML: dist/index.html (${distIndexBytes} bytes, ${inlinedCount} partials inlined, ${cssLinksReplaced} CSS links -> 1 bundle)`);
  console.log(`- CSS:  dist/styles/bundle.min.css (${minCssBytes} bytes from ${rawCssBytes} bytes, -${savedPct}%, ${braces.open}/${braces.close} braces)`);
  console.log(`- Copy: assets/ (${copiedDirs.assets.total} files, ${copiedDirs.assets.bytes} bytes), src/ (${copiedDirs.src.total} files, ${copiedDirs.src.bytes} bytes), meta (${STATIC_ROOT_FILES.length} files)`);
  console.log(`- Total dist/: ${distTotals.total} files, ${distTotals.bytes} bytes`);
}

build();
