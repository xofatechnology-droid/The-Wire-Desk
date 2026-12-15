import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ChevronRight, Clock, TrendingUp } from 'lucide-react';
import { getTrendingPosts, getCategoryBySlug, formatShortDate } from '@/lib/data';
import { NewsSidebar } from '@/components/NewsSidebar';
import { MediaImage } from '@/components/MediaImage';

export const metadata: Metadata = {
  title: 'Trending News',
  description: 'The most-read stories and biggest developing headlines across The-Wire-Desk right now.',
};

export default function TrendingNewsPage() {
  const trending = getTrendingPosts(10);

  return (
    <div className="pb-12">
      <section className="bg-gradient-to-r from-[#090D18] via-[#111827] to-[#155EEF] text-white py-10 sm:py-12">
        <div className="twd-container">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-white/75 mb-3">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-white font-semibold">Trending News</span>
          </nav>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white flex items-center gap-3 mb-2">
            <TrendingUp className="w-8 h-8 text-[#E50914] shrink-0" aria-hidden="true" />
            <span>Trending News</span>
          </h1>
          <p className="text-sm sm:text-base text-white/85 max-w-2xl">
            Ranked coverage of the stories readers across Nigeria and the diaspora are sharing and discussing most.
          </p>
        </div>
      </section>

      <div className="twd-container pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4">
            {trending.map((post, idx) => {
              const cat = getCategoryBySlug(post.category);
              return (
                <article
                  key={post.id}
                  className="twd-card twd-card-hover overflow-hidden flex flex-col sm:flex-row group"
                >
                  <Link
                    href={`/post/${post.slug}`}
                    className="sm:w-64 aspect-[16/10] sm:aspect-auto shrink-0 overflow-hidden bg-gray-100 relative"
                  >
                    <MediaImage
                      src={post.featuredImage}
                      alt={post.title}
                      fallbackTitle={post.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 w-8 h-8 rounded-lg bg-[#E50914] text-white font-mono font-extrabold text-xs tabular-nums flex items-center justify-center shadow-md">
                      {idx < 9 ? `0${idx + 1}` : idx + 1}
                    </span>
                  </Link>
                  <div className="p-5 flex-1 flex flex-col justify-center">
                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-1.5">
                      <Link
                        href={`/category/${post.category}`}
                        className="font-display font-bold hover:underline"
                        style={{ color: cat?.color || '#E50914' }}
                      >
                        {cat?.name || post.category}
                      </Link>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        {formatShortDate(post.publishedAt)}
                      </span>
                    </div>
                    <h2 className="font-display font-extrabold text-lg sm:text-xl text-[#090D18] group-hover:text-[#E50914] transition-colors mb-2">
                      <Link href={`/post/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p className="text-sm text-gray-600 line-clamp-2 mb-3">{post.excerpt}</p>
                    <Link
                      href={`/post/${post.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-display font-bold text-[#E50914] hover:text-[#B70C10]"
                    >
                      <span>Read Story</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="lg:col-span-4 lg:sticky lg:top-20">
            <NewsSidebar />
          </div>
        </div>
      </div>
    </div>
  );
}
