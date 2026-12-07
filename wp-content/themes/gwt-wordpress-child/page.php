<?php
/**
 * Page Template — Iloilo City Government (GWT Child Theme)
 *
 * Maps primary portal WordPress pages (`transparency-seal`, `contact-us`,
 * `citizens-charter`, `business-permit`, `bids-and-awards-committee`)
 * directly to their rich interactive prototype views inside #iloilo-proto-root,
 * displays the official DICT Transparency Seal and FOI sidebar on
 * `/transparency-seal/`, and falls back cleanly to GWT 27.0.0's standard
 * page layout for all other pages.
 *
 * @package gwt-wordpress-child
 */

defined( 'ABSPATH' ) || exit;

get_header();

$route_map = array(
	'transparency-seal'         => 'seal',
	'contact-us'                => 'contact',
	'citizens-charter'          => 'charter',
	'business-permit'           => 'permits',
	'bids-and-awards-committee' => 'bac',
);

$current_slug = (string) get_post_field( 'post_name', get_queried_object_id() );
$wp_route     = isset( $route_map[ $current_slug ] ) ? $route_map[ $current_slug ] : '';

if ( 'seal' === $wp_route ) :
	$parent_images = get_template_directory_uri() . '/images';
	?>
	<div id="main-content" class="wp-transparency-layout">
		<aside class="wp-dict-sidebar" aria-label="Official DICT Transparency &amp; FOI Seals">
			<div class="wp-dict-seal-card">
				<a href="<?php echo esc_url( home_url( '/transparency-seal/' ) ); ?>">
					<img id="tp-seal" src="<?php echo esc_url( $parent_images . '/transparency-seal-160x160.png' ); ?>" alt="Philippine Transparency Seal" width="160" height="160" decoding="async">
				</a>
				<p><strong>Transparency Seal</strong><br><small>Section 93, R.A. No. 10155 · NBC No. 542</small></p>
			</div>
			<div class="wp-dict-seal-card">
				<a href="https://www.foi.gov.ph" target="_blank" rel="noopener noreferrer">
					<img id="foi-logo" src="<?php echo esc_url( $parent_images . '/foi-logo-160x160.png' ); ?>" alt="Freedom of Information (FOI) Philippines Logo" width="160" height="160" decoding="async">
				</a>
				<p><strong>Freedom of Information</strong><br><small>Request public records at foi.gov.ph</small></p>
			</div>
			<nav class="wp-dict-nav" aria-label="Transparency Quick Access">
				<div class="wp-dict-nav-hd">
					<strong>Quick Access</strong>
					<span>Transparency sections</span>
				</div>
				<a class="wp-dict-nav-link is-active" href="<?php echo esc_url( home_url( '/transparency-seal/' ) ); ?>" aria-current="page">Transparency Seal</a>
				<a class="wp-dict-nav-link" href="<?php echo esc_url( home_url( '/#lgsf' ) ); ?>">Full Disclosure / LGSF</a>
				<a class="wp-dict-nav-link" href="<?php echo esc_url( home_url( '/citizens-charter/' ) ); ?>">Citizen’s Charter</a>
				<a class="wp-dict-nav-link" href="<?php echo esc_url( home_url( '/bids-and-awards-committee/' ) ); ?>">Bids and Awards Committee</a>
				<a class="wp-dict-nav-link" href="<?php echo esc_url( home_url( '/#ppp' ) ); ?>">Public-Private Partnership</a>
			</nav>
		</aside>
		<div id="iloilo-proto-root">
			<main id="app" tabindex="-1">
				<div class="view" data-v="sub" id="sub-view" data-wp-route="<?php echo esc_attr( $wp_route ); ?>"></div>
			</main>
		</div>
	</div>
	<?php
elseif ( '' !== $wp_route ) :
	?>
	<div id="iloilo-proto-root">
		<main id="app" tabindex="-1">
			<div class="view" data-v="sub" id="sub-view" data-wp-route="<?php echo esc_attr( $wp_route ); ?>"></div>
		</main>
	</div>
	<?php
else :
	$banner_path = get_template_directory() . '/inc/banner.php';
	if ( file_exists( $banner_path ) ) {
		include_once $banner_path;
	}

	if ( function_exists( 'govph_displayoptions' ) ) {
		govph_displayoptions( 'govph_panel_top' );
	}
	?>
	<div id="main-content" class="container-main" role="document">
		<div class="row">
			<div id="content" class="<?php if ( function_exists( 'govph_displayoptions' ) ) { govph_displayoptions( 'govph_content_position' ); } ?>columns" role="main">
				<?php
				while ( have_posts() ) :
					the_post();
					get_template_part( 'template-parts/content', 'page' );
				endwhile;
				?>
			</div>

			<?php
			if ( is_active_sidebar( 'left-sidebar' ) && function_exists( 'govph_displayoptions' ) ) {
				govph_displayoptions( 'govph_sidebar_left' );
			}
			if ( is_active_sidebar( 'right-sidebar' ) && function_exists( 'govph_displayoptions' ) ) {
				govph_displayoptions( 'govph_sidebar_right' );
			}
			?>
		</div>
	</div>
	<?php
	if ( function_exists( 'govph_displayoptions' ) ) {
		govph_displayoptions( 'govph_panel_bottom' );
	}
endif;

get_footer();
