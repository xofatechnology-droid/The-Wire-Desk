import type { Metadata } from 'next';
import { CrudDashboard } from '@/components/crud/CrudDashboard';

export const metadata: Metadata = {
  title: 'Articles & Brand Settings — The-Wire-Desk CMS',
  description:
    'Manage newsroom articles, categories, media, and brand settings for The-Wire-Desk.',
};

export default function CrudPage() {
  return <CrudDashboard />;
}
