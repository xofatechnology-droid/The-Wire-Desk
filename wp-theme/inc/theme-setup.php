<?php
/**
 * Theme Setup - Customizer settings, theme options, and helper functions.
 *
 * @package The-Wire-Desk
 */

defined( 'ABSPATH' ) || exit;

/**
 * Register Customizer settings.
 */
add_action( 'customize_register', 'twd_customizer' );

function twd_customizer( $wp_customize ) {
	// Branding section.
	$wp_customize->add_section( 'twd_branding', array(
		'title'    => __( 'Brand Identity', 'twd' ),
		'priority' => 30,
	) );

	$wp_customize->add_setting( 'twd_tagline', array(
		'default'           => 'Real News. Clearer View.',
		'sanitize_callback' => 'sanitize_text_field',
	) );
	$wp_customize->add_control( 'twd_tagline', array(
		'label'   => __( 'Tagline', 'twd' ),
		'section' => 'twd_branding',
		'type'    => 'text',
	) );

	$wp_customize->add_setting( 'twd_primary_color', array(
		'default'           => '#E50914',
		'sanitize_callback' => 'sanitize_hex_color',
	) );
	$wp_customize->add_control( new WP_Customize_Color_Control( $wp_customize, 'twd_primary_color', array(
		'label'   => __( 'Primary Color', 'twd' ),
		'section' => 'twd_branding',
	) ) );

	$wp_customize->add_setting( 'twd_accent_color', array(
		'default'           => '#155EEF',
		'sanitize_callback' => 'sanitize_hex_color',
	) );
	$wp_customize->add_control( new WP_Customize_Color_Control( $wp_customize, 'twd_accent_color', array(
		'label'   => __( 'Accent Color', 'twd' ),
		'section' => 'twd_branding',
	) ) );

	// Contact information section.
	$wp_customize->add_section( 'twd_contact', array(
		'title'    => __( 'Contact Information', 'twd' ),
		'priority' => 40,
	) );

	$contact_fields = array(
		'twd_phone'    => array( 'label' => __( 'Phone Number', 'twd' ), 'default' => '', 'type' => 'text' ),
		'twd_email'    => array( 'label' => __( 'Email Address', 'twd' ), 'default' => '', 'type' => 'email' ),
		'twd_address'  => array( 'label' => __( 'Office Address', 'twd' ), 'default' => '', 'type' => 'textarea' ),
	);

	foreach ( $contact_fields as $id => $cfg ) {
		$wp_customize->add_setting( $id, array(
			'default'           => $cfg['default'],
			'sanitize_callback' => 'sanitize_text_field',
		) );
		$wp_customize->add_control( $id, array(
			'label'   => $cfg['label'],
			'section' => 'twd_contact',
			'type'    => $cfg['type'],
		) );
	}

	// Social links section.
	$wp_customize->add_section( 'twd_social', array(
		'title'    => __( 'Social Media Links', 'twd' ),
		'priority' => 50,
	) );

	$social_fields = array(
		'twd_facebook' => __( 'Facebook URL', 'twd' ),
		'twd_twitter'  => __( 'Twitter / X URL', 'twd' ),
		'twd_instagram'=> __( 'Instagram URL', 'twd' ),
		'twd_linkedin' => __( 'LinkedIn URL', 'twd' ),
		'twd_youtube'  => __( 'YouTube URL', 'twd' ),
	);

	foreach ( $social_fields as $id => $label ) {
		$wp_customize->add_setting( $id, array(
			'default'           => '',
			'sanitize_callback' => 'esc_url_raw',
		) );
		$wp_customize->add_control( $id, array(
			'label'   => $label,
			'section' => 'twd_social',
			'type'    => 'url',
		) );
	}

	// Homepage settings section.
	$wp_customize->add_section( 'twd_homepage', array(
		'title'    => __( 'Homepage Settings', 'twd' ),
		'priority' => 60,
	) );

	$wp_customize->add_setting( 'twd_hero_slide_count', array(
		'default'           => 4,
		'sanitize_callback' => 'absint',
	) );
	$wp_customize->add_control( 'twd_hero_slide_count', array(
		'label'   => __( 'Number of Hero Slider Slides', 'twd' ),
		'section' => 'twd_homepage',
		'type'    => 'number',
		'input_attrs' => array(
			'min' => 1,
			'max' => 10,
		),
	) );

	$wp_customize->add_setting( 'twd_featured_post_count', array(
		'default'           => 6,
		'sanitize_callback' => 'absint',
	) );
	$wp_customize->add_control( 'twd_featured_post_count', array(
		'label'   => __( 'Number of Featured Posts', 'twd' ),
		'section' => 'twd_homepage',
		'type'    => 'number',
		'input_attrs' => array(
			'min' => 1,
			'max' => 20,
		),
	) );
}

/**
 * Get a social URL safely.
 */
if ( ! function_exists( 'twd_get_social' ) ) {
	function twd_get_social( $key ) {
		return esc_url( get_theme_mod( $key, '' ) );
	}
}

/**
 * Get theme mod with fallback.
 */
if ( ! function_exists( 'twd_get_mod' ) ) {
	function twd_get_mod( $key, $default = '' ) {
		return get_theme_mod( $key, $default );
	}
}

/**
 * Custom Nav Walker for dropdown support.
 */
class TWD_Nav_Walker extends Walker_Nav_Menu {
	public function start_lvl( &$output, $depth = 0, $args = null ) {
		if ( isset( $args->item_spacing ) && 'discard' === $args->item_spacing ) {
			$t = '';
			$n = '';
		} else {
			$t = "\t";
			$n = "\n";
		}
		$indent = str_repeat( $t, $depth );
		$output .= "\n$indent<ul class=\"dropdown\">$n";
	}

	public function start_el( &$output, $item, $depth = 0, $args = null, $id = 0 ) {
		if ( isset( $args->item_spacing ) && 'discard' === $args->item_spacing ) {
			$t = '';
			$n = '';
		} else {
			$t = "\t";
			$n = "\n";
		}
		$indent = ( $depth ) ? str_repeat( $t, $depth ) : '';

		$classes = empty( $item->classes ) ? array() : (array) $item->classes;
		$classes[] = 'nav-item';
		if ( in_array( 'menu-item-has-children', $classes, true ) ) {
			$classes[] = 'has-dropdown';
		}
		if ( in_array( 'current-menu-item', $classes, true ) ) {
			$classes[] = 'current';
		}

		$class_names = join( ' ', apply_filters( 'nav_menu_css_class', array_filter( $classes ), $item, $args, $depth ) );
		$class_names = $class_names ? ' class="' . esc_attr( $class_names ) . '"' : '';

		$id = apply_filters( 'nav_menu_item_id', 'menu-item-' . $item->ID, $item, $args, $depth );
		$id = $id ? ' id="' . esc_attr( $id ) . '"' : '';

		$output .= $indent . '<li' . $id . $class_names . '>';

		$atts = array();
		$atts['title']  = ! empty( $item->attr_title ) ? $item->attr_title : '';
		$atts['target'] = ! empty( $item->target )     ? $item->target     : '';
		$atts['rel']    = ! empty( $item->xfn )        ? $item->xfn        : '';
		$atts['href']   = ! empty( $item->url )        ? $item->url        : '';

		if ( $depth == 0 ) {
			$atts['class'] = 'nav-link';
			if ( in_array( 'menu-item-has-children', $classes, true ) ) {
				$atts['class'] .= ' has-dropdown';
			}
		} else {
			$atts['class'] = 'dropdown-item';
		}

		$atts = apply_filters( 'nav_menu_link_attributes', $atts, $item, $args, $depth );
		$attributes = '';
		foreach ( $atts as $attr => $value ) {
			if ( ! empty( $value ) ) {
				$value = ( 'href' === $attr ) ? esc_url( $value ) : esc_attr( $value );
				$attributes .= ' ' . $attr . '="' . $value . '"';
			}
		}

		$title = apply_filters( 'the_title', $item->title, $item->ID );
		$title = apply_filters( 'nav_menu_item_title', $title, $item, $args, $depth );

		$item_output = $args->before;
		$item_output .= '<a' . $attributes . '>';
		$item_output .= $args->link_before . $title . $args->link_after;
		$item_output .= '</a>';
		$item_output .= $args->after;

		$output .= apply_filters( 'walker_nav_menu_start_el', $item_output, $item, $depth, $args );
	}
}

/**
 * Mobile Nav Walker.
 */
class TWD_Mobile_Nav_Walker extends Walker_Nav_Menu {
	public function start_lvl( &$output, $depth = 0, $args = null ) {
		$indent = str_repeat( "\t", $depth );
		$output .= "\n$indent<ul class=\"mobile-dropdown\">\n";
	}

	public function start_el( &$output, $item, $depth = 0, $args = null, $id = 0 ) {
		$indent = ( $depth ) ? str_repeat( "\t", $depth ) : '';
		$classes = empty( $item->classes ) ? array() : (array) $item->classes;
		$class_names = join( ' ', apply_filters( 'nav_menu_css_class', array_filter( $classes ), $item, $args, $depth ) );
		$class_names = $class_names ? ' class="' . esc_attr( $class_names ) . '"' : '';
		$id = apply_filters( 'nav_menu_item_id', 'menu-item-' . $item->ID, $item, $args, $depth );
		$id = $id ? ' id="' . esc_attr( $id ) . '"' : '';
		$output .= $indent . '<li' . $id . $class_names . '>';
		$atts = array();
		$atts['title']  = ! empty( $item->attr_title ) ? $item->attr_title : '';
		$atts['target'] = ! empty( $item->target )     ? $item->target     : '';
		$atts['rel']    = ! empty( $item->xfn )        ? $item->xfn        : '';
		$atts['href']   = ! empty( $item->url )        ? $item->url        : '';
		$atts['class']  = 'mobile-nav-link';
		$atts = apply_filters( 'nav_menu_link_attributes', $atts, $item, $args, $depth );
		$attributes = '';
		foreach ( $atts as $attr => $value ) {
			if ( ! empty( $value ) ) {
				$value = ( 'href' === $attr ) ? esc_url( $value ) : esc_attr( $value );
				$attributes .= ' ' . $attr . '="' . $value . '"';
			}
		}
		$title = apply_filters( 'the_title', $item->title, $item->ID );
		$item_output = $args->before;
		$item_output .= '<a' . $attributes . '>';
		$item_output .= $args->link_before . $title . $args->link_after;
		$item_output .= '</a>';
		$item_output .= $args->after;
		$output .= apply_filters( 'walker_nav_menu_start_el', $item_output, $item, $depth, $args );
	}
}