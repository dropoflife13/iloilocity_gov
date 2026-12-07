<?php
/**
 * Front Page Template — Iloilo City Government (GWT Child Theme)
 *
 * Renders the modernized Iloilo City civic sections inside #iloilo-proto-root
 * between GWT 27.0.0's mandatory corporate header (GOVPH bar, accessibility tools)
 * and monochrome GOVPH footer, housing the City Seal lockup and live PST clock
 * cleanly inside the Hero masthead bar on the front page.
 *
 * @package gwt-wordpress-child
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$proto_assets = get_stylesheet_directory_uri() . '/assets/prototype/assets';

get_header();
?>

<div id="main-content">
<div id="iloilo-proto-root">
	<main id="app" tabindex="-1">
		<div class="view" data-v="home">

			<section class="hero" aria-labelledby="hero-title">
				<div class="hero-bg">
					<img src="<?php echo esc_url( $proto_assets . '/hero-city-hall.jpg' ); ?>" alt="Iloilo City Hall civic facade at Plaza Libertad, Iloilo City" decoding="async" fetchpriority="high">
				</div>

				<div class="w hero-masthead-bar">
					<a class="hero-agency-lockup" href="<?php echo esc_url( home_url( '/' ) ); ?>" rel="home">
						<span class="hero-agency-seal">
							<img src="<?php echo esc_url( $proto_assets . '/iloilo-city-seal.png' ); ?>" alt="Official Seal of the City of Iloilo" width="60" height="60" decoding="async">
						</span>
						<span class="hero-agency-text">
							<span class="hero-agency-republic">Republic of the Philippines</span>
							<span class="hero-agency-name">City Government of Iloilo</span>
							<span class="hero-agency-tagline">Pamilyang Ilonggo, ang una kag sentro sa aton nga serbisyo</span>
						</span>
					</a>

					<div class="hero-pst-box" role="region" aria-label="Philippine Standard Time">
						<span class="hero-pst-label">Philippine Standard Time</span>
						<span id="clock" class="clock" aria-live="off">Philippine Standard Time</span>
					</div>
				</div>

				<div class="w hero-grid">
					<div class="hero-copy">
						<p class="hero-eyebrow">Official Civic Portal · Plaza Libertad, Iloilo City</p>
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

			<div class="bulletin" role="region" aria-label="Latest civic announcements">
				<div class="w bulletin-in">
					<span class="bulletin-badge">LATEST</span>
					<div class="bulletin-viewport">
						<div class="bulletin-track" id="bulletin-track">
							<div class="bulletin-group">
								<span class="bulletin-item">Welcome to the Official Iloilo City Government Website! For inquiries regarding our services, please refer to the Contact Us page.</span>
								<span class="bulletin-item">City Hall Hotline: Call (033) 333-1111 for public service inquiries, business permit assistance, and directory routing.</span>
								<span class="bulletin-item">Online Citizen Services: Apply for Business Permits (eLGU-BPLS) and download Office of the Building Official (OBO) forms anytime.</span>
								<span class="bulletin-item">Public Accountability: Bids and Awards Committee notices (series 378–365), LGSF reports, and PPP documents are open under Transparency.</span>
							</div>
							<div class="bulletin-group" aria-hidden="true">
								<span class="bulletin-item">Welcome to the Official Iloilo City Government Website! For inquiries regarding our services, please refer to the Contact Us page.</span>
								<span class="bulletin-item">City Hall Hotline: Call (033) 333-1111 for public service inquiries, business permit assistance, and directory routing.</span>
								<span class="bulletin-item">Online Citizen Services: Apply for Business Permits (eLGU-BPLS) and download Office of the Building Official (OBO) forms anytime.</span>
								<span class="bulletin-item">Public Accountability: Bids and Awards Committee notices (series 378–365), LGSF reports, and PPP documents are open under Transparency.</span>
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

			<section class="sec reveal" id="officials" aria-labelledby="officials-heading">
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
									<img src="<?php echo esc_url( $proto_assets . '/officials/mayor-raisa-trenas.jpg' ); ?>" alt="Hon. Raisa S. Treñas, City Mayor of Iloilo" width="76" height="76" loading="lazy" decoding="async">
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

			<section class="sec reveal" id="news" aria-labelledby="hn">
				<div class="w">
					<div class="sec-hd">
						<div>
							<p class="sec-kicker">Public Information Office &amp; ICTMO</p>
							<h2 id="hn">Latest News &amp; Civic Updates</h2>
						</div>
					</div>

					<div class="news-grid">
						<article class="pn news-card">
							<header class="news-card-hd">
								<span class="news-tag">Official Feed</span>
								<strong>Iloilo City Government</strong>
							</header>
							<div class="news-card-body">
								<div class="news-meta">400K followers · City Hall Hotline: <a href="tel:+63333331111">(033) 333-1111</a></div>
								<p>Official announcements, community programs, and daily civic highlights from Plaza Libertad.</p>
								<div class="news-post">
									<strong>TODAY’S HIGHLIGHTS · Dec 2, 2026</strong>
									<p>Antes magtakup ang adlaw, aton balikan ang mga gin pang-ubra kag serbisyo para sa pamilyang Ilonggo.</p>
								</div>
								<a class="news-btn" href="https://www.facebook.com/iloilocitygov" target="_blank" rel="noopener noreferrer">Follow @iloilocitygov</a>
							</div>
						</article>

						<article class="pn news-card news-media">
							<div class="news-tabs" id="news-tabs" role="tablist" aria-label="Civic media channels">
								<button type="button" role="tab" aria-selected="true" data-tab="photos">Photos</button>
								<button type="button" role="tab" aria-selected="false" data-tab="videos">Videos</button>
								<button type="button" role="tab" aria-selected="false" data-tab="live">Live</button>
							</div>
							<div id="news-media-body" class="news-media-body" aria-live="polite">
								<h3>Official photo highlights</h3>
								<p>Browse civic event coverage, community outreach, and public infrastructure milestones from the Iloilo City Public Information Office.</p>
								<a class="news-btn" href="#history">Explore City Profile &amp; Gallery</a>
							</div>
						</article>

						<article class="pn news-card">
							<header class="news-card-hd">
								<span class="news-tag">Traffic Live</span>
								<strong>ICTMO Advisory</strong>
							</header>
							<div class="news-card-body">
								<div class="news-meta">Iloilo City Traffic &amp; Transportation Management Office · 33K followers</div>
								<p>Real-time road closures, rerouting plans, and commuter advisories across all seven districts.</p>
								<div class="news-post">
									<strong>Traffic &amp; Event Advisory · Dec 2, 2026</strong>
									<p>Technical Working Group coordination for Dinagyang 2027 festival corridors and central district traffic flow.</p>
								</div>
								<a class="news-btn" href="<?php echo esc_url( home_url( '/contact-us/' ) ); ?>">View Emergency &amp; Traffic Hotlines</a>
							</div>
						</article>
					</div>
				</div>
			</section>

			<section class="sec reveal" id="bantay" aria-labelledby="hb">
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

			<section class="sec services-sec reveal" id="services" aria-labelledby="hs">
				<div class="w">
					<div class="sec-hd">
						<div>
							<p class="sec-kicker">Direct Citizen Access</p>
							<h2 id="hs">Iloilo City Government Services</h2>
							<p class="sec-sub">Essential public portals, downloadable regulatory forms, procurement transparency, and city hotlines.</p>
						</div>
					</div>

					<div class="svc-grid">
						<a class="svc-card" href="#permits">
							<span class="svc-num">01</span>
							<h3>eLGU-BPLS &amp; Business Permits</h3>
							<p>Apply for new business permits, annual renewals, licensing requirements, and offsite payment schedules.</p>
							<span class="svc-go">Open Permits Portal &rarr;</span>
						</a>

						<a class="svc-card" href="#obo">
							<span class="svc-num">02</span>
							<h3>OBO Downloadable Forms</h3>
							<p>Access official Office of the Building Official application templates and structural requirement checklists.</p>
							<span class="svc-go">Browse OBO Forms &rarr;</span>
						</a>

						<a class="svc-card" href="#bac">
							<span class="svc-num">03</span>
							<h3>Bids and Awards Committee</h3>
							<p>Search active procurement notices, infrastructure biddings, goods requisitions, and PR records.</p>
							<span class="svc-go">Inspect BAC Notices &rarr;</span>
						</a>

						<a class="svc-card" href="#seal">
							<span class="svc-num">04</span>
							<h3>Philippine Transparency Seal</h3>
							<p>Review full budget disclosures, annual procurement plans, R.A. 10155 compliance, and audit reports.</p>
							<span class="svc-go">View Transparency Seal &rarr;</span>
						</a>

						<a class="svc-card" href="#charter">
							<span class="svc-num">05</span>
							<h3>Citizen’s Charter</h3>
							<p>Check step-by-step front-line service procedures, fees, and turnaround commitments across city offices.</p>
							<span class="svc-go">Read Citizen’s Charter &rarr;</span>
						</a>

						<a class="svc-card" href="#contact">
							<span class="svc-num">06</span>
							<h3>Contact &amp; Emergency Hotlines</h3>
							<p>Reach City Hall at (033) 333-1111, CDRRMO ICER, fire stations, police precincts, and hospitals.</p>
							<span class="svc-go">Open Directory &rarr;</span>
						</a>
					</div>
				</div>
			</section>

		</div>
		<div class="view" data-v="sub" id="sub-view" hidden></div>
	</main>
</div>
</div>

<?php
get_footer();
