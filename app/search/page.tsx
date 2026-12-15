import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, Search } from 'lucide-react';
import { searchAllPosts, getLatestPosts } from '@/lib/data';
import { StoryCard } from '@/components/story-card';
import { NewsSidebar } from '@/components/NewsSidebar';

export const metadata: Metadata = {
  title: 'Search Results',
  description: 'Search news articles, reporters, and topics across The-Wire-Desk.',
};

export default function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const query = (searchParams.q || '').trim();
  const results = query ? searchAllPosts(query) : [];
  const suggested = getLatestPosts(4);

  return (
    <div className="pb-12">
      <section className="bg-[#090D18] text-white py-10">
        <div className="twd-container">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-gray-400 mb-3">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-white font-semibold">Search Results</span>
          </nav>

          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white mb-5">
            {query ? `Search results for "${query}"` : 'Search The-Wire-Desk'}
          </h1>

          <form action="/search" method="get" className="flex gap-2.5 max-w-2xl">
            <label htmlFor="search-page-input" className="sr-only">
              Search articles
            </label>
            <input
              id="search-page-input"
              type="search"
              name="q"
              defaultValue={query}
              placeholder="Search headlines, politics, economy, AI, Super Eagles..."
              className="flex-1 px-4 py-3 rounded-xl bg-white text-[#090D18] text-sm focus:outline-none focus:ring-2 focus:ring-[#E50914]"
              required
            />
            <button type="submit" className="twd-btn-red px-5 py-3 rounded-xl">
              <Search className="w-4 h-4" aria-hidden="true" />
              <span>Search</span>
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-2 mt-4 text-xs text-gray-400">
            <span>Suggested topics:</span>
            {['Nigeria', 'Lagos', 'Economy', 'AI', 'Super Eagles', 'Health', 'World'].map((term) => (
              <Link
                key={term}
                href={`/search?q=${encodeURIComponent(term)}`}
                className="text-gray-200 hover:text-white underline underline-offset-2"
              >
                {term}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="twd-container pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            {query ? (
              <>
                <p className="text-sm font-mono text-gray-600 mb-5">
                  Found <strong className="text-[#090D18]">{results.length}</strong>{' '}
                  {results.length === 1 ? 'article' : 'articles'} matching &ldquo;{query}&rdquo;
                </p>

                {results.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {results.map((post) => (
                      <StoryCard key={post.id} post={post} />
                    ))}
                  </div>
                ) : (
                  <div className="twd-card p-8 text-center">
                    <h2 className="font-display font-bold text-xl text-[#090D18] mb-2">
                      No exact matches found
                    </h2>
                    <p className="text-sm text-gray-600 mb-6">
                      Try a broader keyword such as &ldquo;Nigeria&rdquo;, &ldquo;Lagos&rdquo;, &ldquo;Economy&rdquo;, or explore our latest dispatches below.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                      {suggested.map((post) => (
                        <StoryCard key={post.id} post={post} variant="compact" />
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div>
                <h2 className="font-display font-extrabold text-xl text-[#090D18] mb-4">
                  Recent Dispatches
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {suggested.map((post) => (
                    <StoryCard key={post.id} post={post} />
                  ))}
                </div>
              </div>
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
