<?php
/**
 * Frontend Search Prioritization for Iloilo City Government (GWT Child Theme).
 *
 * Restricts public WordPress search queries (`/?s=`) to published pages and
 * posts so media attachment pages, revisions, and internal navigation items
 * never leak into citizen search results.
 *
 * @package gwt-wordpress-child
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Scope main frontend search queries to published pages and posts only.
 *
 * @param WP_Query $query Active WordPress query instance.
 */
function iloilocity_prioritize_frontend_search( $query ) {
	if ( is_admin() || ! $query->is_main_query() || ! $query->is_search() ) {
		return;
	}

	$query->set( 'post_status', 'publish' );
	$query->set( 'post_type', array( 'page', 'post' ) );
}
add_action( 'pre_get_posts', 'iloilocity_prioritize_frontend_search' );
