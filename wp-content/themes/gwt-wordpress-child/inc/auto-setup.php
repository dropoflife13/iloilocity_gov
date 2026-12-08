<?php
/**
 * Idempotent GWT Masthead, Starter Pages & Primary Menu Auto-Setup
 * for Iloilo City Government.
 *
 * Automatically populates DICT GWT parent options (`govph_options`),
 * seeds starter WordPress pages (`transparency-seal`, `contact-us`,
 * `citizens-charter`, `business-permit`, `bids-and-awards-committee`)
 * only if missing, and creates/assigns `Iloilo City Main Menu` to
 * `topbar_left` without overwriting administrator customizations.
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

	$seal_url = esc_url_raw( get_stylesheet_directory_uri() . '/assets/img/iloilo-city-seal.png' );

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

	$current_logo        = isset( $existing['govph_logo'] ) ? (string) $existing['govph_logo'] : '';
	$is_default_gwt_logo = ( '' === trim( $current_logo ) )
		|| ( false !== strpos( $current_logo, 'logo-masthead-large' ) )
		|| ( false !== strpos( $current_logo, 'seal-govph' ) )
		|| ( false !== strpos( $current_logo, 'gwt-wordpress-27.0.0/images/' ) )
		|| ( false !== strpos( $current_logo, 'assets/prototype/' ) );

	$updated = false;
	if ( $is_default_gwt_logo ) {
		$existing['govph_logo']        = $seal_url;
		$existing['govph_logo_enable'] = '0';
		$updated                       = true;
	}

	foreach ( $defaults as $key => $value ) {
		if ( 'govph_logo' === $key || 'govph_logo_enable' === $key ) {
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

	if ( empty( $existing['govph_agency_tagline'] ) ) {
		$existing['govph_agency_tagline'] = 'Pamilyang Ilonggo, ang una kag sentro sa aton nga serbisyo';
		$updated                          = true;
	}

	if ( $updated ) {
		update_option( 'govph_options', $existing );
	}
}

/**
 * Seed starter WordPress pages only if `get_page_by_path()` returns null,
 * ensuring primary menu links resolve without 404 errors.
 */
function iloilocity_seed_starter_pages() {
	$home_base = esc_url( home_url( '/' ) );

	$pages = array(
		array(
			'slug'    => 'transparency-seal',
			'title'   => 'Transparency Seal',
			'content' => '<p>The Philippine Transparency Seal affirms the City Government of Iloilo’s commitment to openness, Full Disclosure Policy compliance, and Section 93 of Republic Act No. 10155 (National Budget Circular No. 542).</p>'
				. '<p><a href="' . $home_base . '#seal">View Interactive Transparency Seal &amp; Disclosures &rarr;</a></p>',
		),
		array(
			'slug'    => 'contact-us',
			'title'   => 'Contact Us',
			'content' => '<p><strong>Iloilo City Hall</strong><br>Plaza Libertad, Iloilo City, Philippines 5000</p>'
				. '<p>Trunkline: <a href="tel:+63333331111">(033) 333-1111</a><br>Office Hours: Monday to Friday, 8:00 AM – 5:00 PM</p>'
				. '<p><a href="' . $home_base . '#contact">View Emergency Hotlines &amp; City Hall Map &rarr;</a></p>',
		),
		array(
			'slug'    => 'citizens-charter',
			'title'   => 'Citizen\'s Charter',
			'content' => '<p>Review Iloilo City Government’s Citizen’s Charter covering Economic Services, General Administrative Services, and Social Services, including documentary requirements, fees, and turnaround commitments.</p>'
				. '<p><a href="' . $home_base . '#charter">Open Citizen’s Charter Divisions &rarr;</a></p>',
		),
		array(
			'slug'    => 'business-permit',
			'title'   => 'Business Permit',
			'content' => '<p>Access eLGU-BPLS business permit requirements, renewal steps, and offsite payment centers through the Business Permits and Licensing Division at Iloilo City Hall, Plaza Libertad.</p>'
				. '<p>Trunkline: <a href="tel:+63333331111">(033) 333-1111</a> · <a href="https://bpbc.ibpls.com/cityofiloiloiloilo/" target="_blank" rel="noopener noreferrer">Open Official eLGU-BPLS Portal &rarr;</a></p>',
		),
		array(
			'slug'    => 'bids-and-awards-committee',
			'title'   => 'Bids and Awards Committee',
			'content' => '<p>Browse public procurement postings, requests for quotation, infrastructure biddings, and goods requisitions from the Iloilo City Bids and Awards Committee.</p>'
				. '<p><a href="' . $home_base . '#bac">Search Active BAC Notices &rarr;</a></p>',
		),
	);

	foreach ( $pages as $page ) {
		if ( null !== get_page_by_path( $page['slug'] ) ) {
			continue;
		}

		wp_insert_post(
			array(
				'post_title'   => $page['title'],
				'post_name'    => $page['slug'],
				'post_content' => $page['content'],
				'post_status'  => 'publish',
				'post_type'    => 'page',
			)
		);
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
 * Create or upgrade `Iloilo City Main Menu` matching the clean prototype section structure
 * (`Home`, `Governance`, `Transparency`, `Services`, `More`) and assign it to `topbar_left`.
 */
function iloilocity_seed_primary_menu() {
	$locations = get_theme_mod( 'nav_menu_locations', array() );
	if ( ! is_array( $locations ) ) {
		$locations = array();
	}

	$menu_name = 'Iloilo City Main Menu';
	$menu_obj  = wp_get_nav_menu_object( $menu_name );

	if ( $menu_obj ) {
		$menu_id = (int) $menu_obj->term_id;
		$old_items = wp_get_nav_menu_items( $menu_id );
		if ( is_array( $old_items ) ) {
			foreach ( $old_items as $item ) {
				wp_delete_post( (int) $item->ID, true );
			}
		}
	} else {
		$menu_id = wp_create_nav_menu( $menu_name );
		if ( is_wp_error( $menu_id ) ) {
			return;
		}
	}

	iloilocity_add_menu_item( $menu_id, 'Home', home_url( '/' ) );

	$svc_id = iloilocity_add_menu_item( $menu_id, 'Services', '#' );
	if ( ! is_wp_error( $svc_id ) ) {
		iloilocity_add_menu_item( $menu_id, 'Business Permits & Licensing', home_url( '/business-permit/' ), $svc_id );
		iloilocity_add_menu_item( $menu_id, 'Online Business Permit (iBPLS)', 'https://bpbc.ibpls.com/cityofiloiloiloilo/', $svc_id );
		iloilocity_add_menu_item( $menu_id, 'OBO Downloadable Forms', home_url( '/#obo' ), $svc_id );
		iloilocity_add_menu_item( $menu_id, 'Citizen\'s Charter', home_url( '/citizens-charter/' ), $svc_id );
	}

	iloilocity_add_menu_item( $menu_id, 'Transparency Seal', home_url( '/transparency-seal/' ) );

	$proc_id = iloilocity_add_menu_item( $menu_id, 'Procurement Projects', '#' );
	if ( ! is_wp_error( $proc_id ) ) {
		iloilocity_add_menu_item( $menu_id, 'Bids and Awards Committee', home_url( '/bids-and-awards-committee/' ), $proc_id );
		iloilocity_add_menu_item( $menu_id, 'Local Government Support Funds', home_url( '/#lgsf' ), $proc_id );
		iloilocity_add_menu_item( $menu_id, 'Public-Private Partnership Projects', home_url( '/#ppp' ), $proc_id );
	}

	$gov_id = iloilocity_add_menu_item( $menu_id, 'Governance', '#' );
	if ( ! is_wp_error( $gov_id ) ) {
		iloilocity_add_menu_item( $menu_id, 'Governance Overview', home_url( '/#governance' ), $gov_id );
		iloilocity_add_menu_item( $menu_id, 'Departments & Offices', home_url( '/#departments' ), $gov_id );
		iloilocity_add_menu_item( $menu_id, 'City Councilors', home_url( '/#councilors' ), $gov_id );
		iloilocity_add_menu_item( $menu_id, 'SP Standing Committees', home_url( '/#committees' ), $gov_id );
	}

	$more_id = iloilocity_add_menu_item( $menu_id, 'More', '#' );
	if ( ! is_wp_error( $more_id ) ) {
		iloilocity_add_menu_item( $menu_id, 'History of Iloilo City', home_url( '/#history' ), $more_id );
		iloilocity_add_menu_item( $menu_id, 'Contact & Hotlines', home_url( '/contact-us/' ), $more_id );
	}

	$locations['topbar_left'] = (int) $menu_id;
	set_theme_mod( 'nav_menu_locations', $locations );
}

/**
 * Run idempotent setup routine once per version flag or upon switching themes.
 */
function iloilocity_run_auto_setup() {
	iloilocity_seed_govph_options();
	iloilocity_seed_starter_pages();
	iloilocity_seed_primary_menu();
	update_option( 'iloilocity_gwt_seeded_v8', '1', false );
}
add_action( 'after_switch_theme', 'iloilocity_run_auto_setup' );

/**
 * Trigger once on init for already-active LocalWP or staging installs.
 */
function iloilocity_maybe_run_auto_setup() {
	if ( '1' === get_option( 'iloilocity_gwt_seeded_v8' ) ) {
		return;
	}
	iloilocity_run_auto_setup();
}
add_action( 'init', 'iloilocity_maybe_run_auto_setup', 20 );
