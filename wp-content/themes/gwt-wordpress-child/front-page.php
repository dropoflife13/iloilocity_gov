<?php
/**
 * Front Page Template — Iloilo City Government (GWT Child Theme)
 *
 * Composes modular civic sections from `template-parts/` inside #iloilo-proto-root
 * between GWT 27.0.0's mandatory corporate header (GOVPH bar, official white
 * masthead with City Seal, tagline, and live PST clock, accessibility tools)
 * and monochrome GOVPH footer.
 *
 * @package gwt-wordpress-child
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

get_header();
?>

<div id="main-content">
<div id="iloilo-proto-root">
	<main id="app" tabindex="-1">
		<div class="view" data-v="home">
			<?php
			get_template_part( 'template-parts/hero' );
			get_template_part( 'template-parts/bulletin' );
			get_template_part( 'template-parts/officials' );
			get_template_part( 'template-parts/news' );
			get_template_part( 'template-parts/bantay' );
			get_template_part( 'template-parts/services' );
			?>
		</div>
		<div class="view" data-v="sub" id="sub-view" hidden></div>
	</main>
</div>
</div>

<?php
get_footer();
