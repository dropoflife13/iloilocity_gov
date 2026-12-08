<?php
/**
 * Front Page Section: Iloilo City Government Services
 *
 * @package gwt-wordpress-child
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$services = array(
	array(
		'num'   => '01',
		'href'  => '#permits',
		'title' => 'eLGU-BPLS & Business Permits',
		'desc'  => 'Apply for new business permits, annual renewals, licensing requirements, and offsite payment schedules.',
		'cta'   => 'Open Permits Portal',
	),
	array(
		'num'   => '02',
		'href'  => '#obo',
		'title' => 'OBO Downloadable Forms',
		'desc'  => 'Access official Office of the Building Official application templates and structural requirement checklists.',
		'cta'   => 'Browse OBO Forms',
	),
	array(
		'num'   => '03',
		'href'  => '#bac',
		'title' => 'Bids and Awards Committee',
		'desc'  => 'Search active procurement notices, infrastructure biddings, goods requisitions, and PR records.',
		'cta'   => 'Inspect BAC Notices',
	),
	array(
		'num'   => '04',
		'href'  => '#seal',
		'title' => 'Philippine Transparency Seal',
		'desc'  => 'Review full budget disclosures, annual procurement plans, R.A. 10155 compliance, and audit reports.',
		'cta'   => 'View Transparency Seal',
	),
	array(
		'num'   => '05',
		'href'  => '#charter',
		'title' => 'Citizen’s Charter',
		'desc'  => 'Check step-by-step front-line service procedures, fees, and turnaround commitments across city offices.',
		'cta'   => 'Read Citizen’s Charter',
	),
	array(
		'num'   => '06',
		'href'  => '#contact',
		'title' => 'Contact & Emergency Hotlines',
		'desc'  => 'Reach City Hall at (033) 333-1111, CDRRMO ICER, fire stations, police precincts, and hospitals.',
		'cta'   => 'Open Directory',
	),
);
?>
<section class="sec services-sec" id="services" aria-labelledby="hs">
	<div class="w">
		<div class="sec-hd">
			<div>
				<p class="sec-kicker">Direct Citizen Access</p>
				<h2 id="hs">Iloilo City Government Services</h2>
				<p class="sec-sub">Essential public portals, downloadable regulatory forms, procurement transparency, and city hotlines.</p>
			</div>
		</div>

		<div class="svc-grid">
			<?php foreach ( $services as $svc ) : ?>
				<a class="svc-card" href="<?php echo esc_attr( $svc['href'] ); ?>">
					<span class="svc-num"><?php echo esc_html( $svc['num'] ); ?></span>
					<h3><?php echo esc_html( $svc['title'] ); ?></h3>
					<p><?php echo esc_html( $svc['desc'] ); ?></p>
					<span class="svc-go"><?php echo esc_html( $svc['cta'] ); ?> &rarr;</span>
				</a>
			<?php endforeach; ?>
		</div>
	</div>
</section>
