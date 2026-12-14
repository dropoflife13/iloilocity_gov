<?php
/**
 * Iloilo City Government (GWT Child) functions and definitions.
 *
 * Enqueues parent GWT-WordPress 27.0.0 stylesheets first and layers
 * modular child overrides with filemtime() cache-busting versioning.
 * Never dequeues or disables mandatory DICT GOVPH / accessibility assets.
 *
 * @package gwt-wordpress-child
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Resolve cache-busted asset version using filemtime() with theme version fallback.
 *
 * @param string $relative_path Path relative to the child theme directory.
 * @return string|int
 */
function iloilocity_asset_version( $relative_path ) {
	$full_path = get_stylesheet_directory() . '/' . ltrim( $relative_path, '/' );
	if ( file_exists( $full_path ) ) {
		return (string) filemtime( $full_path );
	}
	$theme = wp_get_theme();
	return $theme->get( 'Version' ) ? $theme->get( 'Version' ) : '1.0.0';
}

/**
 * Enqueue parent GWT styles (if not already loaded) followed by child overrides.
 *
 * Parent gwt_wp_scripts() runs at priority 10 and registers:
 * - gwt_wp-foundation (foundation/css/foundation.min.css)
 * - gwt_wp-fontawesome
 * - genericons
 * - gwt_wp-style (theme.css)
 * - gwt_wp-user-style (get_stylesheet_uri())
 *
 * Running at priority 20 guarantees parent styles load before child overrides
 * while preserving GWT's dynamic accessibility stylesheets (a11y-contrast.css,
 * a11y-desaturate.css, a11y-fontsize.css).
 */
function iloilocity_enqueue_child_assets() {
	$parent_theme   = wp_get_theme( get_template() );
	$parent_version = $parent_theme->get( 'Version' ) ? $parent_theme->get( 'Version' ) : '27.0.0';

	if ( ! wp_style_is( 'gwt_wp-parent-style', 'enqueued' ) ) {
		wp_enqueue_style(
			'gwt_wp-parent-style',
			get_template_directory_uri() . '/style.css',
			array( 'gwt_wp-foundation', 'gwt_wp-style' ),
			$parent_version
		);
	}

	$header_rel = 'assets/css/overrides-header.css';
	wp_enqueue_style(
		'iloilocity-overrides-header',
		get_stylesheet_directory_uri() . '/' . $header_rel,
		array( 'gwt_wp-style', 'gwt_wp-user-style', 'gwt_wp-parent-style' ),
		iloilocity_asset_version( $header_rel )
	);

	$layout_rel = 'assets/css/overrides-layout.css';
	wp_enqueue_style(
		'iloilocity-overrides-layout',
		get_stylesheet_directory_uri() . '/' . $layout_rel,
		array( 'iloilocity-overrides-header' ),
		iloilocity_asset_version( $layout_rel )
	);

	$a11y_rel = 'assets/css/overrides-a11y.css';
	wp_enqueue_style(
		'iloilocity-overrides-a11y',
		get_stylesheet_directory_uri() . '/' . $a11y_rel,
		array( 'iloilocity-overrides-layout' ),
		iloilocity_asset_version( $a11y_rel )
	);

	$js_rel = 'assets/js/ui-enhancements.js';
	wp_enqueue_script(
		'iloilocity-ui-enhancements',
		get_stylesheet_directory_uri() . '/' . $js_rel,
		array(),
		iloilocity_asset_version( $js_rel ),
		true
	);
}
add_action( 'wp_enqueue_scripts', 'iloilocity_enqueue_child_assets', 20 );

/**
 * Enqueue the scoped Iloilo City prototype styles and ES6 module script
 * on the front page and mapped interactive portal inner pages.
 */
function iloilocity_enqueue_front_page_prototype() {
	$mapped_pages = array(
		'transparency-seal',
		'contact-us',
		'citizens-charter',
		'business-permit',
		'bids-and-awards-committee',
	);

	if ( ! is_front_page() && ! is_page( $mapped_pages ) ) {
		return;
	}

	wp_enqueue_style(
		'iloilocity-proto-fonts',
		'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
		array(),
		null
	);

	$proto_css_rel = 'assets/css/portal-scoped.css';
	wp_enqueue_style(
		'iloilocity-proto-css',
		get_stylesheet_directory_uri() . '/' . $proto_css_rel,
		array( 'iloilocity-overrides-a11y', 'iloilocity-proto-fonts' ),
		iloilocity_asset_version( $proto_css_rel )
	);

	$proto_js_rel = 'assets/js/portal/main.js';
	wp_enqueue_script(
		'iloilocity-proto-main',
		get_stylesheet_directory_uri() . '/' . $proto_js_rel,
		array(),
		iloilocity_asset_version( $proto_js_rel ),
		true
	);

	$proto_base_url = esc_url_raw( get_stylesheet_directory_uri() . '/assets' );
	wp_add_inline_script(
		'iloilocity-proto-main',
		'window.ILOILO_PROTO_BASE = ' . wp_json_encode( $proto_base_url ) . ';',
		'before'
	);
}
add_action( 'wp_enqueue_scripts', 'iloilocity_enqueue_front_page_prototype', 30 );

/**
 * Output the official Iloilo City seal favicon and early window.ILOILO_PROTO_BASE in <head>.
 */
function iloilocity_output_head_assets() {
	$meta_desc = is_front_page()
		? 'Official website of the City Government of Iloilo. Access citizen services, business permits, Bids and Awards Committee notices, Transparency Seal disclosures, and civic advisories.'
		: wp_strip_all_tags( get_bloginfo( 'description', 'display' ) );
	if ( '' === trim( $meta_desc ) ) {
		$meta_desc = 'Official portal of the City Government of Iloilo, Philippines.';
	}
	echo '<meta name="description" content="' . esc_attr( $meta_desc ) . '">' . "\n";

	$proto_base_url = get_stylesheet_directory_uri() . '/assets';
	echo '<script>window.ILOILO_PROTO_BASE = ' . wp_json_encode( esc_url_raw( $proto_base_url ) ) . ';';
	echo '(function(){var h=(window.location.hash||"").slice(1).split("?")[0].trim().toLowerCase();var hk={"":1,"home":1,"services":1,"officials":1,"news":1,"bantay":1,"hero":1,"bulletin":1,"main":1};if(h&&!hk[h]){document.documentElement.classList.add("is-subpage-boot");}try{if(window.localStorage.getItem("iloilo_theme_v1")==="dark"){document.documentElement.setAttribute("data-iloilo-theme","dark");}}catch(e){}})();';
	echo '</script>' . "\n";
}
add_action( 'wp_head', 'iloilocity_output_head_assets', 2 );

/**
 * Override parent GWT favicon.ico with the official Iloilo City seal favicon.
 */
function iloilocity_get_favicon_url() {
	$ver = iloilocity_asset_version( 'assets/img/favicon.png' );
	return get_stylesheet_directory_uri() . '/assets/img/favicon.png?v=' . rawurlencode( (string) $ver );
}

function iloilocity_filter_site_icon_url( $url ) {
	return iloilocity_get_favicon_url();
}
add_filter( 'get_site_icon_url', 'iloilocity_filter_site_icon_url', 99 );

function iloilocity_output_favicon() {
	$favicon_url = iloilocity_get_favicon_url();
	echo '<link rel="icon" type="image/png" href="' . esc_url( $favicon_url ) . '">' . "\n";
	echo '<link rel="shortcut icon" type="image/png" href="' . esc_url( $favicon_url ) . '">' . "\n";
	echo '<link rel="apple-touch-icon" href="' . esc_url( $favicon_url ) . '">' . "\n";
	echo '<script>(function(){var u=' . wp_json_encode( esc_url_raw( $favicon_url ) ) . ';var old=document.querySelectorAll(\'link[rel*="icon"]\');for(var i=0;i<old.length;i++){if(old[i].parentNode){old[i].parentNode.removeChild(old[i]);}}var l=document.createElement("link");l.rel="icon";l.type="image/png";l.href=u;document.head.appendChild(l);})();</script>' . "\n";
}
add_action( 'wp_head', 'iloilocity_output_favicon', 99 );

/**
 * Output type="module" on the front-page prototype ES6 module entry script
 * while preserving any inline before/after scripts attached by WordPress.
 *
 * @param string $tag    The generated script tag HTML.
 * @param string $handle The registered script handle.
 * @param string $src    The script source URL.
 * @return string
 */
function iloilocity_proto_script_module_type( $tag, $handle, $src ) {
	if ( 'iloilocity-proto-main' !== $handle ) {
		return $tag;
	}
	if ( false !== strpos( $tag, 'type="module"' ) || false !== strpos( $tag, "type='module'" ) ) {
		return $tag;
	}
	return str_replace( ' src=', ' type="module" src=', $tag );
}
add_filter( 'script_loader_tag', 'iloilocity_proto_script_module_type', 10, 3 );

/**
 * Disable XML-RPC, remove users sitemap provider, send hardening HTTP headers,
 * and block unauthenticated `?author=` username enumeration.
 */
add_filter( 'xmlrpc_enabled', '__return_false' );

function iloilocity_disable_users_sitemap( $provider, $name ) {
	if ( 'users' === $name ) {
		return false;
	}
	return $provider;
}
add_filter( 'wp_sitemaps_add_provider', 'iloilocity_disable_users_sitemap', 10, 2 );

function iloilocity_send_security_headers() {
	if ( is_admin() || headers_sent() ) {
		return;
	}
	header( 'X-Content-Type-Options: nosniff' );
	header( 'Referrer-Policy: strict-origin-when-cross-origin' );
	header( 'Permissions-Policy: geolocation=(), microphone=(), camera=()' );
}
add_action( 'send_headers', 'iloilocity_send_security_headers' );

function iloilocity_block_author_enumeration() {
	if ( ! is_admin() && ! is_user_logged_in() && isset( $_GET['author'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
		wp_safe_redirect( home_url( '/' ), 301 );
		exit;
	}
}
add_action( 'template_redirect', 'iloilocity_block_author_enumeration', 1 );

/**
 * Load Iloilo City REST API endpoints, search prioritization, and GWT auto-setup.
 */
require_once get_stylesheet_directory() . '/inc/rest-api.php';
require_once get_stylesheet_directory() . '/inc/search.php';
require_once get_stylesheet_directory() . '/inc/auto-setup.php';
