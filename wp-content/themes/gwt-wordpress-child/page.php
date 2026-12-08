<?php
/**
 * Page Template — Iloilo City Government (GWT Child Theme)
 *
 * Maps primary portal WordPress pages (`transparency-seal`, `contact-us`,
 * `citizens-charter`, `business-permit`, `bids-and-awards-committee`)
 * directly to their rich interactive views inside #iloilo-proto-root,
 * loads `template-parts/transparency-seal.php` on `/transparency-seal/`,
 * and falls back cleanly to GWT 27.0.0's standard page layout for all
 * other pages.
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
	get_template_part( 'template-parts/transparency-seal', null, array( 'wp_route' => $wp_route ) );
elseif ( '' !== $wp_route ) :
	?>
	<div id="main-content" class="wp-proto-main">
		<div id="iloilo-proto-root">
			<main id="app" tabindex="-1">
				<div class="view" data-v="sub" id="sub-view" data-wp-route="<?php echo esc_attr( $wp_route ); ?>"></div>
			</main>
		</div>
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
