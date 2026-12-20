'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  FileText,
  Folder,
  Star,
  Image as ImageIcon,
  MessageSquare,
  Mail,
  Inbox,
  Menu,
  Bell,
  ChevronDown,
  Upload,
  Plus,
  Search,
  Eye,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  LogOut,
  X,
  Check,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { MediaImage } from '@/components/MediaImage';

type TabKey =
  | 'articles'
  | 'top-stories'
  | 'categories'
  | 'media'
  | 'comments'
  | 'subscribers'
  | 'inquiries';

interface ApiArticle {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  content: string;
  category: string;
  authorId: string;
  featuredImage: string;
  thumbnail: string;
  publishedAt: string;
  featured: boolean;
  isTopStory?: boolean;
  status?: 'Published' | 'Draft';
}

interface ApiCategory {
  slug: string;
  name: string;
  shortName?: string;
  color: string;
  description: string;
}

interface ApiAuthor {
  id: string;
  name: string;
  role: string;
}

interface ApiMedia {
  id: string;
  name: string;
  url: string;
  category: string;
  dimensions: string;
}

interface ApiComment {
  id: string;
  articleTitle: string;
  author: string;
  content: string;
  date: string;
  status: 'Approved' | 'Pending';
}

interface ApiSubscriber {
  id: string;
  email: string;
  subscribedAt: string;
  status: 'Active' | 'Unsubscribed';
}

interface ApiInquiry {
  id: string;
  type: 'contact' | 'advertise';
  name: string;
  email: string;
  category: string;
  message: string;
  submittedAt: string;
}

interface BrandState {
  siteTitle: string;
  tagline: string;
  logoDataUrl: string | null;
  faviconDataUrl: string | null;
  primaryColor: string;
  secondaryColor: string;
}

interface CmsDashboardProps {
  authUser: { email: string; name: string; role: string };
  authToken: string;
  onSessionExpired: () => void;
  onSignOut: () => void;
}

const ITEMS_PER_PAGE = 8;
const SAFE_RASTER_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/avif']);

function badgeStyle(cat: string): string {
  const k = cat.toLowerCase();
  if (k.includes('politic')) return 'bg-[#EEF2FF] text-[#4F46E5] border-[#C7D2FE]';
  if (k.includes('business')) return 'bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]';
  if (k.includes('sport')) return 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]';
  if (k.includes('health')) return 'bg-[#FFF1F2] text-[#E11D48] border-[#FECDD3]';
  if (k.includes('tech')) return 'bg-[#F5F3FF] text-[#7C3AED] border-[#DDD6FE]';
  if (k.includes('world')) return 'bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]';
  if (k.includes('entertain')) return 'bg-[#FFF7ED] text-[#EA580C] border-[#FED7AA]';
  return 'bg-[#FEF2F2] text-[#DC2626] border-[#FECACA]';
}

function formatIsoDate(iso: string): { date: string; time: string } {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return { date: '—', time: '' };
  return {
    date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    time: d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
  };
}

export function CmsDashboard({
  authUser,
  authToken,
  onSessionExpired,
  onSignOut,
}: CmsDashboardProps) {
  const isDemo = authUser.role === 'Demo Preview';
  const [activeTab, setActiveTab] = useState<TabKey>('articles');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);

  const [loading, setLoading] = useState(true);
  const [articles, setArticles] = useState<ApiArticle[]>([]);
  const [categories, setCategories] = useState<ApiCategory[]>([]);
  const [authors, setAuthors] = useState<ApiAuthor[]>([]);
  const [media, setMedia] = useState<ApiMedia[]>([]);
  const [comments, setComments] = useState<ApiComment[]>([]);
  const [subscribers, setSubscribers] = useState<ApiSubscriber[]>([]);
  const [inquiries, setInquiries] = useState<ApiInquiry[]>([]);

  const [brand, setBrand] = useState<BrandState>({
    siteTitle: 'The-Wire-Desk',
    tagline: 'Real News. Clearer View.',
    logoDataUrl: null,
    faviconDataUrl: null,
    primaryColor: '#E30613',
    secondaryColor: '#111827',
  });
  const [savingBrand, setSavingBrand] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<ApiArticle | null>(null);
  const [previewArticle, setPreviewArticle] = useState<ApiArticle | null>(null);
  const [savingArticle, setSavingArticle] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Editor form fields
  const [formTitle, setFormTitle] = useState('');
  const [formExcerpt, setFormExcerpt] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formCategory, setFormCategory] = useState('politics');
  const [formAuthorId, setFormAuthorId] = useState('1');
  const [formStatus, setFormStatus] = useState<'Published' | 'Draft'>('Published');
  const [formThumb, setFormThumb] = useState('/images/generated/human-nigeria-reporter.jpg');
  const [formTopStory, setFormTopStory] = useState(false);

  const logoInputRef = useRef<HTMLInputElement>(null);
  const faviconInputRef = useRef<HTMLInputElement>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 3000);
  };

  const authFetch = useCallback(
    async (url: string, init: RequestInit = {}) => {
      const res = await fetch(url, {
        ...init,
        headers: {
          ...(init.headers || {}),
          Authorization: `Bearer ${authToken}`,
        },
        cache: 'no-store',
      });
      if (res.status === 401) {
        onSessionExpired();
        throw new Error('Session expired');
      }
      return res;
    },
    [authToken, onSessionExpired]
  );

  const loadAllData = useCallback(async () => {
    setLoading(true);
    try {
      const [contentRes, brandRes, commentsRes, subsRes, inqRes] = await Promise.all([
        authFetch('/api/cms/articles'),
        authFetch('/api/cms/brand'),
        authFetch('/api/customers/comments?scope=admin'),
        authFetch('/api/customers/subscribers'),
        authFetch('/api/customers/inquiries'),
      ]);

      const [contentData, brandData, commentsData, subsData, inqData] = await Promise.all([
        contentRes.json(),
        brandRes.json(),
        commentsRes.json(),
        subsRes.json(),
        inqRes.json(),
      ]);

      setArticles(contentData.articles || []);
      setCategories(contentData.categories || []);
      setAuthors(contentData.authors || []);
      setMedia(contentData.media || []);
      if (brandData.brand) setBrand(brandData.brand);
      setComments(commentsData.comments || []);
      setSubscribers(subsData.subscribers || []);
      setInquiries(inqData.inquiries || []);
    } catch {
      // session expired or network error handled above
    } finally {
      setLoading(false);
    }
  }, [authFetch]);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  const authorMap = useMemo(() => new Map(authors.map((a) => [a.id, a.name])), [authors]);
  const categoryMap = useMemo(
    () => new Map(categories.map((c) => [c.slug, c.shortName || c.name])),
    [categories]
  );

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((a) => {
      const status = a.status ?? 'Published';
      if (activeTab === 'top-stories' && !a.isTopStory && !a.featured) return false;
      if (categoryFilter !== 'all' && a.category !== categoryFilter) return false;
      if (statusFilter !== 'all' && status !== statusFilter) return false;
      if (q) {
        const authorName = (authorMap.get(a.authorId) || '').toLowerCase();
        if (
          !a.title.toLowerCase().includes(q) &&
          !a.category.toLowerCase().includes(q) &&
          !authorName.includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [articles, activeTab, categoryFilter, statusFilter, searchQuery, authorMap]);

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginated = filteredArticles.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, categoryFilter, statusFilter, activeTab]);

  const openNewModal = () => {
    setEditingArticle(null);
    setFormTitle('');
    setFormExcerpt('');
    setFormContent('');
    setFormCategory(categories[0]?.slug || 'politics');
    setFormAuthorId(authors[0]?.id || '1');
    setFormStatus('Published');
    setFormThumb(media[0]?.url || '/images/generated/human-nigeria-reporter.jpg');
    setFormTopStory(false);
    setEditorOpen(true);
  };

  const openEditModal = (art: ApiArticle) => {
    setEditingArticle(art);
    setFormTitle(art.title);
    setFormExcerpt(art.excerpt);
    setFormContent(art.content);
    setFormCategory(art.category);
    setFormAuthorId(art.authorId || '1');
    setFormStatus(art.status ?? 'Published');
    setFormThumb(art.thumbnail || art.featuredImage);
    setFormTopStory(Boolean(art.isTopStory));
    setEditorOpen(true);
  };

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) return;
    if (isDemo) {
      const nowIso = new Date().toISOString();
      if (editingArticle) {
        setArticles((prev) =>
          prev.map((a) =>
            a.id === editingArticle.id
              ? {
                  ...a,
                  title: formTitle.trim(),
                  excerpt: formExcerpt.trim() || a.excerpt,
                  content: formContent.trim() || a.content,
                  category: formCategory,
                  authorId: formAuthorId,
                  status: formStatus,
                  thumbnail: formThumb,
                  featuredImage: formThumb,
                  isTopStory: formTopStory,
                }
              : a
          )
        );
        notify('Preview updated locally (Demo Mode — live site unchanged)');
      } else {
        const previewArt: ApiArticle = {
          id: `demo-${Date.now()}`,
          slug: formTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'demo-article',
          title: formTitle.trim(),
          subtitle: formExcerpt.trim() || formTitle.trim(),
          excerpt: formExcerpt.trim() || formTitle.trim(),
          content: formContent.trim() || `<p>${formTitle.trim()}</p>`,
          category: formCategory,
          authorId: formAuthorId,
          featuredImage: formThumb,
          thumbnail: formThumb,
          publishedAt: nowIso,
          featured: formTopStory,
          isTopStory: formTopStory,
          status: formStatus,
        };
        setArticles((prev) => [previewArt, ...prev]);
        notify('Preview article added locally (Demo Mode — live site unchanged)');
      }
      setEditorOpen(false);
      return;
    }
    setSavingArticle(true);
    try {
      const payload = {
        ...(editingArticle ? { id: editingArticle.id } : {}),
        title: formTitle,
        excerpt: formExcerpt,
        content: formContent,
        category: formCategory,
        authorId: formAuthorId,
        status: formStatus,
        thumbnail: formThumb,
        isTopStory: formTopStory,
      };
      const res = await authFetch('/api/cms/articles', {
        method: editingArticle ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        notify(data.error || 'Could not save article');
        return;
      }
      if (editingArticle) {
        setArticles((prev) => prev.map((a) => (a.id === data.article.id ? data.article : a)));
        notify('Article updated and saved to data/content/articles.json');
      } else {
        setArticles((prev) => [data.article, ...prev]);
        notify('Article published and saved to data/content/articles.json');
      }
      setEditorOpen(false);
    } finally {
      setSavingArticle(false);
    }
  };

  const handleDeleteArticles = async (ids: string[]) => {
    if (ids.length === 0) return;
    if (isDemo) {
      const idSet = new Set(ids);
      setArticles((prev) => prev.filter((a) => !idSet.has(a.id)));
      setSelectedIds((prev) => prev.filter((id) => !idSet.has(id)));
      notify(`Removed ${ids.length} article${ids.length > 1 ? 's' : ''} in local preview (Demo Mode)`);
      return;
    }
    const res = await authFetch(`/api/cms/articles?ids=${encodeURIComponent(ids.join(','))}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      const idSet = new Set(ids);
      setArticles((prev) => prev.filter((a) => !idSet.has(a.id)));
      setSelectedIds((prev) => prev.filter((id) => !idSet.has(id)));
      notify(`Deleted ${ids.length} article${ids.length > 1 ? 's' : ''}`);
    }
  };

  const handleExportCsv = () => {
    const header = ['ID', 'Title', 'Category', 'Author', 'Status', 'Published At'];
    const rows = filteredArticles.map((a) => [
      a.id,
      `"${a.title.replace(/"/g, '""')}"`,
      categoryMap.get(a.category) || a.category,
      authorMap.get(a.authorId) || 'Admin',
      a.status ?? 'Published',
      a.publishedAt,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'the-wire-desk-articles.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleBrandImageUpload = (file: File | undefined, field: 'logoDataUrl' | 'faviconDataUrl') => {
    if (!file) return;
    if (!SAFE_RASTER_TYPES.has(file.type)) {
      notify('Only PNG, JPEG, WebP, GIF, or AVIF images are allowed.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      notify('Image must be 2 MB or smaller.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setBrand((prev) => ({ ...prev, [field]: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveBrand = async () => {
    if (isDemo) {
      notify('Brand preview updated locally (Demo Mode — live site unchanged)');
      return;
    }
    setSavingBrand(true);
    try {
      const res = await authFetch('/api/cms/brand', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(brand),
      });
      if (res.ok) {
        notify('Brand settings saved to data/info/site.json');
      } else {
        const d = await res.json().catch(() => ({}));
        notify(d.error || 'Could not save brand settings');
      }
    } finally {
      setSavingBrand(false);
    }
  };

  const toggleCommentStatus = async (c: ApiComment) => {
    const next = c.status === 'Approved' ? 'Pending' : 'Approved';
    if (isDemo) {
      setComments((prev) => prev.map((item) => (item.id === c.id ? { ...item, status: next } : item)));
      notify(`Preview comment marked ${next} (Demo Mode)`);
      return;
    }
    const res = await authFetch('/api/customers/comments', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: c.id, status: next }),
    });
    if (res.ok) {
      setComments((prev) => prev.map((item) => (item.id === c.id ? { ...item, status: next } : item)));
      notify(`Comment marked ${next}`);
    }
  };

  const deleteComment = async (id: string) => {
    if (isDemo) {
      setComments((prev) => prev.filter((c) => c.id !== id));
      notify('Preview comment removed locally (Demo Mode)');
      return;
    }
    const res = await authFetch(`/api/customers/comments?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setComments((prev) => prev.filter((c) => c.id !== id));
      notify('Comment deleted');
    }
  };

  const deleteSubscriber = async (id: string) => {
    if (isDemo) {
      setSubscribers((prev) => prev.filter((s) => s.id !== id));
      notify('Sample subscriber removed locally (Demo Mode)');
      return;
    }
    const res = await authFetch(`/api/customers/subscribers?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setSubscribers((prev) => prev.filter((s) => s.id !== id));
      notify('Subscriber removed');
    }
  };

  const navItems: { key: TabKey; label: string; icon: React.ComponentType<{ className?: string }>; count?: number }[] = [
    { key: 'articles', label: 'Articles', icon: FileText, count: articles.length },
    { key: 'top-stories', label: 'Top Stories', icon: Star },
    { key: 'categories', label: 'Categories', icon: Folder, count: categories.length },
    { key: 'media', label: 'Media Library', icon: ImageIcon, count: media.length },
    { key: 'comments', label: 'Comments', icon: MessageSquare, count: comments.length },
    { key: 'subscribers', label: 'Subscribers', icon: Mail, count: subscribers.length },
    { key: 'inquiries', label: 'Inquiries', icon: Inbox, count: inquiries.length },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex text-[#111827]">
      {/* LEFT DARK SIDEBAR */}
      {sidebarOpen && (
        <aside className="w-60 shrink-0 bg-[#111827] text-gray-300 flex flex-col justify-between border-r border-white/10">
          <div>
            <div className="h-16 px-4 flex items-center border-b border-white/10 bg-[#0B1120]">
              <BrandLogo variant="dark" compact />
            </div>

            <div className="p-3 space-y-1">
              <p className="px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-gray-500">
                Editorial Content
              </p>
              {navItems.slice(0, 4).map(({ key, label, icon: Icon, count }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveTab(key)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === key
                      ? 'bg-[#E30613] text-white shadow-sm'
                      : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{label}</span>
                  </span>
                  {typeof count === 'number' && (
                    <span className="text-[11px] opacity-80 tabular-nums">{count}</span>
                  )}
                </button>
              ))}

              <p className="px-3 pt-4 pb-1 text-[10px] font-bold uppercase tracking-wider text-gray-500">
                Customer Data (Isolated)
              </p>
              {navItems.slice(4).map(({ key, label, icon: Icon, count }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveTab(key)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === key
                      ? 'bg-[#E30613] text-white shadow-sm'
                      : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{label}</span>
                  </span>
                  {typeof count === 'number' && (
                    <span className="text-[11px] opacity-80 tabular-nums">{count}</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 border-t border-white/10 text-[11px] text-gray-400">
            <p className="font-semibold text-white/90">Private Editorial Portal</p>
            <p className="mt-0.5 text-gray-500">Hidden from public navigation &amp; search engines.</p>
          </div>
        </aside>
      )}

      {/* MAIN COLUMN */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* TOP BAR */}
        <header className="h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen((v) => !v)}
              className="p-2 rounded-lg text-gray-600 hover:bg-gray-100"
              aria-label="Toggle sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-xs font-semibold text-gray-500 hidden sm:inline">
              Private CMS · Separated Data Architecture
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={loadAllData}
              className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-800"
              title="Refresh data"
              aria-label="Refresh data"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>

            <div className="relative p-2 text-gray-600">
              <Bell className="w-5 h-5" />
              {inquiries.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#E30613] text-white text-[10px] font-bold flex items-center justify-center">
                  {inquiries.length}
                </span>
              )}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((v) => !v)}
                className="flex items-center gap-2.5 pl-2 pr-2.5 py-1.5 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-[#111827] text-white font-bold text-xs flex items-center justify-center">
                  {authUser.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="text-left hidden sm:block leading-tight">
                  <p className="text-xs font-bold text-[#111827]">{authUser.name}</p>
                  <p className="text-[11px] text-gray-500">{authUser.role}</p>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-1.5 w-52 bg-white rounded-xl shadow-lg border border-gray-200 py-1.5 z-50">
                  <div className="px-3.5 py-2 border-b border-gray-100">
                    <p className="text-xs font-bold text-[#111827] truncate">{authUser.name}</p>
                    <p className="text-[11px] text-gray-500 truncate">{authUser.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={onSignOut}
                    className="w-full px-3.5 py-2 text-left text-xs font-semibold text-[#DC2626] hover:bg-red-50 flex items-center gap-2"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {isDemo && (
          <div className="bg-amber-50 border-b border-amber-200 px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs text-amber-950">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center px-2 py-0.5 rounded font-bold bg-amber-200/80 text-amber-950 uppercase tracking-wide text-[10px]">
                Demo Preview
              </span>
              <span>
                You are previewing the admin workspace in sandbox mode. Try editing articles or brand settings—changes stay local and will not alter live site data or expose private customer records.
              </span>
            </div>
            <button
              type="button"
              onClick={onSignOut}
              className="px-3 py-1 rounded-md bg-[#111827] hover:bg-black text-white font-semibold text-xs shrink-0 transition-colors"
            >
              Sign In as Admin
            </button>
          </div>
        )}

        {/* WORKSPACE + RIGHT BRAND SETTINGS PANEL */}
        <div className="flex-1 p-4 sm:p-6 grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* LEFT / CENTER MAIN CONTENT (9 cols) */}
          <div className="xl:col-span-9 bg-white rounded-2xl border border-gray-200/90 shadow-sm overflow-hidden">
            {loading ? (
              <div className="py-20 flex flex-col items-center justify-center text-gray-500 gap-2">
                <Loader2 className="w-6 h-6 animate-spin text-[#E30613]" />
                <p className="text-xs font-medium">Loading separated content &amp; customer records…</p>
              </div>
            ) : activeTab === 'articles' || activeTab === 'top-stories' ? (
              <div className="p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                  <div>
                    <h1 className="font-display font-extrabold text-2xl text-[#111827]">
                      {activeTab === 'top-stories' ? 'Top Stories' : 'Articles'}
                    </h1>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Backed by <code className="font-mono">data/content/articles.json</code>
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    {selectedIds.length > 0 && (
                      <button
                        type="button"
                        onClick={() => handleDeleteArticles(selectedIds)}
                        className="px-3.5 py-2 rounded-lg border border-red-200 bg-red-50 text-[#DC2626] text-xs font-semibold hover:bg-red-100"
                      >
                        Delete ({selectedIds.length})
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleExportCsv}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-xs font-semibold text-gray-700"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Export</span>
                    </button>
                    <button
                      type="button"
                      onClick={openNewModal}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#E30613] hover:bg-[#B70C10] text-white text-xs font-bold shadow-sm"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add New Article</span>
                    </button>
                  </div>
                </div>

                {/* Search & Filters */}
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <div className="relative flex-1 min-w-[200px]">
                    <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search articles..."
                      className="w-full pl-9 pr-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#E30613]/20 focus:border-[#E30613]"
                    />
                  </div>
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="px-3 py-2 rounded-lg border border-gray-200 bg-white text-xs font-medium text-gray-700"
                  >
                    <option value="all">All Categories</option>
                    {categories.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-2 rounded-lg border border-gray-200 bg-white text-xs font-medium text-gray-700"
                  >
                    <option value="all">All Status</option>
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>

                {/* Table */}
                <div className="overflow-x-auto border border-gray-200 rounded-xl">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#F9FAFB] border-b border-gray-200 text-[11px] font-bold uppercase tracking-wider text-gray-500">
                        <th className="py-3 pl-4 pr-2 w-8">
                          <input
                            type="checkbox"
                            checked={
                              paginated.length > 0 &&
                              paginated.every((a) => selectedIds.includes(a.id))
                            }
                            onChange={(e) =>
                              setSelectedIds(
                                e.target.checked ? paginated.map((a) => a.id) : []
                              )
                            }
                            aria-label="Select page articles"
                          />
                        </th>
                        <th className="py-3 px-3">Title</th>
                        <th className="py-3 px-3">Category</th>
                        <th className="py-3 px-3">Author</th>
                        <th className="py-3 px-3">Status</th>
                        <th className="py-3 px-3">Published At</th>
                        <th className="py-3 pl-3 pr-4 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {paginated.map((art) => {
                        const status = art.status ?? 'Published';
                        const catLabel = categoryMap.get(art.category) || art.category;
                        const authorName = authorMap.get(art.authorId) || 'Admin';
                        const dt = formatIsoDate(art.publishedAt);
                        return (
                          <tr key={art.id} className="hover:bg-gray-50/70">
                            <td className="py-3 pl-4 pr-2">
                              <input
                                type="checkbox"
                                checked={selectedIds.includes(art.id)}
                                onChange={(e) =>
                                  setSelectedIds((prev) =>
                                    e.target.checked
                                      ? [...prev, art.id]
                                      : prev.filter((id) => id !== art.id)
                                  )
                                }
                                aria-label={`Select ${art.title}`}
                              />
                            </td>
                            <td className="py-3 px-3">
                              <div className="flex items-center gap-3">
                                <div className="w-16 h-11 rounded-md overflow-hidden bg-gray-100 shrink-0 border border-gray-200">
                                  <MediaImage
                                    src={art.thumbnail || art.featuredImage}
                                    alt={art.title}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <button
                                  type="button"
                                  onClick={() => setPreviewArticle(art)}
                                  className="text-left font-bold text-[13px] leading-snug text-[#111827] hover:text-[#E30613] line-clamp-2 max-w-[230px]"
                                >
                                  {art.title}
                                </button>
                              </div>
                            </td>
                            <td className="py-3 px-3 whitespace-nowrap">
                              <span
                                className={`inline-flex px-2.5 py-0.5 rounded-md text-[11px] font-semibold border ${badgeStyle(
                                  catLabel
                                )}`}
                              >
                                {catLabel}
                              </span>
                            </td>
                            <td className="py-3 px-3 text-xs text-gray-600 whitespace-nowrap">
                              {authorName}
                            </td>
                            <td className="py-3 px-3 whitespace-nowrap">
                              <span
                                className={`inline-flex px-2.5 py-0.5 rounded-md text-[11px] font-semibold border ${
                                  status === 'Published'
                                    ? 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]'
                                    : 'bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]'
                                }`}
                              >
                                {status}
                              </span>
                            </td>
                            <td className="py-3 px-3 whitespace-nowrap text-xs text-gray-600">
                              <p className="font-medium text-gray-700">{dt.date}</p>
                              <p className="text-[11px] text-gray-400">{dt.time}</p>
                            </td>
                            <td className="py-3 pl-3 pr-4 whitespace-nowrap">
                              <div className="flex items-center justify-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => setPreviewArticle(art)}
                                  className="p-1.5 rounded-md border border-gray-200 text-gray-600 hover:bg-gray-100"
                                  aria-label={`Preview ${art.title}`}
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => openEditModal(art)}
                                  className="p-1.5 rounded-md border border-blue-200 text-blue-600 hover:bg-blue-50"
                                  aria-label={`Edit ${art.title}`}
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteArticles([art.id])}
                                  className="p-1.5 rounded-md border border-red-200 text-[#DC2626] hover:bg-red-50"
                                  aria-label={`Delete ${art.title}`}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
                  <span>
                    Showing {filteredArticles.length === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1} to{' '}
                    {Math.min(safePage * ITEMS_PER_PAGE, filteredArticles.length)} of{' '}
                    {filteredArticles.length} articles
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center disabled:opacity-40"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setCurrentPage(n)}
                        className={`w-8 h-8 rounded-lg border text-xs font-semibold ${
                          n === safePage
                            ? 'bg-[#E30613] text-white border-[#E30613]'
                            : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center disabled:opacity-40"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ) : activeTab === 'categories' ? (
              <div className="p-6">
                <h1 className="font-display font-extrabold text-2xl mb-4">Categories</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {categories.map((c) => (
                    <div key={c.slug} className="p-4 rounded-xl border border-gray-200 flex items-start gap-3">
                      <span className="w-3.5 h-3.5 rounded-full mt-1 shrink-0" style={{ backgroundColor: c.color }} />
                      <div>
                        <p className="font-bold text-sm">{c.name}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{c.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : activeTab === 'media' ? (
              <div className="p-6">
                <h1 className="font-display font-extrabold text-2xl mb-4">Media Library</h1>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {media.map((m) => (
                    <div key={m.id} className="rounded-xl border border-gray-200 overflow-hidden bg-white">
                      <div className="aspect-[16/10] bg-gray-100">
                        <MediaImage src={m.url} alt={m.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-2.5">
                        <p className="text-xs font-semibold truncate">{m.name}</p>
                        <p className="text-[11px] text-gray-500">{m.category}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : activeTab === 'comments' ? (
              <div className="p-6">
                <h1 className="font-display font-extrabold text-2xl mb-1">Reader Comments</h1>
                <p className="text-xs text-gray-500 mb-5">
                  Loaded from isolated server store (<code className="font-mono">data/customers/runtime/comments.json</code>).
                </p>
                <div className="space-y-3">
                  {comments.map((c) => (
                    <div key={c.id} className="p-4 rounded-xl border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-bold text-[#111827]">
                          {c.author} <span className="font-normal text-gray-400">on {c.articleTitle}</span>
                        </p>
                        <p className="text-sm text-gray-700 mt-1">{c.content}</p>
                        <p className="text-[11px] text-gray-400 mt-1">{c.date}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => toggleCommentStatus(c)}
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
                          onClick={() => deleteComment(c.id)}
                          className="p-1.5 rounded-lg border border-red-200 text-[#DC2626] hover:bg-red-50"
                          aria-label="Delete comment"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : activeTab === 'subscribers' ? (
              <div className="p-6">
                <h1 className="font-display font-extrabold text-2xl mb-1">Newsletter Subscribers</h1>
                <p className="text-xs text-gray-500 mb-5">
                  Protected customer records (<code className="font-mono">data/customers/runtime/subscribers.json</code>).
                </p>
                <div className="divide-y divide-gray-100 border border-gray-200 rounded-xl">
                  {subscribers.map((s) => (
                    <div key={s.id} className="p-3.5 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-[#111827]">{s.email}</p>
                        <p className="text-xs text-gray-500">Subscribed {s.subscribedAt}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteSubscriber(s.id)}
                        className="p-1.5 rounded-lg border border-red-200 text-[#DC2626] hover:bg-red-50"
                        aria-label={`Remove ${s.email}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="p-6">
                <h1 className="font-display font-extrabold text-2xl mb-1">Contact &amp; Advertising Inquiries</h1>
                <p className="text-xs text-gray-500 mb-5">
                  Reader tips and media kit requests (<code className="font-mono">data/customers/runtime/inquiries.json</code>).
                </p>
                {inquiries.length === 0 ? (
                  <p className="text-sm text-gray-500 py-8 text-center">No inquiries submitted yet.</p>
                ) : (
                  <div className="space-y-3">
                    {inquiries.map((inq) => (
                      <div key={inq.id} className="p-4 rounded-xl border border-gray-200">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                          <span className="text-sm font-bold text-[#111827]">{inq.name} ({inq.email})</span>
                          <span className="px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[11px] font-semibold">
                            {inq.type === 'advertise' ? 'Advertising' : 'Contact'} · {inq.category}
                          </span>
                        </div>
                        <p className="text-sm text-gray-700">{inq.message || 'No additional notes.'}</p>
                        <p className="text-[11px] text-gray-400 mt-1">{inq.submittedAt}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* RIGHT BRAND SETTINGS PANEL (3 cols) */}
          <aside className="xl:col-span-3 bg-white rounded-2xl border border-gray-200/90 shadow-sm p-5 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-extrabold text-lg text-[#111827]">Brand Settings</h2>
              <Link
                href="/"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50"
              >
                <span>View Site</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>

            {/* Logo */}
            <div className="space-y-2.5 pb-4 border-b border-gray-100">
              <p className="text-xs font-bold text-gray-700">Logo</p>
              <div className="p-3 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center">
                {brand.logoDataUrl ? (
                  <img src={brand.logoDataUrl} alt={brand.siteTitle} className="h-10 object-contain" />
                ) : (
                  <BrandLogo variant="light" compact />
                )}
              </div>
              <input
                ref={logoInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
                className="hidden"
                onChange={(e) => handleBrandImageUpload(e.target.files?.[0], 'logoDataUrl')}
              />
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => logoInputRef.current?.click()}
                  className="py-1.5 px-2.5 rounded-lg border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50"
                >
                  Change Logo
                </button>
                <button
                  type="button"
                  onClick={() => setBrand((b) => ({ ...b, logoDataUrl: null }))}
                  className="py-1.5 px-2.5 rounded-lg border border-red-200 text-xs font-semibold text-[#DC2626] hover:bg-red-50"
                >
                  Remove
                </button>
              </div>
            </div>

            {/* Site Identity */}
            <div className="space-y-3 pb-4 border-b border-gray-100">
              <p className="text-xs font-bold text-gray-700">Site Identity</p>
              <div>
                <label className="block text-[11px] font-semibold text-gray-500 mb-1">Site Title</label>
                <input
                  type="text"
                  value={brand.siteTitle}
                  onChange={(e) => setBrand((b) => ({ ...b, siteTitle: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs font-medium"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-gray-500 mb-1">Tagline</label>
                <input
                  type="text"
                  value={brand.tagline}
                  onChange={(e) => setBrand((b) => ({ ...b, tagline: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs font-medium"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-gray-500 mb-1.5">Favicon</label>
                <input
                  ref={faviconInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
                  className="hidden"
                  onChange={(e) => handleBrandImageUpload(e.target.files?.[0], 'faviconDataUrl')}
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => faviconInputRef.current?.click()}
                    className="px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-semibold hover:bg-gray-50"
                  >
                    Change
                  </button>
                  <button
                    type="button"
                    onClick={() => setBrand((b) => ({ ...b, faviconDataUrl: null }))}
                    className="px-3 py-1.5 rounded-lg border border-red-200 text-xs font-semibold text-[#DC2626] hover:bg-red-50"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>

            {/* Primary Colors */}
            <div className="space-y-3">
              <p className="text-xs font-bold text-gray-700">Primary Colors</p>
              <div>
                <label className="block text-[11px] font-semibold text-gray-500 mb-1">Primary Color</label>
                <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-gray-200">
                  <input
                    type="color"
                    value={brand.primaryColor}
                    onChange={(e) => setBrand((b) => ({ ...b, primaryColor: e.target.value }))}
                    className="w-6 h-6 rounded border-0 cursor-pointer"
                  />
                  <span className="text-xs font-mono text-gray-700">{brand.primaryColor}</span>
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-gray-500 mb-1">Secondary Color</label>
                <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-gray-200">
                  <input
                    type="color"
                    value={brand.secondaryColor}
                    onChange={(e) => setBrand((b) => ({ ...b, secondaryColor: e.target.value }))}
                    className="w-6 h-6 rounded border-0 cursor-pointer"
                  />
                  <span className="text-xs font-mono text-gray-700">{brand.secondaryColor}</span>
                </div>
              </div>

              <button
                type="button"
                disabled={savingBrand}
                onClick={handleSaveBrand}
                className="w-full py-2.5 rounded-lg bg-[#E30613] hover:bg-[#B70C10] text-white font-bold text-xs shadow-sm disabled:opacity-60"
              >
                {savingBrand ? 'Saving…' : 'Save Changes'}
              </button>
            </div>
          </aside>
        </div>
      </div>

      {/* ARTICLE CREATE / EDIT MODAL */}
      {editorOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-extrabold text-xl">
                {editingArticle ? 'Edit Article' : 'Add New Article'}
              </h2>
              <button type="button" onClick={() => setEditorOpen(false)} className="p-1.5 rounded-lg hover:bg-gray-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveArticle} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Headline</label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Enter article headline"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Category</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm bg-white"
                  >
                    {categories.map((c) => (
                      <option key={c.slug} value={c.slug}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Author</label>
                  <select
                    value={formAuthorId}
                    onChange={(e) => setFormAuthorId(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm bg-white"
                  >
                    {authors.map((a) => (
                      <option key={a.id} value={a.id}>{a.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Status</label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value === 'Draft' ? 'Draft' : 'Published')}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm bg-white"
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Featured Image</label>
                <select
                  value={formThumb}
                  onChange={(e) => setFormThumb(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm bg-white"
                >
                  {media.map((m) => (
                    <option key={m.id} value={m.url}>
                      {m.name} ({m.category})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Summary / Excerpt</label>
                <input
                  type="text"
                  value={formExcerpt}
                  onChange={(e) => setFormExcerpt(e.target.value)}
                  placeholder="Short editorial summary"
                  className="w-full px-3.5 py-2 rounded-lg border border-gray-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Article Body</label>
                <textarea
                  rows={6}
                  value={formContent}
                  onChange={(e) => setFormContent(e.target.value)}
                  placeholder="Write article content..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-semibold text-gray-700">
                <input
                  type="checkbox"
                  checked={formTopStory}
                  onChange={(e) => setFormTopStory(e.target.checked)}
                />
                <span>Feature in Top Stories</span>
              </label>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  className="px-4 py-2 rounded-lg border border-gray-200 text-xs font-semibold text-gray-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingArticle}
                  className="px-5 py-2 rounded-lg bg-[#E30613] hover:bg-[#B70C10] text-white text-xs font-bold disabled:opacity-60"
                >
                  {savingArticle ? 'Saving…' : editingArticle ? 'Save Changes' : 'Publish Article'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PREVIEW MODAL */}
      {previewArticle && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-full max-w-xl max-h-[85vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#E30613]">
                {categoryMap.get(previewArticle.category) || previewArticle.category}
              </span>
              <button type="button" onClick={() => setPreviewArticle(null)} className="p-1.5 rounded-lg hover:bg-gray-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <h2 className="font-display font-extrabold text-2xl text-[#111827] mb-3">
              {previewArticle.title}
            </h2>
            <div className="aspect-[16/9] rounded-xl overflow-hidden bg-gray-100 mb-4">
              <MediaImage
                src={previewArticle.featuredImage}
                alt={previewArticle.title}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-sm text-gray-700 leading-relaxed mb-4">{previewArticle.excerpt}</p>
            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <Link
                href={`/post/${previewArticle.slug}`}
                className="text-xs font-bold text-[#E30613] hover:underline inline-flex items-center gap-1"
              >
                <span>Open Public Article</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => {
                  const target = previewArticle;
                  setPreviewArticle(null);
                  openEditModal(target);
                }}
                className="px-4 py-1.5 rounded-lg bg-[#111827] text-white text-xs font-semibold"
              >
                Edit Article
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#111827] text-white px-4 py-2.5 rounded-xl shadow-lg text-xs font-semibold flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
