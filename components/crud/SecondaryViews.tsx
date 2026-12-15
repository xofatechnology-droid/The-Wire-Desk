'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  FileText,
  CheckCircle2,
  Clock,
  Users,
  Plus,
  Trash2,
  Star,
  Copy,
  Check,
  ExternalLink,
  Shield,
  Mail,
  MessageSquare,
  Sliders,
  Palette,
  ClipboardList,
  Menu as MenuIcon,
  Globe,
} from 'lucide-react';
import {
  BrandSettings,
  CmsArticle,
  CmsAuditLog,
  CmsCategory,
  CmsComment,
  CmsSubscriber,
  MEDIA_LIBRARY_ITEMS,
  slugifyTitle,
} from '@/lib/cms-store';
import { MediaImage } from '@/components/MediaImage';

export type SidebarTab =
  | 'dashboard'
  | 'articles'
  | 'categories'
  | 'top-stories'
  | 'media'
  | 'pages'
  | 'comments'
  | 'newsletter'
  | 'menus'
  | 'users'
  | 'roles'
  | 'settings'
  | 'audit-logs'
  | 'brand-settings'
  | 'theme-settings';

interface SecondaryViewsProps {
  tab: Exclude<SidebarTab, 'articles' | 'brand-settings'>;
  articles: CmsArticle[];
  categories: CmsCategory[];
  auditLogs: CmsAuditLog[];
  comments: CmsComment[];
  subscribers: CmsSubscriber[];
  brand: BrandSettings;
  onNavigateTab: (tab: SidebarTab) => void;
  onOpenNewArticle: () => void;
  onEditArticle: (article: CmsArticle) => void;
  onToggleTopStory: (id: string) => void;
  onAddCategory: (cat: CmsCategory) => void;
  onDeleteCategory: (id: string) => void;
  onToggleCommentStatus: (id: string) => void;
  onDeleteComment: (id: string) => void;
  onAddSubscriber: (email: string) => void;
  onDeleteSubscriber: (id: string) => void;
  onUpdateBrand: (next: BrandSettings) => void;
  onResetAllData: () => void;
}

const STATIC_SITE_PAGES = [
  { name: 'Homepage', path: '/', status: 'Published', updated: 'Dec 15, 2025' },
  { name: 'About Us', path: '/about-us', status: 'Published', updated: 'Dec 14, 2025' },
  { name: 'Contact Us', path: '/contact-us', status: 'Published', updated: 'Dec 14, 2025' },
  { name: 'Advertise With Us', path: '/advertise', status: 'Published', updated: 'Dec 14, 2025' },
  { name: 'Latest News', path: '/latest-news', status: 'Published', updated: 'Dec 15, 2025' },
  { name: 'Trending News', path: '/trending-news', status: 'Published', updated: 'Dec 15, 2025' },
  { name: 'Privacy Policy', path: '/privacy-policy', status: 'Published', updated: 'Dec 10, 2025' },
  { name: 'Editorial Policy', path: '/editorial-policy', status: 'Published', updated: 'Dec 10, 2025' },
  { name: 'Corrections Policy', path: '/corrections-policy', status: 'Published', updated: 'Dec 10, 2025' },
];

const NEWSROOM_USERS = [
  { name: 'Admin', email: 'admin@the-wire-desk.example', role: 'Super Administrator', bureau: 'Lagos HQ', active: true },
  { name: 'Chinonso Adebayo', email: 'c.adebayo@the-wire-desk.example', role: 'Senior Editor', bureau: 'Abuja Bureau', active: true },
  { name: 'Fatima Ibrahim', email: 'f.ibrahim@the-wire-desk.example', role: 'Business Desk Lead', bureau: 'Lagos HQ', active: true },
  { name: 'Segun Oke', email: 's.oke@the-wire-desk.example', role: 'Tech Correspondent', bureau: 'Lagos HQ', active: true },
  { name: 'Adaeze Nwosu', email: 'a.nwosu@the-wire-desk.example', role: 'Health & Lifestyle', bureau: 'Abuja Bureau', active: true },
];

export function SecondaryViews({
  tab,
  articles,
  categories,
  auditLogs,
  comments,
  subscribers,
  brand,
  onNavigateTab,
  onOpenNewArticle,
  onEditArticle,
  onToggleTopStory,
  onAddCategory,
  onDeleteCategory,
  onToggleCommentStatus,
  onDeleteComment,
  onAddSubscriber,
  onDeleteSubscriber,
  onUpdateBrand,
  onResetAllData,
}: SecondaryViewsProps) {
  const [newCatName, setNewCatName] = useState('');
  const [newCatColor, setNewCatColor] = useState('#155EEF');
  const [newCatDesc, setNewCatDesc] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [newSubscriberEmail, setNewSubscriberEmail] = useState('');
  const [resetDone, setResetDone] = useState(false);

  const publishedCount = articles.filter((a) => a.status === 'Published').length;
  const draftCount = articles.filter((a) => a.status === 'Draft').length;
  const topStories = articles.filter((a) => a.topStory || a.category === 'Top Stories');

  const copyMediaUrl = (id: string, url: string) => {
    navigator.clipboard?.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  if (tab === 'dashboard') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-2xl text-[#111827] tracking-tight">Dashboard</h1>
            <p className="text-xs text-gray-500 mt-0.5">Editorial overview for {brand.siteTitle}</p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigateTab('articles')}
              className="px-3.5 py-2 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-[#111827] hover:bg-gray-50"
            >
              Manage Articles
            </button>
            <button
              type="button"
              onClick={onOpenNewArticle}
              style={{ backgroundColor: brand.primaryColor }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-white text-xs font-semibold shadow-sm hover:opacity-95"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Article</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Articles', value: articles.length, icon: FileText, tint: 'bg-red-50 text-[#E30613]' },
            { label: 'Published', value: publishedCount, icon: CheckCircle2, tint: 'bg-emerald-50 text-emerald-700' },
            { label: 'Drafts', value: draftCount, icon: Clock, tint: 'bg-amber-50 text-amber-700' },
            { label: 'Subscribers', value: subscribers.length, icon: Users, tint: 'bg-blue-50 text-[#155EEF]' },
          ].map(({ label, value, icon: Icon, tint }) => (
            <div key={label} className="p-4 rounded-xl border border-gray-200/80 bg-gray-50/40">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${tint}`}>
                <Icon className="w-4 h-4" />
              </div>
              <p className="font-display font-extrabold text-2xl text-[#111827] tabular-nums">{value}</p>
              <p className="text-xs text-gray-500 font-medium mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-xl border border-gray-200/80 overflow-hidden">
            <div className="px-4 py-3 bg-gray-50/80 border-b border-gray-200/70 flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-600">Recent Articles</h3>
              <button
                type="button"
                onClick={() => onNavigateTab('articles')}
                className="text-xs font-semibold text-[#E30613] hover:underline"
              >
                View All
              </button>
            </div>
            <div className="divide-y divide-gray-100">
              {articles.slice(0, 5).map((art) => (
                <div key={art.id} className="px-4 py-3 flex items-center justify-between gap-3 hover:bg-gray-50/70">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-8 rounded overflow-hidden shrink-0 bg-gray-900">
                      <MediaImage src={art.thumbnail} alt={art.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#111827] truncate">{art.title}</p>
                      <p className="text-[11px] text-gray-500">{art.category} · {art.status}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onEditArticle(art)}
                    className="text-xs font-semibold text-[#155EEF] hover:underline shrink-0"
                  >
                    Edit
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-gray-200/80 overflow-hidden">
            <div className="px-4 py-3 bg-gray-50/80 border-b border-gray-200/70 flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-600">Recent Activity</h3>
              <button
                type="button"
                onClick={() => onNavigateTab('audit-logs')}
                className="text-xs font-semibold text-[#E30613] hover:underline"
              >
                Audit Logs
              </button>
            </div>
            <div className="divide-y divide-gray-100">
              {auditLogs.slice(0, 5).map((log) => (
                <div key={log.id} className="px-4 py-3">
                  <p className="text-xs text-[#111827]">
                    <span className="font-semibold">{log.actor}</span> {log.action.toLowerCase()}{' '}
                    <span className="font-medium text-gray-700">“{log.target}”</span>
                  </p>
                  <p className="text-[11px] text-gray-400 mt-0.5">{log.timestamp}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (tab === 'categories') {
    const handleAddCat = (e: React.FormEvent) => {
      e.preventDefault();
      if (!newCatName.trim()) return;
      onAddCategory({
        id: `cat-${Date.now()}`,
        name: newCatName.trim(),
        slug: slugifyTitle(newCatName),
        color: newCatColor,
        description: newCatDesc.trim() || `Coverage and dispatches for ${newCatName.trim()}.`,
      });
      setNewCatName('');
      setNewCatDesc('');
    };

    return (
      <div className="space-y-6">
        <div>
          <h1 className="font-display font-bold text-2xl text-[#111827] tracking-tight">Categories</h1>
          <p className="text-xs text-gray-500 mt-0.5">Dashboard &nbsp;&gt;&nbsp; Categories</p>
        </div>

        <form onSubmit={handleAddCat} className="p-4 rounded-xl border border-gray-200 bg-gray-50/60 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
          <div className="sm:col-span-4">
            <label className="block text-xs font-semibold text-gray-700 mb-1">Category Name</label>
            <input
              type="text"
              required
              value={newCatName}
              onChange={(e) => setNewCatName(e.target.value)}
              placeholder="e.g. Science"
              className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm"
            />
          </div>
          <div className="sm:col-span-5">
            <label className="block text-xs font-semibold text-gray-700 mb-1">Description</label>
            <input
              type="text"
              value={newCatDesc}
              onChange={(e) => setNewCatDesc(e.target.value)}
              placeholder="Short desk description..."
              className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm"
            />
          </div>
          <div className="sm:col-span-1">
            <label className="block text-xs font-semibold text-gray-700 mb-1">Color</label>
            <input
              type="color"
              value={newCatColor}
              onChange={(e) => setNewCatColor(e.target.value)}
              className="w-full h-9 rounded-lg border border-gray-200 cursor-pointer bg-white p-1"
            />
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              style={{ backgroundColor: brand.primaryColor }}
              className="w-full py-2 px-3 rounded-lg text-white text-xs font-semibold hover:opacity-95"
            >
              + Add
            </button>
          </div>
        </form>

        <div className="rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Slug</th>
                <th className="py-3 px-4">Articles</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {categories.map((cat) => {
                const count = articles.filter(
                  (a) => a.category.toLowerCase() === cat.name.toLowerCase() || a.categorySlug === cat.slug
                ).length;
                return (
                  <tr key={cat.id} className="hover:bg-gray-50/70">
                    <td className="py-3 px-4 font-semibold text-[#111827] flex items-center gap-2.5">
                      <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                      {cat.name}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-gray-500">/{cat.slug}</td>
                    <td className="py-3 px-4 text-xs font-semibold text-gray-700 tabular-nums">{count}</td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => onDeleteCategory(cat.id)}
                        className="p-1.5 rounded-lg border border-gray-200 text-[#E30613] hover:bg-red-50"
                        aria-label={`Delete ${cat.name}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (tab === 'top-stories') {
    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-2xl text-[#111827]">Top Stories</h1>
            <p className="text-xs text-gray-500 mt-0.5">Dashboard &nbsp;&gt;&nbsp; Top Stories ({topStories.length} pinned)</p>
          </div>
          <button
            type="button"
            onClick={onOpenNewArticle}
            style={{ backgroundColor: brand.primaryColor }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-white text-xs font-semibold"
          >
            <Plus className="w-4 h-4" />
            <span>Add Top Story</span>
          </button>
        </div>
        <div className="divide-y divide-gray-100 rounded-xl border border-gray-200 overflow-hidden">
          {articles.slice(0, 10).map((art) => (
            <div key={art.id} className="p-3.5 flex items-center justify-between gap-4 hover:bg-gray-50/70">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-16 h-10 rounded-md overflow-hidden bg-gray-900 shrink-0">
                  <MediaImage src={art.thumbnail} alt={art.title} className="w-full h-full object-cover" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#111827] truncate">{art.title}</p>
                  <p className="text-xs text-gray-500">{art.category} · {art.status}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onToggleTopStory(art.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors shrink-0 ${
                  art.topStory
                    ? 'bg-red-50 text-[#E30613] border-red-200'
                    : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                }`}
              >
                <Star className={`w-3.5 h-3.5 ${art.topStory ? 'fill-current' : ''}`} />
                <span>{art.topStory ? 'Pinned Top Story' : 'Pin to Top'}</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (tab === 'media') {
    return (
      <div className="space-y-5">
        <div>
          <h1 className="font-display font-bold text-2xl text-[#111827]">Media Library</h1>
          <p className="text-xs text-gray-500 mt-0.5">Dashboard &nbsp;&gt;&nbsp; Media Library ({MEDIA_LIBRARY_ITEMS.length} assets)</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {MEDIA_LIBRARY_ITEMS.map((item) => (
            <div key={item.id} className="rounded-xl border border-gray-200 overflow-hidden bg-white group">
              <div className="aspect-video bg-gray-900 overflow-hidden">
                <MediaImage src={item.url} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="p-2.5">
                <p className="text-xs font-semibold text-[#111827] truncate">{item.name}</p>
                <div className="flex items-center justify-between mt-1.5">
                  <span className="text-[11px] text-gray-400 font-mono">{item.dimensions}</span>
                  <button
                    type="button"
                    onClick={() => copyMediaUrl(item.id, item.url)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#155EEF] hover:underline"
                  >
                    {copiedId === item.id ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedId === item.id ? 'Copied' : 'Copy Path'}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (tab === 'pages') {
    return (
      <div className="space-y-5">
        <div>
          <h1 className="font-display font-bold text-2xl text-[#111827]">Pages</h1>
          <p className="text-xs text-gray-500 mt-0.5">Dashboard &nbsp;&gt;&nbsp; Editorial & Policy Pages</p>
        </div>
        <div className="rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                <th className="py-3 px-4">Page Title</th>
                <th className="py-3 px-4">Route</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Visit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {STATIC_SITE_PAGES.map((p) => (
                <tr key={p.path} className="hover:bg-gray-50/70">
                  <td className="py-3 px-4 font-semibold text-[#111827]">{p.name}</td>
                  <td className="py-3 px-4 font-mono text-xs text-gray-500">{p.path}</td>
                  <td className="py-3 px-4">
                    <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                      {p.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <Link href={p.path} className="inline-flex items-center gap-1 text-xs font-semibold text-[#155EEF] hover:underline">
                      <span>Open</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (tab === 'comments') {
    return (
      <div className="space-y-5">
        <div>
          <h1 className="font-display font-bold text-2xl text-[#111827]">Comments</h1>
          <p className="text-xs text-gray-500 mt-0.5">Dashboard &nbsp;&gt;&nbsp; Reader Comment Moderation</p>
        </div>
        <div className="divide-y divide-gray-100 rounded-xl border border-gray-200 overflow-hidden">
          {comments.map((c) => (
            <div key={c.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-3.5 h-3.5 text-gray-400" />
                  <span className="text-xs font-bold text-[#111827]">{c.author}</span>
                  <span className="text-[11px] text-gray-400">on {c.articleTitle}</span>
                </div>
                <p className="text-sm text-gray-700">{c.content}</p>
                <p className="text-[11px] text-gray-400">{c.date}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleCommentStatus(c.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                    c.status === 'Approved'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-amber-50 text-amber-700 border-amber-200'
                  }`}
                >
                  {c.status}
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteComment(c.id)}
                  className="p-1.5 rounded-lg border border-gray-200 text-[#E30613] hover:bg-red-50"
                  aria-label="Delete comment"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (tab === 'newsletter') {
    const handleSubAdd = (e: React.FormEvent) => {
      e.preventDefault();
      if (!newSubscriberEmail.trim()) return;
      onAddSubscriber(newSubscriberEmail.trim());
      setNewSubscriberEmail('');
    };

    return (
      <div className="space-y-5">
        <div>
          <h1 className="font-display font-bold text-2xl text-[#111827]">Newsletter</h1>
          <p className="text-xs text-gray-500 mt-0.5">Dashboard &nbsp;&gt;&nbsp; Subscribers ({subscribers.length})</p>
        </div>
        <form onSubmit={handleSubAdd} className="flex flex-wrap gap-2.5">
          <input
            type="email"
            required
            value={newSubscriberEmail}
            onChange={(e) => setNewSubscriberEmail(e.target.value)}
            placeholder="Add subscriber email..."
            className="flex-1 min-w-[220px] px-3.5 py-2 rounded-lg border border-gray-200 text-sm"
          />
          <button
            type="submit"
            style={{ backgroundColor: brand.primaryColor }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-white text-xs font-semibold"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Add Subscriber</span>
          </button>
        </form>
        <div className="rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Joined</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Remove</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {subscribers.map((s) => (
                <tr key={s.id}>
                  <td className="py-3 px-4 font-medium text-[#111827]">{s.email}</td>
                  <td className="py-3 px-4 text-xs text-gray-500">{s.subscribedAt}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded text-xs font-semibold bg-emerald-50 text-emerald-700">
                      {s.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => onDeleteSubscriber(s.id)}
                      className="p-1.5 rounded-lg border border-gray-200 text-[#E30613] hover:bg-red-50"
                      aria-label={`Remove ${s.email}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (tab === 'menus') {
    return (
      <div className="space-y-5">
        <div>
          <h1 className="font-display font-bold text-2xl text-[#111827]">Menus</h1>
          <p className="text-xs text-gray-500 mt-0.5">Dashboard &nbsp;&gt;&nbsp; Primary & Footer Navigation Menus</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl border border-gray-200 space-y-2.5">
            <h3 className="text-sm font-bold text-[#111827] flex items-center gap-2">
              <MenuIcon className="w-4 h-4 text-[#E30613]" /> Primary Navigation Bar
            </h3>
            <ul className="divide-y divide-gray-100 text-sm">
              {['Home', 'Politics', 'Business', 'Technology', 'Health', 'World', 'Entertainment', 'Sports', 'Lifestyle'].map((item, i) => (
                <li key={item} className="py-2 flex items-center justify-between">
                  <span className="font-medium text-gray-800">{item}</span>
                  <span className="text-[11px] font-mono text-gray-400">Order #{i + 1}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="p-4 rounded-xl border border-gray-200 space-y-2.5">
            <h3 className="text-sm font-bold text-[#111827] flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#155EEF]" /> Footer Quick Links
            </h3>
            <ul className="divide-y divide-gray-100 text-sm">
              {['About Us', 'Contact Us', 'Advertise With Us', 'Privacy Policy', 'Terms & Conditions', 'Editorial Policy', 'Corrections Policy'].map((item, i) => (
                <li key={item} className="py-2 flex items-center justify-between">
                  <span className="font-medium text-gray-800">{item}</span>
                  <span className="text-[11px] font-mono text-gray-400">Active · #{i + 1}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  if (tab === 'users' || tab === 'roles') {
    return (
      <div className="space-y-5">
        <div>
          <h1 className="font-display font-bold text-2xl text-[#111827]">
            {tab === 'users' ? 'Users' : 'Roles & Permissions'}
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Dashboard &nbsp;&gt;&nbsp; {tab === 'users' ? 'Newsroom Staff' : 'Access Control Matrix'}
          </p>
        </div>
        {tab === 'users' ? (
          <div className="rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                  <th className="py-3 px-4">Name</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Bureau</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {NEWSROOM_USERS.map((u) => (
                  <tr key={u.email}>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-[#111827]">{u.name}</p>
                      <p className="text-xs text-gray-400">{u.email}</p>
                    </td>
                    <td className="py-3 px-4 text-xs font-medium text-gray-700">{u.role}</td>
                    <td className="py-3 px-4 text-xs text-gray-500">{u.bureau}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded text-xs font-semibold bg-emerald-50 text-emerald-700">Active</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { role: 'Super Administrator', perms: ['Full Article CRUD', 'Brand & Theme Settings', 'User & Role Management', 'Audit Logs & Exports'] },
              { role: 'Senior Editor', perms: ['Create & Publish Articles', 'Pin Top Stories', 'Moderate Comments', 'Manage Categories'] },
              { role: 'Correspondent', perms: ['Create Draft Articles', 'Upload Media Assets', 'Edit Own Drafts', 'Submit for Review'] },
            ].map((r) => (
              <div key={r.role} className="p-4 rounded-xl border border-gray-200 space-y-3">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#E30613]" />
                  <h3 className="text-sm font-bold text-[#111827]">{r.role}</h3>
                </div>
                <ul className="space-y-1.5 text-xs text-gray-600">
                  {r.perms.map((p) => (
                    <li key={p} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (tab === 'audit-logs') {
    return (
      <div className="space-y-5">
        <div>
          <h1 className="font-display font-bold text-2xl text-[#111827]">Audit Logs</h1>
          <p className="text-xs text-gray-500 mt-0.5">Dashboard &nbsp;&gt;&nbsp; Live Content & Brand Change History</p>
        </div>
        <div className="divide-y divide-gray-100 rounded-xl border border-gray-200 overflow-hidden">
          {auditLogs.map((log) => (
            <div key={log.id} className="px-4 py-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600 shrink-0">
                  <ClipboardList className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm text-[#111827]">
                    <span className="font-semibold">{log.action}</span> — {log.target}
                  </p>
                  <p className="text-xs text-gray-400">By {log.actor} · {log.timestamp}</p>
                </div>
              </div>
              <span className="text-[11px] font-mono uppercase px-2 py-0.5 rounded bg-gray-100 text-gray-600">
                {log.type}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 'settings' or 'theme-settings'
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl text-[#111827]">
          {tab === 'theme-settings' ? 'Theme Settings' : 'System Settings'}
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          Dashboard &nbsp;&gt;&nbsp; {tab === 'theme-settings' ? 'Appearance & Layout' : 'Workspace Preferences'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-xl border border-gray-200 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-[#111827]">
            <Palette className="w-4 h-4 text-[#E30613]" />
            <span>Editorial Display Preferences</span>
          </div>
          <label className="flex items-center justify-between gap-3 text-sm text-gray-700 cursor-pointer">
            <span>Show breaking ticker &amp; live date bar</span>
            <input
              type="checkbox"
              checked={brand.showTicker}
              onChange={(e) => onUpdateBrand({ ...brand, showTicker: e.target.checked })}
              className="w-4 h-4 accent-[#E30613]"
            />
          </label>
          <label className="flex items-center justify-between gap-3 text-sm text-gray-700 cursor-pointer">
            <span>Compact article card density</span>
            <input
              type="checkbox"
              checked={brand.compactCards}
              onChange={(e) => onUpdateBrand({ ...brand, compactCards: e.target.checked })}
              className="w-4 h-4 accent-[#E30613]"
            />
          </label>
        </div>

        <div className="p-5 rounded-xl border border-gray-200 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-[#111827]">
            <Sliders className="w-4 h-4 text-[#155EEF]" />
            <span>Demo Data &amp; Storage</span>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">
            Articles and Brand Settings are persisted locally in your browser so edits survive page reloads and sync immediately with the live storefront.
          </p>
          <button
            type="button"
            onClick={() => {
              onResetAllData();
              setResetDone(true);
              setTimeout(() => setResetDone(false), 2500);
            }}
            className="px-4 py-2 rounded-lg border border-red-200 bg-red-50 text-xs font-semibold text-[#E30613] hover:bg-red-100"
          >
            {resetDone ? 'Demo Data Restored!' : 'Reset Demo Articles & Brand Settings'}
          </button>
        </div>
      </div>
    </div>
  );
}
