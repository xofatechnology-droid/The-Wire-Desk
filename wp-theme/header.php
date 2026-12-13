<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<link rel="profile" href="https://gmpg.org/xfn/11">
	<link rel="pingback" href="<?php bloginfo( 'pingback_url' ); ?>">
	<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<a class="skip-link" href="#main-content"><?php esc_html_e( 'Skip to main content', 'twd' ); ?></a>

<header class="site-header" id="site-header">
	<div class="top-bar">
		<div class="container">
			<div class="top-bar-left">
				<div class="top-bar-item top-bar-date">
					<?php echo esc_html( current_time( 'M d, Y' ) ); ?>
				</div>
				<div class="top-bar-item top-bar-weather">
					<span class="weather-icon">☀️</span>
					<span class="weather-temp"><?php echo esc_html( get_theme_mod( 'twd_weather_temp', '28°C' ) ); ?> <?php echo esc_html( get_theme_mod( 'twd_weather_city', 'Lagos' ) ); ?></span>
				</div>
			</div>
			<div class="top-bar-right">
				<a class="top-bar-link" href="<?php echo esc_url( home_url( '/about-us' ) ); ?>"><?php esc_html_e( 'About Us', 'twd' ); ?></a>
				<a class="top-bar-link" href="<?php echo esc_url( home_url( '/contact-us' ) ); ?>"><?php esc_html_e( 'Contact', 'twd' ); ?></a>
				<a class="top-bar-link" href="<?php echo esc_url( home_url( '/advertise' ) ); ?>"><?php esc_html_e( 'Advertise', 'twd' ); ?></a>
				<div class="top-bar-social">
					<?php
					$socials = array(
						'twd_facebook'  => 'https://facebook.com/',
						'twd_twitter'   => 'https://twitter.com/',
						'twd_instagram' => 'https://instagram.com/',
						'twd_linkedin'  => 'https://linkedin.com/',
						'twd_youtube'   => 'https://youtube.com/',
					);
					foreach ( $socials as $key => $default ) {
						$url = twd_get_social( $key );
						if ( $url ) :
							?>
							<a class="social-icon" href="<?php echo esc_url( $url ); ?>" target="_blank" rel="noopener" aria-label="<?php echo esc_attr( $key ); ?>">
								<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm-2 15l-5-5 1.4-1.4L10 14.2l3.7-3.7 1.4 1.4L10 17zM12 17c-2.2 0-4-1.8-4-4 0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4zm4-10c0-1.1-.9-2-2-2s-2 .9-2 2 0 2 2 2 2-.9 2-2m-7 1c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2z"/></svg>
							</a>
						<?php endif;
					}
					?>
				</div>
			</div>
		</div>
	</div>

	<div class="main-branding">
		<div class="container">
			<div class="logo">
				<?php
				$custom_logo_id = get_theme_mod( 'custom_logo' );
				$logo_html = '';
				if ( $custom_logo_id ) {
					$logo_html = wp_get_attachment_image( $custom_logo_id, 'full', false, array( 'class' => 'logo-img' ) );
				} else {
					$logo_html = '<svg class="logo-img" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
						<circle cx="24" cy="24" r="20" stroke="#E50914" stroke-width="3"/>
						<path d="M24 8L20 20L28 20L24 8Z" fill="#E50914"/>
						<path d="M14 28L24 28L24 40L14 40Z" fill="#E50914"/>
						<path d="M34 28L24 28L24 40L34 40Z" fill="#E50914"/>
					</svg>';
				}
				echo $logo_html;
				?>
				<div class="logo-text">
					<span class="word">The-Wire-</span><span class="desk">Desk</span>
				</div>
				<div class="logo-tagline">
					<?php echo esc_html( twd_get_mod( 'twd_tagline', 'Real News. Clearer View.' ) ); ?>
				</div>
			</div>

			<div class="promo-banner">
				<div class="promo-globe"></div>
				<div class="promo-text">
					<?php esc_html_e( 'Trusted News', 'twd' ); ?> <span class="promo-highlight"><?php esc_html_e( 'For a Better Tomorrow', 'twd' ); ?></span>
				</div>
				<a class="promo-cta" href="<?php echo esc_url( home_url( '/newsletter' ) ); ?>"><?php esc_html_e( 'Stay Informed', 'twd' ); ?></a>
			</div>
		</div>
	</div>

	<nav class="main-nav">
		<div class="container nav-container">
			<button class="mobile-menu-toggle" aria-label="Toggle menu" aria-expanded="false">
				<svg viewBox="0 0 24 24" width="28" height="28"><path fill="currentColor" d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z"/></svg>
			</button>

			<ul class="nav-menu" id="primary-nav">
				<?php
				wp_nav_menu( array(
					'theme_location' => 'primary',
					'container'      => false,
					'menu_class'     => '',
					'items_wrap'     => '%3$s',
					'link_before'    => '<span>',
					'link_after'     => '</span>',
					'walker'         => new TWD_Nav_Walker(),
				) );
				?>
			</ul>

			<div class="nav-actions">
				<button class="search-toggle" aria-label="Search" id="search-toggle">
					<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
				</button>
			</div>
		</div>
	</nav>

	<!-- Search Modal -->
	<div class="search-modal" id="search-modal">
		<div class="search-modal-content">
			<button class="search-close" id="search-close" aria-label="Close search">
				<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
			</button>
			<form role="search" method="get" action="<?php echo esc_url( home_url( '/' ) ); ?>">
				<label class="sr-only"><?php esc_html_e( 'Search', 'twd' ); ?></label>
				<input type="search" name="s" placeholder="<?php esc_attr_e( 'Search news &hellip;', 'twd' ); ?>" required>
				<button type="submit" class="search-submit">
					<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
				</button>
			</form>
		</div>
	</div>

	<!-- Mobile Menu -->
	<div class="mobile-menu" id="mobile-menu">
		<button class="mobile-close" id="mobile-close" aria-label="Close menu">
			<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
		</button>
		<ul class="mobile-nav-menu" id="mobile-nav">
			<?php
			wp_nav_menu( array(
				'theme_location' => 'primary',
				'container'      => false,
				'items_wrap'     => '%3$s',
				'walker'         => new TWD_Mobile_Nav_Walker(),
			) );
			?>
		</ul>
	</div>
</header>

<main id="main-content">