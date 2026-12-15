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
						'twd_youtube'   => array(
							'label' => __( 'YouTube', 'twd' ),
							'svg'   => '<path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/>',
						),
						'twd_facebook'  => array(
							'label' => __( 'Facebook', 'twd' ),
							'svg'   => '<path fill="currentColor" d="M13.5 22v-8.8h3l.5-3.4h-3.5V7.6c0-1 .3-1.7 1.7-1.7h1.8V2.8c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.6v2.5H6.8v3.4h3V22h3.7z"/>',
						),
						'twd_twitter'   => array(
							'label' => __( 'X (Twitter)', 'twd' ),
							'svg'   => '<path fill="currentColor" d="M18.2 2.25h3.3l-7.2 8.26L22.8 21.75h-6.6l-5.2-6.8-5.9 6.8H1.8l7.7-8.83L1.2 2.25h6.8l4.7 6.2 5.5-6.2zm-1.1 17.5h1.8L6.9 4.1H5l12.1 15.65z"/>',
						),
						'twd_instagram' => array(
							'label' => __( 'Instagram', 'twd' ),
							'svg'   => '<path fill="currentColor" d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.4-1.3.1-1.6.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4a3.9 3.9 0 0 1-1.4-.9 3.9 3.9 0 0 1-.9-1.4c-.2-.4-.4-1.1-.4-2.2-.1-1.3-.1-1.6-.1-4.9s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.2-.4 1.3-.1 1.6-.1 4.9-.1zm0 3.8a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 9.9a3.9 3.9 0 1 1 0-7.8 3.9 3.9 0 0 1 0 7.8zm6.2-11.4a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8z"/>',
						),
						'twd_linkedin'  => array(
							'label' => __( 'LinkedIn', 'twd' ),
							'svg'   => '<path fill="currentColor" d="M6.9 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM3 8.5h3.8V21H3V8.5zm6.5 0h3.6v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-3.8v-5.9c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V21H9.5V8.5z"/>',
						),
					);
					foreach ( $socials as $key => $info ) {
						$url = twd_get_social( $key );
						if ( $url ) :
							?>
							<a class="social-icon" href="<?php echo esc_url( $url ); ?>" target="_blank" rel="noopener noreferrer" aria-label="<?php echo esc_attr( $info['label'] ); ?>">
								<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><?php echo $info['svg']; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></svg>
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