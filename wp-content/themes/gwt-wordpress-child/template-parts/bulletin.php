<?php
/**
 * Front Page Section: Latest Civic Announcements Bulletin Ticker
 *
 * @package gwt-wordpress-child
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$announcements = array(
	'Welcome to the Official Iloilo City Government Website! For inquiries regarding our services, please refer to the Contact Us page.',
	'City Hall Hotline: Call (033) 333-1111 for public service inquiries, business permit assistance, and directory routing.',
	'Online Citizen Services: Apply for Business Permits (eLGU-BPLS) and download Office of the Building Official (OBO) forms anytime.',
	'Public Accountability: Bids and Awards Committee notices (series 378–365), LGSF reports, and PPP documents are open under Transparency.',
);
?>
<div class="bulletin" role="region" aria-label="Latest civic announcements">
	<div class="w bulletin-in">
		<span class="bulletin-badge">LATEST</span>
		<div class="bulletin-viewport">
			<div class="bulletin-track" id="bulletin-track">
				<div class="bulletin-group">
					<?php foreach ( $announcements as $item ) : ?>
						<span class="bulletin-item"><?php echo esc_html( $item ); ?></span>
					<?php endforeach; ?>
				</div>
				<div class="bulletin-group" aria-hidden="true">
					<?php foreach ( $announcements as $item ) : ?>
						<span class="bulletin-item"><?php echo esc_html( $item ); ?></span>
					<?php endforeach; ?>
				</div>
			</div>
		</div>
		<button id="bulletin-toggle" class="bulletin-ctrl-btn" type="button" aria-pressed="false" aria-label="Pause announcements">
			<svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
				<rect x="2.5" y="1.5" width="3.2" height="11" rx="0.8"/>
				<rect x="8.3" y="1.5" width="3.2" height="11" rx="0.8"/>
			</svg>
		</button>
	</div>
</div>
