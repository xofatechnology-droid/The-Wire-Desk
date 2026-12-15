<?php
/**
 * One-click Vigor Demo Setup & Sample Content Importer.
 *
 * @package The-Wire-Desk
 * @since   1.0.0
 */

defined( 'ABSPATH' ) || exit;

/**
 * Register the Wire Desk Demo Setup admin submenu under Appearance.
 *
 * @return void
 */
function twd_register_demo_admin_page(): void {
	add_theme_page(
		__( 'Wire Desk Demo Setup', 'twd' ),
		__( 'Wire Desk Demo Setup', 'twd' ),
		'manage_options',
		'twd-demo-setup',
		'twd_render_demo_setup_page'
	);
}
add_action( 'admin_menu', 'twd_register_demo_admin_page' );

/**
 * Render the Wire Desk Demo Setup admin screen and handle POST import action.
 *
 * @return void
 */
function twd_render_demo_setup_page(): void {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}

	$report = null;
	if ( isset( $_POST['twd_run_demo_import'] ) ) {
		check_admin_referer( 'twd_demo_import_action', 'twd_demo_import_nonce' );
		$report = twd_run_demo_import();
	}
	?>
	<div class="wrap twd-admin-wrap">
		<h1><?php esc_html_e( 'The-Wire-Desk — Demo Content Setup', 'twd' ); ?></h1>
		<p class="description">
			<?php esc_html_e( 'Populate your site with sample Nigerian news articles, categories, pages, navigation menus, and demo content.', 'twd' ); ?>
		</p>

		<?php if ( is_array( $report ) ) : ?>
			<div class="notice notice-success is-dismissible">
				<p><strong><?php esc_html_e( 'Demo import complete!', 'twd' ); ?></strong></p>
				<ul>
					<li><?php echo esc_html( sprintf( __( 'Categories created/verified: %d', 'twd' ), $report['categories'] ) ); ?></li>
					<li><?php echo esc_html( sprintf( __( 'Articles created/verified: %d', 'twd' ), $report['articles'] ) ); ?></li>
					<li><?php echo esc_html( sprintf( __( 'Pages created/verified: %d', 'twd' ), $report['pages'] ) ); ?></li>
					<li><?php echo esc_html( sprintf( __( 'Navigation menus: %d', 'twd' ), $report['menus'] ) ); ?></li>
				</ul>
			</div>
		<?php endif; ?>

		<div class="twd-admin-card">
			<h2><?php esc_html_e( 'One-Click Demo Seed (Idempotent)', 'twd' ); ?></h2>
			<p><?php esc_html_e( 'Running this importer is safe to execute multiple times; existing items with matching slugs will not be duplicated.', 'twd' ); ?></p>
			<form method="post">
				<?php wp_nonce_field( 'twd_demo_import_action', 'twd_demo_import_nonce' ); ?>
				<p>
					<button type="submit" name="twd_run_demo_import" value="1" class="button button-primary button-hero">
						<?php esc_html_e( 'Install The-Wire-Desk Demo Content', 'twd' ); ?>
					</button>
				</p>
			</form>
		</div>
	</div>
	<?php
}

/**
 * Idempotently import demo categories, articles, pages, and menus.
 *
 * @return array<string, int>
 */
function twd_run_demo_import(): array {
	$counts = array(
		'categories' => 0,
		'articles'   => 0,
		'pages'      => 0,
		'menus'      => 0,
	);

	// 1. Ensure categories exist.
	$categories = array(
		'politics'    => 'Politics',
		'business'    => 'Business',
		'technology'  => 'Technology',
		'health'      => 'Health',
		'world'       => 'World',
		'sports'      => 'Sports',
		'entertainment' => 'Entertainment',
		'lifestyle'   => 'Lifestyle',
	);
	foreach ( $categories as $slug => $name ) {
		if ( ! term_exists( $slug, 'category' ) ) {
			wp_insert_term( $name, 'category', array( 'slug' => $slug ) );
		}
		++$counts['categories'];
	}

	// 2. Sample Nigerian news articles.
	$article_specs = array(
		'national-assembly-2027-budget' => array(
			'title'     => 'National Assembly Passes 2027 Appropriation Bill',
			'category'  => 'politics',
			'excerpt'   => 'President Bola Tinubu presents ₦28.7 trillion budget focusing on infrastructure, security, and social investment programs across all six geopolitical zones.',
			'content'   => '<p>The National Assembly has passed the 2027 Appropriation Bill presented by President Bola Tinubu, allocating ₦28.7 trillion to critical sectors including infrastructure, national security, education, and healthcare.</p><p>The budget, described as a "budget of renewal," prioritizes social investment programs targeting vulnerable populations across all six geopolitical zones of Nigeria.</p><p>Senate President Godswill Akpabio said the passage represents "a commitment to fiscal discipline and national development." The bill now awaits presidential assent.</p>',
			'featured'  => true,
		),
		'naira-stabilizes-cbn' => array(
			'title'     => 'Naira Stabilizes at ₦1,450 per Dollar',
			'category'  => 'business',
			'excerpt'   => 'CBN governor Olayemi Cardoso attributes stability to increased foreign exchange inflow and improved monetary policy framework.',
			'content'   => '<p>The Nigerian naira has stabilized at approximately ₦1,450 per US dollar in the official and parallel markets, according to Central Bank of Nigeria (CBN) Governor Olayemi Cardoso.</p><p>Cardoso credited the stability to improved foreign exchange inflow, increased diaspora remittances, and the ongoing monetary policy framework reforms implemented by the apex bank.</p><p>Market analysts at Lagos-based financial institutions welcomed the development, noting reduced pressure on importers and manufacturers who rely on foreign exchange for raw materials and equipment.</p>',
			'featured'  => false,
		),
		'mtn-5g-launch' => array(
			'title'     => 'MTN Nigeria Launches 5G in 12 Cities',
			'category'  => 'technology',
			'excerpt'   => 'Lagos, Abuja, Port Harcourt, and nine other cities get 5G coverage as telco invests ₦200 billion in network expansion.',
			'content'   => '<p>MTN Nigeria has launched 5G network services in 12 cities across the country, marking a major milestone in the country\'s digital transformation journey.</p><p>The initial rollout covers Lagos, Abuja, Port Harcourt, Kano, Ibadan, Kaduna, Enugu, Owerri, Benin City, Maiduguri, Ilorin, and Uyo.</p><p>The telecommunications company said it has invested ₦200 billion in network infrastructure to support the 5G rollout, promising faster internet speeds, lower latency, and improved connectivity for businesses and consumers.</p>',
			'featured'  => true,
		),
		'ecowas-accra-summit' => array(
			'title'     => 'ECOWAS Leaders Meet in Accra',
			'category'  => 'world',
			'excerpt'   => 'West African leaders discuss regional security, trade integration, and democratic governance amid Sahel tensions.',
			'content'   => '<p>Heads of state from the Economic Community of West African States (ECOWAS) convened in Accra, Ghana, for an extraordinary summit focused on regional security, economic integration, and democratic governance.</p><p>Discussions centered on the political situation in the Sahel region, where Mali, Burkina Faso, and Niger have announced their withdrawal from the bloc to form the Alliance of Sahel States.</p><p>Nigerian President Bola Tinubu, as ECOWAS Chairman, emphasized the importance of dialogue and diplomatic engagement to resolve regional challenges and maintain West African unity.</p>',
			'featured'  => true,
		),
		'lagos-smart-city-huawei' => array(
			'title'     => 'Lagos State Signs Smart City MoU with Huawei',
			'category'  => 'technology',
			'excerpt'   => 'Governor Sanwo-Olu announces ₦50 billion partnership for fiber optic deployment and digital governance across the metropolis.',
			'content'   => '<p>Lagos State Governor Babajide Sanwo-Olu has signed a Memorandum of Understanding with Chinese technology giant Huawei for the development of a smart city infrastructure across Lagos metropolis.</p><p>The ₦50 billion partnership will focus on fiber optic deployment, smart traffic management, digital governance platforms, and public safety surveillance systems.</p><p>"This partnership positions Lagos as Africa\'s leading smart city," Sanwo-Olu said at the signing ceremony. The project is expected to create thousands of jobs and improve urban planning through data-driven decision making.</p>',
			'featured'  => true,
		),
		'super-eagles-afcon' => array(
			'title'     => 'Super Eagles Eye AFCON Glory',
			'category'  => 'sports',
			'excerpt'   => 'Peseiro\'s squad ready for African Cup of Nations challenge.',
			'content'   => '<p>The Nigeria national football team, the Super Eagles, is intensifying preparations for the upcoming Africa Cup of Nations tournament, head coach José Peseiro announced.</p><p>The squad, featuring players based in Europe and domestic leagues, will camp in Lagos before departing for the tournament venue.</p><p>Captain William Troost-Ekong expressed confidence in the team\'s ability to reclaim the continental title, last won by Nigeria in 2013.</p>',
			'featured'  => false,
		),
		'lagos-cholera-outbreak' => array(
			'title'     => 'Lagos Records Cholera Outbreak',
			'category'  => 'health',
			'excerpt'   => 'State Ministry of Health deploys rapid response teams to affected communities.',
			'content'   => '<p>The Lagos State Ministry of Health has confirmed a cholera outbreak in several local government areas and has deployed rapid response teams to contain the spread.</p><p>Health Commissioner Professor Akin Abayomi said the outbreak is linked to contaminated water sources and poor sanitation practices in affected communities.</p><p>Residents are advised to boil drinking water, practice good hygiene, and report suspected cases to the nearest health facility immediately.</p>',
			'featured'  => false,
		),
		'burna-boy-emawa' => array(
			'title'     => 'Burna Boy Wins Best African Act',
			'category'  => 'entertainment',
			'excerpt'   => 'Afrobeats star takes home award at MTV EMAs in Manchester.',
			'content'   => '<p>Nigerian Afrobeats superstar Damini Ebunoluwa Ogulu, known professionally as Burna Boy, has won the Best African Act award at the 2026 MTV Europe Music Awards held in Manchester, UK.</p><p>Burna Boy beat nominees from South Africa, Ghana, Kenya, and Egypt to claim the continental prize, marking his second EMA win in the category.</p><p>The award adds to Burna Boy\'s growing international accolades, including a Grammy Award for Best Global Music Album in 2023.</p>',
			'featured'  => false,
		),
		'akpabio-ministers-inaugurated' => array(
			'title'     => 'Tinubu Inaugurates New Ministers',
			'category'  => 'politics',
			'excerpt'   => 'Forty-five ministers sworn in at State House, Abuja.',
			'content'   => '<p>President Bola Tinubu has inaugurated forty-five new ministers at the State House in Abuja, charging them to deliver on the administration\'s Renewed Hope agenda.</p><p>The ministers, drawn from all six geopolitical zones, were assigned portfolios including finance, education, health, agriculture, and works.</p><p>Senate President Godswill Akpabio presided over the inauguration ceremony, urging the ministers to serve with integrity and dedication to national development.</p>',
			'featured'  => false,
		),
		'dangote-refinery-diesel' => array(
			'title'     => 'Dangote Refinery Begins Diesel Export',
			'category'  => 'business',
			'excerpt'   => 'First shipment of 100,000 barrels leaves Lekki port for European markets.',
			'content'   => '<p>The Dangote Refinery in Lekki, Lagos State, has commenced diesel export with the first shipment of 100,000 barrels departing for European markets.</p><p>Aliko Dangote, Chairman of the Dangote Group, said the export marks a significant step toward Nigeria\'s energy self-sufficiency and foreign exchange earnings.</p><p>The 650,000 barrels-per-day refinery is expected to reduce Nigeria\'s dependence on imported petroleum products and save billions in foreign exchange annually.</p>',
			'featured'  => false,
		),
	);

	$category_objects = array(
		'politics'    => get_term_by( 'slug', 'politics', 'category' ),
		'business'    => get_term_by( 'slug', 'business', 'category' ),
		'technology'  => get_term_by( 'slug', 'technology', 'category' ),
		'health'      => get_term_by( 'slug', 'health', 'category' ),
		'world'       => get_term_by( 'slug', 'world', 'category' ),
		'sports'      => get_term_by( 'slug', 'sports', 'category' ),
		'entertainment' => get_term_by( 'slug', 'entertainment', 'category' ),
		'lifestyle'   => get_term_by( 'slug', 'lifestyle', 'category' ),
	);

	$user_id = get_current_user_id();
	if ( ! $user_id ) {
		$user_id = 1;
	}

	foreach ( $article_specs as $slug => $spec ) {
		$existing = get_page_by_path( $slug, OBJECT, 'post' );
		if ( $existing ) {
			continue;
		}

		$demo_note = '<p><em>Demonstration Article Notice: Sample content created for The-Wire-Desk theme setup. Edit or replace in WordPress Dashboard &rarr; Posts.</em></p>';

		$post_id = wp_insert_post(
			array(
				'post_type'    => 'post',
				'post_title'   => $spec['title'],
				'post_name'    => $slug,
				'post_status'  => 'publish',
				'post_content' => $spec['content'] . $demo_note,
				'post_excerpt' => $spec['excerpt'],
				'post_author'  => $user_id,
				'post_date'    => current_time( 'mysql' ),
			)
		);

		if ( $post_id && ! is_wp_error( $post_id ) ) {
			if ( isset( $category_objects[ $spec['category'] ] ) && $category_objects[ $spec['category'] ] ) {
				wp_set_post_terms( $post_id, array( (int) $category_objects[ $spec['category'] ]->term_id ), 'category' );
			}

			if ( ! empty( $spec['featured'] ) ) {
				update_post_meta( $post_id, '_twd_featured', '1' );
			}
		}

		++$counts['articles'];
	}

	// 3. Core Pages.
	$pages = array(
		'about-us'    => array( 'title' => 'About Us' ),
		'contact-us'  => array( 'title' => 'Contact Us' ),
		'advertise'   => array( 'title' => 'Advertise With Us' ),
		'privacy-policy' => array( 'title' => 'Privacy Policy' ),
		'terms-conditions' => array( 'title' => 'Terms and Conditions' ),
		'editorial-policy' => array( 'title' => 'Editorial Policy' ),
		'corrections-policy' => array( 'title' => 'Corrections Policy' ),
		'latest-news' => array( 'title' => 'Latest News' ),
		'trending-news' => array( 'title' => 'Trending News' ),
	);

	$page_ids = array();
	foreach ( $pages as $slug => $page_cfg ) {
		$existing = get_page_by_path( $slug, OBJECT, 'page' );
		if ( ! $existing ) {
			$pid = wp_insert_post(
				array(
					'post_type'   => 'page',
					'post_title'  => $page_cfg['title'],
					'post_name'   => $slug,
					'post_status' => 'publish',
					'post_content'=> sprintf( '<p>%s content goes here.</p>', esc_html( $page_cfg['title'] ) ),
					'post_author' => $user_id,
				)
			);
		} else {
			$pid = (int) $existing->ID;
		}
		$page_ids[ $slug ] = $pid;
		++$counts['pages'];
	}

	// 4. Primary Menu Setup.
	$menu_name = 'Primary Navigation';
	$menu_obj  = wp_get_nav_menu_object( $menu_name );
	if ( ! $menu_obj ) {
		$menu_id = wp_create_nav_menu( $menu_name );
		if ( ! is_wp_error( $menu_id ) ) {
			// Home
			wp_update_nav_menu_item(
				$menu_id,
				0,
				array(
					'menu-item-title'  => __( 'Home', 'twd' ),
					'menu-item-url'    => home_url( '/' ),
					'menu-item-status' => 'publish',
				)
			);

			// Category menu items.
			foreach ( array( 'politics', 'business', 'technology', 'health', 'world', 'sports', 'entertainment', 'lifestyle' ) as $cat_slug ) {
				$cat = get_term_by( 'slug', $cat_slug, 'category' );
				if ( $cat ) {
					wp_update_nav_menu_item(
						$menu_id,
						0,
						array(
							'menu-item-title'  => $cat->name,
							'menu-item-object' => 'taxonomy',
							'menu-item-type'   => 'taxonomy',
							'menu-item-object-id' => $cat->term_id,
							'menu-item-status' => 'publish',
						)
					);
				}
			}

			$locations            = get_theme_mod( 'nav_menu_locations', array() );
			$locations['primary'] = $menu_id;
			set_theme_mod( 'nav_menu_locations', $locations );
			++$counts['menus'];
		}
	}

	flush_rewrite_rules();
	return $counts;
}