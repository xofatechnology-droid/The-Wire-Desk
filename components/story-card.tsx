'use client';

import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import { Post } from '@/types';
import { getCategoryBySlug, formatShortDate } from '@/lib/data';
import { MediaImage } from '@/components/MediaImage';

interface StoryCardProps {
  post: Post;
  variant?: 'default' | 'compact';
}

export function StoryCard({ post, variant = 'default' }: StoryCardProps) {
  const cat = getCategoryBySlug(post.category);

  if (variant === 'compact') {
    return (
      <Link
        href={`/post/${post.slug}`}
        className="group flex items-start gap-3.5 p-3 rounded-xl bg-white border border-gray-200/80 hover:border-gray-300 hover:shadow-twd-card transition-all"
      >
        <div className="w-24 h-20 rounded-lg overflow-hidden shrink-0 bg-gray-100">
          <MediaImage
            src={post.thumbnail || post.featuredImage}
            alt={post.title}
            fallbackTitle={post.title}
            className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-xs mb-1">
            <span className="font-semibold" style={{ color: cat?.color || '#E50914' }}>
              {cat?.name || post.category}
            </span>
            <span className="text-gray-300" aria-hidden="true">·</span>
            <span className="text-gray-500">{post.timeAgo}</span>
          </div>
          <h3 className="font-display font-bold text-sm leading-snug text-[#090D18] group-hover:text-[#E50914] transition-colors line-clamp-2">
            {post.title}
          </h3>
        </div>
      </Link>
    );
  }

  return (
    <article className="twd-card twd-card-hover overflow-hidden flex flex-col h-full group">
      <Link href={`/post/${post.slug}`} className="block aspect-[16/10] overflow-hidden bg-gray-100">
        <MediaImage
          src={post.featuredImage}
          alt={post.title}
          fallbackTitle={post.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
          <Link
            href={`/category/${post.category}`}
            className="font-display font-bold hover:underline"
            style={{ color: cat?.color || '#E50914' }}
          >
            {cat?.name || post.category}
          </Link>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3 h-3 text-gray-400" aria-hidden="true" />
            {formatShortDate(post.publishedAt)}
          </span>
        </div>

        <h3 className="font-display font-extrabold text-base sm:text-lg leading-snug text-[#090D18] group-hover:text-[#E50914] transition-colors mb-2 line-clamp-2">
          <Link href={`/post/${post.slug}`}>{post.title}</Link>
        </h3>

        <p className="text-sm text-gray-600 leading-relaxed line-clamp-2 mb-4 flex-1">
          {post.excerpt}
        </p>

        <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
          <Link
            href={`/author/${post.author.slug}`}
            className="font-medium text-gray-600 hover:text-[#090D18] transition-colors"
          >
            By {post.author.name}
          </Link>
          <Link
            href={`/post/${post.slug}`}
            className="inline-flex items-center gap-1 font-display font-bold text-[#E50914] hover:text-[#B70C10]"
          >
            <span>Read More</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}