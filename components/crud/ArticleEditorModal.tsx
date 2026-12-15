'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { X, Upload, ExternalLink, Calendar, User, Tag, CheckCircle2 } from 'lucide-react';
import {
  ArticleStatus,
  CmsArticle,
  CmsCategory,
  MEDIA_LIBRARY_ITEMS,
  slugifyTitle,
} from '@/lib/cms-store';
import { MediaImage } from '@/components/MediaImage';

interface ArticleEditorModalProps {
  open: boolean;
  article: CmsArticle | null;
  categories: CmsCategory[];
  primaryColor: string;
  onClose: () => void;
  onSave: (article: CmsArticle, isNew: boolean) => void;
}

export function ArticleEditorModal({
  open,
  article,
  categories,
  primaryColor,
  onClose,
  onSave,
}: ArticleEditorModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Top Stories');
  const [author, setAuthor] = useState('Admin');
  const [status, setStatus] = useState<ArticleStatus>('Published');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [thumbnail, setThumbnail] = useState(MEDIA_LIBRARY_ITEMS[0].url);
  const [featured, setFeatured] = useState(false);
  const [topStory, setTopStory] = useState(false);
  const [showMediaPicker, setShowMediaPicker] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    if (article) {
      setTitle(article.title);
      setCategory(article.category);
      setAuthor(article.author);
      setStatus(article.status);
      setExcerpt(article.excerpt);
      setContent(article.content);
      setThumbnail(article.thumbnail);
      setFeatured(article.featured);
      setTopStory(article.topStory);
    } else {
      setTitle('');
      setCategory('Top Stories');
      setAuthor('Admin');
      setStatus('Published');
      setExcerpt('');
      setContent('');
      setThumbnail(MEDIA_LIBRARY_ITEMS[0].url);
      setFeatured(false);
      setTopStory(true);
    }
    setShowMediaPicker(false);
  }, [open, article]);

  if (!open) return null;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const allowed = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif']);
    if (!allowed.has(file.type) || file.size > 4 * 1024 * 1024) {
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string' && reader.result.startsWith('data:image/')) {
        setThumbnail(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    const formattedTime = now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

    const matchedCat = categories.find((c) => c.name === category);
    const isNew = !article;

    const nextArticle: CmsArticle = {
      id: article ? article.id : `art-${Date.now()}`,
      slug: article ? article.slug : slugifyTitle(title),
      title: title.trim(),
      excerpt: excerpt.trim() || 'Editorial update from The-Wire-Desk newsroom.',
      content:
        content.trim() ||
        'Full editorial story content.\n\nNote: Demonstration content created in the CMS dashboard.',
      category,
      categorySlug: matchedCat ? matchedCat.slug : slugifyTitle(category),
      author: author.trim() || 'Admin',
      status,
      publishedDate:
        status === 'Draft'
          ? '—'
          : article && article.status === 'Published' && article.publishedDate !== '—'
          ? article.publishedDate
          : formattedDate,
      publishedTime:
        status === 'Draft'
          ? ''
          : article && article.status === 'Published' && article.publishedTime
          ? article.publishedTime
          : formattedTime,
      thumbnail,
      featured,
      topStory,
    };

    onSave(nextArticle, isNew);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090D18]/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div>
            <h2 id="article-modal-title" className="font-display font-bold text-lg text-[#111827]">
              {article ? 'Edit Article' : 'Add New Article'}
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              {article ? `Updating “${article.title}”` : 'Create and publish a story to The-Wire-Desk'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-5 flex-1">
          <div>
            <label htmlFor="art-title" className="block text-xs font-semibold text-gray-700 mb-1.5">
              Headline *
            </label>
            <input
              id="art-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter a compelling news headline..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#E30613]/20 focus:border-[#E30613]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="art-category" className="block text-xs font-semibold text-gray-700 mb-1.5">
                Category
              </label>
              <select
                id="art-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm text-[#111827] bg-white focus:outline-none focus:ring-2 focus:ring-[#E30613]/20 focus:border-[#E30613]"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="art-author" className="block text-xs font-semibold text-gray-700 mb-1.5">
                Author
              </label>
              <input
                id="art-author"
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#E30613]/20 focus:border-[#E30613]"
              />
            </div>

            <div>
              <label htmlFor="art-status" className="block text-xs font-semibold text-gray-700 mb-1.5">
                Status
              </label>
              <select
                id="art-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as ArticleStatus)}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm text-[#111827] bg-white focus:outline-none focus:ring-2 focus:ring-[#E30613]/20 focus:border-[#E30613]"
              >
                <option value="Published">Published</option>
                <option value="Draft">Draft</option>
              </select>
            </div>
          </div>

          {/* Featured Thumbnail */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Featured Thumbnail
            </label>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-3 rounded-xl border border-gray-200 bg-gray-50/70">
              <div className="w-28 h-16 rounded-lg overflow-hidden border border-gray-200 bg-gray-900 shrink-0">
                <MediaImage src={thumbnail} alt="Article thumbnail" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-[#111827] hover:bg-gray-50"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Image</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowMediaPicker((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-[#111827] hover:bg-gray-50"
                >
                  <span>{showMediaPicker ? 'Hide Media Library' : 'Choose from Media Library'}</span>
                </button>
              </div>
            </div>

            {showMediaPicker && (
              <div className="mt-3 grid grid-cols-4 sm:grid-cols-5 gap-2 p-3 rounded-xl border border-gray-200 bg-white max-h-44 overflow-y-auto">
                {MEDIA_LIBRARY_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setThumbnail(item.url);
                      setShowMediaPicker(false);
                    }}
                    className={`relative aspect-video rounded-md overflow-hidden border-2 transition-all ${
                      thumbnail === item.url ? 'border-[#E30613] ring-2 ring-[#E30613]/30' : 'border-transparent hover:border-gray-300'
                    }`}
                  >
                    <MediaImage src={item.url} alt={item.name} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <label htmlFor="art-excerpt" className="block text-xs font-semibold text-gray-700 mb-1.5">
              Summary / Excerpt
            </label>
            <textarea
              id="art-excerpt"
              rows={2}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Short summary shown on homepage cards and previews..."
              className="w-full px-3.5 py-2 rounded-lg border border-gray-200 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#E30613]/20 focus:border-[#E30613]"
            />
          </div>

          <div>
            <label htmlFor="art-content" className="block text-xs font-semibold text-gray-700 mb-1.5">
              Article Body
            </label>
            <textarea
              id="art-content"
              rows={5}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write the full article story..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#E30613]/20 focus:border-[#E30613]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-1">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 accent-[#E30613]"
              />
              <span>Feature in Hero Slider</span>
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-medium text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={topStory}
                onChange={(e) => setTopStory(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 accent-[#E30613]"
              />
              <span>Pin to Top Stories</span>
            </label>
          </div>

          {/* Footer actions */}
          <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-gray-200 bg-white text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{ backgroundColor: primaryColor }}
              className="px-5 py-2 rounded-lg text-white text-sm font-semibold shadow-sm hover:opacity-95"
            >
              {article ? 'Save Article' : 'Publish / Create Article'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface ArticlePreviewModalProps {
  article: CmsArticle | null;
  onClose: () => void;
  onEdit: (article: CmsArticle) => void;
}

export function ArticlePreviewModal({ article, onClose, onEdit }: ArticlePreviewModalProps) {
  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090D18]/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-full max-w-2xl max-h-[88vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-red-50 text-[#E30613] border border-red-100">
              {article.category}
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-md text-xs font-semibold ${
                article.status === 'Published'
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/70'
                  : 'bg-amber-50 text-amber-700 border border-amber-200/70'
              }`}
            >
              {article.status}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100"
            aria-label="Close preview"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-4">
          <div className="aspect-video w-full rounded-xl overflow-hidden bg-gray-900 border border-gray-200">
            <MediaImage src={article.thumbnail} alt={article.title} className="w-full h-full object-cover" />
          </div>

          <h2 className="font-display font-extrabold text-2xl text-[#111827] leading-tight">
            {article.title}
          </h2>

          <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
            <span className="inline-flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" /> {article.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />{' '}
              {article.publishedDate !== '—'
                ? `${article.publishedDate} ${article.publishedTime}`
                : 'Unpublished Draft'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5" /> /{article.slug}
            </span>
          </div>

          <p className="text-sm font-medium text-gray-700 bg-gray-50 p-3.5 rounded-xl border border-gray-100">
            {article.excerpt}
          </p>

          <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
            {article.content}
          </div>
        </div>

        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 bg-gray-50/70">
          <Link
            href={`/post/${article.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#155EEF] hover:underline"
          >
            <span>Open Public Article URL</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onEdit(article);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#111827] text-white text-xs font-semibold hover:bg-gray-800"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Edit Article</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
