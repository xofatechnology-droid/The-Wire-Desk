'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { POSTS } from '@/lib/data';

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [timer, setTimer] = useState<ReturnType<typeof setInterval> | null>(null);
  const slides = POSTS.filter((p) => p.featured);

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [slides.length]);

  const nextSlide = () => setCurrent((c) => (c + 1) % slides.length);
  const prevSlide = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);

  return (
    <section className="hero-section" id="hero">
      <div className="hero-slider">
        {slides.map((post, index) => (
          <div
            key={post.id}
            className={`hero-slide ${current === index ? 'active' : ''}`}
          >
            <img
              className="hero-slide-bg"
              src={post.featuredImage}
              alt={post.title}
              loading="lazy"
            />
            <div className="hero-overlay"></div>
            <div className="hero-content">
              <span className="hero-category">{post.category}</span>
              <h2 className="hero-headline">{post.title}</h2>
              <p className="hero-description">{post.excerpt}</p>
              <Link href={`/post/${post.slug}`} className="hero-read-more">
                Read More →
              </Link>
            </div>
          </div>
        ))}

        <button className="hero-nav-btn hero-nav-prev" aria-label="Previous slide" onClick={prevSlide}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
        </button>
        <button className="hero-nav-btn hero-nav-next" aria-label="Next slide" onClick={nextSlide}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
        <div className="hero-dots" id="hero-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`hero-dot ${current === index ? 'active' : ''}`}
              data-slide={index}
              aria-label={`Slide ${index + 1}`}
              onClick={() => setCurrent(index)}
            />
          ))}
        </div>
      </div>

      <div className="hero-sidebar">
        <div className="latest-news-widget">
          <div className="latest-news-header">
            <h3 className="latest-news-title">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 12h-3a6 6 0 0 1-6-6 6 6 0 0 1 6-6h3m-3 18h3a6 6 0 0 0 6-6 6 6 0 0 0-6-6H9a9 9 0 0 1-9-9V7a9 9 0 0 1 9-9h9a9 9 0 0 1 9 9v9a9 9 0 0 1-9 9z" />
              </svg>
              Latest News
            </h3>
            <Link href="/latest-news" className="latest-news-view-all">View All →</Link>
          </div>
          <ul className="latest-news-list">
            {slides.slice(0, 4).map((post) => (
              <li key={post.id} className="latest-news-item">
                <div className="latest-news-thumb">
                  <img src={post.featuredImage} alt={post.title} loading="lazy" />
                </div>
                <div className="latest-news-info">
                  <span className="latest-news-category" style={{ backgroundColor: '#E50914' }}>
                    {post.category}
                  </span>
                  <h4 className="latest-news-headline">
                    <Link href={`/post/${post.slug}`}>{post.title}</Link>
                  </h4>
                  <div className="latest-news-meta">
                    <span>{new Date(post.publishedAt).toLocaleDateString('en-NG', { month: 'short', day: 'numeric' })}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}