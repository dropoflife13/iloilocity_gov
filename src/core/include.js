/**
 * Lightweight HTML partial loader for [data-component] placeholders.
 * Validates strict relative paths under components/ and unwraps <template>
 * fragments via replaceWith() so zero wrapper elements remain in the DOM.
 */

const VALID_COMPONENT_PATH = /^components\/[a-z0-9-]+\.html$/;

/**
 * Fetch and mount all [data-component] HTML partials under root in parallel.
 * @param {ParentNode} [root=document]
 * @returns {Promise<{ loaded: number, failed: number }>}
 */
export async function loadComponents(root = document) {
  if (!root || typeof root.querySelectorAll !== "function") {
    return { loaded: 0, failed: 0 };
  }

  const slots = Array.from(root.querySelectorAll("[data-component]"));
  if (!slots.length) {
    return { loaded: 0, failed: 0 };
  }

  const results = await Promise.all(
    slots.map(async (slot) => {
      const path = String(slot.getAttribute("data-component") || "").trim();
      if (!VALID_COMPONENT_PATH.test(path)) {
        console.error(`[include] Rejected invalid component path: "${path}"`);
        return false;
      }

      try {
        const res = await fetch(path);
        if (!res.ok) {
          throw new Error(`HTTP ${res.status} ${res.statusText || ""}`.trim());
        }
        const html = await res.text();
        const template = document.createElement("template");
        template.innerHTML = html;
        slot.replaceWith(template.content);
        return true;
      } catch (err) {
        console.error(`[include] Failed to load component "${path}":`, err);
        return false;
      }
    })
  );

  const loaded = results.filter(Boolean).length;
  return { loaded, failed: results.length - loaded };
}
