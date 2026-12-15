'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, Newspaper } from 'lucide-react';
import { CATEGORIES, getLatestPosts } from '@/lib/data';
import { StoryCard } from '@/components/story-card';
import { NewsSidebar } from '@/components/NewsSidebar';

const PAGE_SIZE = 6;

export default function LatestNewsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [page, setPage] = useState<number>(1);

  const allLatest = getLatestPosts();
  const filtered =
    activeCategory === 'all'
      ? allLatest
      : allLatest.filter((p) => p.category === activeCategory);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <div className="pb-12">
      <section className="bg-gradient-to-r from-[#090D18] via-[#111827] to-[#B70C10] text-white py-10 sm:py-12">
        <div className="twd-container">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-white/75 mb-3">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-white font-semibold">Latest News</span>
          </nav>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white flex items-center gap-3 mb-2">
            <Newspaper className="w-8 h-8 text-[#E50914] shrink-0" aria-hidden="true" />
            <span>Latest News</span>
          </h1>
          <p className="text-sm sm:text-base text-white/85 max-w-2xl">
            Every recent dispatch from The-Wire-Desk newsroom across Nigeria, Africa, and global bureaus.
          </p>
        </div>
      </section>

      <div className="twd-container pt-8">
        {/* Interactive Category Filter Bar */}
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-gray-200 rounded-xl shadow-sm mb-6">
          <button
            type="button"
            onClick={() => {
              setActiveCategory('all');
              setPage(1);
            }}
            className={`px-3.5 py-2 rounded-lg text-xs font-display font-bold transition-colors whitespace-nowrap ${
              activeCategory === 'all'
                ? 'bg-[#E50914] text-white'
                : 'text-gray-600 hover:bg-gray-100 hover:text-[#090D18]'
            }`}
          >
            All Desks ({allLatest.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => {
                setActiveCategory(cat.slug);
                setPage(1);
              }}
              className={`px-3.5 py-2 rounded-lg text-xs font-display font-bold transition-colors whitespace-nowrap ${
                activeCategory === cat.slug
                  ? 'bg-[#111827] text-white'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-[#090D18]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {paginated.map((post) => (
                <StoryCard key={post.id} post={post} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <nav
                aria-label="Latest news pagination"
                className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200"
              >
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="px-4 py-2 rounded-lg bg-white border border-gray-300 text-xs font-display font-bold text-[#090D18] hover:border-[#E50914] disabled:opacity-40 disabled:pointer-events-none transition-colors"
                >
                  ← Previous Page
                </button>
                <span className="text-xs font-mono text-gray-600 tabular-nums">
                  Page {safePage} of {totalPages}
                </span>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="px-4 py-2 rounded-lg bg-white border border-gray-300 text-xs font-display font-bold text-[#090D18] hover:border-[#E50914] disabled:opacity-40 disabled:pointer-events-none transition-colors"
                >
                  Next Page →
                </button>
              </nav>
            )}
          </div>

          <div className="lg:col-span-4 lg:sticky lg:top-20">
            <NewsSidebar />
          </div>
        </div>
      </div>
    </div>
  );
}
