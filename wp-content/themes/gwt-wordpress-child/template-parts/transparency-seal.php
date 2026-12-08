<?php
/**
 * Page Partial: Transparency Seal Layout, Quick Access Sidebar & Dedicated Section Cards
 *
 * @package gwt-wordpress-child
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$wp_route      = isset( $args['wp_route'] ) ? (string) $args['wp_route'] : 'seal';
$parent_images = get_template_directory_uri() . '/images';

$ts_sections = array(
	'fdp'     => array(
		'nav_label'    => 'Full Disclosure Policy',
		'title'        => 'FULL DISCLOSURE POLICY',
		'subtitle'     => 'The Full Disclosure Policy promotes transparency by requiring government agencies to disclose budget allocations, expenditures, and financial reports to the public.',
		'info_heading' => 'LOCAL GOVERNMENT SUPPORT FUNDS',
		'info_p1'      => 'The Full Disclosure Policy ensures that all financial transactions and budget utilization are made available to the public, promoting accountability and good governance.',
		'info_p2'      => 'This includes detailed information about budget allocations, expenditures, procurement activities, and financial reports.',
		'cta_label'    => 'View Local Government Support Funds',
		'cta_url'      => 'https://alapaap.dict.gov.ph/~fiisuwarkido/local-government-support-funds/',
		'cta_caption'  => 'Click to open the complete disclosure details in a new tab',
		'list_heading' => "WHAT'S INCLUDED",
		'list_items'   => array(
			'Annual budget and financial plans',
			'Quarterly expenditure reports',
			'Procurement plans and contract awards',
			'Local Government Support Funds utilization',
		),
	),
	'charter' => array(
		'nav_label'    => "Citizen's Charter",
		'title'        => "CITIZEN'S CHARTER",
		'subtitle'     => "The Citizen's Charter is a document that outlines the services provided by government agencies, including service standards, requirements, fees, and processing times.",
		'info_heading' => "ABOUT THE CITIZEN'S CHARTER",
		'info_p1'      => "The Citizen's Charter serves as a guide for citizens to understand government services, promoting transparency and accountability in service delivery.",
		'info_p2'      => 'It contains detailed information about service procedures, required documents, processing timeframes, and the offices responsible for each service.',
		'cta_label'    => "View Full Citizen's Charter",
		'cta_url'      => 'https://alapaap.dict.gov.ph/~fiisuwarkido/citizens-charter/',
		'cta_caption'  => "Click to open the complete Citizen's Charter in a new tab",
		'list_heading' => 'KEY BENEFITS',
		'list_items'   => array(
			'Clear service standards and expectations',
			'Transparent processing times and fees',
			'Accountability in government service delivery',
			'Easy access to service information',
		),
	),
	'bac'     => array(
		'nav_label'    => 'Bid and Awards Committee',
		'title'        => 'BID AND AWARDS COMMITTEE',
		'subtitle'     => 'The Bids and Awards Committee (BAC) ensures transparent, competitive, and fair procurement processes in accordance with Republic Act No. 9184.',
		'info_heading' => 'ABOUT THE BAC',
		'info_p1'      => 'The Bids and Awards Committee is responsible for ensuring that government procurement follows proper procedures, maintains transparency, and provides equal opportunity to all qualified bidders.',
		'info_p2'      => 'The BAC oversees the entire procurement process from planning to contract award, ensuring compliance with all relevant laws and regulations.',
		'cta_label'    => 'View Bids and Awards Committee',
		'cta_url'      => 'https://alapaap.dict.gov.ph/~fiisuwarkido/bids-and-awards-committee/',
		'cta_caption'  => 'Click to open Bids and Awards Committee records in a new tab',
		'list_heading' => 'KEY RESPONSIBILITIES',
		'list_items'   => array(
			'Conduct pre-procurement and pre-bid conferences',
			'Evaluate bids and proposals from suppliers',
			'Post opportunities and award notices',
			'Ensure transparency in procurement processes',
			'Recommend contract awards to the Head of Agency',
		),
	),
	'ppp'     => array(
		'nav_label'    => 'Public-Private Partnership',
		'title'        => 'PUBLIC-PRIVATE PARTNERSHIP PROJECTS',
		'subtitle'     => 'Public-Private Partnerships (PPP) are contractual agreements between the government and private sector entities for the delivery of infrastructure projects and services.',
		'info_heading' => 'ABOUT PPP PROJECTS',
		'info_p1'      => 'PPP projects leverage private sector expertise, innovation, and capital to develop and operate public infrastructure, reducing the burden on government resources while maintaining public service standards.',
		'info_p2'      => 'These partnerships bring efficiency, advanced technology, and improved service delivery to essential public infrastructure and services.',
		'cta_label'    => 'View Public-Private Partnership Projects',
		'cta_url'      => 'https://alapaap.dict.gov.ph/~fiisuwarkido/public-private-partnership/',
		'cta_caption'  => 'Click to open Public-Private Partnership project records in a new tab',
		'list_heading' => 'PROJECT AREAS',
		'list_items'   => array(
			'Transportation infrastructure (roads, bridges, airports)',
			'Water supply and sewerage systems',
			'Energy and power generation facilities',
			'Information and communications technology',
			'Health and education facilities',
		),
	),
);
?>
<div id="main-content" class="wp-transparency-layout">
	<aside class="wp-dict-sidebar" aria-label="Transparency Quick Access">
		<nav class="wp-dict-nav" aria-label="Transparency Quick Access">
			<div class="wp-dict-nav-hd">
				<strong>Quick Access</strong>
				<span>Navigate sections</span>
			</div>
			<button type="button" class="wp-dict-nav-link is-active" data-ts-panel="seal" aria-current="page">Transparency Seal</button>
			<?php foreach ( $ts_sections as $panel_key => $section ) : ?>
				<button type="button" class="wp-dict-nav-link" data-ts-panel="<?php echo esc_attr( $panel_key ); ?>"><?php echo esc_html( $section['nav_label'] ); ?></button>
			<?php endforeach; ?>
			<div class="wp-dict-nav-foot">Building trust through transparency</div>
		</nav>
		<div class="wp-dict-seal-card foi_widget">
			<a href="https://www.foi.gov.ph" target="_blank" rel="noopener noreferrer">
				<img id="foi-logo" src="<?php echo esc_url( $parent_images . '/foi-logo-160x160.png' ); ?>" alt="Freedom of Information (FOI) Philippines Logo" width="160" height="160" decoding="async">
			</a>
			<p><strong>Freedom of Information</strong><br><small>Request public records at foi.gov.ph</small></p>
		</div>
	</aside>

	<div class="wp-transparency-main">
		<div id="iloilo-proto-root" data-ts-panel="seal">
			<main id="app" tabindex="-1">
				<div
					class="view"
					data-v="sub"
					id="sub-view"
					data-wp-route="<?php echo esc_attr( $wp_route ); ?>"
					data-tp-seal-url="<?php echo esc_url( $parent_images . '/transparency-seal-160x160.png' ); ?>"
				></div>
			</main>
		</div>

		<?php foreach ( $ts_sections as $panel_key => $section ) : ?>
			<section class="wp-ts-panel" data-ts-panel="<?php echo esc_attr( $panel_key ); ?>" aria-labelledby="ts-heading-<?php echo esc_attr( $panel_key ); ?>" hidden>
				<div class="wp-ts-card-frame">
					<div class="wp-ts-card">
						<div class="wp-ts-card-hd">
							<span class="wp-ts-card-icon" aria-hidden="true">
								<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12l2 2 4-4"/><rect x="4" y="3" width="16" height="18" rx="3"/></svg>
							</span>
							<h2 id="ts-heading-<?php echo esc_attr( $panel_key ); ?>"><?php echo esc_html( $section['title'] ); ?></h2>
							<p class="wp-ts-card-sub"><?php echo esc_html( $section['subtitle'] ); ?></p>
						</div>

						<div class="wp-ts-callout wp-ts-callout--info">
							<h3><?php echo esc_html( $section['info_heading'] ); ?></h3>
							<p><?php echo esc_html( $section['info_p1'] ); ?></p>
							<p><?php echo esc_html( $section['info_p2'] ); ?></p>
						</div>

						<div class="wp-ts-cta-wrap">
							<a class="wp-ts-cta" href="<?php echo esc_url( $section['cta_url'] ); ?>" target="_blank" rel="noopener noreferrer">
								<span><?php echo esc_html( $section['cta_label'] ); ?></span>
								<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h7v7"/><path d="M13 3L6 10"/><path d="M11 9v4H3V5h4"/></svg>
							</a>
							<p class="wp-ts-cta-caption"><?php echo esc_html( $section['cta_caption'] ); ?></p>
						</div>

						<div class="wp-ts-callout wp-ts-callout--highlights">
							<h3><?php echo esc_html( $section['list_heading'] ); ?></h3>
							<ul class="wp-ts-list">
								<?php foreach ( $section['list_items'] as $item ) : ?>
									<li><?php echo esc_html( $item ); ?></li>
								<?php endforeach; ?>
							</ul>
						</div>
					</div>
				</div>
			</section>
		<?php endforeach; ?>
	</div>
</div>
