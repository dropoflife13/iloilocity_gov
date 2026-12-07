<?php
/**
 * Iloilo City Government REST API starter stub (iloilocity/v1).
 *
 * Provides a clean, sanitized read-only civic status/advisory endpoint
 * ready for future Bantay Iloilo City / CMS integration without modifying
 * WordPress core or weakening user-enumeration protections.
 *
 * Parent theme gwt-wordpress-27.0.0/inc/function-disable_api.php adds a
 * `rest_authentication_errors` filter at priority 10 blocking unauthenticated
 * REST requests (`restx_logged_out`). We allowlist ONLY public GET requests
 * to `/iloilocity/v1/advisory` at priority 20 while keeping all core WP
 * endpoints (such as `/wp/v2/users`) protected.
 *
 * @package gwt-wordpress-child
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Allow public read-only GET requests specifically to `/iloilocity/v1/advisory`
 * without weakening GWT's `restx_logged_out` guard on core endpoints.
 *
 * @param WP_Error|null|bool $result Current REST authentication result.
 * @return WP_Error|null|bool
 */
function iloilocity_allow_public_advisory_rest( $result ) {
	if ( ! ( $result instanceof WP_Error ) || 'restx_logged_out' !== $result->get_error_code() ) {
		return $result;
	}

	$method = isset( $_SERVER['REQUEST_METHOD'] ) ? strtoupper( (string) $_SERVER['REQUEST_METHOD'] ) : '';
	if ( 'GET' !== $method ) {
		return $result;
	}

	$route = '';
	if ( isset( $GLOBALS['wp'] ) && isset( $GLOBALS['wp']->query_vars['rest_route'] ) ) {
		$route = (string) $GLOBALS['wp']->query_vars['rest_route'];
	} elseif ( isset( $_GET['rest_route'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
		$route = (string) wp_unslash( $_GET['rest_route'] ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended
	} elseif ( isset( $_SERVER['REQUEST_URI'] ) ) {
		$req_path = (string) wp_parse_url( (string) $_SERVER['REQUEST_URI'], PHP_URL_PATH );
		$prefix   = '/' . trim( (string) rest_get_url_prefix(), '/' );
		$pos      = '' !== $req_path ? strpos( $req_path, $prefix . '/' ) : false;
		if ( false !== $pos ) {
			$route = substr( $req_path, $pos + strlen( $prefix ) );
		}
	}

	$normalized_route = '/' . trim( $route, '/' );
	if ( '/iloilocity/v1/advisory' === $normalized_route ) {
		return null;
	}

	return $result;
}
add_filter( 'rest_authentication_errors', 'iloilocity_allow_public_advisory_rest', 20 );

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
