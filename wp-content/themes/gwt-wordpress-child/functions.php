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
 * Load Iloilo City REST API endpoints stub.
 */
require_once get_stylesheet_directory() . '/inc/rest-api.php';
