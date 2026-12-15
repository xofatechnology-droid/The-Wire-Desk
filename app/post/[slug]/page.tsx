import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronRight,
  Clock,
  RefreshCw,
} from 'lucide-react';
import {
  getPostBySlug,
  getCategoryBySlug,
  getRelatedPosts,
  getPrevNextPosts,
  formatShortDate,
} from '@/lib/data';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import { MediaImage } from '@/components/MediaImage';
import { NewsSidebar } from '@/components/NewsSidebar';
import {
  ReadingProgressBar,
  ArticleShareButtons,
  ArticleComments,
} from '@/components/ArticleInteractive';

const ARTICLE_SANITIZE_SCHEMA = {
  ...defaultSchema,
  tagNames: (defaultSchema.tagNames || []).filter((t) => !['iframe', 'script', 'style', 'object', 'embed'].includes(t)),
};

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return { title: 'Article Not Found' };
  return {
    title: post.title,
    description: post.subtitle || post.excerpt,
    openGraph: {
      title: post.title,
      description: post.subtitle || post.excerpt,
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author.name],
    },
  };
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const category = getCategoryBySlug(post.category);
  const related = getRelatedPosts(post, 3);
  const { prev, next } = getPrevNextPosts(post.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: post.title,
    description: post.subtitle || post.excerpt,
    image: post.featuredImage,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    author: {
      '@type': 'Person',
      name: post.author.name,
    },
    publisher: {
      '@type': 'Organization',
      name: 'The-Wire-Desk',
    },
  };

  return (
    <div className="pb-12">
      <ReadingProgressBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

      {/* Breadcrumb Bar */}
      <nav aria-label="Breadcrumb" className="bg-white border-b border-gray-200 py-3">
        <div className="twd-container flex items-center gap-1.5 text-xs text-gray-500 overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-[#E50914] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" aria-hidden="true" />
          <Link
            href={`/category/${post.category}`}
            className="hover:text-[#E50914] font-semibold transition-colors"
            style={{ color: category?.color || '#E50914' }}
          >
            {category?.name || post.category}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" aria-hidden="true" />
          <span className="text-[#090D18] font-medium truncate">{post.title}</span>
        </div>
      </nav>

      {/* Main Article + Sidebar Grid */}
      <div className="twd-container pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: ARTICLE BODY (8 cols) */}
          <article className="lg:col-span-8 bg-white rounded-2xl border border-gray-200/90 shadow-twd-card p-5 sm:p-8 lg:p-10">
            {/* Category Kicker */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-display font-bold uppercase tracking-wider mb-3">
              <Link
                href={`/category/${post.category}`}
                className="hover:underline"
                style={{ color: category?.color || '#E50914' }}
              >
                {category?.name || post.category}
              </Link>
              <span className="text-gray-300" aria-hidden="true">·</span>
              <span className="text-gray-500 font-medium normal-case tracking-normal">
                {post.readingTime} min read
              </span>
            </div>

            {/* Headline & Subtitle */}
            <h1 className="font-display font-extrabold text-2xl sm:text-4xl lg:text-[42px] leading-[1.12] text-[#090D18] tracking-tight mb-4">
              {post.title}
            </h1>
            <p className="text-base sm:text-xl text-gray-600 leading-relaxed mb-6">
              {post.subtitle || post.excerpt}
            </p>

            {/* Author & Dates Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-gray-200">
              <Link
                href={`/author/${post.author.slug}`}
                className="group flex items-center gap-3"
              >
                <div
                  className="w-11 h-11 rounded-full text-white font-display font-extrabold text-sm flex items-center justify-center shrink-0 shadow-sm"
                  style={{ backgroundColor: post.author.avatarColor }}
                >
                  {post.author.initials}
                </div>
                <div>
                  <p className="font-display font-bold text-sm text-[#090D18] group-hover:text-[#E50914] transition-colors">
                    {post.author.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {post.author.role} · {post.author.location}
                  </p>
                </div>
              </Link>

              <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 font-mono">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-gray-400" aria-hidden="true" />
                  <time dateTime={post.publishedAt}>
                    Published {formatShortDate(post.publishedAt)}
                  </time>
                </span>
                {post.updatedAt && (
                  <span className="inline-flex items-center gap-1.5">
                    <RefreshCw className="w-3.5 h-3.5 text-gray-400" aria-hidden="true" />
                    <time dateTime={post.updatedAt}>
                      Updated {formatShortDate(post.updatedAt)}
                    </time>
                  </span>
                )}
              </div>
            </div>

            {/* Featured Image */}
            <figure className="mb-8">
              <div className="aspect-[16/9] rounded-xl overflow-hidden bg-gray-100 shadow-sm">
                <MediaImage
                  src={post.featuredImage}
                  alt={post.title}
                  priority
                  fallbackTitle={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
              {post.imageCaption && (
                <figcaption className="text-xs text-gray-500 mt-2.5 italic">
                  {post.imageCaption}
                </figcaption>
              )}
            </figure>

            {/* Article Prose (sanitized HTML/Markdown rendering) */}
            <div className="twd-article-prose max-w-[68ch]">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeRaw, [rehypeSanitize, ARTICLE_SANITIZE_SCHEMA]]}
              >
                {post.content}
              </ReactMarkdown>
            </div>

            {/* Topic Tags */}
            {post.tags.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center gap-2 text-xs text-gray-500">
                <span className="font-display font-bold text-[#090D18] mr-1">Topics:</span>
                {post.tags.map((tag, idx) => (
                  <span key={tag} className="inline-flex items-center gap-2">
                    <Link
                      href={`/tag/${tag.toLowerCase().replace(/\s+/g, '-')}`}
                      className="text-gray-600 hover:text-[#E50914] font-medium underline underline-offset-2 transition-colors"
                    >
                      {tag}
                    </Link>
                    {idx < post.tags.length - 1 && <span aria-hidden="true">·</span>}
                  </span>
                ))}
              </div>
            )}

            {/* Social Share Buttons */}
            <ArticleShareButtons title={post.title} slug={post.slug} />

            {/* Author Profile Bio Box */}
            <div className="bg-[#F8FAFC] border border-gray-200 rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div
                className="w-14 h-14 rounded-full text-white font-display font-extrabold text-lg flex items-center justify-center shrink-0"
                style={{ backgroundColor: post.author.avatarColor }}
              >
                {post.author.initials}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 font-medium">Written by</p>
                <Link
                  href={`/author/${post.author.slug}`}
                  className="font-display font-extrabold text-base text-[#090D18] hover:text-[#E50914] transition-colors"
                >
                  {post.author.name}
                </Link>
                <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
                  {post.author.bio}
                </p>
              </div>
              <Link
                href={`/author/${post.author.slug}`}
                className="text-xs font-display font-bold text-[#E50914] hover:underline whitespace-nowrap shrink-0"
              >
                View all articles →
              </Link>
            </div>

            {/* Previous / Next Article Navigation */}
            <nav
              aria-label="Adjacent articles"
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-6 border-t border-gray-200"
            >
              {prev ? (
                <Link
                  href={`/post/${prev.slug}`}
                  className="group p-4 rounded-xl border border-gray-200 hover:border-[#E50914] transition-colors"
                >
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-gray-500 mb-1">
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    Previous Story
                  </span>
                  <p className="font-display font-bold text-sm text-[#090D18] group-hover:text-[#E50914] line-clamp-2">
                    {prev.title}
                  </p>
                </Link>
              ) : (
                <div className="p-4 rounded-xl border border-gray-100 text-xs text-gray-400">
                  Start of archive
                </div>
              )}

              {next ? (
                <Link
                  href={`/post/${next.slug}`}
                  className="group p-4 rounded-xl border border-gray-200 hover:border-[#E50914] transition-colors sm:text-right"
                >
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-gray-500 mb-1 sm:justify-end">
                    Next Story
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <p className="font-display font-bold text-sm text-[#090D18] group-hover:text-[#E50914] line-clamp-2">
                    {next.title}
                  </p>
                </Link>
              ) : (
                <div className="p-4 rounded-xl border border-gray-100 text-xs text-gray-400 sm:text-right">
                  End of archive
                </div>
              )}
            </nav>

            {/* Related Stories */}
            <section className="mt-10 pt-8 border-t border-gray-200">
              <h2 className="font-display font-extrabold text-xl text-[#090D18] mb-5">
                Related Stories
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {related.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/post/${rel.slug}`}
                    className="group flex flex-col bg-[#F8FAFC] border border-gray-200 rounded-xl overflow-hidden hover:border-gray-300 hover:shadow-twd-card transition-all"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-gray-200">
                      <MediaImage
                        src={rel.thumbnail || rel.featuredImage}
                        alt={rel.title}
                        fallbackTitle={rel.title}
                        className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-3.5 flex-1 flex flex-col">
                      <h3 className="font-display font-bold text-sm leading-snug text-[#090D18] group-hover:text-[#E50914] line-clamp-2 mb-2">
                        {rel.title}
                      </h3>
                      <span className="text-xs text-gray-500 inline-flex items-center gap-1 mt-auto">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        {rel.timeAgo}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* Interactive Reader Comments */}
            <ArticleComments postTitle={post.title} />
          </article>

          {/* RIGHT: STICKY SIDEBAR (4 cols) */}
          <div className="lg:col-span-4 lg:sticky lg:top-20">
            <NewsSidebar />
          </div>
        </div>
      </div>
    </div>
  );
}