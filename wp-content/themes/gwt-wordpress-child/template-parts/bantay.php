<?php
/**
 * Front Page Section: Bantay Iloilo City Monitoring & Advisories
 *
 * @package gwt-wordpress-child
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
?>
<section class="sec" id="bantay" aria-labelledby="hb">
	<div class="w">
		<div class="sec-hd">
			<div>
				<p class="sec-kicker">Citizen Monitoring &amp; Advisories</p>
				<h2 id="hb">Bantay Iloilo City</h2>
			</div>
		</div>

		<div class="bezel bantay-shell">
			<div class="bezel-in">
				<div class="bantay-hd">
					<div class="bantay-id">
						<span class="bantay-logo" aria-hidden="true">BIC</span>
						<div>
							<strong>Bantay Iloilo City</strong>
							<small>Real-time civic pulse across weather, traffic, utilities, fuel, health, and emergency response</small>
						</div>
					</div>
					<div class="lang-toggle" role="group" aria-label="Language switch">
						<button type="button" id="lang-hil" aria-pressed="false">HIL</button>
						<button type="button" id="lang-en" aria-pressed="true">EN</button>
					</div>
				</div>

				<div id="bantay-status" class="bantay-status">
					<span class="bantay-date">Wednesday, December 2, 2026</span>
					<h3>Normal — No city-wide advisory in effect</h3>
					<p>All seven civic monitoring channels are operating under normal conditions across Iloilo City.</p>
				</div>

				<div class="pulse-tabs" id="pulse-tabs" role="tablist" aria-label="Bantay Iloilo City monitoring channels"></div>
				<div class="pc" id="pc" aria-live="polite"></div>

				<div>
					<a class="btn-p" href="https://bantay.iloilocity.app/" target="_blank" rel="noopener noreferrer">
						<span>Open Bantay Iloilo City Live Portal</span>
						<span class="btn-ico" aria-hidden="true">
							<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
						</span>
					</a>
				</div>
			</div>
		</div>
	</div>
</section>
