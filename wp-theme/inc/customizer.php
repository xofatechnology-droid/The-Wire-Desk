<?php
/**
 * Customizer Support - CSS output for theme mods.
 *
 * @package The-Wire-Desk
 */

defined( 'ABSPATH' ) || exit;

/**
 * Output custom CSS based on Customizer settings.
 */
add_action( 'wp_head', 'twd_customizer_css' );

function twd_customizer_css() {
	$primary   = sanitize_hex_color( get_theme_mod( 'twd_primary_color', '#E50914' ) );
	$accent    = sanitize_hex_color( get_theme_mod( 'twd_accent_color', '#155EEF' ) );
	$tagline   = sanitize_text_field( get_theme_mod( 'twd_tagline', 'Real News. Clearer View.' ) );

	?>
	<style type="text/css" id="twd-customizer-css">
		:root {
			--twd-primary-red: <?php echo esc_html( $primary ); ?>;
			--twd-accent-blue: <?php echo esc_html( $accent ); ?>;
		}
		.btn-primary,
		.hero-category,
		.latest-news-header,
		.featured-category,
		.story-category,
		.category-section-header,
		.trending-header,
		.newsletter-btn,
		.footer-bottom a:hover,
		.footer-links a:hover {
			background-color: <?php echo esc_html( $primary ); ?>;
		}
		.latest-news-view-all:hover,
		.nav-item:hover > .dropdown,
		.nav-item:focus-within > .dropdown {
			background-color: <?php echo esc_html( $accent ); ?>;
		}
	</style>
	<?php
}