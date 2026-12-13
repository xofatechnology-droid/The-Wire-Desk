import { notFound } from 'next/navigation';
import { CATEGORIES, getCategoryBySlug, getPostsByCategory } from '@/lib/data';
import { StoryCard } from '@/components/story-card';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = getCategoryBySlug(params.slug);
  if (!category) notFound();

  const posts = getPostsByCategory(params.slug);

  return (
    <main>
      <Header />

      <section className="archive-header">
        <div className="container-custom">
          <h1 className="archive-title">{category.name}</h1>
          <p className="archive-subtitle">
            Latest news and stories from {category.name}.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-custom">
          <div className="archive-grid">
            {posts.map((post) => (
              <StoryCard key={post.id} post={post} variant="default" />
            ))}
            {posts.length === 0 && (
              <p className="col-span-full text-center text-twd-text-muted py-12">
                No posts found in this category.
              </p>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}