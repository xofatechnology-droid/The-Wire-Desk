'use client';

import { useEffect } from 'react';

const SHIELD_MESSAGE = 'Protected XOFA Technology Live Preview';

/**
 * Attaches the XOFA Technology live-preview watermark overlay, persistent corner badge,
 * and client-side copy/inspect deterrents matching the Marketplace preview standard.
 */
export function DemoShieldWatermark() {
  useEffect(() => {
    if (typeof document === 'undefined' || !document.body) return;

    document.body.classList.add('wiredesk-demo-protected');

    let toastTimer: number | undefined;

    function showShieldToast(message: string) {
      if (!document.body) return;
      let toast = document.getElementById('wiredesk-shield-toast');
      if (!toast) {
        toast = document.createElement('div');
        toast.id = 'wiredesk-shield-toast';
        toast.className = 'wiredesk-shield-toast';
        toast.setAttribute('role', 'status');
        document.body.appendChild(toast);
      }
      toast.textContent = message;
      toast.style.display = 'block';
      if (toastTimer !== undefined) {
        window.clearTimeout(toastTimer);
      }
      toastTimer = window.setTimeout(() => {
        const el = document.getElementById('wiredesk-shield-toast');
        if (el) el.style.display = 'none';
      }, 2400);
    }

    function ensureWatermarkNodes() {
      if (!document.body) return;
      let layer = document.getElementById('wiredesk-demo-wm-layer');
      if (!layer) {
        layer = document.createElement('div');
        layer.id = 'wiredesk-demo-wm-layer';
        layer.className = 'wiredesk-demo-watermark-layer';
        layer.setAttribute('aria-hidden', 'true');
        document.body.appendChild(layer);
      } else {
        layer.style.display = '';
        layer.style.visibility = '';
        layer.style.opacity = '';
      }

      let badge = document.getElementById('wiredesk-demo-wm-badge');
      if (!badge) {
        badge = document.createElement('div');
        badge.id = 'wiredesk-demo-wm-badge';
        badge.className = 'wiredesk-demo-watermark-badge';
        badge.setAttribute('aria-hidden', 'true');
        badge.innerHTML =
          '<span class="wiredesk-demo-watermark-dot"></span><span>XOFA PREVIEW &bull; xofa-technology.com</span>';
        document.body.appendChild(badge);
      } else {
        badge.style.display = '';
        badge.style.visibility = '';
        badge.style.opacity = '';
      }
    }

    ensureWatermarkNodes();

    const observer =
      typeof window.MutationObserver !== 'undefined'
        ? new window.MutationObserver(() => {
            ensureWatermarkNodes();
          })
        : null;

    if (observer) {
      observer.observe(document.body, {
        childList: true,
        attributes: true,
        subtree: false,
      });
    }

    const onContextMenu = (ev: MouseEvent) => {
      const target = ev.target as HTMLElement | null;
      if (
        target &&
        typeof target.closest === 'function' &&
        target.closest('input, textarea, select, [contenteditable]')
      ) {
        return;
      }
      ev.preventDefault();
      showShieldToast(SHIELD_MESSAGE);
    };

    const onDragStart = (ev: DragEvent) => {
      const target = ev.target as HTMLElement | null;
      if (target && (target.tagName === 'IMG' || target.tagName === 'VIDEO')) {
        ev.preventDefault();
      }
    };

    const onKeyDown = (ev: KeyboardEvent) => {
      const key = (ev.key || '').toLowerCase();
      const mod = ev.ctrlKey || ev.metaKey;
      const isInspect =
        ev.key === 'F12' ||
        (mod && ev.shiftKey && (key === 'i' || key === 'j' || key === 'c')) ||
        (ev.metaKey && ev.altKey && key === 'i') ||
        (mod && (key === 'u' || key === 's'));
      if (isInspect) {
        ev.preventDefault();
        showShieldToast(SHIELD_MESSAGE);
      }
    };

    document.addEventListener('contextmenu', onContextMenu);
    document.addEventListener('dragstart', onDragStart);
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('contextmenu', onContextMenu);
      document.removeEventListener('dragstart', onDragStart);
      document.removeEventListener('keydown', onKeyDown);
      if (observer) observer.disconnect();
      if (toastTimer !== undefined) window.clearTimeout(toastTimer);
    };
  }, []);

  return null;
}
