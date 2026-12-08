<?php
/**
 * Front Page Section: The Elected Officials
 *
 * @package gwt-wordpress-child
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$img_base = get_stylesheet_directory_uri() . '/assets/img';
?>
<section class="sec" id="officials" aria-labelledby="officials-heading">
	<div class="w">
		<div class="sec-hd">
			<div>
				<p class="sec-kicker">City Leadership · 2025–2028 Term</p>
				<h2 id="officials-heading">The Elected Officials</h2>
				<p class="sec-sub">Executive leadership and members of the Sangguniang Panlungsod serving the people of Iloilo City.</p>
			</div>
			<a class="sec-action" href="#governance">View Organizational Hierarchy &rarr;</a>
		</div>

		<div class="leaders">
			<article class="leader-card mayor">
				<div class="leader-top">
					<div class="monogram monogram--photo">
						<img src="<?php echo esc_url( $img_base . '/officials/mayor-raisa-trenas.jpg' ); ?>" alt="Hon. Raisa S. Treñas, City Mayor of Iloilo" width="76" height="76" loading="lazy" decoding="async">
					</div>
					<div class="leader-meta">
						<span class="leader-role">City Mayor · Chief Executive</span>
						<h3>Hon. Raisa S. Treñas</h3>
						<span class="leader-term">2025–2028 Term · 7th Floor, Iloilo City Hall</span>
					</div>
				</div>
				<p class="leader-bio">Leading Iloilo City’s executive administration with a focus on citizen-centered public service, transparent digital governance, resilient infrastructure, and inclusive community welfare.</p>
				<ul class="leader-priorities">
					<li>Health, Nutrition &amp; Social Protection</li>
					<li>Digital Ease of Doing Business &amp; Open Governance</li>
					<li>Climate-Resilient Infrastructure &amp; Heritage</li>
				</ul>
				<div class="leader-foot">
					<a class="leader-link" href="#governance">Explore Executive Hierarchy &amp; Offices &rarr;</a>
					<a class="leader-link-sec" href="#departments">16 City Departments</a>
				</div>
			</article>

			<article class="leader-card vm">
				<div class="leader-top">
					<div class="monogram" aria-hidden="true">
						<span>LJGB</span>
					</div>
					<div class="leader-meta">
						<span class="leader-role">City Vice Mayor · Presiding Officer</span>
						<h3>Hon. Lady Julie Grace L. Baronda</h3>
						<span class="leader-term">2025–2028 Term · 6th Floor, Legislative Building</span>
					</div>
				</div>
				<p class="leader-bio">Presiding over the Sangguniang Panlungsod to enact responsive local ordinances, safeguard fiscal accountability, and guide the 24 standing legislative committees.</p>
				<ul class="leader-priorities">
					<li>Participatory City Legislation &amp; Ordinances</li>
					<li>Transparent Budget &amp; Appropriations Review</li>
					<li>24 Sangguniang Panlungsod Standing Committees</li>
				</ul>
				<div class="leader-foot">
					<a class="leader-link" href="#councilors">View Sangguniang Panlungsod Roster &rarr;</a>
					<a class="leader-link-sec" href="#committees">24 Standing Committees</a>
				</div>
			</article>
		</div>

		<div class="officials-subhead">
			<h3>Members of the Sangguniang Panlungsod</h3>
			<a href="#councilors">Full Council Directory &rarr;</a>
		</div>
		<div class="officials-grid" id="og"></div>
	</div>
</section>
