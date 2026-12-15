<?php
/**
 * Front Page Template — Homepage
 *
 * @package The-Wire-Desk
 */

get_header();
?>

<!-- Hero Section -->
<section class="hero-section" id="hero">
	<div class="hero-slider">
		<?php
		$featured_posts = twd_get_featured_posts( (int) get_theme_mod( 'twd_hero_slide_count', 4 ) );
		$slide_index = 0;
		foreach ( $featured_posts as $post ) : setup_postdata( $post );
			$slide_index++;
			$categories = get_the_category();
			$cat_name   = $categories ? esc_html( $categories[0]->name ) : __( 'Top Story', 'twd' );
			$cat_slug   = $categories ? $categories[0]->slug : '';
			$thumb_url  = twd_get_featured_image( $post->ID, 'twd-hero' );
		?>
			<div class="hero-slide<?php echo ( 1 === $slide_index ) ? ' active' : ''; ?>">
				<img class="hero-slide-bg" src="<?php echo esc_url( $thumb_url ); ?>" alt="<?php the_title_attribute(); ?>" loading="lazy">
				<div class="hero-overlay"></div>
				<div class="hero-content">
					<span class="hero-category"><?php echo $cat_name; ?></span>
					<h2 class="hero-headline"><?php the_title(); ?></h2>
					<p class="hero-description"><?php echo wp_kses_post( get_the_excerpt() ); ?></p>
					<a class="hero-read-more" href="<?php the_permalink(); ?>"><?php esc_html_e( 'Read More', 'twd' ); ?></a>
				</div>
			</div>
		<?php endforeach; wp_reset_postdata(); ?>

		<button class="hero-nav-btn hero-nav-prev" aria-label="Previous slide">
			<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
		</button>
		<button class="hero-nav-btn hero-nav-next" aria-label="Next slide">
			<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
		</button>
		<div class="hero-dots" id="hero-dots">
			<?php
			$featured_posts_dots = twd_get_featured_posts( (int) get_theme_mod( 'twd_hero_slide_count', 4 ) );
			$dot_index = 0;
			foreach ( $featured_posts_dots as $post_dot ) : $dot_index++;
			?>
				<button class="hero-dot<?php echo ( 1 === $dot_index ) ? ' active' : ''; ?>" data-slide="<?php echo esc_attr( $dot_index - 1 ); ?>" aria-label="Slide <?php echo esc_attr( $dot_index ); ?>"></button>
			<?php endforeach; wp_reset_postdata(); ?>
		</div>
	</div>

	<!-- Latest News Sidebar -->
	<div class="hero-sidebar">
		<div class="latest-news-widget">
			<div class="latest-news-header">
				<h3 class="latest-news-title">
					<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 12h-3a6 6 0 0 1-6-6 6 6 0 0 1 6-6h3m-3 18h3a6 6 0 0 0 6-6 6 6 0 0 0-6-6H9a9 9 0 0 1-9-9V7a9 9 0 0 1 9-9h9a9 9 0 0 1 9 9v9a9 9 0 0 1-9 9z"/></svg>
					<?php esc_html_e( 'Latest News', 'twd' ); ?>
				</h3>
				<a class="latest-news-view-all" href="<?php echo esc_url( home_url( '/latest-news' ) ); ?>"><?php esc_html_e( 'View All', 'twd' ); ?></a>
			</div>
			<ul class="latest-news-list">
				<?php
				$latest_posts = get_posts( array(
					'posts_per_page' => 4,
					'post_status'    => 'publish',
					'orderby'        => 'date',
					'order'          => 'DESC',
				) );
				foreach ( $latest_posts as $post ) : setup_postdata( $post );
					$categories = get_the_category();
					$cat_name   = $categories ? esc_html( $categories[0]->name ) : '';
					$cat_slug   = $categories ? $categories[0]->slug : '';
					$thumb_url  = twd_get_featured_image( $post->ID, 'twd-trending' );
				?>
					<li class="latest-news-item">
						<div class="latest-news-thumb">
							<img src="<?php echo esc_url( $thumb_url ); ?>" alt="<?php the_title_attribute(); ?>" loading="lazy">
						</div>
						<div class="latest-news-info">
							<?php if ( $cat_name ) : ?>
								<span class="latest-news-category" style="background-color: <?php echo esc_attr( twd_get_category_color( $cat_slug ) ); ?>"><?php echo $cat_name; ?></span>
							<?php endif; ?>
							<h4 class="latest-news-headline"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h4>
							<div class="latest-news-meta">
								<span><?php echo esc_html( twd_time_ago() ); ?></span>
							</div>
						</div>
					</li>
				<?php endforeach; wp_reset_postdata(); ?>
			</ul>
		</div>
	</div>
</section>

<!-- Category Icon Navigation -->
<section class="category-icons-section">
	<div class="container">
		<div class="category-icons">
			<?php
			$categories = array(
				array( 'name' => 'Politics',    'slug' => 'politics',    'icon' => '🏛️' ),
				array( 'name' => 'Business',    'slug' => 'business',    'icon' => '💰' ),
				array( 'name' => 'Technology',  'slug' => 'technology',  'icon' => '💻' ),
				array( 'name' => 'Health',      'slug' => 'health',      'icon' => '❤️' ),
				array( 'name' => 'World',       'slug' => 'world',       'icon' => '🌍' ),
				array( 'name' => 'Sports',      'slug' => 'sports',      'icon' => '⚽' ),
				array( 'name' => 'Entertainment', 'slug' => 'entertainment', 'icon' => '🎬' ),
				array( 'name' => 'Lifestyle',   'slug' => 'lifestyle',   'icon' => '🏠' ),
			);
			foreach ( $categories as $cat ) :
			?>
				<a class="category-card" href="<?php echo esc_url( twd_get_category_url( $cat['slug'] ) ); ?>" aria-label="<?php echo esc_attr( $cat['name'] ); ?>">
					<div class="category-icon"><?php echo esc_html( $cat['icon'] ); ?></div>
					<span class="category-name"><?php echo esc_html( $cat['name'] ); ?></span>
				</a>
			<?php endforeach; ?>
		</div>
	</div>
</section>

<!-- Homepage Content Sections -->
<div class="homepage-content" id="main-content">
	<div class="container">
		<div class="home-grid">
			<!-- Main Column -->
			<div class="home-main">

				<!-- Top Stories -->
				<section class="top-stories-section">
					<div class="section-header">
						<h2 class="section-title"><?php esc_html_e( 'Top Stories', 'twd' ); ?></h2>
						<a class="section-view-all" href="<?php echo esc_url( home_url( '/top-stories' ) ); ?>"><?php esc_html_e( 'View All', 'twd' ); ?></a>
					</div>
					<div class="featured-story">
						<?php
						$featured = get_posts( array(
							'posts_per_page' => 1,
							'post_status'    => 'publish',
							'orderby'        => 'date',
							'order'          => 'DESC',
						) );
						foreach ( $featured as $post ) : setup_postdata( $post );
							$categories = get_the_category();
							$cat_name   = $categories ? esc_html( $categories[0]->name ) : '';
							$cat_slug   = $categories ? $categories[0]->slug : '';
							$thumb_url  = twd_get_featured_image( $post->ID, 'twd-featured' );
						?>
							<article class="featured-story-card">
								<div class="featured-story-content">
									<a class="featured-thumb" href="<?php echo esc_url( get_permalink() ); ?>">
										<img src="<?php echo esc_url( $thumb_url ); ?>" alt="<?php the_title_attribute(); ?>" loading="lazy">
									</a>
									<div class="featured-info">
										<span class="featured-category"><?php echo $cat_name; ?></span>
										<h3 class="featured-headline"><a href="<?php echo esc_url( get_permalink() ); ?>"><?php the_title(); ?></a></h3>
										<p class="featured-excerpt"><?php echo wp_kses_post( get_the_excerpt() ); ?></p>
										<div class="featured-meta">
											<span><?php echo esc_html( twd_time_ago() ); ?></span>
										</div>
									</div>
								</div>
							</article>
						<?php endforeach; wp_reset_postdata(); ?>
					</div>
					<div class="story-grid">
						<?php
						$secondary_stories = get_posts( array(
							'posts_per_page' => 4,
							'post_status'    => 'publish',
							'orderby'        => 'date',
							'order'          => 'DESC',
							'offset'         => 1,
						) );
						foreach ( $secondary_stories as $post ) : setup_postdata( $post );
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
									<span class="story-category"><?php echo $cat_name; ?></span>
									<h3 class="story-headline"><a href="<?php echo esc_url( get_permalink() ); ?>"><?php the_title(); ?></a></h3>
									<div class="story-meta">
										<span><?php echo esc_html( twd_time_ago() ); ?></span>
									</div>
								</div>
							</article>
						<?php endforeach; wp_reset_postdata(); ?>
					</div>
				</section>

				<!-- Business Section -->
				<section class="category-section business">
					<div class="category-section-header business">
						<h2 class="section-title" style="color: var(--twd-white); border: none; padding-left: 0;"><?php esc_html_e( 'Business', 'twd' ); ?></h2>
						<a class="section-view-all" href="<?php echo esc_url( twd_get_category_url( 'business' ) ); ?>"><?php esc_html_e( 'View All', 'twd' ); ?></a>
					</div>
					<div class="category-section-body">
						<div class="category-featured">
							<?php
							$biz_posts = get_posts( array(
								'posts_per_page' => 1,
								'post_status'    => 'publish',
								'category_name'  => 'business',
								'orderby'        => 'date',
								'order'          => 'DESC',
							) );
							foreach ( $biz_posts as $post ) : setup_postdata( $post );
								$thumb_url = twd_get_featured_image( $post->ID, 'twd-featured' );
							?>
								<div class="category-thumb">
									<img src="<?php echo esc_url( $thumb_url ); ?>" alt="<?php the_title_attribute(); ?>" loading="lazy">
								</div>
								<div class="category-info">
									<h3 class="category-headline"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
									<p class="category-excerpt"><?php echo wp_kses_post( get_the_excerpt() ); ?></p>
								</div>
							<?php endforeach; wp_reset_postdata(); ?>
						</div>
						<div class="category-stories">
							<?php
							$biz_stories = get_posts( array(
								'posts_per_page' => 3,
								'post_status'    => 'publish',
								'category_name'  => 'business',
								'orderby'        => 'date',
								'order'          => 'DESC',
								'offset'         => 1,
							) );
							foreach ( $biz_stories as $post ) : setup_postdata( $post );
								$categories = get_the_category();
								$cat_name   = $categories ? esc_html( $categories[0]->name ) : '';
								$thumb_url  = twd_get_featured_image( $post->ID, 'twd-trending' );
							?>
								<div class="category-story">
									<div class="cat-story-thumb">
										<img src="<?php echo esc_url( $thumb_url ); ?>" alt="<?php the_title_attribute(); ?>" loading="lazy">
									</div>
									<div class="cat-story-info">
										<span class="cat-story-category"><?php echo $cat_name; ?></span>
										<h4 class="cat-story-headline"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h4>
										<span class="cat-story-time"><?php echo esc_html( twd_time_ago() ); ?></span>
									</div>
								</div>
							<?php endforeach; wp_reset_postdata(); ?>
						</div>
					</div>
				</section>

				<!-- Technology Section -->
				<section class="category-section technology">
					<div class="category-section-header technology">
						<h2 class="section-title" style="color: var(--twd-white); border: none; padding-left: 0;"><?php esc_html_e( 'Technology', 'twd' ); ?></h2>
						<a class="section-view-all" href="<?php echo esc_url( twd_get_category_url( 'technology' ) ); ?>"><?php esc_html_e( 'View All', 'twd' ); ?></a>
					</div>
					<div class="category-section-body">
						<div class="category-featured">
							<?php
							$tech_posts = get_posts( array(
								'posts_per_page' => 1,
								'post_status'    => 'publish',
								'category_name'  => 'technology',
								'orderby'        => 'date',
								'order'          => 'DESC',
							) );
							foreach ( $tech_posts as $post ) : setup_postdata( $post );
								$thumb_url = twd_get_featured_image( $post->ID, 'twd-featured' );
							?>
								<div class="category-thumb">
									<img src="<?php echo esc_url( $thumb_url ); ?>" alt="<?php the_title_attribute(); ?>" loading="lazy">
								</div>
								<div class="category-info">
									<h3 class="category-headline"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
									<p class="category-excerpt"><?php echo wp_kses_post( get_the_excerpt() ); ?></p>
								</div>
							<?php endforeach; wp_reset_postdata(); ?>
						</div>
						<div class="category-stories">
							<?php
							$tech_stories = get_posts( array(
								'posts_per_page' => 3,
								'post_status'    => 'publish',
								'category_name'  => 'technology',
								'orderby'        => 'date',
								'order'          => 'DESC',
								'offset'         => 1,
							) );
							foreach ( $tech_stories as $post ) : setup_postdata( $post );
								$categories = get_the_category();
								$cat_name   = $categories ? esc_html( $categories[0]->name ) : '';
								$thumb_url  = twd_get_featured_image( $post->ID, 'twd-trending' );
							?>
								<div class="category-story">
									<div class="cat-story-thumb">
										<img src="<?php echo esc_url( $thumb_url ); ?>" alt="<?php the_title_attribute(); ?>" loading="lazy">
									</div>
									<div class="cat-story-info">
										<span class="cat-story-category"><?php echo $cat_name; ?></span>
										<h4 class="cat-story-headline"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h4>
										<span class="cat-story-time"><?php echo esc_html( twd_time_ago() ); ?></span>
									</div>
								</div>
							<?php endforeach; wp_reset_postdata(); ?>
						</div>
					</div>
				</section>

			</div>

			<!-- Sidebar -->
			<div class="home-sidebar">
				<?php if ( is_active_sidebar( 'homepage-sidebar' ) ) : ?>
					<?php dynamic_sidebar( 'homepage-sidebar' ); ?>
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
										<h4 class="trending-headline"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h4>
										<span class="trending-time"><?php echo esc_html( twd_time_ago() ); ?></span>
									</div>
								</li>
							<?php endforeach; wp_reset_postdata(); ?>
						</ul>
					</aside>

					<aside class="widget newsletter-widget">
						<h2 class="newsletter-title"><?php esc_html_e( 'Newsletter', 'twd' ); ?></h2>
						<p class="newsletter-subtitle"><?php esc_html_e( 'Get the latest Nigerian news delivered to your inbox.', 'twd' ); ?></p>
						<form class="newsletter-form" action="<?php echo esc_url( home_url( '/newsletter' ) ); ?>" method="post">
							<?php wp_nonce_field( 'twd_nonce', 'twd_newsletter_nonce' ); ?>
							<input type="email" name="email" class="newsletter-input" placeholder="<?php esc_attr_e( 'Enter your email address', 'twd' ); ?>" required>
							<button type="submit" class="newsletter-btn"><?php esc_html_e( 'Subscribe', 'twd' ); ?></button>
						</form>
					</aside>
				<?php endif; ?>
			</div>
		</div>

		<!-- Category Sections Row -->
		<div class="category-sections-row" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; margin-top: 3rem;">
			<?php
			$homepage_categories = array( 'world', 'entertainment', 'sports', 'health' );
			foreach ( $homepage_categories as $cat_slug ) :
				$cat = get_term_by( 'slug', $cat_slug, 'category' );
				if ( ! $cat ) continue;
				$cat_name = esc_html( $cat->name );
				$cat_color = twd_get_category_color( $cat_slug );
			?>
				<section class="category-section" style="--cat-color: <?php echo esc_attr( $cat_color ); ?>;">
					<div class="category-section-header" style="background-color: <?php echo esc_attr( $cat_color ); ?>;">
						<h2 class="section-title" style="color: var(--twd-white); border: none; padding-left: 0;"><?php echo $cat_name; ?></h2>
						<a class="section-view-all" href="<?php echo esc_url( get_category_link( $cat->term_id ) ); ?>"><?php esc_html_e( 'View All', 'twd' ); ?></a>
					</div>
					<div class="category-section-body">
						<div class="category-featured">
							<?php
							$cat_posts = get_posts( array(
								'posts_per_page' => 1,
								'post_status'    => 'publish',
								'category_name'  => $cat_slug,
								'orderby'        => 'date',
								'order'          => 'DESC',
							) );
							foreach ( $cat_posts as $post ) : setup_postdata( $post );
								$thumb_url = twd_get_featured_image( $post->ID, 'twd-featured' );
							?>
								<div class="category-thumb">
									<img src="<?php echo esc_url( $thumb_url ); ?>" alt="<?php the_title_attribute(); ?>" loading="lazy">
								</div>
								<div class="category-info">
									<h3 class="category-headline"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
									<p class="category-excerpt"><?php echo wp_kses_post( get_the_excerpt() ); ?></p>
								</div>
							<?php endforeach; wp_reset_postdata(); ?>
						</div>
						<div class="category-stories">
							<?php
							$cat_stories = get_posts( array(
								'posts_per_page' => 3,
								'post_status'    => 'publish',
								'category_name'  => $cat_slug,
								'orderby'        => 'date',
								'order'          => 'DESC',
								'offset'         => 1,
							) );
							foreach ( $cat_stories as $post ) : setup_postdata( $post );
								$thumb_url = twd_get_featured_image( $post->ID, 'twd-trending' );
							?>
								<div class="category-story">
									<div class="cat-story-thumb">
										<img src="<?php echo esc_url( $thumb_url ); ?>" alt="<?php the_title_attribute(); ?>" loading="lazy">
									</div>
									<div class="cat-story-info">
										<span class="cat-story-category"><?php echo $cat_name; ?></span>
										<h4 class="cat-story-headline"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h4>
										<span class="cat-story-time"><?php echo esc_html( twd_time_ago() ); ?></span>
									</div>
								</div>
							<?php endforeach; wp_reset_postdata(); ?>
						</div>
					</div>
				</section>
			<?php endforeach; ?>
		</div>
	</div>
</div>

<?php get_footer(); ?>