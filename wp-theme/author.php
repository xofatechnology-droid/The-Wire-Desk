<?php
/**
 * Author Archive Template
 *
 * @package The-Wire-Desk
 */

get_header();

$author = get_queried_object();
$author_name = esc_html( $author->display_name );
$author_bio = $author->description;
$author_avatar = get_avatar_url( $author->ID, array( 'size' => 120 ) );
$author_url = get_author_posts_url( $author->ID );
?>

	<section class="archive-header" style="text-align: center;">
		<div class="container">
			<div class="author-archive-header" style="display: flex; flex-direction: column; align-items: center; gap: 1rem; margin-bottom: 1rem;">
				<img src="<?php echo esc_url( $author_avatar ); ?>" alt="<?php echo $author_name; ?>" style="width: 120px; height: 120px; border-radius: 50%; object-fit: cover; border: 3px solid var(--twd-primary-red);">
				<h1 class="archive-title"><?php echo $author_name; ?></h1>
				<?php if ( $author_bio ) : ?>
					<p class="archive-subtitle"><?php echo wp_kses_post( $author_bio ); ?></p>
				<?php endif; ?>
			</div>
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
					echo '<p>' . esc_html__( 'No posts found by this author.', 'twd' ) . '</p>';
				endif;
				?>
			</div>
		</div>
	</section>

<?php get_footer(); ?>