<?php
/**
 * Archive Template
 *
 * @package The-Wire-Desk
 */

get_header();

$archive_title = is_post_type_archive() ? post_type_archive_title( '', false ) : __( 'Archives', 'twd' );
?>

	<section class="archive-header">
		<div class="container">
			<h1 class="archive-title"><?php echo esc_html( $archive_title ); ?></h1>
			<p class="archive-subtitle"><?php esc_html_e( 'Browse our collection of news and stories.', 'twd' ); ?></p>
		</div>
	</section>

	<section class="section">
		<div class="container">
			<div class="archive-grid">
				<?php
				if ( have_posts() ) :
					while ( have_posts() ) : the_post();
						$categories = get_the_category();
						$cat_name   = $categories ? esc_html( $categories[0]->name ) : '';
						$cat_slug   = $categories ? $categories[0]->slug : '';
						$thumb_url  = twd_get_featured_image( $post->ID, 'twd-story' );
					?>
						<article class="story-card">
							<a class="story-thumb" href="<?php echo esc_url( get_permalink() ); ?>">
								<img src="<?php echo esc_url( $thumb_url ); ?>" alt="<?php the_title_attribute(); ?>" loading="lazy">
							</a>
							<div class="story-info">
								<?php if ( $cat_name ) : ?>
									<span class="story-category" style="color: <?php echo esc_attr( twd_get_category_color( $cat_slug ) ); ?>;"><?php echo $cat_name; ?></span>
								<?php endif; ?>
								<h3 class="story-headline"><a href="<?php echo esc_url( get_permalink() ); ?>"><?php the_title(); ?></a></h3>
								<div class="story-meta">
									<span><?php echo esc_html( twd_time_ago() ); ?></span>
								</div>
							</div>
						</article>
					<?php endwhile;
				else :
					echo '<p>' . esc_html__( 'No posts found.', 'twd' ) . '</p>';
				endif;
				?>
			</div>

			<?php
			if ( get_next_posts_link() || get_previous_posts_link() ) :
				?>
				<div class="archive-pagination" style="display: flex; justify-content: space-between; margin-top: 2rem;">
					<div><?php previous_posts_link( __( 'Newer Posts', 'twd' ) ); ?></div>
					<div><?php next_posts_link( __( 'Older Posts', 'twd' ) ); ?></div>
				</div>
				<?php
			endif;
			?>
		</div>
	</section>

<?php get_footer(); ?>