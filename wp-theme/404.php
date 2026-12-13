<?php
/**
 * 404 Template
 *
 * @package The-Wire-Desk
 */

get_header();
?>

	<section class="section" style="padding: 5rem 0; text-align: center;">
		<div class="container">
			<div class="error-content" style="max-width: 600px; margin: 0 auto;">
				<h1 style="font-size: 6rem; font-weight: 800; color: var(--twd-primary-red); line-height: 1; margin-bottom: 1rem;">404</h1>
				<h2 style="font-size: 1.75rem; margin-bottom: 1rem;"><?php esc_html_e( 'Page Not Found', 'twd' ); ?></h2>
				<p style="font-size: 1.125rem; color: var(--twd-text-secondary); margin-bottom: 2rem;">
					<?php esc_html_e( 'The page you are looking for might have been removed or is temporarily unavailable.', 'twd' ); ?>
				</p>
				<a href="<?php echo esc_url( home_url() ); ?>" class="btn btn-primary"><?php esc_html_e( 'Return to Homepage', 'twd' ); ?></a>
			</div>
		</div>
	</section>

<?php get_footer(); ?>