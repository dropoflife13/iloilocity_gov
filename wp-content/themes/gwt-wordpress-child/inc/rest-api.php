<?php
/**
 * Iloilo City Government REST API endpoints (iloilocity/v1).
 *
 * Provides clean, sanitized read-only civic status/advisory and health check
 * endpoints with WordPress Transient caching, automatic cache invalidation,
 * and lightweight per-IP rate limiting without modifying WordPress core or
 * weakening user-enumeration protections.
 *
 * Parent theme gwt-wordpress-27.0.0/inc/function-disable_api.php adds a
 * `rest_authentication_errors` filter at priority 10 blocking unauthenticated
 * REST requests (`restx_logged_out`). We allowlist ONLY public GET requests
 * to `/iloilocity/v1/advisory` and `/iloilocity/v1/health` at priority 20
 * while keeping all core WP endpoints (such as `/wp/v2/users`) protected.
 *
 * @package gwt-wordpress-child
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'ILOILOCITY_ADVISORY_CACHE_TTL', 5 * MINUTE_IN_SECONDS );
define( 'ILOILOCITY_REST_RATE_LIMIT', 60 );
define( 'ILOILOCITY_REST_RATE_WINDOW', 60 );

/**
 * Allow public read-only GET requests specifically to allowlisted `iloilocity/v1`
 * routes without weakening GWT's `restx_logged_out` guard on core endpoints.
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
	$public_routes    = array(
		'/iloilocity/v1/advisory',
		'/iloilocity/v1/health',
	);

	if ( in_array( $normalized_route, $public_routes, true ) ) {
		return null;
	}

	return $result;
}
add_filter( 'rest_authentication_errors', 'iloilocity_allow_public_advisory_rest', 20 );

/**
 * Enforce a lightweight per-IP transient rate limit on custom `/iloilocity/v1/*`
 * REST routes for unauthenticated callers without affecting page loads or
 * logged-in WordPress Admin requests.
 *
 * @param mixed           $result  Response to replace the requested version with.
 * @param WP_REST_Server  $server  Server instance.
 * @param WP_REST_Request $request Request used to generate the response.
 * @return mixed
 */
function iloilocity_rest_rate_limit( $result, $server, $request ) {
	if ( null !== $result || is_user_logged_in() ) {
		return $result;
	}

	if ( ! ( $request instanceof WP_REST_Request ) ) {
		return $result;
	}

	$route = '/' . ltrim( (string) $request->get_route(), '/' );
	if ( 0 !== strpos( $route, '/iloilocity/v1/' ) ) {
		return $result;
	}

	$remote_addr = isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : 'unknown';
	$key         = 'iloilocity_rl_' . substr( wp_hash( $remote_addr ), 0, 16 );
	$now         = time();
	$bucket      = get_transient( $key );

	if ( ! is_array( $bucket ) || empty( $bucket['reset'] ) || (int) $bucket['reset'] <= $now ) {
		set_transient(
			$key,
			array(
				'count' => 1,
				'reset' => $now + ILOILOCITY_REST_RATE_WINDOW,
			),
			ILOILOCITY_REST_RATE_WINDOW
		);
		return $result;
	}

	$count       = isset( $bucket['count'] ) ? absint( $bucket['count'] ) : 0;
	$reset       = absint( $bucket['reset'] );
	$retry_after = max( 1, $reset - $now );

	if ( $count >= ILOILOCITY_REST_RATE_LIMIT ) {
		return new WP_Error(
			'rate_limited',
			'Too many requests. Please try again later.',
			array(
				'status'      => 429,
				'retry_after' => $retry_after,
			)
		);
	}

	$bucket['count'] = $count + 1;
	set_transient( $key, $bucket, $retry_after );

	return $result;
}
add_filter( 'rest_pre_dispatch', 'iloilocity_rest_rate_limit', 10, 3 );

/**
 * Attach a standard `Retry-After` HTTP header whenever a custom REST request
 * is rejected with HTTP 429 (`rate_limited`).
 *
 * @param WP_HTTP_Response $response Result to send to the client.
 * @param WP_REST_Server   $server   Server instance.
 * @param WP_REST_Request  $request  Request used to generate the response.
 * @return WP_HTTP_Response
 */
function iloilocity_rest_rate_limit_headers( $response, $server, $request ) {
	if ( $response instanceof WP_REST_Response && 429 === $response->get_status() ) {
		$data = $response->get_data();
		if ( is_array( $data ) && isset( $data['code'] ) && 'rate_limited' === $data['code'] ) {
			$retry_after = isset( $data['data']['retry_after'] ) ? absint( $data['data']['retry_after'] ) : ILOILOCITY_REST_RATE_WINDOW;
			$response->header( 'Retry-After', (string) max( 1, $retry_after ) );
		}
	}

	return $response;
}
add_filter( 'rest_post_dispatch', 'iloilocity_rest_rate_limit_headers', 10, 3 );

/**
 * Build the transient cache key for a sanitized advisory language code.
 *
 * @param string $lang Sanitized language code (`en` or `hil`).
 * @return string
 */
function iloilocity_get_advisory_cache_key( $lang ) {
	$safe_lang = sanitize_key( (string) $lang );
	if ( ! in_array( $safe_lang, array( 'en', 'hil' ), true ) ) {
		$safe_lang = 'en';
	}
	return 'iloilocity_advisory_v1_' . $safe_lang;
}

/**
 * Delete cached advisory transients immediately whenever content changes.
 *
 * @param mixed $arg1 Optional post ID or new post status from WordPress hooks.
 */
function iloilocity_invalidate_advisory_cache( $arg1 = null ) {
	if ( is_numeric( $arg1 ) && wp_is_post_revision( absint( $arg1 ) ) ) {
		return;
	}

	delete_transient( iloilocity_get_advisory_cache_key( 'en' ) );
	delete_transient( iloilocity_get_advisory_cache_key( 'hil' ) );
}
add_action( 'save_post', 'iloilocity_invalidate_advisory_cache' );
add_action( 'deleted_post', 'iloilocity_invalidate_advisory_cache' );
add_action( 'transition_post_status', 'iloilocity_invalidate_advisory_cache' );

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

	register_rest_route(
		'iloilocity/v1',
		'/health',
		array(
			'methods'             => WP_REST_Server::READABLE,
			'callback'            => 'iloilocity_rest_get_health',
			'permission_callback' => '__return_true',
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
 * Return cached, read-only civic status & advisory payload.
 *
 * @param WP_REST_Request $request Incoming REST request.
 * @return WP_REST_Response
 */
function iloilocity_rest_get_advisory( WP_REST_Request $request ) {
	$lang = sanitize_key( (string) $request->get_param( 'lang' ) );
	if ( ! in_array( $lang, array( 'en', 'hil' ), true ) ) {
		$lang = 'en';
	}

	$cache_key = iloilocity_get_advisory_cache_key( $lang );
	$cached    = get_transient( $cache_key );
	if ( is_array( $cached ) ) {
		return rest_ensure_response( $cached );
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

	set_transient( $cache_key, $payload, ILOILOCITY_ADVISORY_CACHE_TTL );

	return rest_ensure_response( $payload );
}

/**
 * Return minimal, non-sensitive health check JSON with `Cache-Control: no-store`.
 *
 * @return WP_REST_Response
 */
function iloilocity_rest_get_health() {
	$timezone = new DateTimeZone( 'Asia/Manila' );
	$now      = new DateTimeImmutable( 'now', $timezone );

	$response = new WP_REST_Response(
		array(
			'status'    => 'ok',
			'theme'     => 'gwt-wordpress-child',
			'timestamp' => $now->format( DateTimeInterface::ATOM ),
		),
		200
	);
	$response->header( 'Cache-Control', 'no-store' );

	return $response;
}
