# Iloilo City Government WordPress Child Theme Deployment Guide

This repository contains the DICT-compliant child theme `wp-content/themes/gwt-wordpress-child/` built on top of the official Government Website Template (`gwt-wordpress-27.0.0`) parent theme.

## 1. Local Testing with LocalWP

1. Install and open **LocalWP**, then create a new WordPress site running **PHP 8.1+** and Apache or Nginx.
2. Open the site's file directory (`app/public/wp-content/themes/`).
3. Copy or extract the official parent theme folder `gwt-wordpress-27.0.0/` into `wp-content/themes/`.
4. Copy `wp-content/themes/gwt-wordpress-child/` from this repository into `wp-content/themes/` (or install `gwt-wordpress-child.zip` through WP Admin).
5. Start the site in LocalWP, sign in to `/wp-admin`, and navigate to **Appearance → Themes**.
6. Activate **Iloilo City Government (GWT Child)** (keep **gwt-wordpress-27.0.0** installed as the parent theme; do not activate the parent directly).
7. Verify locally across desktop (`1366×768`) and mobile (`375px`):
   - Top GOVPH bar, City Seal, and Philippine Standard Time clock fit cleanly with zero clipping or horizontal overflow.
   - Accessibility menu opens without overlapping the PST clock and closes on `Escape` or outside click.
   - REST starter endpoint `/wp-json/iloilocity/v1/advisory` returns JSON cleanly.

## 2. Production Installation (`gwt-wordpress-27.0.0.zip` + `gwt-wordpress-child.zip`)

1. Sign in to the live WordPress dashboard at `https://iloilocity.gov.ph/wp-admin/`.
2. Go to **Appearance → Themes → Add New → Upload Theme**.
3. Upload **`gwt-wordpress-27.0.0.zip`** first and click **Install Now** (do **not** activate if you are activating the child theme immediately afterward; parent theme simply needs to be installed).
4. Return to **Appearance → Themes → Add New → Upload Theme**, upload **`gwt-wordpress-child.zip`** (from a release build or the GitHub Actions `gwt-wordpress-child` artifact), and click **Install Now**.
5. Click **Activate** on **Iloilo City Government (GWT Child)**.
6. Clear any page cache / CDN cache (e.g., WP Super Cache, W3 Total Cache, or Cloudflare) and verify the live pages.

## 3. Mandatory Manual WP Admin Content Fixes

Database-stored menu items, widgets, slider entries, and page content cannot be modified safely from theme code alone. Complete these steps in `/wp-admin` after activating the child theme:

1. **Fix the `"Committeee"` Menu Typo:**
   - Go to **Appearance → Menus**.
   - Select the active primary/navigation menu containing the Sangguniang Panlungsod committee links.
   - Locate any item labeled with `"Committeee"` (triple `e`) and update the **Navigation Label** to **`Committee`**, then click **Save Menu**.
2. **Update the Contact Us `tel:` Link:**
   - Go to **Pages → Contact Us** (and check header/footer widgets under **Appearance → Widgets** if applicable).
   - Update the City Hall trunkline link target to `tel:+63333331111` with visible text `(033) 333-1111`, then click **Update**.
3. **Remove Empty Slider Slots:**
   - Open your homepage banner/slider configuration (**Appearance → Customize → GWT Options / Banner** or the active slider plugin such as MetaSlider / Orbit / Smart Slider).
   - Delete or unpublish any blank or placeholder slide entries that create vertical white gaps, and ensure remaining banner images load with crisp `16:9` / `16:7` framing.
4. **Add Missing Image `alt` Text:**
   - Go to **Media → Library** and inspect homepage, header seal, slider, and official portrait images.
   - Fill in descriptive **Alternative Text** (`alt`) on every informative image (e.g., `"Official Seal of the City Government of Iloilo"`, `"Iloilo City Hall at Plaza Libertad"`, and official portrait names) so screen readers announce meaningful descriptions.

## 4. Automated CI/CD (GitHub Actions)

The workflow `.github/workflows/wp-child-theme-ci.yml` runs on pushes and pull requests to `main` and `dev`:
- Runs `php -l` syntax checks on all PHP files in `wp-content/themes/gwt-wordpress-child/`.
- Builds and uploads an installable `gwt-wordpress-child.zip` artifact containing a top-level `gwt-wordpress-child/` directory.
- To enable automatic deployment to production on pushes to `main`, uncomment the `deploy-sftp` job in `.github/workflows/wp-child-theme-ci.yml` and configure these GitHub repository secrets:
  - `WP_SFTP_HOST`
  - `WP_SFTP_USER`
  - `WP_SFTP_KEY`
  - `WP_THEME_PATH`

## 5. DICT-GWHS v3.1 Approved Plugins Policy

**Strict Allowlist Rule:** **ONLY** plugins listed on the **DICT Government Web Hosting Service (GWHS) v3.1** approved plugin allowlist may be installed on staging or production WordPress environments.

### Recommended Approved Plugins (GWHS v3.1 Allowlist)
- **News Tickers & Content:** Ditty
- **Structured Fields & Tables:** ACF (Advanced Custom Fields), TablePress
- **Documents & Downloads:** Embed PDF Viewer, Simple Download Monitor
- **Maps & Location:** WP Go Maps
- **Performance & SEO:** WP Super Cache, Yoast SEO
- **Security & Authentication:** Wordfence, Two Factor Authentication
- **Backups:** UpdraftPlus

### Flagged Plugins to Avoid (Do Not Install)
- Bulletproof Security
- Page Builder by SiteOrigin
- Tabs Responsive
