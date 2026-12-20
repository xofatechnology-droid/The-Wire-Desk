'use client';

import { useState, useEffect } from 'react';
import { Check, Copy, Mail, MessageSquare, Share2 } from 'lucide-react';

export function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight > 0) {
        setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 h-1 bg-transparent z-[60] pointer-events-none"
      role="progressbar"
      aria-valuenow={Math.round(progress)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Article reading progress"
    >
      <div
        className="h-full bg-[#E50914] transition-[width] duration-100 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

export function ArticleShareButtons({ title, slug }: { title: string; slug: string }) {
  const [copied, setCopied] = useState(false);
  const fallbackOrigin = (
    process.env.NEXT_PUBLIC_SITE_URL || 'https://thewiredesk.news.xofa-technology.com'
  ).replace(/\/$/, '');
  const [shareUrl, setShareUrl] = useState(`${fallbackOrigin}/post/${slug}`);

  useEffect(() => {
    setShareUrl(window.location.href);
  }, [slug]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5 py-5 my-7 border-y border-gray-200">
      <span className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wider text-gray-500 mr-2">
        <Share2 className="w-3.5 h-3.5 text-[#E50914]" aria-hidden="true" />
        Share Story
      </span>

      <a
        href={`https://x.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(shareUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111827] hover:bg-[#090D18] text-white text-xs font-semibold transition-colors"
      >
        X / Twitter
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1877F2] hover:bg-[#155EEF] text-white text-xs font-semibold transition-colors"
      >
        Facebook
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0A66C2] hover:bg-[#084D94] text-white text-xs font-semibold transition-colors"
      >
        LinkedIn
      </a>
      <a
        href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(shareUrl)}`}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-[#090D18] text-xs font-semibold transition-colors"
      >
        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
        Email
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-[#090D18] text-xs font-semibold transition-colors"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
            <span>Link Copied</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Copy Link</span>
          </>
        )}
      </button>
    </div>
  );
}

interface CommentItem {
  id: string;
  author: string;
  date: string;
  content: string;
}

export function ArticleComments({ postTitle }: { postTitle: string }) {
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [body, setBody] = useState('');
  const [notice, setNotice] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`/api/customers/comments?articleTitle=${encodeURIComponent(postTitle)}`, {
      cache: 'no-store',
    })
      .then((res) => (res.ok ? res.json() : { comments: [] }))
      .then((data) => {
        if (active && Array.isArray(data.comments)) {
          setComments(data.comments);
        }
      })
      .catch(() => {
        // leave empty if offline
      });
    return () => {
      active = false;
    };
  }, [postTitle]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !body.trim()) return;
    setSubmitting(true);
    setNotice('');
    try {
      const res = await fetch('/api/customers/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          articleTitle: postTitle,
          author: name,
          email,
          content: body,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setNotice(data.error || 'Could not publish comment.');
        return;
      }
      if (data.comment) {
        setComments((prev) => [data.comment, ...prev]);
      }
      setName('');
      setEmail('');
      setBody('');
      setNotice('Your comment has been published to this discussion.');
    } catch {
      setNotice('Network error while posting comment. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mt-10 pt-8 border-t border-gray-200" aria-label={`Comments on ${postTitle}`}>
      <h2 className="font-display font-extrabold text-xl text-[#090D18] flex items-center gap-2 mb-5">
        <MessageSquare className="w-5 h-5 text-[#E50914]" aria-hidden="true" />
        <span>Reader Discussion ({comments.length})</span>
      </h2>

      {/* Comment Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-[#F8FAFC] border border-gray-200 rounded-xl p-5 mb-6 space-y-4"
      >
        <p className="text-xs text-gray-600">
          Join the conversation respectfully. Your email address will not be published.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label htmlFor="comment-name" className="block text-xs font-semibold text-[#090D18] mb-1">
              Your Name
            </label>
            <input
              id="comment-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
              className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#E50914]"
            />
          </div>
          <div>
            <label htmlFor="comment-email" className="block text-xs font-semibold text-[#090D18] mb-1">
              Email Address
            </label>
            <input
              id="comment-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#E50914]"
            />
          </div>
        </div>
        <div>
          <label htmlFor="comment-body" className="block text-xs font-semibold text-[#090D18] mb-1">
            Comment
          </label>
          <textarea
            id="comment-body"
            rows={3}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Share your perspective..."
            required
            className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#E50914]"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button type="submit" disabled={submitting} className="twd-btn-red px-5 py-2.5 text-xs sm:text-sm disabled:opacity-60">
            {submitting ? 'Posting...' : 'Post Comment'}
          </button>
          {notice && <span className="text-xs font-medium text-emerald-700">{notice}</span>}
        </div>
      </form>

      {/* Comment List */}
      <div className="space-y-4">
        {comments.length === 0 ? (
          <p className="text-sm text-gray-500">Be the first reader to share a comment on this story.</p>
        ) : (
          comments.map((c) => (
            <div key={c.id} className="bg-white border border-gray-200 rounded-xl p-4">
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-display font-bold text-sm text-[#090D18]">{c.author}</span>
                <span className="text-xs text-gray-500">{c.date}</span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">{c.content}</p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
