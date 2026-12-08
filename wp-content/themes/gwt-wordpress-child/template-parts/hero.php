<?php
/**
 * Front Page Section: Hero Banner & Executive Quick Access
 *
 * @package gwt-wordpress-child
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$img_base = get_stylesheet_directory_uri() . '/assets/img';
?>
<section class="hero" aria-labelledby="hero-title">
	<div class="hero-bg">
		<img src="<?php echo esc_url( $img_base . '/hero-city-hall.jpg' ); ?>" alt="Iloilo City Hall civic facade at Plaza Libertad, Iloilo City" width="1344" height="768" decoding="async" fetchpriority="high">
	</div>

	<div class="w hero-grid">
		<div class="hero-copy">
			<h1 id="hero-title">Serving the people of Iloilo City</h1>
			<p class="hero-lead">Access online citizen services, business permits, procurement records, and official advisories in one place. Pamilyang Ilonggo, ang una kag sentro sa aton nga serbisyo.</p>
			<div class="hero-cta">
				<a class="btn-p" href="#services">
					<span>Browse City Services</span>
					<span class="btn-ico" aria-hidden="true">
						<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
					</span>
				</a>
				<a class="btn-s" href="#bac">Bids &amp; Awards</a>
				<a class="btn-s" href="<?php echo esc_url( home_url( '/contact-us/' ) ); ?>">Contact City Hall</a>
			</div>
		</div>

		<aside class="bezel hero-panel" aria-label="Quick Civic Advisory and Executive Access">
			<div class="bezel-in">
				<div class="adv-status">
					<span class="adv-dot" aria-hidden="true"></span>
					<div>
						<strong>Normal — No city-wide advisory in effect</strong>
						<small>Weather, traffic, and emergency information for Iloilo City</small>
					</div>
				</div>
				<div class="qa-heading">Executive &amp; Citizen Quick Access</div>
				<ul class="qa-list">
					<li>
						<a href="<?php echo esc_url( home_url( '/business-permit/' ) ); ?>">
							<span>Business Permits &amp; Licensing</span>
							<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 3l4 4-4 4"/></svg>
						</a>
					</li>
					<li>
						<a href="<?php echo esc_url( home_url( '/#obo' ) ); ?>">
							<span>OBO Building Permit Forms</span>
							<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 3l4 4-4 4"/></svg>
						</a>
					</li>
					<li>
						<a href="<?php echo esc_url( home_url( '/transparency-seal/' ) ); ?>">
							<span>Philippine Transparency Seal</span>
							<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 3l4 4-4 4"/></svg>
						</a>
					</li>
					<li>
						<a href="<?php echo esc_url( home_url( '/#departments' ) ); ?>">
							<span>City Hall Departments &amp; Offices</span>
							<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 3l4 4-4 4"/></svg>
						</a>
					</li>
					<li>
						<a href="<?php echo esc_url( home_url( '/contact-us/' ) ); ?>">
							<span>Contact &amp; Emergency Directory</span>
							<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 3l4 4-4 4"/></svg>
						</a>
					</li>
					<li>
						<a href="tel:+63333331111">
							<span>City Hall Hotline: (033) 333-1111</span>
							<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 3l4 4-4 4"/></svg>
						</a>
					</li>
				</ul>
			</div>
		</aside>
	</div>
</section>
