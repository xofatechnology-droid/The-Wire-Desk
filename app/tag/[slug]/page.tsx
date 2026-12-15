import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, Hash } from 'lucide-react';
import { getPostsByTagSlug } from '@/lib/data';
import { StoryCard } from '@/components/story-card';
import { NewsSidebar } from '@/components/NewsSidebar';

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const { tagName } = getPostsByTagSlug(params.slug);
  return {
    title: `Topic: ${tagName}`,
    description: `Latest news and editorial coverage tagged with ${tagName} on The-Wire-Desk.`,
  };
}

export default function TagPage({ params }: { params: { slug: string } }) {
  const { tagName, posts } = getPostsByTagSlug(params.slug);

  return (
    <div className="pb-12">
      <section className="bg-[#111827] text-white py-10">
        <div className="twd-container">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-gray-400 mb-3">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-white font-semibold">Topic</span>
          </nav>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white flex items-center gap-2">
            <Hash className="w-7 h-7 text-[#E50914]" aria-hidden="true" />
            <span>{tagName}</span>
          </h1>
          <p className="text-sm text-gray-300 mt-2">
            {posts.length} {posts.length === 1 ? 'story' : 'stories'} covering {tagName}.
          </p>
        </div>
      </section>

      <div className="twd-container pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            {posts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {posts.map((post) => (
                  <StoryCard key={post.id} post={post} />
                ))}
              </div>
            ) : (
              <div className="twd-card p-10 text-center">
                <p className="text-gray-600 mb-4">
                  No articles are currently filed under &ldquo;{tagName}&rdquo;.
                </p>
                <Link href="/latest-news" className="twd-btn-red">
                  Browse Latest News
                </Link>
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
