'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Megaphone,
} from 'lucide-react';
import { getHeroSlides, getLatestSidebarPosts, getCategoryBySlug } from '@/lib/data';
import { MediaImage } from '@/components/MediaImage';

export function HeroSlider() {
  const slides = getHeroSlides();
  const latestSidebar = getLatestSidebarPosts(4);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const timer = setInterval(nextSlide, 6500);
    return () => clearInterval(timer);
  }, [paused, nextSlide, slides.length]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: relX * -14, y: relY * -10 });
  };

  const handleMouseLeave = () => {
    setPaused(false);
    setParallax({ x: 0, y: 0 });
  };

  return (
    <section className="pt-2 pb-5" aria-label="Featured stories and latest news">
      <div className="twd-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* LEFT: 3D ANIMATED HERO SLIDER (~68% / 8 cols) */}
          <div
            className="lg:col-span-8 relative rounded-2xl overflow-hidden bg-[#090D18] shadow-twd-hero min-h-[360px] sm:min-h-[430px] lg:min-h-[465px] group"
            onMouseEnter={() => setPaused(true)}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') nextSlide();
              if (e.key === 'ArrowLeft') prevSlide();
            }}
            tabIndex={0}
            aria-roledescription="carousel"
            aria-label="Top headlines slider"
          >
            {slides.map((slide, idx) => {
              const isActive = idx === current;
              const cat = getCategoryBySlug(slide.category);
              const kickerColor = idx === 0 ? '#E50914' : cat?.color || '#E50914';

              return (
                <article
                  key={slide.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                    isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  {/* Parallax Background Image */}
                  <div
                    className="absolute inset-0 transition-transform duration-300 ease-out will-change-transform"
                    style={{
                      transform: isActive
                        ? `scale(1.04) translate3d(${parallax.x}px, ${parallax.y}px, 0)`
                        : 'scale(1.06)',
                    }}
                  >
                    <MediaImage
                      src={slide.heroImage || slide.featuredImage}
                      alt={slide.title}
                      priority={idx === 0}
                      fallbackTitle={slide.title}
                      className="w-full h-full object-cover object-[center_20%]"
                    />
                  </div>

                  {/* Measured Bottom-Left Contrast Scrim */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#090D18]/92 via-[#090D18]/35 to-transparent"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-[#090D18]/78 via-[#090D18]/20 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Slide Content Overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 pb-12 sm:pb-11 max-w-xl z-20">
                    <span
                      className="inline-block px-3 py-1 rounded text-[11px] font-display font-extrabold uppercase tracking-wider text-white shadow-sm mb-3"
                      style={{ backgroundColor: kickerColor }}
                    >
                      {slide.heroKicker || cat?.name || slide.category}
                    </span>

                    <h1 className="font-display font-extrabold text-white text-2xl sm:text-4xl lg:text-[42px] leading-[1.08] tracking-tight drop-shadow-md mb-2.5">
                      <Link
                        href={`/post/${slide.slug}`}
                        className="hover:text-gray-100 focus-visible:outline-none focus-visible:underline"
                      >
                        {slide.title}
                      </Link>
                    </h1>

                    <p className="text-white/90 text-sm sm:text-base font-medium leading-snug mb-5 drop-shadow max-w-md">
                      {slide.excerpt}
                    </p>

                    <Link
                      href={`/post/${slide.slug}`}
                      className="twd-btn-red px-5 py-2.5 text-sm shadow-lg"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}

            {/* Prev / Next Controls */}
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[#090D18]/65 hover:bg-[#E50914] text-white backdrop-blur-sm inline-flex items-center justify-center transition-all duration-150 shadow-md"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[#090D18]/65 hover:bg-[#E50914] text-white backdrop-blur-sm inline-flex items-center justify-center transition-all duration-150 shadow-md"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Bottom Slide Indicator Dots */}
            <div
              className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2"
              role="tablist"
              aria-label="Choose a hero slide"
            >
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === current}
                  aria-label={`Slide ${idx + 1}: ${s.title}`}
                  onClick={() => setCurrent(idx)}
                  className={`h-2.5 rounded-full transition-all duration-200 ${
                    idx === current
                      ? 'w-7 bg-[#E50914] shadow-sm'
                      : 'w-2.5 bg-white/75 hover:bg-white'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* RIGHT: LATEST NEWS SIDEBAR (~32% / 4 cols) */}
          <aside className="lg:col-span-4 twd-card overflow-hidden flex flex-col">
            {/* Red Title Bar */}
            <div className="bg-[#E50914] text-white px-4 py-3 flex items-center justify-between">
              <h2 className="font-display font-extrabold text-base sm:text-lg flex items-center gap-2 tracking-tight">
                <Megaphone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Latest News</span>
              </h2>
              <Link
                href="/latest-news"
                className="inline-flex items-center gap-1 text-xs font-display font-bold text-white/95 hover:text-white transition-colors whitespace-nowrap"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* 4 Latest News Items */}
            <ul className="divide-y divide-gray-200 flex-1 flex flex-col justify-between bg-white">
              {latestSidebar.map((post) => {
                const cat = getCategoryBySlug(post.category);
                return (
                  <li key={post.id} className="flex-1 flex items-center">
                    <Link
                      href={`/post/${post.slug}`}
                      className="group flex items-center gap-3.5 px-4 py-3 w-full hover:bg-gray-50 transition-colors"
                    >
                      <div className="w-[96px] h-[68px] rounded-lg overflow-hidden shrink-0 bg-gray-100 shadow-sm">
                        <MediaImage
                          src={post.thumbnail || post.featuredImage}
                          alt={post.title}
                          fallbackTitle={post.title}
                          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display font-bold text-[14.5px] leading-[1.28] text-[#090D18] group-hover:text-[#E50914] transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        <div className="flex items-center gap-2 mt-1.5 text-xs text-gray-500">
                          <span
                            className="font-semibold capitalize"
                            style={{ color: cat?.color || '#E50914' }}
                          >
                            {cat?.name || post.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3 text-gray-400" aria-hidden="true" />
                            <span>{post.timeAgo}</span>
                          </span>
                        </div>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}