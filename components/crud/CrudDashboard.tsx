'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Home,
  FileText,
  Folder,
  Star,
  Image as ImageIcon,
  File,
  MessageSquare,
  Mail,
  List,
  Users,
  UserCheck,
  Settings,
  ClipboardList,
  Palette,
  Menu,
  Bell,
  ChevronDown,
  Upload,
  Plus,
  Search,
  Filter,
  Eye,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ChevronRight as BreadcrumbSep,
  X,
  Check,
  ExternalLink,
  LogOut,
} from 'lucide-react';
import {
  AUDIT_STORAGE_KEY,
  BrandSettings,
  CATEGORIES_STORAGE_KEY,
  CmsArticle,
  CmsAuditLog,
  CmsCategory,
  CmsComment,
  CmsSubscriber,
  COMMENTS_STORAGE_KEY,
  INITIAL_AUDIT_LOGS,
  INITIAL_CMS_ARTICLES,
  INITIAL_CMS_CATEGORIES,
  INITIAL_COMMENTS,
  INITIAL_SUBSCRIBERS,
  loadStoredArticles,
  saveStoredArticles,
  SUBSCRIBERS_STORAGE_KEY,
} from '@/lib/cms-store';
import { useBrandSettings } from '@/components/BrandProvider';
import { BrandLogo } from '@/components/BrandLogo';
import { MediaImage } from '@/components/MediaImage';
import { BrandSettingsPanel } from '@/components/crud/BrandSettingsPanel';
import { ArticleEditorModal, ArticlePreviewModal } from '@/components/crud/ArticleEditorModal';
import { SecondaryViews, SidebarTab } from '@/components/crud/SecondaryViews';

const ITEMS_PER_PAGE = 8;

function getCategoryBadgeStyle(category: string): string {
  const key = category.toLowerCase();
  if (key.includes('top')) return 'bg-[#FEF2F2] text-[#DC2626] border-[#FECACA]';
  if (key.includes('politic')) return 'bg-[#EEF2FF] text-[#4F46E5] border-[#C7D2FE]';
  if (key.includes('business')) return 'bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]';
  if (key.includes('sport')) return 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]';
  if (key.includes('health')) return 'bg-[#FFF1F2] text-[#E11D48] border-[#FECDD3]';
  if (key.includes('tech')) return 'bg-[#F5F3FF] text-[#7C3AED] border-[#DDD6FE]';
  if (key.includes('world')) return 'bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]';
  if (key.includes('entertain')) return 'bg-[#FFF7ED] text-[#EA580C] border-[#FED7AA]';
  return 'bg-gray-100 text-gray-700 border-gray-200';
}

interface CrudDashboardProps {
  authUser?: {
    email: string;
    name: string;
    role: string;
  };
  authToken?: string;
  verifySession?: () => Promise<boolean>;
  onSignOut?: () => void;
}

export function CrudDashboard({ authUser, authToken, verifySession, onSignOut }: CrudDashboardProps = {}) {
  const { brand, updateBrand, resetBrand } = useBrandSettings();

  const [activeTab, setActiveTab] = useState<SidebarTab>('articles');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [articles, setArticles] = useState<CmsArticle[]>(INITIAL_CMS_ARTICLES);
  const [categories, setCategories] = useState<CmsCategory[]>(INITIAL_CMS_CATEGORIES);
  const [auditLogs, setAuditLogs] = useState<CmsAuditLog[]>(INITIAL_AUDIT_LOGS);
  const [comments, setComments] = useState<CmsComment[]>(INITIAL_COMMENTS);
  const [subscribers, setSubscribers] = useState<CmsSubscriber[]>(INITIAL_SUBSCRIBERS);

  // Filters & Pagination
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [showAdvancedFilter, setShowAdvancedFilter] = useState(false);
  const [onlyTopStories, setOnlyTopStories] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Modals & Popovers
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<CmsArticle | null>(null);
  const [previewArticle, setPreviewArticle] = useState<CmsArticle | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<CmsArticle | null>(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Hydrate persisted CMS content state and load isolated customer data from server APIs
  useEffect(() => {
    setArticles(loadStoredArticles());
    try {
      const storedCats = localStorage.getItem(CATEGORIES_STORAGE_KEY);
      if (storedCats) setCategories(JSON.parse(storedCats));
      const storedLogs = localStorage.getItem(AUDIT_STORAGE_KEY);
      if (storedLogs) setAuditLogs(JSON.parse(storedLogs));
    } catch {
      // keep defaults
    }

    if (!authToken) return;
    let active = true;
    const headers = { Authorization: `Bearer ${authToken}` };
    Promise.all([
      fetch('/api/customers/comments?scope=admin', { headers, cache: 'no-store' }).then((r) =>
        r.ok ? r.json() : null
      ),
      fetch('/api/customers/subscribers', { headers, cache: 'no-store' }).then((r) =>
        r.ok ? r.json() : null
      ),
    ])
      .then(([commentsData, subsData]) => {
        if (!active) return;
        if (commentsData?.comments) setComments(commentsData.comments);
        if (subsData?.subscribers) setSubscribers(subsData.subscribers);
      })
      .catch(() => {
        // retain initial fallback if unreachable
      });

    return () => {
      active = false;
    };
  }, [authToken]);

  const pushToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage((cur) => (cur === msg ? null : cur)), 2800);
  };

  const appendAudit = (action: string, target: string, type: CmsAuditLog['type']) => {
    const now = new Date();
    const timestamp = `${now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} · ${now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}`;
    const entry: CmsAuditLog = {
      id: `log-${Date.now()}`,
      action,
      target,
      actor: 'Admin',
      timestamp,
      type,
    };
    setAuditLogs((prev) => {
      const next = [entry, ...prev].slice(0, 40);
      try {
        localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore quota
      }
      return next;
    });
  };

  // Filtered articles
  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((art) => {
      if (q && !art.title.toLowerCase().includes(q) && !art.author.toLowerCase().includes(q) && !art.category.toLowerCase().includes(q)) {
        return false;
      }
      if (categoryFilter !== 'All Categories' && art.category.toLowerCase() !== categoryFilter.toLowerCase()) {
        return false;
      }
      if (statusFilter !== 'All Status' && art.status !== statusFilter) {
        return false;
      }
      if (onlyTopStories && !art.topStory && art.category !== 'Top Stories') {
        return false;
      }
      return true;
    });
  }, [articles, searchQuery, categoryFilter, statusFilter, onlyTopStories]);

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedArticles = filteredArticles.slice(startIdx, startIdx + ITEMS_PER_PAGE);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, categoryFilter, statusFilter, onlyTopStories]);

  // CRUD handlers (verify server session before privileged mutations)
  const ensureAuthorized = async (): Promise<boolean> => {
    if (!verifySession) return true;
    const valid = await verifySession();
    if (!valid) {
      pushToast('Session expired — please sign in again');
    }
    return valid;
  };

  const handleSaveArticle = async (article: CmsArticle, isNew: boolean) => {
    if (!(await ensureAuthorized())) return;
    setArticles((prev) => {
      const next = isNew
        ? [article, ...prev]
        : prev.map((a) => (a.id === article.id ? article : a));
      saveStoredArticles(next);
      return next;
    });
    appendAudit(isNew ? 'Created article' : 'Updated article', article.title, isNew ? 'create' : 'update');
    pushToast(isNew ? 'Article created successfully' : 'Article updated successfully');
  };

  const handleDeleteArticle = async (article: CmsArticle) => {
    if (!(await ensureAuthorized())) return;
    setArticles((prev) => {
      const next = prev.filter((a) => a.id !== article.id);
      saveStoredArticles(next);
      return next;
    });
    setSelectedIds((prev) => prev.filter((id) => id !== article.id));
    setDeleteTarget(null);
    appendAudit('Deleted article', article.title, 'delete');
    pushToast('Article deleted');
  };

  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) return;
    if (!(await ensureAuthorized())) return;
    const count = selectedIds.length;
    setArticles((prev) => {
      const next = prev.filter((a) => !selectedIds.includes(a.id));
      saveStoredArticles(next);
      return next;
    });
    setSelectedIds([]);
    appendAudit('Bulk deleted articles', `${count} selected items`, 'delete');
    pushToast(`Deleted ${count} article${count > 1 ? 's' : ''}`);
  };

  const handleExportCsv = () => {
    const header = ['ID', 'Title', 'Category', 'Author', 'Status', 'Published At'];
    const rows = filteredArticles.map((a) => [
      a.id,
      `"${a.title.replace(/"/g, '""')}"`,
      a.category,
      a.author,
      a.status,
      a.publishedDate === '—' ? 'Draft' : `${a.publishedDate} ${a.publishedTime}`,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'the-wire-desk-articles.csv';
    link.click();
    URL.revokeObjectURL(url);
    pushToast(`Exported ${filteredArticles.length} articles to CSV`);
  };

  const handleSaveBrand = async (next: BrandSettings) => {
    if (!(await ensureAuthorized())) return;
    updateBrand(next);
    appendAudit('Updated Brand Settings', `${next.siteTitle} (${next.primaryColor})`, 'brand');
    pushToast('Brand Settings saved & applied live');
  };

  const toggleSelectAllOnPage = () => {
    const pageIds = paginatedArticles.map((a) => a.id);
    const allSelected = pageIds.length > 0 && pageIds.every((id) => selectedIds.includes(id));
    if (allSelected) {
      setSelectedIds((prev) => prev.filter((id) => !pageIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...pageIds])));
    }
  };

  const toggleSelectRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const allOnPageSelected =
    paginatedArticles.length > 0 &&
    paginatedArticles.every((a) => selectedIds.includes(a.id));

  const sidebarGroups: {
    heading?: string;
    items: { id: SidebarTab; label: string; icon: React.ComponentType<{ className?: string }> }[];
  }[] = [
    {
      items: [{ id: 'dashboard', label: 'Dashboard', icon: Home }],
    },
    {
      heading: 'CONTENT MANAGEMENT',
      items: [
        { id: 'articles', label: 'Articles', icon: FileText },
        { id: 'categories', label: 'Categories', icon: Folder },
        { id: 'top-stories', label: 'Top Stories', icon: Star },
        { id: 'media', label: 'Media Library', icon: ImageIcon },
        { id: 'pages', label: 'Pages', icon: File },
        { id: 'comments', label: 'Comments', icon: MessageSquare },
        { id: 'newsletter', label: 'Newsletter', icon: Mail },
        { id: 'menus', label: 'Menus', icon: List },
      ],
    },
    {
      heading: 'SYSTEM',
      items: [
        { id: 'users', label: 'Users', icon: Users },
        { id: 'roles', label: 'Roles & Permissions', icon: UserCheck },
        { id: 'settings', label: 'Settings', icon: Settings },
        { id: 'audit-logs', label: 'Audit Logs', icon: ClipboardList },
      ],
    },
    {
      heading: 'BRAND & APPEARANCE',
      items: [
        { id: 'brand-settings', label: 'Brand Settings', icon: Settings },
        { id: 'theme-settings', label: 'Theme Settings', icon: Palette },
      ],
    },
  ];

  const renderSidebarNav = (isMobile = false) => (
    <div className="flex flex-col h-full">
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5" aria-label="CMS Sidebar Navigation">
        {sidebarGroups.map((group, gIdx) => (
          <div key={gIdx}>
            {group.heading && (
              <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400/80">
                {group.heading}
              </p>
            )}
            <ul className="space-y-0.5">
              {group.items.map(({ id, label, icon: Icon }) => {
                const isActive = activeTab === id;
                return (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab(id);
                        if (isMobile) setMobileSidebarOpen(false);
                      }}
                      style={isActive ? { backgroundColor: brand.primaryColor } : undefined}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13.5px] font-medium transition-all ${
                        isActive
                          ? 'text-white shadow-sm font-semibold'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <Icon className={`w-[17px] h-[17px] shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                      <span className="truncate">{label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom dark logo matching reference */}
      <div className="px-4 py-5 border-t border-white/10 bg-[#0B101D]/60">
        <div className="scale-[0.86] origin-left">
          <BrandLogo variant="dark" compact />
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F9] text-[#111827]">
      {/* TOP BAR (White full-width header matching reference) */}
      <header className="sticky top-0 z-30 h-16 bg-white border-b border-gray-200/90 flex items-center justify-between px-4 lg:px-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
        <div className="flex items-center gap-3">
          {/* Logo area aligned with sidebar width */}
          <div className="flex items-center lg:w-[224px] shrink-0">
            <div className="scale-[0.88] origin-left">
              <BrandLogo variant="light" compact />
            </div>
          </div>

          {/* Sidebar Toggle Hamburger */}
          <button
            type="button"
            onClick={() => {
              if (window.innerWidth < 1024) {
                setMobileSidebarOpen((v) => !v);
              } else {
                setSidebarOpen((v) => !v);
              }
            }}
            className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-[#111827] transition-colors"
            aria-label="Toggle navigation sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>

        {/* Right Utility Icons: Notification Bell + Admin Profile */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Notifications */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setNotificationsOpen((v) => !v);
                setProfileMenuOpen(false);
              }}
              className="relative p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span
                style={{ backgroundColor: brand.primaryColor }}
                className="absolute top-1 right-1 w-4 h-4 rounded-full text-[10px] font-bold text-white flex items-center justify-center ring-2 ring-white"
              >
                3
              </span>
            </button>

            {notificationsOpen && (
              <div className="absolute right-0 top-full mt-2 w-72 bg-white rounded-xl border border-gray-200 shadow-xl py-2 z-40">
                <div className="px-3.5 py-2 border-b border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#111827]">Newsroom Alerts</span>
                  <span className="text-[10px] font-semibold text-[#E30613]">3 Unread</span>
                </div>
                <div className="divide-y divide-gray-100">
                  {auditLogs.slice(0, 3).map((item) => (
                    <div key={item.id} className="px-3.5 py-2.5 hover:bg-gray-50">
                      <p className="text-xs font-medium text-[#111827]">{item.action}: {item.target}</p>
                      <p className="text-[11px] text-gray-400 mt-0.5">{item.timestamp}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Admin Profile */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setProfileMenuOpen((v) => !v);
                setNotificationsOpen(false);
              }}
              className="flex items-center gap-2.5 pl-1 pr-2 py-1 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <div className="w-9 h-9 rounded-full bg-gray-200 border border-gray-300/80 flex items-center justify-center text-gray-600 font-bold text-xs shrink-0 overflow-hidden">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-gray-500" fill="currentColor" aria-hidden="true">
                  <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z" />
                </svg>
              </div>
              <div className="hidden sm:block text-left leading-tight">
                <p className="text-[13px] font-bold text-[#111827]">{authUser?.name || 'Admin'}</p>
                <p className="text-[11px] text-gray-500">{authUser?.role || 'Super Administrator'}</p>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-400 hidden sm:block" />
            </button>

            {profileMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl border border-gray-200 shadow-xl py-1.5 z-40 text-xs">
                {authUser?.email && (
                  <div className="px-3.5 py-2 border-b border-gray-100">
                    <p className="font-semibold text-[#111827] truncate">{authUser.name}</p>
                    <p className="text-[11px] text-gray-400 truncate">{authUser.email}</p>
                  </div>
                )}
                <Link
                  href="/"
                  className="flex items-center justify-between px-3.5 py-2 text-gray-700 hover:bg-gray-50 font-medium"
                >
                  <span>View Public Site</span>
                  <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('brand-settings');
                    setProfileMenuOpen(false);
                  }}
                  className="w-full text-left px-3.5 py-2 text-gray-700 hover:bg-gray-50 font-medium"
                >
                  Brand Settings
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('audit-logs');
                    setProfileMenuOpen(false);
                  }}
                  className="w-full text-left px-3.5 py-2 text-gray-700 hover:bg-gray-50 font-medium"
                >
                  Audit Logs
                </button>
                {onSignOut && (
                  <div className="border-t border-gray-100 mt-1 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setProfileMenuOpen(false);
                        onSignOut();
                      }}
                      className="w-full flex items-center gap-2 px-3.5 py-2 text-[#E30613] hover:bg-red-50 font-semibold"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* BODY SHELL: Dark Left Sidebar + Main Workspace */}
      <div className="flex-1 flex min-h-0 relative">
        {/* Desktop Sidebar */}
        {sidebarOpen && (
          <aside
            style={{ backgroundColor: brand.secondaryColor }}
            className="hidden lg:flex flex-col w-[240px] shrink-0 text-white sticky top-16 h-[calc(100vh-4rem)] shadow-lg"
          >
            {renderSidebarNav(false)}
          </aside>
        )}

        {/* Mobile Drawer Sidebar */}
        {mobileSidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-[#090D18]/60"
              onClick={() => setMobileSidebarOpen(false)}
            />
            <aside
              style={{ backgroundColor: brand.secondaryColor }}
              className="relative w-[256px] max-w-[82vw] h-full text-white flex flex-col shadow-2xl z-10"
            >
              <div className="flex items-center justify-between px-4 h-16 border-b border-white/10">
                <span className="font-display font-bold text-sm text-white">Navigation</span>
                <button
                  type="button"
                  onClick={() => setMobileSidebarOpen(false)}
                  className="p-1.5 rounded-lg text-gray-300 hover:text-white hover:bg-white/10"
                  aria-label="Close sidebar"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              {renderSidebarNav(true)}
            </aside>
          </div>
        )}

        {/* MAIN CONTENT + RIGHT BRAND SETTINGS COLUMN */}
        <div className="flex-1 min-w-0 flex flex-col justify-between p-4 sm:p-5 lg:p-6">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 lg:gap-6 items-start">
            {/* PRIMARY CENTER CARD */}
            <section className="xl:col-span-9 bg-white rounded-2xl border border-gray-200/80 shadow-sm p-5 sm:p-6 min-w-0">
              {activeTab === 'articles' || activeTab === 'brand-settings' ? (
                <>
                  {/* Card Top Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                    <div>
                      <h1 className="font-display font-bold text-[24px] text-[#111827] leading-tight tracking-tight">
                        Articles
                      </h1>
                      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-gray-500 mt-1">
                        <button
                          type="button"
                          onClick={() => setActiveTab('dashboard')}
                          className="hover:text-[#111827] transition-colors"
                        >
                          Dashboard
                        </button>
                        <BreadcrumbSep className="w-3.5 h-3.5 text-gray-400" />
                        <span className="text-gray-700 font-medium">Articles</span>
                      </nav>
                    </div>

                    <div className="flex items-center gap-2.5">
                      {selectedIds.length > 0 && (
                        <button
                          type="button"
                          onClick={handleBulkDelete}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-red-200 bg-red-50 text-xs font-semibold text-[#E30613] hover:bg-red-100 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete ({selectedIds.length})</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={handleExportCsv}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 bg-white text-[13px] font-semibold text-[#111827] hover:bg-gray-50 hover:border-gray-300 transition-colors shadow-2xs"
                      >
                        <Upload className="w-4 h-4 text-gray-600" />
                        <span>Export</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingArticle(null);
                          setEditorOpen(true);
                        }}
                        style={{ backgroundColor: brand.primaryColor }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-white text-[13px] font-semibold shadow-sm hover:opacity-95 active:scale-[0.99] transition-all"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add New Article</span>
                      </button>
                    </div>
                  </div>

                  {/* Filter & Search Bar */}
                  <div className="flex flex-wrap items-center gap-3 mb-5">
                    <div className="relative flex-1 min-w-[210px] max-w-sm">
                      <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search articles..."
                        className="w-full pl-10 pr-3.5 py-2 rounded-lg border border-gray-200 text-sm text-[#111827] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#E30613]/15 focus:border-[#E30613]"
                      />
                    </div>

                    <select
                      aria-label="Filter by category"
                      value={categoryFilter}
                      onChange={(e) => setCategoryFilter(e.target.value)}
                      className="px-3.5 py-2 rounded-lg border border-gray-200 bg-white text-sm text-[#111827] min-w-[155px] focus:outline-none focus:ring-2 focus:ring-[#E30613]/15 focus:border-[#E30613]"
                    >
                      <option value="All Categories">All Categories</option>
                      {categories.map((c) => (
                        <option key={c.id} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>

                    <select
                      aria-label="Filter by status"
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="px-3.5 py-2 rounded-lg border border-gray-200 bg-white text-sm text-[#111827] min-w-[135px] focus:outline-none focus:ring-2 focus:ring-[#E30613]/15 focus:border-[#E30613]"
                    >
                      <option value="All Status">All Status</option>
                      <option value="Published">Published</option>
                      <option value="Draft">Draft</option>
                    </select>

                    <button
                      type="button"
                      onClick={() => setShowAdvancedFilter((v) => !v)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-sm font-medium transition-colors ${
                        showAdvancedFilter || onlyTopStories
                          ? 'border-[#E30613] bg-red-50/70 text-[#E30613]'
                          : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <Filter className="w-4 h-4" />
                      <span>Filter</span>
                    </button>
                  </div>

                  {showAdvancedFilter && (
                    <div className="mb-4 px-4 py-3 rounded-xl bg-gray-50 border border-gray-200/80 flex flex-wrap items-center justify-between gap-3 text-xs">
                      <label className="inline-flex items-center gap-2 font-medium text-gray-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={onlyTopStories}
                          onChange={(e) => setOnlyTopStories(e.target.checked)}
                          className="w-4 h-4 rounded accent-[#E30613]"
                        />
                        <span>Show Top Stories only</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery('');
                          setCategoryFilter('All Categories');
                          setStatusFilter('All Status');
                          setOnlyTopStories(false);
                        }}
                        className="font-semibold text-[#155EEF] hover:underline"
                      >
                        Reset all filters
                      </button>
                    </div>
                  )}

                  {/* ARTICLES DATA TABLE */}
                  <div className="rounded-xl border border-gray-200/90 overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[720px]">
                      <thead>
                        <tr className="bg-[#F8FAFC] border-b border-gray-200/90 text-[11px] font-bold uppercase tracking-wider text-gray-500">
                          <th className="py-3.5 pl-4 pr-2 w-10">
                            <input
                              type="checkbox"
                              checked={allOnPageSelected}
                              onChange={toggleSelectAllOnPage}
                              aria-label="Select all articles on page"
                              className="w-4 h-4 rounded border-gray-300 accent-[#E30613] cursor-pointer"
                            />
                          </th>
                          <th className="py-3.5 px-3">TITLE</th>
                          <th className="py-3.5 px-3">CATEGORY</th>
                          <th className="py-3.5 px-3">AUTHOR</th>
                          <th className="py-3.5 px-3">STATUS</th>
                          <th className="py-3.5 px-3">PUBLISHED AT</th>
                          <th className="py-3.5 pl-3 pr-4 text-center">ACTIONS</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {paginatedArticles.length === 0 ? (
                          <tr>
                            <td colSpan={7} className="py-12 text-center text-sm text-gray-500">
                              No articles match your current search or filter.
                            </td>
                          </tr>
                        ) : (
                          paginatedArticles.map((art) => {
                            const isChecked = selectedIds.includes(art.id);
                            return (
                              <tr
                                key={art.id}
                                className={`transition-colors ${
                                  isChecked ? 'bg-red-50/40' : 'hover:bg-[#F9FAFB]'
                                }`}
                              >
                                <td className="py-3.5 pl-4 pr-2 align-middle">
                                  <input
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={() => toggleSelectRow(art.id)}
                                    aria-label={`Select ${art.title}`}
                                    className="w-4 h-4 rounded border-gray-300 accent-[#E30613] cursor-pointer"
                                  />
                                </td>

                                {/* Thumbnail + Bold Title */}
                                <td className="py-3 px-3 align-middle">
                                  <div className="flex items-center gap-3.5">
                                    <div className="w-[74px] h-[48px] rounded-lg overflow-hidden border border-gray-200/80 bg-gray-900 shrink-0 shadow-2xs">
                                      <MediaImage
                                        src={art.thumbnail}
                                        alt={art.title}
                                        className="w-full h-full object-cover"
                                      />
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => setPreviewArticle(art)}
                                      className="text-left font-bold text-[13.5px] leading-snug text-[#111827] hover:text-[#E30613] transition-colors line-clamp-2 max-w-[240px]"
                                    >
                                      {art.title}
                                    </button>
                                  </div>
                                </td>

                                {/* Category Soft Badge */}
                                <td className="py-3 px-3 align-middle whitespace-nowrap">
                                  <span
                                    className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-[11.5px] font-semibold border ${getCategoryBadgeStyle(
                                      art.category
                                    )}`}
                                  >
                                    {art.category}
                                  </span>
                                </td>

                                {/* Author */}
                                <td className="py-3 px-3 align-middle text-[13px] text-gray-600 whitespace-nowrap">
                                  {art.author}
                                </td>

                                {/* Status Badge */}
                                <td className="py-3 px-3 align-middle whitespace-nowrap">
                                  {art.status === 'Published' ? (
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11.5px] font-semibold bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
                                      Published
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11.5px] font-semibold bg-[#FFFBEB] text-[#D97706] border border-[#FDE68A]">
                                      Draft
                                    </span>
                                  )}
                                </td>

                                {/* Published At (2-line format matching reference) */}
                                <td className="py-3 px-3 align-middle whitespace-nowrap">
                                  {art.publishedDate === '—' ? (
                                    <span className="text-sm text-gray-400">—</span>
                                  ) : (
                                    <div className="leading-tight">
                                      <p className="text-[12.5px] font-medium text-gray-700 tabular-nums">
                                        {art.publishedDate}
                                      </p>
                                      {art.publishedTime && (
                                        <p className="text-[11.5px] text-gray-500 tabular-nums mt-0.5">
                                          {art.publishedTime}
                                        </p>
                                      )}
                                    </div>
                                  )}
                                </td>

                                {/* Action Buttons: Eye, Blue Pencil, Red Trash */}
                                <td className="py-3 pl-3 pr-4 align-middle whitespace-nowrap">
                                  <div className="flex items-center justify-center gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => setPreviewArticle(art)}
                                      title="Preview article"
                                      aria-label={`Preview ${art.title}`}
                                      className="w-8 h-8 rounded-lg border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:bg-gray-50 hover:text-[#111827] hover:border-gray-300 transition-colors"
                                    >
                                      <Eye className="w-4 h-4" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setEditingArticle(art);
                                        setEditorOpen(true);
                                      }}
                                      title="Edit article"
                                      aria-label={`Edit ${art.title}`}
                                      className="w-8 h-8 rounded-lg border border-gray-200 bg-white flex items-center justify-center text-[#2563EB] hover:bg-blue-50 hover:border-blue-200 transition-colors"
                                    >
                                      <Pencil className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setDeleteTarget(art)}
                                      title="Delete article"
                                      aria-label={`Delete ${art.title}`}
                                      className="w-8 h-8 rounded-lg border border-gray-200 bg-white flex items-center justify-center text-[#E30613] hover:bg-red-50 hover:border-red-200 transition-colors"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* Table Footer & Pagination */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mt-5 pt-1">
                    <p className="text-[12.5px] text-gray-500 tabular-nums">
                      {filteredArticles.length === 0
                        ? 'Showing 0 articles'
                        : `Showing ${startIdx + 1} to ${Math.min(
                            startIdx + ITEMS_PER_PAGE,
                            filteredArticles.length
                          )} of ${filteredArticles.length} articles`}
                    </p>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={safePage <= 1}
                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                        aria-label="Previous page"
                        className="w-8 h-8 rounded-lg border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>

                      {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => {
                        const isActive = pageNum === safePage;
                        return (
                          <button
                            key={pageNum}
                            type="button"
                            onClick={() => setCurrentPage(pageNum)}
                            style={isActive ? { backgroundColor: brand.primaryColor, borderColor: brand.primaryColor } : undefined}
                            className={`w-8 h-8 rounded-lg border text-xs font-semibold tabular-nums transition-colors ${
                              isActive
                                ? 'text-white shadow-xs'
                                : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      })}

                      <button
                        type="button"
                        disabled={safePage >= totalPages}
                        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                        aria-label="Next page"
                        className="w-8 h-8 rounded-lg border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <SecondaryViews
                  tab={activeTab}
                  articles={articles}
                  categories={categories}
                  auditLogs={auditLogs}
                  comments={comments}
                  subscribers={subscribers}
                  brand={brand}
                  onNavigateTab={setActiveTab}
                  onOpenNewArticle={() => {
                    setEditingArticle(null);
                    setEditorOpen(true);
                  }}
                  onEditArticle={(art) => {
                    setEditingArticle(art);
                    setEditorOpen(true);
                  }}
                  onToggleTopStory={(id) => {
                    setArticles((prev) => {
                      const next = prev.map((a) =>
                        a.id === id ? { ...a, topStory: !a.topStory } : a
                      );
                      saveStoredArticles(next);
                      return next;
                    });
                    pushToast('Top Story pin updated');
                  }}
                  onAddCategory={(cat) => {
                    setCategories((prev) => {
                      const next = [...prev, cat];
                      try {
                        localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(next));
                      } catch {
                        // ignore
                      }
                      return next;
                    });
                    appendAudit('Added category', cat.name, 'create');
                    pushToast(`Category “${cat.name}” added`);
                  }}
                  onDeleteCategory={(id) => {
                    setCategories((prev) => {
                      const next = prev.filter((c) => c.id !== id);
                      try {
                        localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(next));
                      } catch {
                        // ignore
                      }
                      return next;
                    });
                    pushToast('Category removed');
                  }}
                  onToggleCommentStatus={(id) => {
                    const target = comments.find((c) => c.id === id);
                    if (!target) return;
                    const nextStatus = target.status === 'Approved' ? ('Pending' as const) : ('Approved' as const);
                    setComments((prev) =>
                      prev.map((c) => (c.id === id ? { ...c, status: nextStatus } : c))
                    );
                    if (authToken) {
                      fetch('/api/customers/comments', {
                        method: 'PATCH',
                        headers: {
                          'Content-Type': 'application/json',
                          Authorization: `Bearer ${authToken}`,
                        },
                        body: JSON.stringify({ id, status: nextStatus }),
                      }).catch(() => {});
                    }
                  }}
                  onDeleteComment={(id) => {
                    setComments((prev) => prev.filter((c) => c.id !== id));
                    if (authToken) {
                      fetch(`/api/customers/comments?id=${encodeURIComponent(id)}`, {
                        method: 'DELETE',
                        headers: { Authorization: `Bearer ${authToken}` },
                      }).catch(() => {});
                    }
                    pushToast('Comment deleted');
                  }}
                  onAddSubscriber={(email) => {
                    const entry: CmsSubscriber = {
                      id: `sub-${Date.now()}`,
                      email,
                      subscribedAt: new Date().toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      }),
                      status: 'Active',
                    };
                    setSubscribers((prev) => [entry, ...prev]);
                    fetch('/api/customers/subscribers', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ email }),
                    })
                      .then(() => {
                        if (!authToken) return;
                        return fetch('/api/customers/subscribers', {
                          headers: { Authorization: `Bearer ${authToken}` },
                          cache: 'no-store',
                        })
                          .then((r) => (r.ok ? r.json() : null))
                          .then((d) => {
                            if (d?.subscribers) setSubscribers(d.subscribers);
                          });
                      })
                      .catch(() => {});
                    pushToast(`Added ${email} to newsletter`);
                  }}
                  onDeleteSubscriber={(id) => {
                    setSubscribers((prev) => prev.filter((s) => s.id !== id));
                    if (authToken) {
                      fetch(`/api/customers/subscribers?id=${encodeURIComponent(id)}`, {
                        method: 'DELETE',
                        headers: { Authorization: `Bearer ${authToken}` },
                      }).catch(() => {});
                    }
                    pushToast('Subscriber removed');
                  }}
                  onUpdateBrand={handleSaveBrand}
                  onResetAllData={() => {
                    setArticles(INITIAL_CMS_ARTICLES);
                    saveStoredArticles(INITIAL_CMS_ARTICLES);
                    setCategories(INITIAL_CMS_CATEGORIES);
                    setAuditLogs(INITIAL_AUDIT_LOGS);
                    setComments(INITIAL_COMMENTS);
                    setSubscribers(INITIAL_SUBSCRIBERS);
                    resetBrand();
                    try {
                      localStorage.removeItem(CATEGORIES_STORAGE_KEY);
                      localStorage.removeItem(AUDIT_STORAGE_KEY);
                      localStorage.removeItem(COMMENTS_STORAGE_KEY);
                      localStorage.removeItem(SUBSCRIBERS_STORAGE_KEY);
                    } catch {
                      // ignore
                    }
                    pushToast('Restored default CMS & Brand Settings');
                  }}
                />
              )}
            </section>

            {/* RIGHT PANEL: BRAND SETTINGS (Always accessible on xl, highlighted when Brand Settings tab is clicked) */}
            <div className="xl:col-span-3 min-w-0">
              <BrandSettingsPanel
                settings={brand}
                onSave={handleSaveBrand}
                highlighted={activeTab === 'brand-settings'}
              />
            </div>
          </div>

          {/* BOTTOM FOOTER BAR MATCHING REFERENCE */}
          <footer className="mt-6 pt-4 border-t border-gray-200/70 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500">
            <p>© 2025 {brand.siteTitle}. All rights reserved.</p>
            <p>Designed for a better informed world.</p>
          </footer>
        </div>
      </div>

      {/* CREATE / EDIT ARTICLE MODAL */}
      <ArticleEditorModal
        open={editorOpen}
        article={editingArticle}
        categories={categories}
        primaryColor={brand.primaryColor}
        onClose={() => setEditorOpen(false)}
        onSave={handleSaveArticle}
      />

      {/* PREVIEW ARTICLE MODAL */}
      <ArticlePreviewModal
        article={previewArticle}
        onClose={() => setPreviewArticle(null)}
        onEdit={(art) => {
          setEditingArticle(art);
          setEditorOpen(true);
        }}
      />

      {/* DELETE CONFIRMATION MODAL */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090D18]/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl border border-gray-200 shadow-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-50 text-[#E30613] flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-[#111827]">Delete Article</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Are you sure you want to permanently remove{' '}
                  <span className="font-semibold text-[#111827]">“{deleteTarget.title}”</span>?
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleDeleteArticle(deleteTarget)}
                className="px-4 py-2 rounded-lg bg-[#E30613] text-white text-xs font-semibold hover:bg-red-700"
              >
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST CONFIRMATION */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-[#111827] text-white px-4 py-3 rounded-xl shadow-xl border border-white/10 text-xs font-semibold"
        >
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
