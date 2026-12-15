'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ExternalLink, ImagePlus, X, Check } from 'lucide-react';
import { BrandSettings } from '@/lib/cms-store';

interface BrandSettingsPanelProps {
  settings: BrandSettings;
  onSave: (next: BrandSettings) => void;
  highlighted?: boolean;
}

function GlobeMark({ color = '#E30613', size = 40 }: { color?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className="shrink-0 drop-shadow-sm"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="brandPanelGlobe" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FF525C" />
          <stop offset="55%" stopColor={color} />
          <stop offset="100%" stopColor="#8F070E" />
        </radialGradient>
      </defs>
      <ellipse
        cx="32"
        cy="33"
        rx="28"
        ry="13"
        transform="rotate(-22 32 33)"
        fill="none"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeDasharray="96 28"
      />
      <circle cx="32" cy="32" r="20" fill="url(#brandPanelGlobe)" />
      <path
        d="M21 23c3-4 9-6 14-4 2 1 5 3 4 6-1 2-4 2-6 4-1 2 1 5-1 7-3 3-8 2-10-1-2-3-3-8-1-12z"
        fill="#FFFFFF"
        fillOpacity="0.92"
      />
      <path
        d="M39 24c4 1 8 5 7 10-1 4-4 7-8 8-1-3 0-6 1-9 1-3-2-6 0-9z"
        fill="#FFFFFF"
        fillOpacity="0.86"
      />
      <ellipse cx="32" cy="32" rx="19.5" ry="7" fill="none" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.2" />
      <ellipse cx="32" cy="32" rx="8.5" ry="19.5" fill="none" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="1.2" />
      <circle cx="53" cy="19" r="3.4" fill={color} stroke="#FFFFFF" strokeWidth="1.4" />
    </svg>
  );
}

export function BrandSettingsPanel({ settings, onSave, highlighted = false }: BrandSettingsPanelProps) {
  const [draft, setDraft] = useState<BrandSettings>(settings);
  const [savedToast, setSavedToast] = useState(false);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const faviconInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setDraft(settings);
  }, [settings]);

  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: 'logoDataUrl' | 'faviconDataUrl'
  ) => {
    setUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    const allowed = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/x-icon', 'image/vnd.microsoft.icon']);
    if (!allowed.has(file.type)) {
      setUploadError('Please upload a PNG, JPG, WebP, or ICO image.');
      e.target.value = '';
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setUploadError('Image file must be 2 MB or smaller.');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string' && reader.result.startsWith('data:image/')) {
        setDraft((prev) => ({ ...prev, [field]: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(draft);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2600);
  };

  // Split title on last hyphen so the final segment renders in the primary brand color like the reference
  const titleParts = draft.siteTitle.trim().split('-');
  const hasHyphen = titleParts.length > 1;
  const titlePrefix = hasHyphen ? `${titleParts.slice(0, -1).join('-')}-` : draft.siteTitle;
  const titleAccent = hasHyphen ? titleParts[titleParts.length - 1] : '';

  return (
    <aside
      className={`bg-white rounded-2xl border shadow-sm transition-all ${
        highlighted
          ? 'border-[#E30613]/60 ring-2 ring-[#E30613]/15'
          : 'border-gray-200/80'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <h2 className="font-display font-bold text-[17px] text-[#111827] tracking-tight">
          Brand Settings
        </h2>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-[#111827] hover:bg-gray-50 hover:border-gray-300 transition-colors"
        >
          <span>View Site</span>
          <ExternalLink className="w-3.5 h-3.5 text-gray-500" />
        </Link>
      </div>

      <form onSubmit={handleSave} className="p-6 space-y-6">
        {/* LOGO SECTION */}
        <div>
          <label className="block text-[13px] font-semibold text-[#111827] mb-3">
            Logo
          </label>
          <div className="flex items-center justify-center py-4 px-3 rounded-xl bg-gray-50/70 border border-gray-100 mb-3.5 min-h-[78px]">
            {draft.logoDataUrl ? (
              <img
                src={draft.logoDataUrl}
                alt={draft.siteTitle}
                className="max-h-14 w-auto object-contain"
              />
            ) : (
              <div className="flex items-center gap-2.5">
                <GlobeMark color={draft.primaryColor} size={42} />
                <div className="flex flex-col leading-none">
                  <span className="font-display font-extrabold text-[20px] tracking-tight text-[#090D18]">
                    {titlePrefix}
                    {titleAccent && (
                      <span style={{ color: draft.primaryColor }}>{titleAccent}</span>
                    )}
                  </span>
                  <span className="italic text-[11px] text-gray-700 font-medium mt-0.5 text-right">
                    {draft.tagline}
                  </span>
                </div>
              </div>
            )}
          </div>

          <input
            ref={logoInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={(e) => handleFileUpload(e, 'logoDataUrl')}
            className="hidden"
          />
          {uploadError && (
            <p className="text-xs text-[#E30613] font-medium mb-2">{uploadError}</p>
          )}

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => logoInputRef.current?.click()}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-[#111827] hover:bg-gray-50 hover:border-gray-300 transition-colors"
            >
              <ImagePlus className="w-3.5 h-3.5 text-gray-600" />
              <span>Change Logo</span>
            </button>
            <button
              type="button"
              onClick={() => setDraft((prev) => ({ ...prev, logoDataUrl: null }))}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-[#E30613] hover:bg-red-50 hover:border-red-200 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              <span>Remove</span>
            </button>
          </div>
        </div>

        <hr className="border-gray-100" />

        {/* SITE IDENTITY SECTION */}
        <div className="space-y-4">
          <h3 className="text-[14px] font-bold text-[#111827]">Site Identity</h3>

          <div>
            <label htmlFor="brand-site-title" className="block text-xs font-medium text-gray-600 mb-1.5">
              Site Title
            </label>
            <input
              id="brand-site-title"
              type="text"
              value={draft.siteTitle}
              onChange={(e) => setDraft((prev) => ({ ...prev, siteTitle: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#E30613]/20 focus:border-[#E30613] transition-colors"
              placeholder="The-Wire-Desk"
            />
          </div>

          <div>
            <label htmlFor="brand-tagline" className="block text-xs font-medium text-gray-600 mb-1.5">
              Tagline
            </label>
            <input
              id="brand-tagline"
              type="text"
              value={draft.tagline}
              onChange={(e) => setDraft((prev) => ({ ...prev, tagline: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#E30613]/20 focus:border-[#E30613] transition-colors"
              placeholder="Real News. Clearer View."
            />
          </div>

          {/* Favicon */}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-2">
              Favicon
            </label>
            <div className="flex items-start gap-3">
              <div className="w-14 h-14 rounded-xl border border-gray-200 bg-white flex items-center justify-center shrink-0 overflow-hidden shadow-xs">
                {draft.faviconDataUrl ? (
                  <img
                    src={draft.faviconDataUrl}
                    alt="Site favicon"
                    className="w-10 h-10 object-contain"
                  />
                ) : (
                  <GlobeMark color={draft.primaryColor} size={36} />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <input
                  ref={faviconInputRef}
                  type="file"
                  accept="image/png,image/x-icon,image/jpeg,image/webp"
                  onChange={(e) => handleFileUpload(e, 'faviconDataUrl')}
                  className="hidden"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => faviconInputRef.current?.click()}
                    className="flex-1 px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-[#111827] hover:bg-gray-50 transition-colors"
                  >
                    Change
                  </button>
                  <button
                    type="button"
                    onClick={() => setDraft((prev) => ({ ...prev, faviconDataUrl: null }))}
                    className="flex-1 px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-[#E30613] hover:bg-red-50 transition-colors"
                  >
                    Remove
                  </button>
                </div>
                <p className="text-[11px] text-gray-400 mt-1.5">
                  Recommended: 512x512px PNG
                </p>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-gray-100" />

        {/* PRIMARY COLORS SECTION */}
        <div className="space-y-3.5">
          <h3 className="text-[14px] font-bold text-[#111827]">Primary Colors</h3>

          <div>
            <label htmlFor="brand-primary-color" className="block text-xs font-medium text-gray-600 mb-1.5">
              Primary Color
            </label>
            <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg border border-gray-200 focus-within:ring-2 focus-within:ring-[#E30613]/20 focus-within:border-[#E30613] bg-white">
              <label className="relative w-6 h-6 rounded-md overflow-hidden border border-gray-200 shrink-0 cursor-pointer">
                <span
                  className="block w-full h-full"
                  style={{ backgroundColor: draft.primaryColor }}
                />
                <input
                  type="color"
                  value={/^#[0-9A-Fa-f]{6}$/.test(draft.primaryColor) ? draft.primaryColor : '#E30613'}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, primaryColor: e.target.value.toUpperCase() }))
                  }
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  aria-label="Pick primary color"
                />
              </label>
              <input
                id="brand-primary-color"
                type="text"
                value={draft.primaryColor}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, primaryColor: e.target.value.toUpperCase() }))
                }
                className="w-full text-sm font-mono text-[#111827] focus:outline-none uppercase"
                maxLength={7}
              />
            </div>
          </div>

          <div>
            <label htmlFor="brand-secondary-color" className="block text-xs font-medium text-gray-600 mb-1.5">
              Secondary Color
            </label>
            <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg border border-gray-200 focus-within:ring-2 focus-within:ring-[#E30613]/20 focus-within:border-[#E30613] bg-white">
              <label className="relative w-6 h-6 rounded-md overflow-hidden border border-gray-200 shrink-0 cursor-pointer">
                <span
                  className="block w-full h-full"
                  style={{ backgroundColor: draft.secondaryColor }}
                />
                <input
                  type="color"
                  value={/^#[0-9A-Fa-f]{6}$/.test(draft.secondaryColor) ? draft.secondaryColor : '#111827'}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, secondaryColor: e.target.value.toUpperCase() }))
                  }
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  aria-label="Pick secondary color"
                />
              </label>
              <input
                id="brand-secondary-color"
                type="text"
                value={draft.secondaryColor}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, secondaryColor: e.target.value.toUpperCase() }))
                }
                className="w-full text-sm font-mono text-[#111827] focus:outline-none uppercase"
                maxLength={7}
              />
            </div>
          </div>
        </div>

        {/* SAVE CTA */}
        <div className="pt-1">
          <button
            type="submit"
            style={{ backgroundColor: draft.primaryColor }}
            className="w-full py-2.5 px-4 rounded-lg text-white font-semibold text-sm shadow-sm hover:opacity-95 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
          >
            {savedToast ? (
              <>
                <Check className="w-4 h-4" />
                <span>Changes Saved!</span>
              </>
            ) : (
              <span>Save Changes</span>
            )}
          </button>
        </div>
      </form>
    </aside>
  );
}
