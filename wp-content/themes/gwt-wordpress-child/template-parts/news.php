<?php
/**
 * Front Page Section: Latest News & Civic Updates
 *
 * @package gwt-wordpress-child
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
?>
<section class="sec" id="news" aria-labelledby="hn">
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
