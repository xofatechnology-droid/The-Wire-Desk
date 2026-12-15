'use client';

import { useState } from 'react';
import { Newspaper } from 'lucide-react';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function MediaImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  priority = false,
}: MediaImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#111827] via-[#1E293B] to-[#0F172A] text-white/80 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Newspaper className="w-7 h-7 text-[#E50914] mb-1.5 opacity-90" />
        {fallbackTitle && (
          <span className="text-xs font-display font-semibold line-clamp-2 max-w-[180px]">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
