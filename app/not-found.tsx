import Link from 'next/link';
import { ArrowLeft, Search } from 'lucide-react';
import { getTrendingPosts } from '@/lib/data';
import { StoryCard } from '@/components/story-card';

export default function NotFound() {
  const trending = getTrendingPosts(3);

  return (
    <div className="twd-container py-14 sm:py-20">
      <div className="max-w-2xl mx-auto text-center bg-white rounded-2xl border border-gray-200 shadow-twd-card p-8 sm:p-12">
        <p className="font-mono text-sm font-bold uppercase tracking-widest text-[#E50914] mb-2">
          Error 404
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-[#090D18] mb-3">
          Story or Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-7">
          The page you are looking for may have been moved, archived, or had its address changed.
          Search our newsroom archive or return to the front page.
        </p>

        <form action="/search" method="get" className="flex gap-2 max-w-md mx-auto mb-6">
          <input
            type="search"
            name="q"
            placeholder="Search The-Wire-Desk..."
            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#E50914]"
            required
          />
          <button type="submit" className="twd-btn-red px-4 py-2.5 rounded-xl">
            <Search className="w-4 h-4" aria-hidden="true" />
            <span>Search</span>
          </button>
        </form>

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-display font-bold text-[#090D18] hover:text-[#E50914] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Front Page</span>
        </Link>
      </div>

      <div className="mt-12">
        <h2 className="font-display font-extrabold text-xl text-[#090D18] mb-5 text-center">
          Trending Stories Right Now
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {trending.map((post) => (
            <StoryCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
}
