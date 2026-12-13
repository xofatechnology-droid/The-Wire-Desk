'use client';

import Link from 'next/link';
import { CATEGORIES } from '@/lib/data';

export function CategoryIcons() {
  return (
    <section className="category-icons-section">
      <div className="container-custom">
        <div className="category-icons">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="category-card"
              aria-label={cat.name}
            >
              <div className="category-icon">{cat.icon}</div>
              <span className="category-name">{cat.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}