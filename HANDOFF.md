# Iloilo City Government WordPress Child Theme Handoff Guide

## 1. Architecture & DICT GWT 27.0.0 Compliance
- **Parent theme:** `gwt-wordpress-27.0.0` (untouched). Never edit files inside `wp-content/themes/gwt-wordpress-27.0.0/`.
- **Child theme:** `wp-content/themes/gwt-wordpress-child/` (all customizations live here).
- **Mandatory GWT elements preserved:** GOVPH bar, white agency masthead with Iloilo City seal and tagline, live Philippine Standard Time (PST) clock, accessibility controls, Transparency Seal, Freedom of Information (`https://www.foi.gov.ph`), and monochrome government footer. `header.php` and `footer.php` are inherited directly from the parent theme.

## 2. Theme Deployment (Production / Staging)
1. Ensure parent theme `gwt-wordpress-27.0.0` is installed in WordPress (`Appearance > Themes`).
2. Upload the packaged archive `dist/gwt-wordpress-child.zip` (~2.61 MB) via `Appearance > Themes > Add New > Upload Theme`, or download the latest `gwt-wordpress-child.zip` artifact built from `main` in GitHub Actions.
3. Activate **Iloilo City Government (GWT Child)**.
4. On activation, `inc/auto-setup.php` idempotently seeds:
   - Default `govph_options` (Iloilo City seal, agency name, tagline, white masthead).
   - Starter pages (`transparency-seal`, `contact-us`, `citizens-charter`, `business-permit`, `bids-and-awards-committee`) if missing.
   - Primary navigation menu (`Iloilo City Main Menu`) assigned to `topbar_left`.

## 3. Custom Read-Only REST API Endpoints (`inc/rest-api.php`)
All custom endpoints are strictly read-only (`GET`). Parent GWT's `restx_logged_out` guard remains active for core WordPress endpoints (including `/wp-json/wp/v2/users`) and all non-`GET` methods.

| Endpoint | Method | Caching / Headers | Behavior |
| --- | --- | --- | --- |
| `/wp-json/iloilocity/v1/advisory?lang=en\|hil` | `GET` | WordPress Transient (`5 min` TTL, auto-invalidated on `save_post`, `deleted_post`, `transition_post_status`) | Returns sanitized civic advisory JSON in English (`en`) or Hiligaynon (`hil`). |
| `/wp-json/iloilocity/v1/health` | `GET` | `Cache-Control: no-store` | Returns minimal status JSON (`status`, `theme`, `timestamp` in `Asia/Manila`). Exposes no versions, paths, or DB details. |

- **Rate limiting:** Unauthenticated requests to `/wp-json/iloilocity/v1/*` are limited to `60` requests per `60` seconds per client IP (`REMOTE_ADDR` hashed via `wp_hash()`). Exceeding the limit returns HTTP `429` (`rate_limited`) with a `Retry-After` header. Logged-in WordPress Admin sessions and normal frontend page loads are unaffected.

## 4. Frontend Search & Security Posture
- **Search scoping (`inc/search.php`):** Public frontend searches (`/?s=`) are restricted via `pre_get_posts` to `post_status => 'publish'` and `post_type => array( 'page', 'post' )`, excluding media `attachment` pages, drafts, and internal post types.
- **Security checks verified:**
  - `/wp-json/wp/v2/users` returns HTTP `401` (`restx_logged_out`) while logged out.
  - Public self-registration (`/wp-login.php?action=register`) is disabled.
  - Zero frontend file upload handlers, zero direct `$wpdb` queries, and zero hardcoded secrets in tracked source.
  - All dynamic template outputs use `esc_url()`, `esc_attr()`, `esc_html()`, or `wp_json_encode()`.
  - XML-RPC is disabled via `xmlrpc_enabled`, the WordPress `users` XML sitemap (`/wp-sitemap-users-1.xml`) is disabled, frontend security headers (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) are sent via `send_headers`, and unauthenticated `?author=` enumeration redirects to the home page.
  - **Server deployment reminder (DASMO ICT):** Delete `/readme.html` on staging/production servers after WordPress installation or core updates, set `expose_php = Off` to hide `X-Powered-By`, and deny direct HTTP access to `/wp-config.php` and `/xmlrpc.php` at the web server (Nginx/Apache) layer.
  - **Parent GWT / DICT third-party notes:** Chrome DevTools `inspector-issues` logs third-party cookie notices from DICT's `gwhs.i.gov.ph` PST clock and GOVPH footer iframe, and parent Foundation drilldown submenus use `#` parent triggers; both originate in untouched parent `gwt-wordpress-27.0.0` / DICT assets.

## 5. Local Development & Rebuild Workflow
- Keep `main` clean and handoff-ready; develop enhancements on feature branches (e.g., `feat/future-improvements`).
- LocalWP links directly to `wp-content/themes/gwt-wordpress-child` via a Windows directory junction (`mklink /J`).
- To rebuild the standby archive locally (excluding GWT's runtime `inc/vendors/` cache):
  ```powershell
  if (Test-Path '.\wp-content\themes\gwt-wordpress-child\inc\vendors') {
    Remove-Item -LiteralPath '.\wp-content\themes\gwt-wordpress-child\inc\vendors' -Recurse -Force
  }
  New-Item -ItemType Directory -Force -Path .\dist | Out-Null
  Compress-Archive -Path '.\wp-content\themes\gwt-wordpress-child' -DestinationPath '.\dist\gwt-wordpress-child.zip' -Force
  ```
