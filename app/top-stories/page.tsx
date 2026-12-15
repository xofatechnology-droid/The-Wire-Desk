import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, Star } from 'lucide-react';
import { getLatestPosts } from '@/lib/data';
import { StoryCard } from '@/components/story-card';
import { NewsSidebar } from '@/components/NewsSidebar';

export const metadata: Metadata = {
  title: 'Top Stories',
  description: 'Editor-selected lead stories and special reports from The-Wire-Desk.',
};

export default function TopStoriesPage() {
  const posts = getLatestPosts(12);

  return (
    <div className="pb-12">
      <section className="bg-gradient-to-r from-[#090D18] via-[#111827] to-[#E50914] text-white py-10 sm:py-12">
        <div className="twd-container">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-white/75 mb-3">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-white font-semibold">Top Stories</span>
          </nav>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white flex items-center gap-3 mb-2">
            <Star className="w-8 h-8 fill-amber-300 text-amber-300 shrink-0" aria-hidden="true" />
            <span>Top Stories</span>
          </h1>
          <p className="text-sm sm:text-base text-white/85 max-w-2xl">
            Our editors&apos; essential briefing on the defining stories across politics, business, technology, and society.
          </p>
        </div>
      </section>

      <div className="twd-container pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {posts.map((post) => (
              <StoryCard key={post.id} post={post} />
            ))}
          </div>
          <div className="lg:col-span-4 lg:sticky lg:top-20">
            <NewsSidebar />
          </div>
        </div>
      </div>
    </div>
  );
}
