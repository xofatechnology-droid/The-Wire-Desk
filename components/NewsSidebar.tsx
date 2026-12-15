import Link from 'next/link';
import { ArrowRight, TrendingUp, FolderOpen } from 'lucide-react';
import { CATEGORIES, getTrendingPosts, getCategoryBySlug } from '@/lib/data';
import { Newsletter } from '@/components/newsletter';

export function NewsSidebar() {
  const trending = getTrendingPosts(5);

  return (
    <aside className="space-y-6">
      {/* Trending News */}
      <div className="twd-card overflow-hidden">
        <div className="twd-section-bar bg-[#111827]">
          <h2 className="text-sm sm:text-base flex items-center gap-2 text-white">
            <TrendingUp className="w-4 h-4 text-[#E50914]" aria-hidden="true" />
            <span>Trending News</span>
          </h2>
          <Link
            href="/trending-news"
            className="inline-flex items-center gap-1 text-xs font-bold text-gray-200 hover:text-white whitespace-nowrap"
          >
            <span>All</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
        <ol className="divide-y divide-gray-200 px-4 bg-white">
          {trending.map((post, idx) => {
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
      </div>

      {/* Newsletter Widget */}
      <Newsletter compact />

      {/* News Categories Directory */}
      <div className="twd-card overflow-hidden">
        <div className="twd-section-bar bg-[#E50914]">
          <h2 className="text-sm sm:text-base flex items-center gap-2 text-white">
            <FolderOpen className="w-4 h-4" aria-hidden="true" />
            <span>News Desks</span>
          </h2>
        </div>
        <ul className="divide-y divide-gray-100 px-4 py-1 bg-white">
          {CATEGORIES.map((cat) => (
            <li key={cat.slug}>
              <Link
                href={`/category/${cat.slug}`}
                className="flex items-center justify-between py-2.5 text-sm font-display font-semibold text-[#090D18] hover:text-[#E50914] transition-colors"
              >
                <span>{cat.name}</span>
                <ArrowRight className="w-3.5 h-3.5 text-gray-400" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
