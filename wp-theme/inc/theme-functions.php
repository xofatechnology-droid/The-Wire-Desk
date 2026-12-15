<?php
/**
 * Theme Helper Functions
 *
 * @package The-Wire-Desk
 */

defined( 'ABSPATH' ) || exit;

/**
 * Get featured image URL with fallback.
 */
if ( ! function_exists( 'twd_get_featured_image' ) ) {
	function twd_get_featured_image( $post_id = null, $size = 'large' ) {
		if ( null === $post_id ) {
			global $post;
			$post_id = $post ? $post->ID : 0;
		}
		if ( has_post_thumbnail( $post_id ) ) {
			return get_the_post_thumbnail_url( $post_id, $size );
		}
		// Fallback to curated local generated artwork based on category.
		$cats = get_the_category( $post_id );
		$slug = $cats ? $cats[0]->slug : 'politics';
		$map  = array(
			'politics'   => '/images/generated/hero-nigeria-reporter.jpg',
			'business'   => '/images/generated/hero-business-growth.jpg',
			'technology' => '/images/generated/hero-tech-ai.jpg',
			'world'      => '/images/generated/hero-world-summit.jpg',
			'sports'     => '/images/generated/sports-super-eagles.jpg',
		);
		$rel  = isset( $map[ $slug ] ) ? $map[ $slug ] : '/images/generated/hero-lagos-smart-city.jpg';
		return get_template_directory_uri() . $rel;
	}
}

/**
 * Get category color.
 */
if ( ! function_exists( 'twd_get_category_color' ) ) {
	function twd_get_category_color( $category = '' ) {
		$colors = array(
			'politics'    => '#E50914',
			'business'    => '#155EEF',
			'technology'  => '#8B5CF6',
			'world'       => '#10B981',
			'entertainment' => '#F59E0B',
			'sports'      => '#EF4444',
			'health'      => '#EC4899',
			'lifestyle'   => '#8B5CF6',
		);
		if ( is_object( $category ) ) {
			$slug = $category->slug;
		} elseif ( is_string( $category ) ) {
			$slug = $category;
		} else {
			$slug = '';
		}
		return isset( $colors[ $slug ] ) ? $colors[ $slug ] : '#111827';
	}
}

/**
 * Get category icon name.
 */
if ( ! function_exists( 'twd_get_category_icon' ) ) {
	function twd_get_category_icon( $category = '' ) {
		$icons = array(
			'politics'    => '🏛️',
			'business'    => '💰',
			'technology'  => '💻',
			'health'      => '❤️',
			'world'       => '🌍',
			'sports'      => '⚽',
			'entertainment' => '🎬',
			'lifestyle'   => '🏠',
		);
		if ( is_object( $category ) ) {
			$slug = $category->slug;
		} elseif ( is_string( $category ) ) {
			$slug = $category;
		} else {
			$slug = '';
		}
		return isset( $icons[ $slug ] ) ? $icons[ $slug ] : '📰';
	}
}

/**
 * Format relative time.
 */
if ( ! function_exists( 'twd_time_ago' ) ) {
	function twd_time_ago( $post_id = null ) {
		if ( null === $post_id ) {
			global $post;
			$post_id = $post ? $post->ID : 0;
		}
		$date = get_post_field( 'post_date', $post_id );
		if ( ! $date ) {
			return '';
		}
		$time   = strtotime( $date );
		$now    = current_time( 'timestamp' );
		$diff   = absint( $now - $time );
		$period = '';

		if ( $diff < 60 ) {
			$period = __( 'seconds ago', 'twd' );
		} elseif ( $diff < 3600 ) {
			$period = absint( $diff / 60 ) . __( ' minutes ago', 'twd' );
		} elseif ( $diff < 86400 ) {
			$period = absint( $diff / 3600 ) . __( ' hours ago', 'twd' );
		} elseif ( $diff < 604800 ) {
			$period = absint( $diff / 86400 ) . __( ' days ago', 'twd' );
		} else {
			$period = date( 'M j, Y', $time );
		}
		return $period;
	}
}

/**
 * Get trending posts by comment count or views.
 */
if ( ! function_exists( 'twd_get_trending_posts' ) ) {
	function twd_get_trending_posts( $number = 5 ) {
		$posts = get_posts( array(
			'posts_per_page' => $number,
			'post_status'    => 'publish',
			'orderby'        => 'comment_count',
			'order'          => 'DESC',
			'category__not_in' => array(),
		) );
		return $posts;
	}
}

/**
 * Get featured posts for hero slider.
 */
if ( ! function_exists( 'twd_get_featured_posts' ) ) {
	function twd_get_featured_posts( $number = 4 ) {
		$featured = get_posts( array(
			'posts_per_page' => $number,
			'post_status'    => 'publish',
			'meta_query'     => array(
				array(
					'key'     => '_twd_featured',
					'value'   => '1',
					'compare' => '=',
				),
			),
		) );
		if ( empty( $featured ) ) {
			$featured = get_posts( array(
				'posts_per_page' => $number,
				'post_status'    => 'publish',
				'orderby'        => 'date',
				'order'          => 'DESC',
			) );
		}
		return $featured;
	}
}

/**
 * Get breaking news posts.
 */
if ( ! function_exists( 'twd_get_breaking_posts' ) ) {
	function twd_get_breaking_posts( $number = 5 ) {
		return get_posts( array(
			'posts_per_page' => $number,
			'post_status'    => 'publish',
			'meta_query'     => array(
				array(
					'key'     => '_twd_breaking',
					'value'   => '1',
					'compare' => '=',
				),
			),
		) );
	}
}

/**
 * Add featured/breaking meta boxes to post editor.
 */
add_action( 'add_meta_boxes', 'twd_add_meta_boxes' );
function twd_add_meta_boxes() {
	add_meta_box(
		'twd_post_options',
		__( 'Wire Desk Options', 'twd' ),
		'twd_render_post_meta_box',
		'post',
		'side',
		'default'
	);
}

function twd_render_post_meta_box( $post ) {
	wp_nonce_field( 'twd_save_post_meta', 'twd_post_meta_nonce' );
	$featured = get_post_meta( $post->ID, '_twd_featured', true );
	$breaking = get_post_meta( $post->ID, '_twd_breaking', true );
	?>
	<p>
		<label for="_twd_featured">
			<input type="checkbox" name="_twd_featured" id="_twd_featured" value="1" <?php checked( $featured, '1' ); ?> />
			<?php esc_html_e( 'Featured in Hero Slider', 'twd' ); ?>
		</label>
	</p>
	<p>
		<label for="_twd_breaking">
			<input type="checkbox" name="_twd_breaking" id="_twd_breaking" value="1" <?php checked( $breaking, '1' ); ?> />
			<?php esc_html_e( 'Breaking News Ticker', 'twd' ); ?>
		</label>
	</p>
	<?php
}

add_action( 'save_post', 'twd_save_post_meta' );
function twd_save_post_meta( $post_id ) {
	if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
		return;
	}
	if ( ! isset( $_POST['twd_post_meta_nonce'] ) || ! wp_verify_nonce( $_POST['twd_post_meta_nonce'], 'twd_save_post_meta' ) ) {
		return;
	}
	if ( ! current_user_can( 'edit_post', $post_id ) ) {
		return;
	}

	if ( isset( $_POST['_twd_featured'] ) ) {
		update_post_meta( $post_id, '_twd_featured', '1' );
	} else {
		delete_post_meta( $post_id, '_twd_featured' );
	}

	if ( isset( $_POST['_twd_breaking'] ) ) {
		update_post_meta( $post_id, '_twd_breaking', '1' );
	} else {
		delete_post_meta( $post_id, '_twd_breaking' );
	}
}

/**
 * Register custom image sizes.
 */
add_action( 'after_setup_theme', 'twd_image_sizes' );
function twd_image_sizes() {
	add_image_size( 'twd-hero', 1200, 600, true );
	add_image_size( 'twd-featured', 600, 400, true );
	add_image_size( 'twd-story', 400, 300, true );
	add_image_size( 'twd-category', 300, 200, true );
	add_image_size( 'twd-trending', 80, 64, true );
	add_image_size( 'twd-author-avatar', 40, 40, true );
}

/**
 * Breadcrumbs.
 */
if ( ! function_exists( 'twd_breadcrumbs' ) ) {
	function twd_breadcrumbs() {
		$home   = __( 'Home', 'twd' );
		$sep    = ' › ';
		$output = '';

		if ( is_front_page() || is_home() ) {
			return;
		}

		$output .= '<nav class="breadcrumb" aria-label="breadcrumb"><div class="container"><a href="' . esc_url( home_url() ) . '">' . esc_html( $home ) . '</a>' . $sep;

		if ( is_single() ) {
			$category = get_the_category();
			if ( $category ) {
				$output .= '<a href="' . esc_url( get_category_link( $category[0]->term_id ) ) . '">' . esc_html( $category[0]->name ) . '</a>' . $sep;
			}
			$output .= '<span class="breadcrumb-current">' . esc_html( get_the_title() ) . '</span>';
		} elseif ( is_category() ) {
			$output .= '<span class="breadcrumb-current">' . esc_html( single_cat_title( '', false ) ) . '</span>';
		} elseif ( is_page() ) {
			$output .= '<span class="breadcrumb-current">' . esc_html( get_the_title() ) . '</span>';
		} elseif ( is_archive() ) {
			$output .= '<span class="breadcrumb-current">' . esc_html( post_type_archive_title( '', false ) ) . '</span>';
		} elseif ( is_search() ) {
			$output .= '<span class="breadcrumb-current">' . esc_html__( 'Search Results', 'twd' ) . '</span>';
		} elseif ( is_404() ) {
			$output .= '<span class="breadcrumb-current">' . esc_html__( '404 Not Found', 'twd' ) . '</span>';
		}

		$output .= '</div></nav>';
		echo $output;
	}
}

/**
 * Add JSON-LD NewsArticle schema.
 */
add_action( 'wp_head', 'twd_json_ld_schema' );
function twd_json_ld_schema() {
	if ( is_single() ) {
		global $post;
		$author = get_userdata( $post->post_author );
		$schema = array(
			'@context'  => 'https://schema.org',
			'@type'     => 'NewsArticle',
			'headline'  => get_the_title( $post->ID ),
			'image'     => twd_get_featured_image( $post->ID ),
			'datePublished' => get_the_date( 'c', $post->ID ),
			'dateModified'  => get_the_modified_date( 'c', $post->ID ),
			'author'    => array(
				'@type' => 'Person',
				'name'  => $author ? $author->display_name : '',
			),
			'publisher' => array(
				'@type' => 'Organization',
				'name'  => get_bloginfo( 'name' ),
				'logo'  => array(
					'@type' => 'ImageObject',
					'url'   => esc_url( get_template_directory_uri() . '/images/logo.png' ),
				),
			),
		);
		echo '<script type="application/ld+json">' . wp_json_encode( $schema, JSON_HEX_TAG | JSON_HEX_AMP ) . '</script>';
	}
}

/**
 * Newsletter subscription AJAX handler.
 */
add_action( 'wp_ajax_twd_newsletter_subscribe', 'twd_newsletter_subscribe' );
add_action( 'wp_ajax_nopriv_twd_newsletter_subscribe', 'twd_newsletter_subscribe' );
function twd_newsletter_subscribe() {
	check_ajax_referer( 'twd_nonce', 'nonce' );

	$email = isset( $_POST['email'] ) ? sanitize_email( $_POST['email'] ) : '';
	if ( ! is_email( $email ) ) {
		wp_send_json_error( array( 'message' => __( 'Please enter a valid email address.', 'twd' ) ) );
	}

	$subscribers = (array) get_option( 'twd_newsletter_subscribers', array() );
	if ( in_array( $email, $subscribers, true ) ) {
		wp_send_json_error( array( 'message' => __( 'You are already subscribed.', 'twd' ) ) );
	}

	$subscribers[] = $email;
	update_option( 'twd_newsletter_subscribers', $subscribers );

	wp_send_json_success( array( 'message' => __( 'Thank you for subscribing!', 'twd' ) ) );
}

/**
 * Safely get a category URL by slug with graceful fallback before demo import.
 */
if ( ! function_exists( 'twd_get_category_url' ) ) {
	function twd_get_category_url( $slug ) {
		$term = get_term_by( 'slug', $slug, 'category' );
		if ( $term && ! is_wp_error( $term ) ) {
			$link = get_category_link( $term->term_id );
			if ( ! is_wp_error( $link ) ) {
				return $link;
			}
		}
		return home_url( '/category/' . sanitize_title( $slug ) . '/' );
	}
}

/**
 * Get the primary category for a post.
 */
if ( ! function_exists( 'twd_get_primary_category' ) ) {
	function twd_get_primary_category( $post_id = null ) {
		if ( null === $post_id ) {
			global $post;
			$post_id = $post ? $post->ID : 0;
		}
		$categories = get_the_category( $post_id );
		return $categories ? $categories[0] : null;
	}
}