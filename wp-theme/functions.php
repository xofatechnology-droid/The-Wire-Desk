<?php
/**
 * The-Wire-Desk WordPress Theme Functions
 *
 * @package The-Wire-Desk
 */

defined( 'ABSPATH' ) || exit;

/**
 * Theme constants.
 */
define( 'TWD_VERSION', '1.0.0' );
define( 'TWD_THEME_URI', get_template_directory_uri() );
define( 'TWD_THEME_DIR', get_template_directory() );

/**
 * Load theme files.
 */
require_once TWD_THEME_DIR . '/inc/theme-setup.php';
require_once TWD_THEME_DIR . '/inc/customizer.php';
require_once TWD_THEME_DIR . '/inc/theme-functions.php';
require_once TWD_THEME_DIR . '/inc/demo-importer.php';

/**
 * Initialize theme.
 */
add_action( 'after_setup_theme', 'twd_setup' );

function twd_setup() {
	// Load text domain.
	load_theme_textdomain( 'twd', get_template_directory() . '/languages' );

	// Theme supports.
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'automatic-feed-links' );
	add_theme_support( 'html5', array(
		'search-form',
		'comment-form',
		'comment-list',
		'gallery',
		'caption',
		'style',
		'script',
	) );
	add_theme_support( 'custom-logo', array(
		'height'      => 48,
		'width'       => 48,
		'flex-height' => true,
		'flex-width'  => true,
	) );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'align-wide' );
	add_theme_support( 'editor-styles' );

	// Register navigation menus.
	register_nav_menus( array(
		'primary'  => __( 'Primary Navigation', 'twd' ),
		'footer'   => __( 'Footer Navigation', 'twd' ),
	) );

	// Register widget areas.
	register_sidebar( array(
		'name'          => __( 'Homepage Sidebar', 'twd' ),
		'id'            => 'homepage-sidebar',
		'description'   => __( 'Widgets for the homepage sidebar.', 'twd' ),
		'before_widget' => '<div class="widget %2$s">',
		'after_widget'  => '</div>',
		'before_title'  => '<h2 class="widget-title">',
		'after_title'   => '</h2>',
	) );

	register_sidebar( array(
		'name'          => __( 'Sidebar', 'twd' ),
		'id'            => 'sidebar',
		'description'   => __( 'Widgets for post and page sidebars.', 'twd' ),
		'before_widget' => '<div class="widget %2$s">',
		'after_widget'  => '</div>',
		'before_title'  => '<h2 class="widget-title">',
		'after_title'   => '</h2>',
	) );

	register_sidebar( array(
		'name'          => __( 'Footer Column 1', 'twd' ),
		'id'            => 'footer-1',
		'description'   => __( 'First footer widget column.', 'twd' ),
		'before_widget' => '<div class="widget %2$s">',
		'after_widget'  => '</div>',
		'before_title'  => '<h2 class="footer-heading">',
		'after_title'   => '</h2>',
	) );

	register_sidebar( array(
		'name'          => __( 'Footer Column 2', 'twd' ),
		'id'            => 'footer-2',
		'description'   => __( 'Second footer widget column.', 'twd' ),
		'before_widget' => '<div class="widget %2$s">',
		'after_widget'  => '</div>',
		'before_title'  => '<h2 class="footer-heading">',
		'after_title'   => '</h2>',
	) );

	register_sidebar( array(
		'name'          => __( 'Footer Column 3', 'twd' ),
		'id'            => 'footer-3',
		'description'   => __( 'Third footer widget column.', 'twd' ),
		'before_widget' => '<div class="widget %2$s">',
		'after_widget'  => '</div>',
		'before_title'  => '<h2 class="footer-heading">',
		'after_title'   => '</h2>',
	) );

	register_sidebar( array(
		'name'          => __( 'Footer Column 4', 'twd' ),
		'id'            => 'footer-4',
		'description'   => __( 'Fourth footer widget column.', 'twd' ),
		'before_widget' => '<div class="widget %2$s">',
		'after_widget'  => '</div>',
		'before_title'  => '<h2 class="footer-heading">',
		'after_title'   => '</h2>',
	) );
}

/**
 * Enqueue scripts and styles.
 */
add_action( 'wp_enqueue_scripts', 'twd_assets' );

function twd_assets() {
	wp_enqueue_style( 'twd-style', get_stylesheet_uri(), array(), TWD_VERSION );
	wp_enqueue_style( 'twd-fonts', 'https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap', array(), TWD_VERSION );

	wp_enqueue_script( 'twd-theme-js', TWD_THEME_URI . '/js/theme.js', array(), TWD_VERSION, true );

	wp_localize_script( 'twd-theme-js', 'twdConfig', array(
		'ajaxUrl' => admin_url( 'admin-ajax.php' ),
		'nonce'   => wp_create_nonce( 'twd_nonce' ),
		'siteName'=> get_bloginfo( 'name' ),
	) );

	if ( is_singular() && comments_open() && get_option( 'thread_comments' ) ) {
		wp_enqueue_script( 'comment-reply' );
	}
}

/**
 * Custom excerpt length.
 */
add_filter( 'excerpt_length', 'twd_excerpt_length' );
function twd_excerpt_length( $length ) {
	return 25;
}

/**
 * Custom excerpt more.
 */
add_filter( 'excerpt_more', 'twd_excerpt_more' );
function twd_excerpt_more( $more ) {
	return ' &hellip;';
}

/**
 * Format date for display.
 */
if ( ! function_exists( 'twd_post_date' ) ) {
	function twd_post_date( $format = 'M j, Y' ) {
		return get_the_date( $format );
	}
}

/**
 * Get reading time.
 */
if ( ! function_exists( 'twd_reading_time' ) ) {
	function twd_reading_time( $content = null ) {
		if ( null === $content ) {
			global $post;
			$content = $post ? $post->post_content : '';
		}
		$word_count = str_word_count( strip_tags( $content ) );
		$minutes    = ceil( $word_count / 200 );
		return max( 1, $minutes );
	}
}

/**
 * Category color helper.
 */
if ( ! function_exists( 'twd_category_color' ) ) {
	function twd_category_color( $category = '' ) {
		$colors = array(
			'politics'   => '#E50914',
			'business'   => '#155EEF',
			'technology' => '#8B5CF6',
			'world'      => '#10B981',
			'entertainment' => '#F59E0B',
			'sports'     => '#EF4444',
			'health'     => '#EC4899',
			'lifestyle'  => '#8B5CF6',
		);
		$slug = is_string( $category ) ? $category : ( $category ? $category->slug : '' );
		return isset( $colors[ $slug ] ) ? $colors[ $slug ] : '#111827';
	}
}

/**
 * Sanitize and validate social URLs.
 */
if ( ! function_exists( 'twd_sanitize_url' ) ) {
	function twd_sanitize_url( $url ) {
		return esc_url_raw( $url );
	}
}