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
							echo '<svg class="logo-img" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
								<circle cx="24" cy="24" r="20" stroke="#E50914" stroke-width="3"/>
								<path d="M24 8L20 20L28 20L24 8Z" fill="#E50914"/>
								<path d="M14 28L24 28L24 40L14 40Z" fill="#E50914"/>
								<path d="M34 28L24 28L24 40L34 40Z" fill="#E50914"/>
							</svg>';
						}
						?>
						<div class="footer-brand-text">
							<span class="footer-logo">The-Wire-<span class="desk">Desk</span></span>
							<p class="footer-tagline"><?php echo esc_html( twd_get_mod( 'twd_tagline', 'Real News. Clearer View.' ) ); ?></p>
						</div>
						<p class="footer-desc"><?php esc_html_e( 'Your trusted source for breaking news, in-depth analysis, and comprehensive coverage of politics, business, technology, health, world affairs, entertainment, sports, and lifestyle.', 'twd' ); ?></p>

						<div class="footer-newsletter">
							<form action="<?php echo esc_url( home_url( '/newsletter' ) ); ?>" method="post">
								<?php wp_nonce_field( 'twd_newsletter', 'twd_newsletter_nonce' ); ?>
								<input type="email" name="email" placeholder="<?php esc_attr_e( 'Enter your email', 'twd' ); ?>" required>
								<button type="submit"><?php esc_html_e( 'Subscribe', 'twd' ); ?></button>
							</form>
						</div>

						<div class="footer-social">
							<?php
							$socials = array(
								'twd_facebook'  => array( 'url' => 'https://facebook.com/', 'label' => 'Facebook', 'icon' => 'M12 2.04C6.5 2.04 2 6.53 2 12.06c0 5.22 4.07 9.53 9.26 9.95.68.09.84-.25.84-.56v-3.14c-3.28.58-3.96-1.21-3.96-1.21-.52-1.23-1.28-1.48-1.28-1.48-1-.68.07-.67.07-.67 1.25.09.92 1.22 1.22 1.22 1.22 2.04 2.99 4.82 2.12 6.56 1.64.37-.97.62-1.95 1.02-2.85-2.6-.27-5.34-1.3-5.34-6.08 0-1.34.47-2.43 1.24-3.29-.12-.32-.58-1.61.1-3.37 0 0 1-.32 3.24 1.21.96-.27 1.98-.41 3-.44 1.06.03 2.04.25 3 .44 2.24-1.53 3.24-1.21 3.24-1.21.68 1.76.22 3.05.1 3.37.77.86 1.24 1.95 1.24 3.29 0 4.78-2.74 5.81-5.34 6.08.41.38.64.9.64 1.47v3.9c0 .31.15.66.83.55 5.21-.42 9.26-4.73 9.26-9.95 0-5.53-4.49-10.02-10-10.02z"/><path fill="currentColor" d="M12 17c-2.2 0-4-1.8-4-4 0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4z"/></svg>
							</a>
						<?php endforeach; ?>
						</div>
					</div>

					<div class="footer-col footer-links-col">
						<h2 class="footer-heading"><?php esc_html_e( 'Quick Links', 'twd' ); ?></h2>
						<ul class="footer-links">
							<li><a href="<?php echo esc_url( home_url() ); ?>"><?php esc_html_e( 'Home', 'twd' ); ?></a></li>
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
							$categories = get_categories( array( 'orderby' => 'name', 'order' => 'ASC', 'hide_empty' => true ) );
							foreach ( $categories as $cat ) :
								?>
								<li><a href="<?php echo esc_url( get_category_link( $cat->term_id ) ); ?>"><?php echo esc_html( $cat->name ); ?></a></li>
							<?php endforeach; ?>
						</ul>
					</div>

					<div class="footer-col footer-contact">
						<h2 class="footer-heading"><?php esc_html_e( 'Contact Us', 'twd' ); ?></h2>
						<?php
						$phone = twd_get_mod( 'twd_phone', '' );
						$email = twd_get_mod( 'twd_email', '' );
						$address = twd_get_mod( 'twd_address', '' );
						if ( $phone ) :
							?>
							<div class="contact-item">
								<strong>📞</strong>
								<span><?php echo esc_html( $phone ); ?></span>
							</div>
						<?php endif; ?>
						<?php if ( $email ) : ?>
							<div class="contact-item">
								<strong>✉️</strong>
								<span><?php echo esc_html( $email ); ?></span>
							</div>
						<?php endif; ?>
						<?php if ( $address ) : ?>
							<div class="contact-item">
								<strong>📍</strong>
								<span><?php echo esc_html( $address ); ?></span>
							</div>
						<?php endif; ?>
					</div>
				</div>
			</div>
		</div>

		<div class="footer-bottom">
			<div class="container">
				<div class="footer-copy">
					<p>&copy; <?php echo esc_html( date( 'Y' ) ); ?> The-Wire-Desk. All rights reserved.</p>
					<p class="footer-slogan"><?php esc_html_e( 'Designed for a better informed world.', 'twd' ); ?></p>
				</div>
				<nav class="footer-nav">
					<?php
					wp_nav_menu( array(
						'theme_location' => 'footer',
						'container'      => false,
						'items_wrap'     => '%3$s',
						'depth'          => 1,
					) );
					?>
				</nav>
			</div>
		</div>
	</footer>

	<?php wp_footer(); ?>
</body>
</html>