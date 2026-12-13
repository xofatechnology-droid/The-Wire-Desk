'use client';

import { notFound } from 'next/navigation';
import { getPostBySlug } from '@/lib/data';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useEffect, useState } from 'react';

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  return (
    <main>
      <Header />

      {/* Breadcrumb */}
      <nav className="breadcrumb">
        <div className="container-custom">
          <a href="/">Home</a>
          <span className="sep"> › </span>
          <a href={`/category/${post.category}`}>{post.category}</a>
          <span className="sep"> › </span>
          <span className="breadcrumb-current">{post.title}</span>
        </div>
      </nav>

      {/* Article Header */}
      <section className="article-header" style={{ background: 'linear-gradient(135deg, #F3F4F6 0%, #fafafa 100%)', padding: '3rem 0', borderBottom: '1px solid #E5E7EB' }}>
        <div className="container-custom">
          <span
            className="article-category"
            style={{ backgroundColor: '#E5091420', color: '#E50914', padding: '0.4rem 0.8rem', borderRadius: '8px', fontSize: '0.8rem' }}
          >
            {post.category}
          </span>
          <h1 className="article-headline">{post.title}</h1>
          <p className="article-subtitle">{post.excerpt}</p>

          <div className="article-meta">
            <div className="article-author">
              <div className="author-avatar">
                <img src={post.author.avatar} alt={post.author.name} loading="lazy" />
              </div>
              <div>
                <div className="author-name">{post.author.name}</div>
              </div>
            </div>
            <div className="article-date">
              <time dateTime={post.publishedAt}>{new Date(post.publishedAt).toLocaleDateString('en-NG', { month: 'short', day: 'numeric', year: 'numeric' })}</time>
            </div>
          </div>
        </div>
      </section>

      {/* Single Layout */}
      <section className="single-layout" style={{ padding: '3rem 0' }}>
        <div className="container-custom">
          <div className="article-main">
            {/* Featured Image */}
            {post.featuredImage && (
              <div className="article-featured-image">
                <img src={post.featuredImage} alt={post.title} loading="lazy" />
              </div>
            )}

            {/* Article Content */}
            <div className="article-content" dangerouslySetInnerHTML={{ __html: post.content }} />

            {/* Social Share */}
            <div className="social-share">
              <button className="share-btn" onClick={() => window.location.href = `https://facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`} title="Share on Facebook">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" dangerouslySetInnerHTML={{ __html: '<path d="M12 2.04C6.5 2.04 2 6.53 2 12.06c0 5.22 4.07 9.53 9.26 9.95.68.09.84-.25.84-.56v-3.14c-3.28.58-3.96-1.21-3.96-1.21-.52-1.23-1.28-1.48-1.28-1.48-1-.68.07-.67.07-.67 1.25.09.92 1.22 1.22 1.22 1.22 2.04 2.99 4.82 2.12 6.56 1.64.37-.97.62-1.95 1.02-2.85-2.6-.27-5.34-1.3-5.34-6.08 0-1.34.47-2.43 1.24-3.29-.12-.32-.58-1.61.1-3.37 0 0 1-.32 3.24 1.21.96-.27 1.98-.41 3-.44 1.06.03 2.04.25 3 .44 2.24-1.53 3.24-1.21 3.24-1.21.68 1.76.22 3.05.1 3.37.77.86 1.24 1.95 1.24 3.29 0 4.78-2.74 5.81-5.34 6.08.41.38.64.9.64 1.47v3.9c0 .31.15.66.83.55 5.21-.42 9.26-4.73 9.26-9.95 0-5.53-4.49-10.02-10-10.02z" />'}} />
              </button>
              <button className="share-btn" onClick={() => window.location.href = `https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(post.title)}`} title="Share on Twitter">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" dangerouslySetInnerHTML={{ __html: '<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231z" />'}} />
              </button>
              <button className="share-btn" onClick={() => window.location.href = `mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(window.location.href)}`} title="Share via Email">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" dangerouslySetInnerHTML={{ __html: '<path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5V6L4 6c0 .55.45 1 1 1h14c.55 0 1-.45 1-1z" />'}} />
              </button>
            </div>

            {/* Reading Progress */}
            <ReadingProgress />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      setProgress(scrolled);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="reading-progress-container">
      <div className="reading-progress-bar" style={{ width: `${progress}%` }}></div>
    </div>
  );
}