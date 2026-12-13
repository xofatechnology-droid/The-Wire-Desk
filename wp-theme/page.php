<?php
/**
 * Page Template
 *
 * @package The-Wire-Desk
 */

get_header();

while ( have_posts() ) : the_post();
	?>
	<section class="section" style="padding: 3rem 0;">
		<div class="container">
			<article class="post-<?php the_ID(); ?>" <?php post_class( 'content-page' ); ?>>
				<?php if ( has_post_thumbnail() ) : ?>
					<div class="article-featured-image" style="height: 300px; margin-bottom: 2rem;">
						<?php the_post_thumbnail( 'large', array( 'class' => 'attachment-large size-large', 'loading' => 'lazy' ) ); ?>
					</div>
				<?php endif; ?>
				<header class="entry-header">
					<h1 class="entry-title" style="font-size: 2.5rem; margin-bottom: 1.5rem;"><?php the_title(); ?></h1>
				</header>
				<div class="entry-content">
					<?php the_content(); ?>
				</div>
			</article>
		</div>
	</section>
	<?php
endwhile;
wp_reset_postdata();
get_footer();