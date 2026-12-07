<?php
/**
 * Idempotent GWT Masthead & Primary Menu Auto-Setup for Iloilo City Government.
 *
 * Automatically populates DICT GWT parent options (`govph_options`) and creates/assigns
 * `Iloilo City Main Menu` to `topbar_left` on theme activation or first boot without
 * overwriting any settings an administrator has already customized.
 *
 * @package gwt-wordpress-child
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Seed default GWT masthead options (`govph_options`) if empty or unset.
 */
function iloilocity_seed_govph_options() {
	$existing = get_option( 'govph_options', array() );
	if ( ! is_array( $existing ) ) {
		$existing = array();
	}

	$seal_url = esc_url_raw( get_stylesheet_directory_uri() . '/assets/prototype/assets/iloilo-city-seal.png' );

	$defaults = array(
		'govph_logo_enable'       => '0',
		'govph_logo'              => $seal_url,
		'govph_agency_name'       => 'City Government of Iloilo',
		'govph_agency_tagline'    => 'Pamilyang Ilonggo, ang una kag sentro sa aton nga serbisyo',
		'govph_logo_position'     => 'left',
		'govph_header_font_color' => '#0E2447',
		'govph_headercolor'       => '#FFFFFF',
		'govph_disable_search'    => 'true',
	);

	$updated = false;
	foreach ( $defaults as $key => $value ) {
		if ( 'govph_logo_enable' === $key ) {
			if ( ! array_key_exists( $key, $existing ) || '' === $existing[ $key ] ) {
				$existing[ $key ] = $value;
				$updated          = true;
			}
			continue;
		}

		if ( empty( $existing[ $key ] ) ) {
			$existing[ $key ] = $value;
			$updated          = true;
		}
	}

	if ( $updated ) {
		update_option( 'govph_options', $existing );
	}
}

/**
 * Helper to insert a custom nav menu item cleanly.
 *
 * @param int    $menu_id   Target menu term ID.
 * @param string $title     Visible menu label.
 * @param string $url       Target URL or hash.
 * @param int    $parent_id Optional parent menu item ID.
 * @return int|WP_Error
 */
function iloilocity_add_menu_item( $menu_id, $title, $url, $parent_id = 0 ) {
	return wp_update_nav_menu_item(
		$menu_id,
		0,
		array(
			'menu-item-title'     => $title,
			'menu-item-url'       => $url,
			'menu-item-status'    => 'publish',
			'menu-item-type'      => 'custom',
			'menu-item-parent-id' => (int) $parent_id,
		)
	);
}

/**
 * Create `Iloilo City Main Menu` and assign it to GWT's `topbar_left` location if unassigned.
 */
function iloilocity_seed_primary_menu() {
	$locations = get_theme_mod( 'nav_menu_locations', array() );
	if ( ! is_array( $locations ) ) {
		$locations = array();
	}

	if ( ! empty( $locations['topbar_left'] ) && wp_get_nav_menu_object( (int) $locations['topbar_left'] ) ) {
		return;
	}

	$menu_name = 'Iloilo City Main Menu';
	$menu_obj  = wp_get_nav_menu_object( $menu_name );

	if ( ! $menu_obj ) {
		$menu_id = wp_create_nav_menu( $menu_name );
		if ( is_wp_error( $menu_id ) ) {
			return;
		}

		iloilocity_add_menu_item( $menu_id, 'Home', home_url( '/' ) );
		iloilocity_add_menu_item( $menu_id, 'Transparency', home_url( '/transparency-seal/' ) );

		$gov_id = iloilocity_add_menu_item( $menu_id, 'Governance', '#' );
		if ( ! is_wp_error( $gov_id ) ) {
			iloilocity_add_menu_item( $menu_id, 'City Mayor', home_url( '/#official?slug=mayor-raisa-trenas' ), $gov_id );
			iloilocity_add_menu_item( $menu_id, 'Vice Mayor & Sangguniang Panlungsod', home_url( '/#councilors' ), $gov_id );
			iloilocity_add_menu_item( $menu_id, 'Departments & Offices', home_url( '/#departments' ), $gov_id );
		}

		$proc_id = iloilocity_add_menu_item( $menu_id, 'Procurement Projects', '#' );
		if ( ! is_wp_error( $proc_id ) ) {
			iloilocity_add_menu_item( $menu_id, 'Bids and Awards Committee', home_url( '/#bac' ), $proc_id );
			iloilocity_add_menu_item( $menu_id, 'Public-Private Partnership Projects', home_url( '/#ppp' ), $proc_id );
			iloilocity_add_menu_item( $menu_id, 'Local Government Support Funds', home_url( '/#lgsf' ), $proc_id );
		}

		iloilocity_add_menu_item( $menu_id, 'Services', home_url( '/#services' ) );
		iloilocity_add_menu_item( $menu_id, 'Contact Us', home_url( '/contact-us/' ) );
	} else {
		$menu_id = (int) $menu_obj->term_id;
	}

	$locations['topbar_left'] = (int) $menu_id;
	set_theme_mod( 'nav_menu_locations', $locations );
}

/**
 * Run idempotent setup routine once per version flag or upon switching themes.
 */
function iloilocity_run_auto_setup() {
	iloilocity_seed_govph_options();
	iloilocity_seed_primary_menu();
	update_option( 'iloilocity_gwt_seeded_v1', '1', false );
}
add_action( 'after_switch_theme', 'iloilocity_run_auto_setup' );

/**
 * Trigger once on init for already-active LocalWP or staging installs.
 */
function iloilocity_maybe_run_auto_setup() {
	if ( '1' === get_option( 'iloilocity_gwt_seeded_v1' ) ) {
		return;
	}
	iloilocity_run_auto_setup();
}
add_action( 'init', 'iloilocity_maybe_run_auto_setup', 20 );
