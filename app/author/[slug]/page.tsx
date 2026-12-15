import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight, Mail, MapPin, Briefcase } from 'lucide-react';
import { getAuthorBySlug, getPostsByAuthor, AUTHORS } from '@/lib/data';
import { StoryCard } from '@/components/story-card';
import { NewsSidebar } from '@/components/NewsSidebar';

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const author = getAuthorBySlug(params.slug);
  if (!author) return { title: 'Author Not Found' };
  return {
    title: `${author.name} — ${author.role}`,
    description: author.bio,
  };
}

export default function AuthorPage({ params }: { params: { slug: string } }) {
  const author = getAuthorBySlug(params.slug);
  if (!author) notFound();

  const articles = getPostsByAuthor(author.slug);

  return (
    <div className="pb-12">
      {/* Author Header */}
      <section className="bg-[#090D18] text-white py-10 sm:py-12">
        <div className="twd-container">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-gray-400 mb-5">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <Link href="/about-us" className="hover:text-white">Newsroom</Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-white font-semibold">{author.name}</span>
          </nav>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div
              className="w-20 h-20 rounded-2xl text-white font-display font-extrabold text-2xl flex items-center justify-center shadow-lg shrink-0"
              style={{ backgroundColor: author.avatarColor }}
            >
              {author.initials}
            </div>
            <div className="max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-wider text-[#E50914] font-semibold mb-1">
                {author.role}
              </p>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white mb-2">
                {author.name}
              </h1>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-3">
                {author.bio}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400">
                <span className="inline-flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-[#E50914]" aria-hidden="true" />
                  {author.beat}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#E50914]" aria-hidden="true" />
                  {author.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#E50914]" aria-hidden="true" />
                  {author.email}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="twd-container pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display font-extrabold text-xl text-[#090D18]">
                Articles by {author.name} ({articles.length})
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {articles.map((post) => (
                <StoryCard key={post.id} post={post} />
              ))}
            </div>

            {/* Other Journalists */}
            <div className="mt-10 pt-8 border-t border-gray-200">
              <h3 className="font-display font-bold text-lg text-[#090D18] mb-4">
                Meet More of Our Editorial Desk
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {AUTHORS.filter((a) => a.slug !== author.slug).map((other) => (
                  <Link
                    key={other.id}
                    href={`/author/${other.slug}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white border border-gray-200 hover:border-[#E50914] transition-colors"
                  >
                    <div
                      className="w-10 h-10 rounded-full text-white font-display font-bold text-xs flex items-center justify-center shrink-0"
                      style={{ backgroundColor: other.avatarColor }}
                    >
                      {other.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="font-display font-bold text-sm text-[#090D18] truncate">
                        {other.name}
                      </p>
                      <p className="text-xs text-gray-500 truncate">{other.role}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 lg:sticky lg:top-20">
            <NewsSidebar />
          </div>
        </div>
      </div>
    </div>
  );
}
