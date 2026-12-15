<?php
/**
 * Category Archive Template
 *
 * @package The-Wire-Desk
 */

get_header();

$category = get_queried_object();
$cat_name = esc_html( $category->name );
$cat_slug = $category->slug;
$cat_color = twd_get_category_color( $cat_slug );
$cat_description = category_description();
?>

	<section class="archive-header" style="background: linear-gradient(135deg, <?php echo esc_attr( $cat_color ); ?> 0%, <?php echo esc_attr( $cat_color ); ?>dd 100%);">
		<div class="container">
			<h1 class="archive-title"><?php echo $cat_name; ?></h1>
			<?php if ( $cat_description ) : ?>
				<p class="archive-subtitle"><?php echo wp_kses_post( $cat_description ); ?></p>
			<?php else : ?>
				<p class="archive-subtitle"><?php printf( esc_html__( 'Latest news and stories from %s.', 'twd' ), $cat_name ); ?></p>
			<?php endif; ?>
		</div>
	</section>

	<section class="section">
		<div class="container">
			<div class="archive-grid">
				<?php
				if ( have_posts() ) :
					while ( have_posts() ) : the_post();
						$thumb_url = twd_get_featured_image( $post->ID, 'twd-story' );
					?>
						<article class="story-card">
							<a class="story-thumb" href="<?php echo esc_url( get_permalink() ); ?>">
								<img src="<?php echo esc_url( $thumb_url ); ?>" alt="<?php the_title_attribute(); ?>" loading="lazy">
							</a>
							<div class="story-info">
								<span class="story-category" style="color: <?php echo esc_attr( $cat_color ); ?>;"><?php echo $cat_name; ?></span>
								<h3 class="story-headline"><a href="<?php echo esc_url( get_permalink() ); ?>"><?php the_title(); ?></a></h3>
								<div class="story-meta">
									<span><?php echo esc_html( twd_time_ago() ); ?></span>
								</div>
							</div>
						</article>
					<?php endwhile;
				else :
					echo '<p>' . esc_html__( 'No posts found in this category.', 'twd' ) . '</p>';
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