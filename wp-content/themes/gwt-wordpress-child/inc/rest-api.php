<?php
/**
 * Iloilo City Government REST API starter stub (iloilocity/v1).
 *
 * Provides a clean, sanitized read-only civic status/advisory endpoint
 * ready for future Bantay Iloilo City / CMS integration without modifying
 * WordPress core or weakening user-enumeration protections.
 *
 * Note: Parent theme gwt-wordpress-27.0.0/inc/function-disable_api.php
 * restricts REST API access to logged-in users via `rest_authentication_errors`.
 * Keep that security filter active unless explicitly allowing `iloilocity/v1`
 * public read-only routes in a site-specific mu-plugin or staging environment.
 *
 * @package gwt-wordpress-child
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register custom Iloilo City REST API routes.
 */
function iloilocity_register_rest_routes() {
	register_rest_route(
		'iloilocity/v1',
		'/advisory',
		array(
			'methods'             => WP_REST_Server::READABLE,
			'callback'            => 'iloilocity_rest_get_advisory',
			'permission_callback' => '__return_true',
			'args'                => array(
				'lang' => array(
					'description'       => 'Preferred advisory language (en or hil).',
					'type'              => 'string',
					'default'           => 'en',
					'sanitize_callback' => 'sanitize_key',
					'validate_callback' => 'iloilocity_validate_advisory_lang',
				),
			),
		)
	);
}
add_action( 'rest_api_init', 'iloilocity_register_rest_routes' );

/**
 * Validate supported advisory language codes.
 *
 * @param mixed $value Request parameter value.
 * @return bool
 */
function iloilocity_validate_advisory_lang( $value ) {
	$lang = sanitize_key( (string) $value );
	return in_array( $lang, array( 'en', 'hil' ), true );
}

/**
 * Return read-only civic status & advisory payload.
 *
 * @param WP_REST_Request $request Incoming REST request.
 * @return WP_REST_Response
 */
function iloilocity_rest_get_advisory( WP_REST_Request $request ) {
	$lang = sanitize_key( (string) $request->get_param( 'lang' ) );
	if ( ! in_array( $lang, array( 'en', 'hil' ), true ) ) {
		$lang = 'en';
	}

	$timezone = new DateTimeZone( 'Asia/Manila' );
	$now      = new DateTimeImmutable( 'now', $timezone );

	$copy = array(
		'en'  => array(
			'level'   => 'normal',
			'title'   => 'Normal — No city-wide advisory in effect',
			'summary' => 'Iloilo City public services, traffic corridors, and utilities are operating normally.',
		),
		'hil' => array(
			'level'   => 'normal',
			'title'   => 'Normal — Wala sang pangkabilugan nga abiso sa syudad',
			'summary' => 'Ang mga serbisyo publiko, dalanon, kag utilities sa Syudad sang Iloilo nagaandar sa normal nga kahimtangan.',
		),
	);

	$payload = array(
		'city'       => 'Iloilo City',
		'lang'       => $lang,
		'hotline'    => '+63333331111',
		'advisory'   => $copy[ $lang ],
		'updated_at' => $now->format( DateTimeInterface::ATOM ),
	);

	return rest_ensure_response( $payload );
}
