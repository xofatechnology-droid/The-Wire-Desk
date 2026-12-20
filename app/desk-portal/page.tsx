import type { Metadata } from 'next';
import { CmsAuthGate } from '@/components/cms/CmsAuthGate';

export const metadata: Metadata = {
  title: 'Editorial Desk Portal — The-Wire-Desk',
  robots: { index: false, follow: false },
};

export default function DeskPortalPage() {
  return <CmsAuthGate />;
}
