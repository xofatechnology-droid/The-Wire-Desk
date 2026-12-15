import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  Clock,
  Cpu,
  Film,
  Globe,
  HeartPulse,
  Home as HomeIcon,
  Star,
  TrendingUp,
  Trophy,
} from 'lucide-react';
import { HeroSlider } from '@/components/hero-slider';
import { CategoryIcons } from '@/components/category-icons';
import { Newsletter } from '@/components/newsletter';
import { MediaImage } from '@/components/MediaImage';
import {
  getTopStories,
  getPostsByCategory,
  getTrendingPosts,
  getCategoryBySlug,
} from '@/lib/data';

export default function HomePage() {
  const { featured: topFeatured, secondary: topSecondary } = getTopStories();
  const businessPosts = getPostsByCategory('business');
  const techPosts = getPostsByCategory('technology');
  const worldPosts = getPostsByCategory('world');
  const entertainmentPosts = getPostsByCategory('entertainment');
  const sportsPosts = getPostsByCategory('sports');
  const healthPosts = getPostsByCategory('health');
  const lifestylePosts = getPostsByCategory('lifestyle');
  const trendingPosts = getTrendingPosts(5);

  const bizLead = businessPosts.find((p) => p.slug === 'experts-strong-growth-2026') || businessPosts[0];
  const techLead = techPosts.find((p) => p.slug === 'ai-new-era-innovation') || techPosts[0];
  const worldLead = worldPosts.find((p) => p.slug === 'global-leaders-call-greater-unity') || worldPosts[0];
  const entLead = entertainmentPosts.find((p) => p.slug === 'mekiboo-friends-brings-joy-kids') || entertainmentPosts[0];
  const sportsLead = sportsPosts.find((p) => p.slug === 'super-eagles-afcon-glory') || sportsPosts[0];
  const healthLead = healthPosts[0];
  const lifestyleLead = lifestylePosts[0];

  return (
    <div className="pb-6">
      {/* 1. 3D ANIMATED HERO SLIDER + LATEST NEWS SIDEBAR */}
      <HeroSlider />

      {/* 2. 3D CATEGORY ICON NAVIGATION */}
      <CategoryIcons />

      <div className="twd-container space-y-6">
        {/* 3. ROW 1: TOP STORIES (6 cols) + BUSINESS (3 cols) + TECH (3 cols) */}
        <section
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
          aria-label="Top stories, business, and technology"
        >
          {/* TOP STORIES — 6 cols */}
          <div className="lg:col-span-6 twd-card overflow-hidden flex flex-col">
            <div className="twd-section-bar bg-[#E50914]">
              <h2 className="text-base sm:text-lg flex items-center gap-2 tracking-tight text-white">
                <Star className="w-4 h-4 fill-amber-300 text-amber-300" aria-hidden="true" />
                <span>Top Stories</span>
              </h2>
              <Link
                href="/top-stories"
                className="inline-flex items-center gap-1 text-xs font-bold text-white/95 hover:text-white whitespace-nowrap"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="p-3.5 grid grid-cols-1 sm:grid-cols-12 gap-3.5 flex-1">
              {/* Left Featured Overlay Card */}
              <article className="sm:col-span-6 relative rounded-xl overflow-hidden min-h-[280px] sm:min-h-[320px] group bg-[#090D18]">
                <MediaImage
                  src={topFeatured.featuredImage}
                  alt={topFeatured.title}
                  fallbackTitle={topFeatured.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#090D18]/92 via-[#090D18]/35 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 z-10">
                  <h3 className="font-display font-extrabold text-white text-lg sm:text-[19px] leading-snug mb-1.5 drop-shadow">
                    <Link href={`/post/${topFeatured.slug}`} className="hover:underline">
                      {topFeatured.title}
                    </Link>
                  </h3>
                  <p className="text-white/85 text-xs leading-relaxed mb-3 line-clamp-2">
                    {topFeatured.excerpt}
                  </p>
                  <Link href={`/post/${topFeatured.slug}`} className="twd-btn-red py-1.5 px-3.5 text-xs">
                    <span>Read More</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>

              {/* Right 3 Stacked Secondary Stories */}
              <div className="sm:col-span-6 flex flex-col divide-y divide-gray-200 justify-between">
                {topSecondary.map((post) => (
                  <Link
                    key={post.id}
                    href={`/post/${post.slug}`}
                    className="group flex items-center gap-3 py-3 first:pt-0 last:pb-0 hover:bg-gray-50/80 rounded-lg px-1 transition-colors"
                  >
                    <div className="w-[92px] h-[72px] rounded-lg overflow-hidden shrink-0 bg-gray-100">
                      <MediaImage
                        src={post.thumbnail || post.featuredImage}
                        alt={post.title}
                        fallbackTitle={post.title}
                        className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display font-bold text-[13.5px] leading-[1.3] text-[#090D18] group-hover:text-[#E50914] transition-colors line-clamp-3">
                        {post.title}
                      </h3>
                      <p className="flex items-center gap-1 text-[11.5px] text-gray-500 mt-1.5">
                        <Clock className="w-3 h-3 text-gray-400" aria-hidden="true" />
                        <span>{post.timeAgo}</span>
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* BUSINESS — 3 cols */}
          {bizLead && (
            <div className="lg:col-span-3 twd-card twd-card-hover overflow-hidden flex flex-col group">
              <div className="twd-section-bar bg-[#155EEF]">
                <h2 className="text-base sm:text-lg flex items-center gap-2 tracking-tight text-white">
                  <BarChart3 className="w-4 h-4" aria-hidden="true" />
                  <span>Business</span>
                </h2>
                <Link
                  href="/category/business"
                  className="inline-flex items-center gap-1 text-xs font-bold text-white/95 hover:text-white whitespace-nowrap"
                >
                  <span>View All</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="p-3.5 flex-1 flex flex-col">
                <Link
                  href={`/post/${bizLead.slug}`}
                  className="block aspect-[16/10] rounded-lg overflow-hidden bg-gray-100 mb-3"
                >
                  <MediaImage
                    src={bizLead.featuredImage}
                    alt={bizLead.title}
                    fallbackTitle={bizLead.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
                <h3 className="font-display font-extrabold text-[17px] leading-snug text-[#090D18] group-hover:text-[#155EEF] transition-colors mb-1.5">
                  <Link href={`/post/${bizLead.slug}`}>{bizLead.title}</Link>
                </h3>
                <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed mb-4 flex-1">
                  {bizLead.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <Link href={`/post/${bizLead.slug}`} className="twd-btn-red py-1.5 px-3.5 text-xs">
                    <span>Read More</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <span className="text-[11px] text-gray-400">{bizLead.timeAgo}</span>
                </div>
              </div>
            </div>
          )}

          {/* TECH — 3 cols */}
          {techLead && (
            <div className="lg:col-span-3 twd-card twd-card-hover overflow-hidden flex flex-col group">
              <div className="twd-section-bar bg-[#6D28D9]">
                <h2 className="text-base sm:text-lg flex items-center gap-2 tracking-tight text-white">
                  <Cpu className="w-4 h-4" aria-hidden="true" />
                  <span>Tech</span>
                </h2>
                <Link
                  href="/category/technology"
                  className="inline-flex items-center gap-1 text-xs font-bold text-white/95 hover:text-white whitespace-nowrap"
                >
                  <span>View All</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="p-3.5 flex-1 flex flex-col">
                <Link
                  href={`/post/${techLead.slug}`}
                  className="block aspect-[16/10] rounded-lg overflow-hidden bg-gray-100 mb-3"
                >
                  <MediaImage
                    src={techLead.featuredImage}
                    alt={techLead.title}
                    fallbackTitle={techLead.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
                <h3 className="font-display font-extrabold text-[17px] leading-snug text-[#090D18] group-hover:text-[#6D28D9] transition-colors mb-1.5">
                  <Link href={`/post/${techLead.slug}`}>{techLead.title}</Link>
                </h3>
                <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed mb-4 flex-1">
                  {techLead.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <Link href={`/post/${techLead.slug}`} className="twd-btn-red py-1.5 px-3.5 text-xs">
                    <span>Read More</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <span className="text-[11px] text-gray-400">{techLead.timeAgo}</span>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* 4. ROW 2: WORLD + ENTERTAINMENT + SPORTS + NEWSLETTER (4-col Reference Strip) */}
        <section
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch"
          aria-label="World, entertainment, sports, and newsletter"
        >
          {/* WORLD */}
          {worldLead && (
            <article className="twd-card twd-card-hover overflow-hidden flex flex-col group">
              <div className="twd-section-bar bg-[#16A34A] py-2">
                <h2 className="text-sm sm:text-[15px] flex items-center gap-1.5 text-white">
                  <Globe className="w-4 h-4" aria-hidden="true" />
                  <span>World</span>
                </h2>
                <Link
                  href="/category/world"
                  className="inline-flex items-center gap-1 text-[11.5px] font-bold text-white/95 hover:text-white whitespace-nowrap"
                >
                  <span>View All</span>
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </Link>
              </div>
              <Link
                href={`/post/${worldLead.slug}`}
                className="p-3 flex items-center gap-3 flex-1"
              >
                <div className="w-[116px] h-[108px] rounded-lg overflow-hidden shrink-0 bg-gray-100">
                  <MediaImage
                    src={worldLead.thumbnail || worldLead.featuredImage}
                    alt={worldLead.title}
                    fallbackTitle={worldLead.title}
                    className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display font-extrabold text-[14.5px] leading-snug text-[#090D18] group-hover:text-[#16A34A] transition-colors line-clamp-3">
                    {worldLead.title}
                  </h3>
                  <p className="text-xs text-gray-600 mt-1.5 line-clamp-2">
                    {worldLead.excerpt}
                  </p>
                </div>
              </Link>
            </article>
          )}

          {/* ENTERTAINMENT */}
          {entLead && (
            <article className="twd-card twd-card-hover overflow-hidden flex flex-col group">
              <div className="twd-section-bar bg-[#EA580C] py-2">
                <h2 className="text-sm sm:text-[15px] flex items-center gap-1.5 text-white">
                  <Film className="w-4 h-4" aria-hidden="true" />
                  <span>Entertainment</span>
                </h2>
                <Link
                  href="/category/entertainment"
                  className="inline-flex items-center gap-1 text-[11.5px] font-bold text-white/95 hover:text-white whitespace-nowrap"
                >
                  <span>View All</span>
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </Link>
              </div>
              <Link
                href={`/post/${entLead.slug}`}
                className="p-3 flex items-center gap-3 flex-1"
              >
                <div className="w-[116px] h-[108px] rounded-lg overflow-hidden shrink-0 bg-gray-100">
                  <MediaImage
                    src={entLead.thumbnail || entLead.featuredImage}
                    alt={entLead.title}
                    fallbackTitle={entLead.title}
                    className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display font-extrabold text-[14.5px] leading-snug text-[#090D18] group-hover:text-[#EA580C] transition-colors line-clamp-3">
                    {entLead.title}
                  </h3>
                  <p className="text-xs text-gray-600 mt-1.5 line-clamp-2">
                    {entLead.excerpt}
                  </p>
                </div>
              </Link>
            </article>
          )}

          {/* SPORTS */}
          {sportsLead && (
            <article className="twd-card twd-card-hover overflow-hidden flex flex-col group">
              <div className="twd-section-bar bg-[#15803D] py-2">
                <h2 className="text-sm sm:text-[15px] flex items-center gap-1.5 text-white">
                  <Trophy className="w-4 h-4" aria-hidden="true" />
                  <span>Sports</span>
                </h2>
                <Link
                  href="/category/sports"
                  className="inline-flex items-center gap-1 text-[11.5px] font-bold text-white/95 hover:text-white whitespace-nowrap"
                >
                  <span>View All</span>
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </Link>
              </div>
              <Link
                href={`/post/${sportsLead.slug}`}
                className="p-3 flex items-center gap-3 flex-1"
              >
                <div className="w-[116px] h-[108px] rounded-lg overflow-hidden shrink-0 bg-gray-100">
                  <MediaImage
                    src={sportsLead.thumbnail || sportsLead.featuredImage}
                    alt={sportsLead.title}
                    fallbackTitle={sportsLead.title}
                    className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display font-extrabold text-[14.5px] leading-snug text-[#090D18] group-hover:text-[#15803D] transition-colors line-clamp-3">
                    {sportsLead.title}
                  </h3>
                  <p className="text-xs text-gray-600 mt-1.5 line-clamp-2">
                    {sportsLead.excerpt}
                  </p>
                </div>
              </Link>
            </article>
          )}

          {/* NEWSLETTER RED CARD */}
          <Newsletter />
        </section>

        {/* 5. ROW 3: HEALTH & WELLNESS + LIFESTYLE + TRENDING NEWS */}
        <section
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
          aria-label="Health, lifestyle, and trending news"
        >
          {/* Health & Wellness — 4 cols */}
          {healthLead && (
            <div className="lg:col-span-4 twd-card overflow-hidden flex flex-col">
              <div className="twd-section-bar bg-[#E11D48]">
                <h2 className="text-base flex items-center gap-2 text-white">
                  <HeartPulse className="w-4 h-4" aria-hidden="true" />
                  <span>Health &amp; Wellness</span>
                </h2>
                <Link
                  href="/category/health"
                  className="inline-flex items-center gap-1 text-xs font-bold text-white/95 hover:text-white whitespace-nowrap"
                >
                  <span>View All</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <Link
                  href={`/post/${healthLead.slug}`}
                  className="group block aspect-[16/9] rounded-lg overflow-hidden bg-gray-100 mb-3"
                >
                  <MediaImage
                    src={healthLead.featuredImage}
                    alt={healthLead.title}
                    fallbackTitle={healthLead.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
                <h3 className="font-display font-extrabold text-base leading-snug text-[#090D18] hover:text-[#E11D48] transition-colors mb-1.5">
                  <Link href={`/post/${healthLead.slug}`}>{healthLead.title}</Link>
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-3 flex-1">
                  {healthLead.excerpt}
                </p>
                {healthPosts[1] && (
                  <Link
                    href={`/post/${healthPosts[1].slug}`}
                    className="pt-3 border-t border-gray-200 text-xs font-display font-bold text-[#090D18] hover:text-[#E11D48] flex items-center justify-between gap-2"
                  >
                    <span className="truncate">{healthPosts[1].title}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0 text-[#E11D48]" />
                  </Link>
                )}
              </div>
            </div>
          )}

          {/* Lifestyle — 4 cols */}
          {lifestyleLead && (
            <div className="lg:col-span-4 twd-card overflow-hidden flex flex-col">
              <div className="twd-section-bar bg-[#4F46E5]">
                <h2 className="text-base flex items-center gap-2 text-white">
                  <HomeIcon className="w-4 h-4" aria-hidden="true" />
                  <span>Lifestyle</span>
                </h2>
                <Link
                  href="/category/lifestyle"
                  className="inline-flex items-center gap-1 text-xs font-bold text-white/95 hover:text-white whitespace-nowrap"
                >
                  <span>View All</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <Link
                  href={`/post/${lifestyleLead.slug}`}
                  className="group block aspect-[16/9] rounded-lg overflow-hidden bg-gray-100 mb-3"
                >
                  <MediaImage
                    src={lifestyleLead.featuredImage}
                    alt={lifestyleLead.title}
                    fallbackTitle={lifestyleLead.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
                <h3 className="font-display font-extrabold text-base leading-snug text-[#090D18] hover:text-[#4F46E5] transition-colors mb-1.5">
                  <Link href={`/post/${lifestyleLead.slug}`}>{lifestyleLead.title}</Link>
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-3 flex-1">
                  {lifestyleLead.excerpt}
                </p>
                {lifestylePosts[1] && (
                  <Link
                    href={`/post/${lifestylePosts[1].slug}`}
                    className="pt-3 border-t border-gray-200 text-xs font-display font-bold text-[#090D18] hover:text-[#4F46E5] flex items-center justify-between gap-2"
                  >
                    <span className="truncate">{lifestylePosts[1].title}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0 text-[#4F46E5]" />
                  </Link>
                )}
              </div>
            </div>
          )}

          {/* Trending News Ranked Sidebar — 4 cols */}
          <aside className="lg:col-span-4 twd-card overflow-hidden flex flex-col">
            <div className="twd-section-bar bg-[#111827]">
              <h2 className="text-base flex items-center gap-2 text-white">
                <TrendingUp className="w-4 h-4 text-[#E50914]" aria-hidden="true" />
                <span>Trending News</span>
              </h2>
              <Link
                href="/trending-news"
                className="inline-flex items-center gap-1 text-xs font-bold text-gray-200 hover:text-white whitespace-nowrap"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
            <ol className="divide-y divide-gray-200 px-4 flex-1 flex flex-col justify-between bg-white">
              {trendingPosts.map((post, idx) => {
                const cat = getCategoryBySlug(post.category);
                return (
                  <li key={post.id} className="py-3">
                    <Link href={`/post/${post.slug}`} className="group flex items-start gap-3">
                      <span className="w-7 h-7 rounded-lg bg-[#F3F4F6] group-hover:bg-[#E50914] group-hover:text-white text-[#090D18] font-mono font-bold text-xs tabular-nums inline-flex items-center justify-center shrink-0 transition-colors">
                        0{idx + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display font-bold text-sm leading-snug text-[#090D18] group-hover:text-[#E50914] transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-xs text-gray-500 mt-1 flex items-center gap-1.5">
                          <span className="font-semibold" style={{ color: cat?.color || '#E50914' }}>
                            {cat?.name || post.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{post.timeAgo}</span>
                        </p>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </aside>
        </section>
      </div>
    </div>
  );
}