import type { Metadata } from 'next';
import { CrudAuthGate } from '@/components/crud/CrudAuthGate';

export const metadata: Metadata = {
  title: 'Articles & Brand Settings — The-Wire-Desk CMS',
  description:
    'Manage newsroom articles, categories, media, and brand settings for The-Wire-Desk.',
};

export default function CrudPage() {
  return <CrudAuthGate />;
}
