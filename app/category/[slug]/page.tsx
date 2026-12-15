import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ChevronRight, Clock } from 'lucide-react';
import { getCategoryBySlug, getPostsByCategory, formatShortDate } from '@/lib/data';
import { StoryCard } from '@/components/story-card';
import { NewsSidebar } from '@/components/NewsSidebar';
import { MediaImage } from '@/components/MediaImage';

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const category = getCategoryBySlug(params.slug);
  if (!category) return { title: 'Category Not Found' };
  return {
    title: `${category.name} News`,
    description: category.description,
  };
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = getCategoryBySlug(params.slug);
  if (!category) notFound();

  const posts = getPostsByCategory(params.slug);
  const [lead, ...rest] = posts;

  return (
    <div className="pb-12">
      {/* Category Header Banner */}
      <section
        className="text-white py-10 sm:py-12"
        style={{
          background: `linear-gradient(125deg, #090D18 0%, #111827 52%, ${category.color} 100%)`,
        }}
      >
        <div className="twd-container">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-white/75 mb-3">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-white font-semibold">{category.name}</span>
          </nav>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white mb-2.5">
            {category.name}
          </h1>
          <p className="text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
            {category.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-5 text-xs text-white/80">
            <span className="font-semibold text-white">Focus desks:</span>
            {category.subtopics.map((topic, i) => (
              <span key={topic} className="inline-flex items-center gap-3">
                <Link
                  href={`/search?q=${encodeURIComponent(topic)}`}
                  className="hover:text-white underline underline-offset-2"
                >
                  {topic}
                </Link>
                {i < category.subtopics.length - 1 && <span aria-hidden="true">·</span>}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <div className="twd-container pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            {/* Lead Feature Card */}
            {lead && (
              <article className="twd-card overflow-hidden grid grid-cols-1 md:grid-cols-12 group">
                <Link
                  href={`/post/${lead.slug}`}
                  className="md:col-span-7 aspect-[16/10] md:aspect-auto overflow-hidden bg-gray-100"
                >
                  <MediaImage
                    src={lead.featuredImage}
                    alt={lead.title}
                    priority
                    fallbackTitle={lead.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
                <div className="md:col-span-5 p-5 sm:p-6 flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                    <span className="font-bold" style={{ color: category.color }}>
                      Lead Report
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" aria-hidden="true" />
                      {formatShortDate(lead.publishedAt)}
                    </span>
                  </div>
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl leading-snug text-[#090D18] group-hover:text-[#E50914] transition-colors mb-2.5">
                    <Link href={`/post/${lead.slug}`}>{lead.title}</Link>
                  </h2>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    {lead.subtitle || lead.excerpt}
                  </p>
                  <Link href={`/post/${lead.slug}`} className="twd-btn-red self-start">
                    <span>Read Full Story</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            )}

            {/* Category Story Grid */}
            {rest.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {rest.map((post) => (
                  <StoryCard key={post.id} post={post} />
                ))}
              </div>
            )}

            {posts.length === 0 && (
              <div className="twd-card p-10 text-center text-gray-500">
                No stories published in {category.name} yet.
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