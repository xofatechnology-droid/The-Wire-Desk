import { Post, Category, Author } from '@/types';

export const COLORS = {
  primary: '#E50914',
  primaryDark: '#B70C10',
  navy: '#111827',
  black: '#090D18',
  white: '#FFFFFF',
  lightGrey: '#F3F4F6',
  accent: '#155EEF',
  accentDark: '#0E47C9',
  textPrimary: '#090D18',
  textSecondary: '#374151',
  textMuted: '#6B7280',
  border: '#E5E7EB',
};

export const CATEGORIES: Category[] = [
  {
    slug: 'politics',
    name: 'Politics',
    description: 'Coverage of Nigerian governance, National Assembly legislation, policy debates, and public institutions.',
    color: '#E50914',
    subtopics: ['Presidency', 'National Assembly', 'Governance', 'Policy & Reforms'],
  },
  {
    slug: 'business',
    name: 'Business',
    description: 'Economic indicators, banking, capital markets, energy infrastructure, and corporate developments across Nigeria.',
    color: '#155EEF',
    subtopics: ['Economy', 'Markets & Naira', 'Oil & Energy', 'Startups & SMEs'],
  },
  {
    slug: 'technology',
    name: 'Technology',
    shortName: 'Tech',
    description: 'Artificial intelligence, digital infrastructure, telecommunications, smart cities, and African innovation.',
    color: '#6D28D9',
    subtopics: ['Artificial Intelligence', 'Smart Cities', 'Fintech', 'Telecoms & 5G'],
  },
  {
    slug: 'health',
    name: 'Health',
    description: 'Public healthcare access, medical research, hospital systems, maternal care, and wellness policy.',
    color: '#E11D48',
    subtopics: ['Public Health', 'Healthcare Policy', 'Wellness', 'Medical Tech'],
  },
  {
    slug: 'world',
    name: 'World',
    description: 'International diplomacy, West African regional affairs, global summits, and cross-border cooperation.',
    color: '#16A34A',
    subtopics: ['Africa & ECOWAS', 'Global Diplomacy', 'International Trade', 'Climate'],
  },
  {
    slug: 'sports',
    name: 'Sports',
    description: 'Super Eagles updates, Africa Cup of Nations, World Cup qualifiers, athletics, and domestic leagues.',
    color: '#15803D',
    subtopics: ['Super Eagles', 'AFCON', 'World Cup', 'NPFL & Athletics'],
  },
  {
    slug: 'entertainment',
    name: 'Entertainment',
    description: 'Nollywood, Afrobeats, family animation, creative industries, festivals, and cultural spotlights.',
    color: '#EA580C',
    subtopics: ['Afrobeats & Music', 'Film & Animation', 'Culture', 'Creative Economy'],
  },
  {
    slug: 'lifestyle',
    name: 'Lifestyle',
    description: 'Urban architecture, modern living, coastal design, travel, culinary culture, and personal wellbeing.',
    color: '#4F46E5',
    subtopics: ['Urban Living', 'Design & Homes', 'Travel', 'Food & Wellbeing'],
  },
];

export const AUTHORS: Author[] = [
  {
    id: '1',
    slug: 'chinonso-adebayo',
    name: 'Chinonso Adebayo',
    role: 'Senior Political Correspondent',
    beat: 'Politics & Public Policy',
    location: 'Abuja Bureau',
    avatarColor: '#E50914',
    initials: 'CA',
    bio: 'Chinonso Adebayo covers the Nigerian Presidency, National Assembly legislation, and federal public policy from The-Wire-Desk Abuja bureau.',
    email: 'c.adebayo@the-wire-desk.example',
    twitter: '@cadebayo_twd',
  },
  {
    id: '2',
    slug: 'fatima-ibrahim',
    name: 'Fatima Ibrahim',
    role: 'Business & Economy Editor',
    beat: 'Macroeconomics & Markets',
    location: 'Lagos Bureau',
    avatarColor: '#155EEF',
    initials: 'FI',
    bio: 'Fatima Ibrahim leads economic analysis, central bank coverage, and corporate reporting with over a decade on West African financial desks.',
    email: 'f.ibrahim@the-wire-desk.example',
    twitter: '@fibrahim_twd',
  },
  {
    id: '3',
    slug: 'segun-oke',
    name: 'Segun Oke',
    role: 'Technology & Innovation Editor',
    beat: 'AI, Smart Cities & Telecoms',
    location: 'Lagos Bureau',
    avatarColor: '#6D28D9',
    initials: 'SO',
    bio: 'Segun Oke reports on artificial intelligence adoption, digital public infrastructure, and emerging technology ecosystems across Africa.',
    email: 's.oke@the-wire-desk.example',
    twitter: '@soke_twd',
  },
  {
    id: '4',
    slug: 'adaeze-nwosu',
    name: 'Adaeze Nwosu',
    role: 'Health & Science Correspondent',
    beat: 'Healthcare Systems & Policy',
    location: 'Lagos Bureau',
    avatarColor: '#E11D48',
    initials: 'AN',
    bio: 'Adaeze Nwosu investigates primary healthcare delivery, health insurance reform, and digital medical records across Nigeria.',
    email: 'a.nwosu@the-wire-desk.example',
    twitter: '@anwosu_twd',
  },
  {
    id: '5',
    slug: 'emeka-obi',
    name: 'Emeka Obi',
    role: 'Chief Sports Editor',
    beat: 'Football & Continental Athletics',
    location: 'Lagos Bureau',
    avatarColor: '#15803D',
    initials: 'EO',
    bio: 'Emeka Obi tracks the Super Eagles, CAF tournaments, and youth football academies from training camps to international qualifiers.',
    email: 'e.obi@the-wire-desk.example',
    twitter: '@eobi_twd',
  },
  {
    id: '6',
    slug: 'tolu-adeyemi',
    name: 'Tolu Adeyemi',
    role: 'World, Culture & Lifestyle Editor',
    beat: 'Global Affairs & Creative Industries',
    location: 'Lagos & London',
    avatarColor: '#EA580C',
    initials: 'TA',
    bio: 'Tolu Adeyemi edits international dispatches, African creative economy coverage, and urban lifestyle features for The-Wire-Desk.',
    email: 't.adeyemi@the-wire-desk.example',
    twitter: '@tadeyemi_twd',
  },
];

const DEMO_DISCLAIMER = `<p class="text-sm text-gray-500 border-t border-gray-200 pt-4 mt-8"><strong>Demonstration Article Notice:</strong> This article is sample editorial demonstration content created for The-Wire-Desk platform showcase and does not represent verified real-world news reporting.</p>`;

export const POSTS: Post[] = [
  // HERO SLIDE 1 — Breaking Nigerian Politics
  {
    id: '10',
    slug: 'nigeria-charts-new-path-brighter-future',
    title: 'Nigeria Charts New Path for a Brighter Future',
    subtitle: 'Unity, Good Governance Key to Lasting Progress',
    excerpt: 'Unity, Good Governance Key to Lasting Progress',
    content: `<p>Across Abuja and state capitals nationwide, policy leaders, civil society coalitions, and private-sector partners are outlining a coordinated governance agenda aimed at strengthening public institutions and accelerating inclusive development.</p>
<p>At the centre of the national dialogue is a renewed push for measurable public accountability—linking federal budgets directly to transparent outcomes in transport infrastructure, power generation, healthcare clinics, and public schools.</p>
<h2>Building Consensus Across Institutions</h2>
<p>Legislative committees and state governors have increasingly emphasized collaborative fiscal frameworks that allow regional corridors to invest in modern rail networks, agricultural processing zones, and digital civic services.</p>
<blockquote>"Lasting national progress is never built by one tier of government alone—it requires clear standards, shared civic trust, and steady execution."</blockquote>
<p>Policy analysts note that Nigeria's youthful population represents an extraordinary demographic advantage if paired with reliable skills training, transparent procurement, and predictable regulatory rules for local entrepreneurs.</p>
<h2>What Citizens Are Watching Next</h2>
<ul>
<li>Quarterly public scorecards tracking federal and state capital project completion.</li>
<li>Expanded digital access to business registration, land titles, and municipal services.</li>
<li>Sustained coordination between monetary and fiscal teams to support household purchasing power.</li>
</ul>
${DEMO_DISCLAIMER}`,
    category: 'politics',
    tags: ['Governance', 'Abuja', 'National Policy', 'Reform'],
    author: AUTHORS[0],
    featuredImage: '/images/generated/hero-nigeria-reporter.jpg',
    thumbnail: '/images/generated/hero-nigeria-reporter.jpg',
    heroImage: '/images/generated/hero-nigeria-reporter.jpg',
    imageCaption: 'The-Wire-Desk Abuja newsroom broadcast visual outside the National Assembly complex (demonstration illustration).',
    publishedAt: '2026-12-14T07:00:00Z',
    updatedAt: '2026-12-14T08:15:00Z',
    readingTime: 6,
    timeAgo: '45 mins ago',
    featured: true,
    breaking: true,
    heroOrder: 1,
    heroKicker: 'TOP STORY',
    trendingRank: 1,
  },

  // HERO SLIDE 2 & BUSINESS FEATURE — Business and Economic Developments
  {
    id: '11',
    slug: 'experts-strong-growth-2026',
    title: 'Experts See Strong Economic Growth in 2026',
    subtitle: 'Driven by reforms, investment and innovation across non-oil sectors.',
    excerpt: 'Driven by reforms, investment and innovation.',
    content: `<p>Economists and institutional market analysts project steady momentum for Nigeria's economy through 2026, pointing to a broad-based expansion in financial services, telecommunications, domestic refining, and commercial agriculture.</p>
<p>Recent macroeconomic reviews highlight improving foreign exchange transparency and stronger investor engagement in manufacturing corridors linking Lagos, Ogun, Kano, and Port Harcourt.</p>
<h2>Non-Oil Sectors Lead the Outlook</h2>
<p>While energy remains an anchor of export earnings, analysts emphasize that digital payments, logistics platforms, and agribusiness exports are increasingly driving formal job creation.</p>
<blockquote>"When capital markets see policy consistency and clearer FX price discovery, long-term domestic and international capital moves off the sidelines."</blockquote>
<p>Industry chambers nevertheless underscore that grid power reliability, port turnaround efficiency, and affordable SME credit will determine how rapidly projected GDP gains translate into lower living costs for households.</p>
${DEMO_DISCLAIMER}`,
    category: 'business',
    tags: ['Economy', 'Investment', 'Growth', 'Markets'],
    author: AUTHORS[1],
    featuredImage: '/images/generated/hero-business-growth.jpg',
    thumbnail: '/images/generated/hero-business-growth.jpg',
    heroImage: '/images/generated/hero-business-growth.jpg',
    imageCaption: '3D financial growth illustration highlighting projected 2026 economic expansion (demonstration graphic).',
    publishedAt: '2026-12-14T06:30:00Z',
    updatedAt: '2026-12-14T07:40:00Z',
    readingTime: 5,
    timeAgo: '1 hour ago',
    featured: true,
    breaking: false,
    heroOrder: 2,
    heroKicker: 'BUSINESS',
    trendingRank: 2,
  },

  // HERO SLIDE 3 & TECH FEATURE — Technology and Artificial Intelligence
  {
    id: '12',
    slug: 'ai-new-era-innovation',
    title: 'AI: A New Era of Innovation',
    subtitle: 'How Artificial Intelligence is shaping our world and transforming industries.',
    excerpt: 'How Artificial Intelligence is shaping our world.',
    content: `<p>Artificial intelligence has moved swiftly from research laboratories into everyday operations across banking, medical diagnostics, logistics, precision farming, and multilingual education tools.</p>
<p>In Lagos and Nairobi, engineering teams are fine-tuning lightweight models capable of running efficiently on mobile networks, helping small businesses automate bookkeeping, translate customer support into local languages, and detect payment fraud in real time.</p>
<h2>Practical Adoption Over Hype</h2>
<p>Enterprise technology leaders say the biggest productivity gains in 2026 come not from flashy demos, but from structured workflows—clinical triage assistants, automated supply-chain forecasting, and smart traffic optimization.</p>
<blockquote>"The next wave of African software won't just consume global AI tools; it will train specialized systems rooted in local languages, commerce, and infrastructure."</blockquote>
<p>Universities and regulators are simultaneously advancing data governance guidelines and open compute fellowships to ensure emerging AI systems remain trustworthy, transparent, and accessible to young engineers.</p>
${DEMO_DISCLAIMER}`,
    category: 'technology',
    tags: ['Artificial Intelligence', 'Innovation', 'Startups', 'Digital Economy'],
    author: AUTHORS[2],
    featuredImage: '/images/generated/hero-tech-ai.jpg',
    thumbnail: '/images/generated/hero-tech-ai.jpg',
    heroImage: '/images/generated/hero-tech-ai.jpg',
    imageCaption: '3D illustration of next-generation artificial intelligence analytics systems (demonstration visual).',
    publishedAt: '2026-12-14T05:45:00Z',
    updatedAt: '2026-12-14T07:00:00Z',
    readingTime: 6,
    timeAgo: '2 hours ago',
    featured: true,
    breaking: false,
    heroOrder: 3,
    heroKicker: 'TECHNOLOGY',
    trendingRank: 3,
  },

  // HERO SLIDE 4 & WORLD FEATURE — Global News and International Affairs
  {
    id: '9',
    slug: 'global-leaders-call-greater-unity',
    title: 'Global Leaders Call for Greater Unity',
    subtitle: 'Peace, cooperation and equitable trade frameworks take centre stage at international summit.',
    excerpt: 'Peace, cooperation key to a brighter future.',
    content: `<p>Heads of state and foreign ministers convening at this week's international diplomatic forum issued a joint appeal for stronger multilateral cooperation on trade resilience, climate adaptation, and regional peacebuilding.</p>
<p>Delegations from Africa, Europe, Asia, and the Americas highlighted the need to modernize global financing institutions so developing economies can access affordable long-term capital for clean energy and transport corridors.</p>
<h2>A Stronger Voice for Emerging Economies</h2>
<p>West African envoys emphasized that regional stability and open trade corridors benefit both continental partners and global supply chains, calling for practical technology transfer alongside infrastructure partnerships.</p>
<blockquote>"Shared global challenges—from supply security to climate resilience—cannot be solved behind closed borders."</blockquote>
<p>Working groups established during the summit are scheduled to present concrete trade facilitation and green-financing benchmarks ahead of next quarter's ministerial review.</p>
${DEMO_DISCLAIMER}`,
    category: 'world',
    tags: ['Diplomacy', 'Global Summit', 'Unity', 'Trade'],
    author: AUTHORS[5],
    featuredImage: '/images/generated/hero-world-summit.jpg',
    thumbnail: '/images/generated/hero-world-summit.jpg',
    heroImage: '/images/generated/hero-world-summit.jpg',
    imageCaption: 'International flags flying outside a global diplomatic summit venue (demonstration visual).',
    publishedAt: '2026-12-14T05:00:00Z',
    readingTime: 4,
    timeAgo: '3 hours ago',
    featured: true,
    breaking: false,
    heroOrder: 4,
    heroKicker: 'WORLD NEWS',
  },

  // TOP STORIES MAIN FEATURE
  {
    id: '1',
    slug: 'lagos-world-class-smart-city',
    title: 'Lagos Moves Closer to World-Class Smart City',
    subtitle: 'New urban mobility, fibre connectivity, and sustainability initiatives reshape the megacity.',
    excerpt: 'New projects to boost transport, sustainability and jobs.',
    content: `<p>Lagos is accelerating a multi-year urban transformation programme designed to connect transit corridors, expand metropolitan fibre optics, and modernize municipal services for more than twenty million residents.</p>
<p>Central to the initiative is an integrated multimodal transport framework combining electric bus rapid transit lanes, rail interchanges, modernized ferry terminals, and intelligent traffic signal grids across major commercial arteries.</p>
<h2>Cleaner Infrastructure & Job Creation</h2>
<p>Urban planners note that pairing transit upgrades with solar-powered street lighting, storm-water drainage modernization, and digital permitting systems is creating skilled roles across civil engineering, software, and green construction.</p>
<blockquote>"A smart city is ultimately measured by how smoothly everyday citizens commute to work, access clean water, and run their businesses."</blockquote>
<p>Phase two deployments will prioritize last-mile transit hubs and neighborhood digital service centres across both Mainland and Island districts.</p>
${DEMO_DISCLAIMER}`,
    category: 'technology',
    tags: ['Lagos', 'Smart City', 'Infrastructure', 'Transport'],
    author: AUTHORS[2],
    featuredImage: '/images/generated/hero-lagos-smart-city.jpg',
    thumbnail: '/images/generated/hero-lagos-smart-city.jpg',
    imageCaption: 'Golden-hour skyline and multi-lane urban expressway representing modern Lagos transit upgrades (demonstration visual).',
    publishedAt: '2026-12-14T06:50:00Z',
    readingTime: 5,
    timeAgo: '1 hour ago',
    featured: false,
    breaking: false,
    isTopStory: true,
    trendingRank: 4,
  },

  // TOP STORIES SECONDARY 1
  {
    id: '2',
    slug: 'tinubu-reaffirms-commitment',
    title: "Tinubu Reaffirms Commitment to People's Welfare",
    subtitle: 'Social investment, food supply chains, and household relief lead executive briefings in Abuja.',
    excerpt: 'The President says the welfare of Nigerians remains the centrepiece of the administration.',
    content: `<p>President Bola Tinubu has reaffirmed that household welfare, food security, and targeted social protection programs remain the core priorities of federal policy execution.</p>
<p>Speaking during a policy review session in Abuja, the administration outlined expanded agricultural mechanization support, dry-season farming incentives, and direct micro-enterprise grants aimed at cushioning living costs for working families.</p>
<p>State commissioners and private agribusiness leaders were urged to align storage, rural feeder roads, and cold-chain logistics to curb post-harvest losses across major food belts.</p>
${DEMO_DISCLAIMER}`,
    category: 'politics',
    tags: ['Presidency', 'Welfare', 'Food Security', 'Abuja'],
    author: AUTHORS[0],
    featuredImage: '/images/top-tinubu.jpg',
    thumbnail: '/images/top-tinubu.jpg',
    publishedAt: '2026-12-14T06:00:00Z',
    readingTime: 4,
    timeAgo: '1 hour ago',
    featured: false,
    breaking: false,
    isTopStory: true,
  },

  // TOP STORIES SECONDARY 2
  {
    id: '3',
    slug: 'nigeria-economy-q3-growth',
    title: "Nigeria's Economy Shows Strong Growth in Q3",
    subtitle: 'Services, agriculture, and digital commerce lift quarterly national output figures.',
    excerpt: 'Analysts point to services, agriculture and improved business confidence.',
    content: `<p>Nigeria's gross domestic product posted resilient third-quarter expansion, lifted by strong performances in telecommunications, financial services, crop production, and wholesale trade.</p>
<p>Economists reviewing the national statistics release noted that steadier foreign exchange liquidity and gradual easing in supply-chain bottlenecks supported improved purchasing managers' sentiment across major industrial hubs.</p>
<p>Market strategists say maintaining positive momentum into the new year will hinge on steady inflation moderation and sustained private capital inflows into manufacturing and logistics.</p>
${DEMO_DISCLAIMER}`,
    category: 'business',
    tags: ['GDP', 'Q3 Growth', 'Statistics', 'Economy'],
    author: AUTHORS[1],
    featuredImage: '/images/top-economy.jpg',
    thumbnail: '/images/top-economy.jpg',
    publishedAt: '2026-12-14T05:15:00Z',
    readingTime: 4,
    timeAgo: '2 hours ago',
    featured: false,
    breaking: false,
    isTopStory: true,
  },

  // TOP STORIES SECONDARY 3
  {
    id: '5',
    slug: 'education-major-boost-budget',
    title: 'Education Gets Major Boost in New Budget',
    subtitle: 'Modernized classrooms, teacher training, and digital STEM labs expand in national spending plan.',
    excerpt: 'Classrooms, teacher training and student loans feature in the spending plan.',
    content: `<p>Education has received an expanded allocation in the latest national spending framework, dedicating capital funds to classroom rehabilitation, teacher professional development, and student financing programs.</p>
<p>Education ministries and state universal basic education boards highlighted investments in solar-equipped digital learning labs, technical vocational colleges, and school nutrition partnerships.</p>
<p>Parent associations and civil education groups welcomed the commitment while calling for open tracking dashboards to verify timely disbursements to rural and urban schools alike.</p>
${DEMO_DISCLAIMER}`,
    category: 'politics',
    tags: ['Education', 'Budget', 'STEM', 'Youth'],
    author: AUTHORS[0],
    featuredImage: '/images/top-education.jpg',
    thumbnail: '/images/top-education.jpg',
    publishedAt: '2026-12-14T04:15:00Z',
    readingTime: 4,
    timeAgo: '3 hours ago',
    featured: false,
    breaking: false,
    isTopStory: true,
  },

  // LATEST NEWS SIDEBAR 1
  {
    id: '4',
    slug: 'fg-fresh-reforms-boost-economy',
    title: 'FG Rolls Out Fresh Reforms to Boost Economy',
    subtitle: 'Streamlined business licensing, industrial power clusters, and SME credit windows launch nationwide.',
    excerpt: 'New measures target investment, small businesses and job creation.',
    content: `<p>The Federal Government has introduced a fresh suite of pro-enterprise reforms aimed at cutting regulatory friction, accelerating port clearance, and expanding single-digit credit facilities for small and medium enterprises.</p>
<p>Under the updated ease-of-doing-business charter, federal agencies are integrating digital tax and licensing portals while prioritizing reliable captive power solutions for agro-industrial processing parks.</p>
<p>Business associations welcomed the package as a constructive step toward raising domestic manufacturing capacity and export competitiveness.</p>
${DEMO_DISCLAIMER}`,
    category: 'business',
    tags: ['Reforms', 'SMEs', 'Economy', 'Policy'],
    author: AUTHORS[1],
    featuredImage: '/images/business-growth.jpg',
    thumbnail: '/images/top-tinubu.jpg',
    publishedAt: '2026-12-14T05:10:00Z',
    readingTime: 5,
    timeAgo: '2 hours ago',
    featured: false,
    breaking: false,
    isLatestSidebar: true,
  },

  // LATEST NEWS SIDEBAR 2
  {
    id: '6',
    slug: 'lagos-smarter-greener-city-2030',
    title: 'Lagos Targets Smarter, Greener City by 2030',
    subtitle: 'Clean transit, urban tree canopies, and unified e-governance lead the 2030 roadmap.',
    excerpt: 'The state is betting on clean transport, green spaces and digital services.',
    content: `<p>Lagos has published an updated 2030 sustainability blueprint combining zero-emission transit fleets, expanded waterfront parks, and paperless municipal service portals.</p>
<p>Environmental engineers participating in the plan point to solar microgrids for public hospitals, circular waste recycling hubs, and coastal flood-resilience embankments as essential pillars of the strategy.</p>
<p>Urban mobility advocates say sustained enforcement and community participation will be vital to ensuring every district benefits from greener streets and shorter commutes.</p>
${DEMO_DISCLAIMER}`,
    category: 'technology',
    tags: ['Lagos 2030', 'Sustainability', 'Green Tech', 'Smart City'],
    author: AUTHORS[2],
    featuredImage: '/images/hero-lagos.jpg',
    thumbnail: '/images/generated/hero-lagos-smart-city.jpg',
    publishedAt: '2026-12-14T04:10:00Z',
    readingTime: 5,
    timeAgo: '3 hours ago',
    featured: false,
    breaking: false,
    isLatestSidebar: true,
  },

  // LATEST NEWS SIDEBAR 3
  {
    id: '7',
    slug: 'super-eagles-world-cup-qualifier',
    title: 'Super Eagles Gear Up for World Cup Qualifier',
    subtitle: 'High-intensity tactical sessions underway ahead of decisive international fixture.',
    excerpt: 'The squad is training in Lagos ahead of a decisive qualifying fixture.',
    content: `<p>Nigeria's Super Eagles have opened full tactical camp ahead of a crucial World Cup qualifying encounter, blending seasoned European-based forwards with energetic domestic league standouts.</p>
<p>Coaching drills throughout the week have concentrated on disciplined defensive transitions, crisp midfield combinations, and clinical set-piece execution under floodlights.</p>
<p>Team captains praised the spirited mood in camp and called on supporters nationwide to turn out in full green-and-white colours on matchday.</p>
${DEMO_DISCLAIMER}`,
    category: 'sports',
    tags: ['Super Eagles', 'World Cup', 'Football', 'Nigeria'],
    author: AUTHORS[4],
    featuredImage: '/images/sports-afcon.jpg',
    thumbnail: '/images/generated/sports-super-eagles.jpg',
    publishedAt: '2026-12-14T03:10:00Z',
    readingTime: 3,
    timeAgo: '4 hours ago',
    featured: false,
    breaking: false,
    isLatestSidebar: true,
    trendingRank: 5,
  },

  // LATEST NEWS SIDEBAR 4
  {
    id: '8',
    slug: 'new-health-plan-access-nigeria',
    title: 'New Health Plan to Improve Access Across Nigeria',
    subtitle: 'Upgraded primary health centres, maternal clinics, and digital records lead national rollout.',
    excerpt: 'Primary healthcare, maternal services and insurance coverage are at the centre of the plan.',
    content: `<p>Federal and state health authorities have unveiled an integrated national health access roadmap focused on revitalizing community primary health centres, expanding maternal care, and widening affordable health insurance enrollment.</p>
<p>Under the programme, over two thousand local clinics are slated to receive solar cold-chain vaccine storage, rapid diagnostic kits, and secure digital patient records linked to referral hospitals.</p>
<p>Public health specialists emphasize that training and retaining community nurses, midwives, and pharmacists remains the single most decisive factor in improving rural healthcare outcomes.</p>
${DEMO_DISCLAIMER}`,
    category: 'health',
    tags: ['Healthcare', 'Primary Care', 'Maternal Health', 'Policy'],
    author: AUTHORS[3],
    featuredImage: '/images/health-clinic.jpg',
    thumbnail: '/images/health-clinic.jpg',
    publishedAt: '2026-12-14T02:10:00Z',
    readingTime: 4,
    timeAgo: '5 hours ago',
    featured: false,
    breaking: false,
    isLatestSidebar: true,
  },

  // ENTERTAINMENT FEATURE (Matches Reference Card!)
  {
    id: '13',
    slug: 'mekiboo-friends-brings-joy-kids',
    title: 'Mekiboo & Friends Brings Joy to Kids',
    subtitle: 'Homegrown 3D animated family series charms young audiences with music and storytelling.',
    excerpt: 'Fun songs, great adventures for little ones.',
    content: `<p>A vibrant Nigerian 3D animated children's series, <em>Mekiboo &amp; Friends</em>, is winning enthusiastic praise from families for blending playful music, colourful characters, and everyday lessons on curiosity, kindness, and teamwork.</p>
<p>Produced by a Lagos-based animation studio, the series highlights Africa's fast-growing creative technology sector—combining modern 3D character rendering with familiar rhythms, humour, and local storytelling traditions.</p>
<p>Parents and educators have celebrated the arrival of polished, wholesome local animation designed specifically to delight and inspire younger viewers.</p>
${DEMO_DISCLAIMER}`,
    category: 'entertainment',
    tags: ['Animation', 'Family', 'Creative Economy', 'Lagos'],
    author: AUTHORS[5],
    featuredImage: '/images/ent-kids.png',
    thumbnail: '/images/ent-kids.png',
    publishedAt: '2026-12-13T18:00:00Z',
    readingTime: 3,
    timeAgo: '14 hours ago',
    featured: false,
    breaking: false,
  },

  // SPORTS FEATURE (Matches Reference Card!)
  {
    id: '14',
    slug: 'super-eagles-afcon-glory',
    title: 'Super Eagles Eye AFCON Glory',
    subtitle: 'Confident Nigerian squad sharpens attacking chemistry ahead of continental tournament.',
    excerpt: 'Team Ready for Big Challenge.',
    content: `<p>The Super Eagles have set their sights firmly on continental silverware as preparations intensify for the upcoming Africa Cup of Nations campaign.</p>
<p>With depth across the attacking frontline and an increasingly cohesive back four, coaching staff report sharp competition for starting spots during camp friendlies.</p>
<p>Supporters across Nigeria and the diaspora are anticipating an electric tournament run as the three-time champions pursue another memorable chapter in African football history.</p>
${DEMO_DISCLAIMER}`,
    category: 'sports',
    tags: ['AFCON', 'Super Eagles', 'African Football', 'Sports'],
    author: AUTHORS[4],
    featuredImage: '/images/generated/sports-super-eagles.jpg',
    thumbnail: '/images/generated/sports-super-eagles.jpg',
    publishedAt: '2026-12-13T16:30:00Z',
    readingTime: 4,
    timeAgo: '16 hours ago',
    featured: false,
    breaking: false,
  },

  // ADDITIONAL RICH ARTICLES ACROSS ALL CATEGORIES
  {
    id: '15',
    slug: 'naira-stabilizes-cbn',
    title: 'Naira Stabilizes Amid Stronger FX Inflows',
    subtitle: 'Central bank points to improved diaspora remittances and transparent trading windows.',
    excerpt: 'Monetary reforms and diaspora inflows bolster currency market predictability.',
    content: `<p>Nigeria's foreign exchange market has recorded notably calmer trading ranges over recent sessions, supported by rising diaspora remittances, non-oil export receipts, and updated electronic matching rules.</p>
<p>Manufacturers and logistics operators report that steadier exchange rates are making quarterly inventory planning and raw material sourcing significantly more predictable.</p>
<p>Financial analysts note that sustaining market confidence requires consistent monetary communication alongside steady foreign reserve accretion.</p>
${DEMO_DISCLAIMER}`,
    category: 'business',
    tags: ['Naira', 'CBN', 'Forex', 'Banking'],
    author: AUTHORS[1],
    featuredImage: '/images/top-economy.jpg',
    thumbnail: '/images/top-economy.jpg',
    publishedAt: '2026-12-13T14:00:00Z',
    readingTime: 4,
    timeAgo: '18 hours ago',
    featured: false,
    breaking: false,
  },
  {
    id: '16',
    slug: '5g-broadband-expansion-12-cities',
    title: 'High-Speed 5G Broadband Expands Across 12 Cities',
    subtitle: 'Telecom operators accelerate fibre backhaul and low-latency wireless coverage.',
    excerpt: 'Lagos, Abuja, Port Harcourt and nine regional hubs see faster commercial 5G speeds.',
    content: `<p>Major telecommunications networks have expanded commercial 5G coverage across twelve Nigerian metropolitan centres, bringing gigabit-class mobile broadband to university campuses, business districts, and creative studios.</p>
<p>Network engineers report that pairing new spectrum deployments with metro fibre rings is dramatically lowering latency for cloud workspaces, telemedicine consultations, and live digital broadcasts.</p>
${DEMO_DISCLAIMER}`,
    category: 'technology',
    tags: ['5G', 'Telecoms', 'Broadband', 'Connectivity'],
    author: AUTHORS[2],
    featuredImage: '/images/tech-ai.jpg',
    thumbnail: '/images/tech-ai.jpg',
    publishedAt: '2026-12-13T11:30:00Z',
    readingTime: 4,
    timeAgo: '20 hours ago',
    featured: false,
    breaking: false,
  },
  {
    id: '17',
    slug: 'ecowas-leaders-regional-trade-summit',
    title: 'West African Leaders Advance Regional Trade Corridor',
    subtitle: 'Cross-border customs digitization and shared energy grids top regional talks.',
    excerpt: 'Regional security, trade integration and shared infrastructure top the agenda.',
    content: `<p>West African delegations meeting this week emphasized practical cross-border infrastructure—including unified digital customs clearance and interconnected coastal highways—to boost intra-regional trade.</p>
<p>Trade ministers highlighted how harmonized border protocols can cut transit delays for agricultural producers and regional manufacturers by up to forty percent.</p>
${DEMO_DISCLAIMER}`,
    category: 'world',
    tags: ['ECOWAS', 'West Africa', 'Trade', 'Diplomacy'],
    author: AUTHORS[5],
    featuredImage: '/images/world-unity.jpg',
    thumbnail: '/images/world-unity.jpg',
    publishedAt: '2026-12-13T09:00:00Z',
    readingTime: 5,
    timeAgo: '1 day ago',
    featured: false,
    breaking: false,
  },
  {
    id: '18',
    slug: 'afrobeats-global-creative-milestone',
    title: 'Afrobeats Creators Celebrate Another Global Milestone',
    subtitle: 'Nigerian musicians, producers, and live tour directors expand international arena footprint.',
    excerpt: 'Continental artists continue breaking streaming and live touring benchmarks worldwide.',
    content: `<p>Nigerian musicians and production collectives continue to command global festival stages and international streaming charts, driving unprecedented investment into Lagos recording studios and live-event production companies.</p>
<p>Industry analysts point out that behind headline performers sits a rapidly maturing ecosystem of sound engineers, visual directors, stylists, and touring logistics specialists.</p>
${DEMO_DISCLAIMER}`,
    category: 'entertainment',
    tags: ['Afrobeats', 'Music', 'Culture', 'Global'],
    author: AUTHORS[5],
    featuredImage: '/images/ent-kids.jpg',
    thumbnail: '/images/ent-kids.jpg',
    publishedAt: '2026-12-12T20:00:00Z',
    readingTime: 3,
    timeAgo: '1 day ago',
    featured: false,
    breaking: false,
  },
  {
    id: '19',
    slug: 'preventive-wellness-clinics-urban-hubs',
    title: 'Preventive Wellness Clinics Gain Ground in Urban Centres',
    subtitle: 'Early screening, digital consultations, and workplace health checks see sharp uptake.',
    excerpt: 'More young professionals are embracing routine checkups and telehealth consultations.',
    content: `<p>A new wave of modern outpatient wellness clinics across Lagos, Abuja, and Enugu is making preventive screenings, hypertension monitoring, and nutrition counselling faster and more approachable for busy city dwellers.</p>
<p>Clinicians note that pairing mobile appointment reminders with affordable diagnostic packages is helping patients detect manageable conditions far earlier than traditional hospital visits.</p>
${DEMO_DISCLAIMER}`,
    category: 'health',
    tags: ['Wellness', 'Preventive Care', 'Telehealth', 'Health'],
    author: AUTHORS[3],
    featuredImage: '/images/health-clinic.jpg',
    thumbnail: '/images/health-clinic.jpg',
    publishedAt: '2026-12-12T15:00:00Z',
    readingTime: 4,
    timeAgo: '2 days ago',
    featured: false,
    breaking: false,
  },
  {
    id: '20',
    slug: 'lagos-coastal-wellness-district',
    title: "Inside Lagos' New Coastal Wellness & Design District",
    subtitle: 'Walkable waterfront promenades, shaded courtyards, and contemporary Nigerian architecture.',
    excerpt: 'A quieter, greener vision of waterfront living is taking shape along the Lagos coast.',
    content: `<p>Architects and urban designers along the Lagos waterfront are pioneering a more breathable style of coastal living—prioritizing shaded walkways, passive cross-ventilation, public art terraces, and community running paths.</p>
<p>Rather than sealed glass towers, new mixed-use blocks incorporate locally fired terracotta screens, rainwater gardens, and ground-floor culinary markets that celebrate West African craftsmanship.</p>
<p>Residents say the blend of calm coastal breezes and walkable neighborhood cafés offers a refreshing counterbalance to the city's high-energy commercial districts.</p>
${DEMO_DISCLAIMER}`,
    category: 'lifestyle',
    tags: ['Architecture', 'Coastal Living', 'Design', 'Lagos'],
    author: AUTHORS[5],
    featuredImage: '/images/hero-lagos.jpg',
    thumbnail: '/images/hero-lagos.jpg',
    publishedAt: '2026-12-12T10:00:00Z',
    readingTime: 4,
    timeAgo: '2 days ago',
    featured: false,
    breaking: false,
  },
  {
    id: '21',
    slug: 'modern-west-african-homes-passive-cooling',
    title: 'How Modern Nigerian Homes Embrace Climate-Smart Design',
    subtitle: 'Courtyards, solar roofs, and natural stone materials cut energy use while elevating style.',
    excerpt: 'Architects blend heritage courtyard layouts with solar power for cooler modern residences.',
    content: `<p>Homeowners and residential studios across Abuja and Lagos are rediscovering timeless tropical design principles—deep overhanging eaves, breezy inner courtyards, and breathable natural materials—paired with sleek rooftop solar arrays.</p>
<p>Designers report that thoughtful sun orientation and cross-ventilation can lower indoor temperatures significantly while creating calm, light-filled spaces for families.</p>
${DEMO_DISCLAIMER}`,
    category: 'lifestyle',
    tags: ['Home Design', 'Sustainability', 'Architecture', 'Lifestyle'],
    author: AUTHORS[5],
    featuredImage: '/images/top-feature.jpg',
    thumbnail: '/images/top-feature.jpg',
    publishedAt: '2026-12-11T12:00:00Z',
    readingTime: 4,
    timeAgo: '3 days ago',
    featured: false,
    breaking: false,
  },
];

export function getHeroSlides(): Post[] {
  return POSTS.filter((p) => typeof p.heroOrder === 'number').sort(
    (a, b) => (a.heroOrder ?? 99) - (b.heroOrder ?? 99)
  );
}

export function getLatestSidebarPosts(limit: number = 4): Post[] {
  const marked = POSTS.filter((p) => p.isLatestSidebar);
  if (marked.length >= limit) return marked.slice(0, limit);
  return getLatestPosts(limit);
}

export function getTopStories(): { featured: Post; secondary: Post[] } {
  const top = POSTS.filter((p) => p.isTopStory);
  return {
    featured: top[0] ?? POSTS[0],
    secondary: top.slice(1, 4),
  };
}

export function getPostBySlug(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}

export function getPostsByCategory(categorySlug: string): Post[] {
  return POSTS.filter((p) => p.category === categorySlug).sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getFeaturedPosts(): Post[] {
  return POSTS.filter((p) => p.featured);
}

export function getLatestPosts(limit?: number): Post[] {
  const sorted = [...POSTS].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
  return typeof limit === 'number' ? sorted.slice(0, limit) : sorted;
}

export function getTrendingPosts(limit: number = 5): Post[] {
  const ranked = POSTS.filter((p) => typeof p.trendingRank === 'number').sort(
    (a, b) => (a.trendingRank ?? 99) - (b.trendingRank ?? 99)
  );
  const rest = POSTS.filter((p) => typeof p.trendingRank !== 'number');
  return [...ranked, ...rest].slice(0, limit);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getAuthorBySlug(slug: string): Author | undefined {
  return AUTHORS.find((a) => a.slug === slug);
}

export function getPostsByAuthor(authorSlug: string): Post[] {
  return POSTS.filter((p) => p.author.slug === authorSlug).sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getRelatedPosts(post: Post, limit: number = 3): Post[] {
  const sameCategory = POSTS.filter(
    (p) => p.slug !== post.slug && p.category === post.category
  );
  const others = POSTS.filter(
    (p) => p.slug !== post.slug && p.category !== post.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getPrevNextPosts(slug: string): { prev?: Post; next?: Post } {
  const sorted = getLatestPosts();
  const idx = sorted.findIndex((p) => p.slug === slug);
  if (idx === -1) return {};
  return {
    prev: idx > 0 ? sorted[idx - 1] : undefined,
    next: idx < sorted.length - 1 ? sorted[idx + 1] : undefined,
  };
}

export function searchAllPosts(query: string): Post[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return POSTS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.author.name.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q)) ||
      p.content.toLowerCase().includes(q)
  );
}

export function getPostsByTagSlug(tagSlug: string): { tagName: string; posts: Post[] } {
  const normalized = tagSlug.toLowerCase().replace(/-/g, ' ');
  const matched = POSTS.filter((p) =>
    p.tags.some(
      (t) =>
        t.toLowerCase() === normalized ||
        t.toLowerCase().replace(/\s+/g, '-') === tagSlug.toLowerCase()
    )
  );
  const firstTag = matched[0]?.tags.find(
    (t) =>
      t.toLowerCase() === normalized ||
      t.toLowerCase().replace(/\s+/g, '-') === tagSlug.toLowerCase()
  );
  return {
    tagName: firstTag || tagSlug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
    posts: matched,
  };
}

export function formatShortDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-NG', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
