<?php
/**
 * Single Post Template — Article Page
 *
 * @package The-Wire-Desk
 */

get_header();

while ( have_posts() ) : the_post();
	$categories = get_the_category();
	$cat_name   = $categories ? esc_html( $categories[0]->name ) : '';
	$cat_slug   = $categories ? $categories[0]->slug : '';
	$cat_link   = $categories ? get_category_link( $categories[0]->term_id ) : home_url();
	$thumb_url  = twd_get_featured_image( $post->ID, 'large' );
	$author_id  = get_the_author_meta( 'ID' );
	$author_url = get_author_posts_url( $author_id );
	$author_name = get_the_author();
	$author_avatar = get_avatar_url( $author_id, array( 'size' => 40 ) );
?>

	<!-- Breadcrumb -->
	<nav class="breadcrumb" aria-label="breadcrumb">
		<div class="container">
			<a href="<?php echo esc_url( home_url() ); ?>"><?php esc_html_e( 'Home', 'twd' ); ?></a>
			<span class="sep"> › </span>
			<a href="<?php echo esc_url( $cat_link ); ?>"><?php echo $cat_name; ?></a>
			<span class="sep"> › </span>
			<span class="breadcrumb-current"><?php the_title(); ?></span>
		</div>
	</nav>

	<!-- Article Header -->
	<section class="article-header" style="background: linear-gradient(135deg, var(--twd-light-grey) 0%, #fafafa 100%); padding: 3rem 0; border-bottom: 1px solid var(--twd-border);">
		<div class="container">
			<?php if ( $cat_name ) : ?>
				<span class="article-category" style="background-color: <?php echo esc_attr( twd_get_category_color( $cat_slug ) ); ?>20; color: <?php echo esc_attr( twd_get_category_color( $cat_slug ) ); ?>; padding: 0.4rem 0.8rem; border-radius: var(--twd-radius); font-size: 0.8rem;"><?php echo $cat_name; ?></span>
			<?php endif; ?>
			<h1 class="article-headline"><?php the_title(); ?></h1>
			<p class="article-subtitle"><?php echo wp_kses_post( get_the_excerpt() ); ?></p>
			
			<div class="article-meta">
				<div class="article-author">
					<div class="author-avatar">
						<img src="<?php echo esc_url( $author_avatar ); ?>" alt="<?php echo esc_attr( $author_name ); ?>" loading="lazy">
					</div>
					<div>
						<div class="author-name"><a href="<?php echo esc_url( $author_url ); ?>"><?php echo esc_html( $author_name ); ?></a></div>
					</div>
				</div>
				<div class="article-date">
					<time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>"><?php echo esc_html( get_the_date( 'M j, Y' ) ); ?></time>
				</div>
				<?php if ( get_the_modified_date() !== get_the_date() ) : ?>
					<div class="article-updated">
						<?php esc_html_e( 'Updated', 'twd' ); ?> <time datetime="<?php echo esc_attr( get_the_modified_date( 'c' ) ); ?>"><?php echo esc_html( get_the_modified_date( 'M j, Y' ) ); ?></time>
					</div>
				<?php endif; ?>
			</div>
		</div>
	</section>

	<!-- Single Layout -->
	<section class="single-layout" style="padding: 3rem 0;">
		<div class="container">
			<div class="article-main">
				<!-- Featured Image -->
				<?php if ( has_post_thumbnail() ) : ?>
					<div class="article-featured-image">
						<img src="<?php echo esc_url( $thumb_url ); ?>" alt="<?php the_title_attribute(); ?>" loading="lazy">
					</div>
				<?php endif; ?>

				<!-- Article Content -->
				<div class="article-content">
					<?php the_content(); ?>
				</div>

				<!-- Social Share -->
				<div class="social-share">
					<button class="share-btn" onclick="window.location.href='https://facebook.com/sharer/sharer.php?u='+encodeURIComponent(window.location.href)" title="Share on Facebook">
						<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2.04C6.5 2.04 2 6.53 2 12.06c0 5.22 4.07 9.53 9.26 9.95.68.09.84-.25.84-.56v-3.14c-3.28.58-3.96-1.21-3.96-1.21-.52-1.23-1.28-1.48-1.28-1.48-1-.68.07-.67.07-.67 1.25.09.92 1.22 1.22 1.22 1.22 2.04 2.99 4.82 2.12 6.56 1.64.37-.97.62-1.95 1.02-2.85-2.6-.27-5.34-1.3-5.34-6.08 0-1.34.47-2.43 1.24-3.29-.12-.32-.58-1.61.1-3.37 0 0 1-.32 3.24 1.21.96-.27 1.98-.41 3-.44 1.06.03 2.04.25 3 .44 2.24-1.53 3.24-1.21 3.24-1.21.68 1.76.22 3.05.1 3.37.77.86 1.24 1.95 1.24 3.29 0 4.78-2.74 5.81-5.34 6.08.41.38.64.9.64 1.47v3.9c0 .31.15.66.83.55 5.21-.42 9.26-4.73 9.26-9.95 0-5.53-4.49-10.02-10-10.02z"/></svg>
					</button>
					<button class="share-btn" onclick="window.location.href='https://twitter.com/intent/tweet?url='+encodeURIComponent(window.location.href)+'&text='+encodeURIComponent(document.title)" title="Share on Twitter">
						<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231z"/></svg>
					</button>
					<button class="share-btn" onclick="window.location.href='https://linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(window.location.href)" title="Share on LinkedIn">
						<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.784 1.764-1.75 1.764zm13.5 12.268H9v-4.669c0-2.064 1.5-3.729 3.5-3.729s3.5 1.665 3.5 3.729zm-3.5-13.324c-1.75 0-3.175 1.083-3.175 2.475v2.843h-3V9h2.678c.316-.579.962-1.01 1.75-1.01 1.19 0 1.843.695 1.843 1.691v2.25H12v4.127h3v-4.127c0-1.095-.743-1.69-1.843-1.69z"/></svg>
					</button>
					<button class="share-btn" onclick="window.location.href='mailto:?subject='+encodeURIComponent(document.title)+'&body='+encodeURIComponent(window.location.href)" title="Share via Email">
						<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5V6L4 6c0 .55.45 1 1 1h14c.55 0 1-.45 1-1z"/></svg>
					</button>
				</div>

				<!-- Reading Progress -->
				<div class="reading-progress-container">
					<div class="reading-progress-bar"></div>
				</div>

				<!-- Related Stories -->
				<div class="related-stories">
					<h3><?php esc_html_e( 'Related Stories', 'twd' ); ?></h3>
					<div class="related-grid">
						<?php
						$related = get_posts( array(
							'posts_per_page' => 3,
							'post_status'    => 'publish',
							'category__in'   => $categories ? array( $categories[0]->term_id ) : array(),
							'post__not_in'   => array( get_the_ID() ),
							'orderby'        => 'date',
							'order'          => 'DESC',
						) );
						foreach ( $related as $post ) : setup_postdata( $post );
							$related_thumb = twd_get_featured_image( $post->ID, 'twd-story' );
						?>
							<a class="related-card" href="<?php echo esc_url( get_permalink() ); ?>">
								<div class="related-thumb">
									<img src="<?php echo esc_url( $related_thumb ); ?>" alt="<?php the_title_attribute(); ?>" loading="lazy">
								</div>
								<h4 class="related-headline"><?php the_title(); ?></h4>
							</a>
						<?php endforeach; wp_reset_postdata(); ?>
					</div>
				</div>

				<!-- Prev/Next -->
				<div class="article-nav">
					<?php
					$prev_post = get_previous_post();
					if ( $prev_post ) :
					?>
						<a class="nav-link-single" href="<?php echo esc_url( get_permalink( $prev_post ) ); ?>">
							<span class="nav-arrow">&larr;</span> <?php esc_html_e( 'Previous:', 'twd' ); ?> <?php echo esc_html( get_the_title( $prev_post ) ); ?>
						</a>
					<?php else : ?>
						<div class="nav-link-single disabled"><?php esc_html_e( 'No previous article', 'twd' ); ?></div>
					<?php endif; ?>
					<?php
					$next_post = get_next_post();
					if ( $next_post ) :
					?>
						<a class="nav-link-single" href="<?php echo esc_url( get_permalink( $next_post ) ); ?>">
							<?php esc_html_e( 'Next:', 'twd' ); ?> <?php echo esc_html( get_the_title( $next_post ) ); ?> <span class="nav-arrow">&rarr;</span>
						</a>
					<?php else : ?>
						<div class="nav-link-single disabled"><?php esc_html_e( 'No next article', 'twd' ); ?></div>
					<?php endif; ?>
				</div>

				<!-- Comments -->
				<div class="comments-section">
					<?php comments_template(); ?>
				</div>
			</div>

			<!-- Sidebar -->
			<div class="article-sidebar">
				<?php if ( is_active_sidebar( 'sidebar' ) ) : ?>
					<?php dynamic_sidebar( 'sidebar' ); ?>
				<?php else : ?>
					<aside class="widget trending-widget">
						<div class="trending-header"><?php esc_html_e( 'Trending News', 'twd' ); ?></div>
						<ul class="trending-list">
							<?php
							$trending = twd_get_trending_posts( 5 );
							$trend_index = 0;
							foreach ( $trending as $post ) : setup_postdata( $post ); $trend_index++;
								$thumb_url = twd_get_featured_image( $post->ID, 'twd-trending' );
							?>
								<li class="trending-item">
									<span class="trending-number"><?php echo esc_html( $trend_index ); ?></span>
									<div class="trending-info">
										<h4 class="trending-headline"><a href="<?php echo esc_url( get_permalink() ); ?>"><?php the_title(); ?></a></h4>
										<span class="trending-time"><?php echo esc_html( twd_time_ago() ); ?></span>
									</div>
								</li>
							<?php endforeach; wp_reset_postdata(); ?>
						</ul>
					</aside>
				<?php endif; ?>
			</div>
		</div>
	</section>

<?php endwhile; wp_reset_postdata(); ?>

<?php get_footer(); ?>