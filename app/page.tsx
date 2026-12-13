import { HeroSlider } from '@/components/hero-slider';
import { CategoryIcons } from '@/components/category-icons';
import { CategorySection } from '@/components/category-section';
import { StoryCard } from '@/components/story-card';
import { Newsletter } from '@/components/newsletter';
import { POSTS, CATEGORIES, getCategoryBySlug } from '@/lib/data';

export default function HomePage() {
  const featured = POSTS.filter((p) => p.featured);
  const latest = [...POSTS].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  ).slice(0, 5);

  const homepageCategories = ['world', 'entertainment', 'sports', 'health'];

  return (
    <main>
      <HeroSlider />

      <CategoryIcons />

      <div className="homepage-content">
        <div className="container-custom">
          <div className="home-grid">
            <div className="home-main">
              {/* Top Stories */}
              <section className="top-stories-section">
                <div className="section-header">
                  <h2 className="section-title-custom">Top Stories</h2>
                  <Link href="/top-stories" className="section-view-all">View All →</Link>
                </div>

                <div className="featured-story">
                  {latest[0] && (
                    <Link href={`/post/${latest[0].slug}`} passHref legacyBehavior>
                      <article className="featured-story-card" role="link" tabIndex={0}>
                        <div className="featured-story-content">
                          <div className="featured-thumb">
                            <img src={latest[0].featuredImage} alt={latest[0].title} loading="lazy" />
                          </div>
                          <div className="featured-info">
                            <span className="featured-category">{latest[0].category}</span>
                            <h3 className="featured-headline">{latest[0].title}</h3>
                            <p className="featured-excerpt">{latest[0].excerpt}</p>
                            <div className="featured-meta">
                              <span>{new Date(latest[0].publishedAt).toLocaleDateString('en-NG', { month: 'short', day: 'numeric' })}</span>
                            </div>
                          </div>
                        </div>
                      </article>
                    </Link>
                  )}
                </div>

                <div className="story-grid">
                  {latest.slice(1, 5).map((post) => (
                    <StoryCard key={post.id} post={post} variant="default" />
                  ))}
                </div>
              </section>

              {/* Business Section */}
              {getCategoryBySlug('business') && (
                <CategorySection
                  category={getCategoryBySlug('business')!}
                  posts={POSTS.filter((p) => p.category === 'business')}
                />
              )}

              {/* Technology Section */}
              {getCategoryBySlug('technology') && (
                <CategorySection
                  category={getCategoryBySlug('technology')!}
                  posts={POSTS.filter((p) => p.category === 'technology')}
                />
              )}
            </div>

            <div className="home-sidebar">
              <aside className="widget">
                <div className="trending-header">Trending News</div>
                <ul className="trending-list">
                  {latest.slice(0, 3).map((post, i) => (
                    <li key={post.id} className="trending-item">
                      <span className="trending-number">{i + 1}</span>
                      <div className="trending-info">
                        <h4 className="trending-headline">{post.title}</h4>
                        <span className="trending-time">{new Date(post.publishedAt).toLocaleDateString('en-NG', { month: 'short', day: 'numeric' })}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </aside>

              <Newsletter />
            </div>
          </div>

          {/* Category Sections Row */}
          <div className="category-sections-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
            {homepageCategories.map((slug) => {
              const cat = getCategoryBySlug(slug);
              const catPosts = POSTS.filter((p) => p.category === slug);
              if (!cat || catPosts.length === 0) return null;
              return (
                <CategorySection key={slug} category={cat} posts={catPosts} />
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}

import Link from 'next/link';