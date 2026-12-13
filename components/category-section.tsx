'use client';

import Link from 'next/link';
import { Post } from '@/types';
import { StoryCard } from './story-card';

interface CategorySectionProps {
  category: { slug: string; name: string; color: string };
  posts: Post[];
}

export function CategorySection({ category, posts }: CategorySectionProps) {
  const featured = posts[0];
  const stories = posts.slice(1, 4);

  return (
    <section className="category-section">
      <div className="category-section-header" style={{ backgroundColor: category.color }}>
        <h2 className="section-title-custom">{category.name}</h2>
        <Link href={`/category/${category.slug}`} className="section-view-all">View All →</Link>
      </div>
      <div className="category-section-body">
        <div className="category-featured">
          {featured && (
            <>
              <div className="category-thumb">
                <img src={featured.featuredImage} alt={featured.title} loading="lazy" />
              </div>
              <div className="category-info">
                <h3 className="category-headline">
                  <Link href={`/post/${featured.slug}`}>{featured.title}</Link>
                </h3>
                <p className="category-excerpt">{featured.excerpt}</p>
              </div>
            </>
          )}
        </div>
        <div className="category-stories">
          {stories.map((post) => (
            <div key={post.id} className="category-story">
              <div className="cat-story-thumb">
                <img src={post.featuredImage} alt={post.title} loading="lazy" />
              </div>
              <div className="cat-story-info">
                <span className="cat-story-category">{category.name}</span>
                <h4 className="cat-story-headline">{post.title}</h4>
                <span className="cat-story-time">{new Date(post.publishedAt).toLocaleDateString('en-NG', { month: 'short', day: 'numeric' })}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}