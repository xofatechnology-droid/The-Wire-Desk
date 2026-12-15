	</main>

	<footer class="site-footer" id="site-footer">
		<div class="footer-top">
			<div class="container">
				<div class="footer-grid">
					<div class="footer-col footer-brand">
						<?php
						$custom_logo_id = get_theme_mod( 'custom_logo' );
						if ( $custom_logo_id ) {
							echo wp_get_attachment_image( $custom_logo_id, 'full', false, array( 'class' => 'logo-img' ) );
						} else {
							echo '<svg class="logo-img" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
								<circle cx="32" cy="32" r="20" fill="#E50914"/>
								<ellipse cx="32" cy="32" rx="28" ry="12" transform="rotate(-22 32 32)" stroke="#E50914" stroke-width="3" fill="none"/>
								<ellipse cx="32" cy="32" rx="19" ry="7" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="1.4" fill="none"/>
							</svg>';
						}
						?>
						<div class="footer-brand-text">
							<span class="footer-logo">The-Wire-<span class="desk">Desk</span></span>
							<p class="footer-tagline"><?php echo esc_html( twd_get_mod( 'twd_tagline', 'Real News. Clearer View.' ) ); ?></p>
						</div>
						<p class="footer-desc"><?php esc_html_e( 'Independent digital journalism delivering breaking news, economic analysis, and comprehensive coverage across Nigeria, Africa, and the world.', 'twd' ); ?></p>

						<div class="footer-newsletter">
							<form action="<?php echo esc_url( home_url( '/newsletter' ) ); ?>" method="post">
								<?php wp_nonce_field( 'twd_nonce', 'twd_newsletter_nonce' ); ?>
								<input type="email" name="email" placeholder="<?php esc_attr_e( 'Enter your email address', 'twd' ); ?>" required>
								<button type="submit"><?php esc_html_e( 'Subscribe', 'twd' ); ?></button>
							</form>
						</div>

						<div class="footer-social">
							<?php
							$socials = array(
								'twd_youtube'   => array(
									'label' => 'YouTube',
									'path'  => 'M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z',
								),
								'twd_facebook'  => array(
									'label' => 'Facebook',
									'path'  => 'M13.5 22v-8.8h3l.4-3.4h-3.4V7.6c0-1 .3-1.7 1.7-1.7h1.8V2.8c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.6v2.5H7v3.4h2.8V22h3.7z',
								),
								'twd_twitter'   => array(
									'label' => 'X',
									'path'  => 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
								),
								'twd_instagram' => array(
									'label' => 'Instagram',
									'path'  => 'M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.4-1.3.1-1.6.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4a3.9 3.9 0 0 1-1.4-.9 3.9 3.9 0 0 1-.9-1.4c-.2-.4-.4-1.1-.4-2.2-.1-1.3-.1-1.6-.1-4.9s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.2-.4 1.3-.1 1.6-.1 4.9-.1zm0 3.6a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zm0 10.2a4 4 0 1 1 0-8 4 4 0 0 1 0 8z',
								),
								'twd_linkedin'  => array(
									'label' => 'LinkedIn',
									'path'  => 'M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z',
								),
							);
							foreach ( $socials as $key => $meta ) :
								$url = twd_get_social( $key );
								if ( ! $url ) {
									$url = '#';
								}
								?>
								<a class="social-icon" href="<?php echo esc_url( $url ); ?>" target="_blank" rel="noopener noreferrer" aria-label="<?php echo esc_attr( $meta['label'] ); ?>">
									<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="<?php echo esc_attr( $meta['path'] ); ?>"/></svg>
								</a>
							<?php endforeach; ?>
						</div>
					</div>

					<div class="footer-col footer-links-col">
						<h2 class="footer-heading"><?php esc_html_e( 'Quick Links', 'twd' ); ?></h2>
						<ul class="footer-links">
							<li><a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Home', 'twd' ); ?></a></li>
							<li><a href="<?php echo esc_url( home_url( '/about-us' ) ); ?>"><?php esc_html_e( 'About Us', 'twd' ); ?></a></li>
							<li><a href="<?php echo esc_url( home_url( '/contact-us' ) ); ?>"><?php esc_html_e( 'Contact Us', 'twd' ); ?></a></li>
							<li><a href="<?php echo esc_url( home_url( '/advertise' ) ); ?>"><?php esc_html_e( 'Advertise', 'twd' ); ?></a></li>
							<li><a href="<?php echo esc_url( home_url( '/privacy-policy' ) ); ?>"><?php esc_html_e( 'Privacy Policy', 'twd' ); ?></a></li>
							<li><a href="<?php echo esc_url( home_url( '/terms-conditions' ) ); ?>"><?php esc_html_e( 'Terms of Use', 'twd' ); ?></a></li>
							<li><a href="<?php echo esc_url( home_url( '/editorial-policy' ) ); ?>"><?php esc_html_e( 'Editorial Policy', 'twd' ); ?></a></li>
							<li><a href="<?php echo esc_url( home_url( '/corrections-policy' ) ); ?>"><?php esc_html_e( 'Corrections Policy', 'twd' ); ?></a></li>
						</ul>
					</div>

					<div class="footer-col footer-categories">
						<h2 class="footer-heading"><?php esc_html_e( 'News Categories', 'twd' ); ?></h2>
						<ul class="footer-links">
							<?php
							$categories = get_categories( array( 'orderby' => 'name', 'order' => 'ASC', 'hide_empty' => false ) );
							foreach ( $categories as $cat ) :
								if ( 'uncategorized' === $cat->slug ) {
									continue;
								}
								?>
								<li><a href="<?php echo esc_url( get_category_link( $cat->term_id ) ); ?>"><?php echo esc_html( $cat->name ); ?></a></li>
							<?php endforeach; ?>
						</ul>
					</div>

					<div class="footer-col footer-contact">
						<h2 class="footer-heading"><?php esc_html_e( 'Contact Us', 'twd' ); ?></h2>
						<?php
						$phone   = twd_get_mod( 'twd_phone', '+234 (0) 800-WIRE-DESK' );
						$email   = twd_get_mod( 'twd_email', 'newsroom@the-wire-desk.example' );
						$address = twd_get_mod( 'twd_address', '15 Awolowo Road, Ikoyi, Lagos' );
						?>
						<div class="contact-item">
							<strong><?php esc_html_e( 'Phone:', 'twd' ); ?></strong>
							<span><?php echo esc_html( $phone ); ?></span>
						</div>
						<div class="contact-item">
							<strong><?php esc_html_e( 'Email:', 'twd' ); ?></strong>
							<span><?php echo esc_html( $email ); ?></span>
						</div>
						<div class="contact-item">
							<strong><?php esc_html_e( 'Bureau:', 'twd' ); ?></strong>
							<span><?php echo esc_html( $address ); ?></span>
						</div>
					</div>
				</div>
			</div>
		</div>

		<div class="footer-bottom">
			<div class="container">
				<div class="footer-copy">
					<p>&copy; <?php echo esc_html( gmdate( 'Y' ) ); ?> <?php echo esc_html( get_bloginfo( 'name' ) ?: 'The-Wire-Desk' ); ?>. <?php esc_html_e( 'All rights reserved.', 'twd' ); ?></p>
					<p class="footer-slogan"><?php esc_html_e( 'Designed for a better informed world.', 'twd' ); ?></p>
				</div>
				<nav class="footer-nav" aria-label="<?php esc_attr_e( 'Footer navigation', 'twd' ); ?>">
					<?php
					if ( has_nav_menu( 'footer' ) ) {
						wp_nav_menu( array(
							'theme_location' => 'footer',
							'container'      => false,
							'items_wrap'     => '%3$s',
							'depth'          => 1,
						) );
					} else {
						echo '<a href="' . esc_url( home_url( '/privacy-policy' ) ) . '">' . esc_html__( 'Privacy Policy', 'twd' ) . '</a>';
						echo '<a href="' . esc_url( home_url( '/terms-conditions' ) ) . '">' . esc_html__( 'Terms of Use', 'twd' ) . '</a>';
					}
					?>
					<a href="#site-header" class="back-to-top" aria-label="<?php esc_attr_e( 'Back to top', 'twd' ); ?>">&uarr;</a>
				</nav>
			</div>
		</div>
	</footer>

	<?php wp_footer(); ?>
</body>
</html>