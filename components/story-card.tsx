'use client';

import Link from 'next/link';
import { Post } from '@/types';

interface StoryCardProps {
  post: Post;
  variant?: 'default' | 'featured';
}

export function StoryCard({ post, variant = 'default' }: StoryCardProps) {
  return (
    <Link href={`/post/${post.slug}`} passHref legacyBehavior className="block">
      <article className={`story-card ${variant === 'featured' ? 'featured-story-card' : ''}`} role="link" tabIndex={0}>
        <div className="story-thumb">
          <img src={post.featuredImage} alt={post.title} loading="lazy" />
        </div>
        <div className="story-info">
          <span className="story-category">{post.category}</span>
          <h3 className="story-headline">{post.title}</h3>
          <div className="story-meta">
            <span>{new Date(post.publishedAt).toLocaleDateString('en-NG', { month: 'short', day: 'numeric' })}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}