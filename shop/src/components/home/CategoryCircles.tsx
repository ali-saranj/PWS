'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { CategoryCard } from '@/components/CategoryCard';

export interface CategoryItem {
  id?: number | string;
  nameFa: string;
  slug: string;
  iconName?: string;
  imageUrl?: string;
  color?: string;
}

export const DEFAULT_CATEGORIES: CategoryItem[] = [
  { id: 10, nameFa: 'برگر', slug: 'berger' },
  { id: 1, nameFa: 'خیارشور', slug: 'pickles' },
  { id: 2, nameFa: 'ترشیجات', slug: 'pickled-vegetables' },
  { id: 3, nameFa: 'زیتون', slug: 'olives' },
  { id: 4, nameFa: 'رب گوجه', slug: 'tomato-paste' },
  { id: 5, nameFa: 'پنیر', slug: 'cheese' },
  { id: 6, nameFa: 'ذرت', slug: 'corn' },
  { id: 7, nameFa: 'سیب‌زمینی نیمه‌آماده', slug: 'semi-prepared-potatoes' },
  { id: 8, nameFa: 'سس و چاشنی', slug: 'sauces-condiments' },
  { id: 9, nameFa: 'سوسیس و کالباس', slug: 'sausages-deli-meats' },
];

export interface CategoryCirclesProps {
  categories?: CategoryItem[];
}

export const CategoryCircles: React.FC<CategoryCirclesProps> = ({
  categories = DEFAULT_CATEGORIES,
}) => {
  const items = categories && categories.length > 0 ? categories : DEFAULT_CATEGORIES;
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: 'next' | 'prev') => {
    const el = scrollRef.current;
    if (!el || typeof el.scrollBy !== 'function') return;
    // In RTL, scrolling toward next items moves negatively along the x-axis
    const delta = direction === 'next' ? -320 : 320;
    el.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <section
      className="bg-white rounded-3xl border border-gray-100/90 shadow-sm px-5 py-6 sm:px-8 sm:py-7"
      aria-label="دسته‌بندی‌های اصلی"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg sm:text-2xl font-extrabold text-gray-900 tracking-tight">
          خرید بر اساس دسته‌بندی
        </h2>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleScroll('prev')}
              aria-label="دسته‌بندی‌های قبلی"
              className="w-8 h-8 rounded-full border border-gray-200 bg-white text-gray-600 hover:border-primary hover:text-primary flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll('next')}
              aria-label="دسته‌بندی‌های بعدی"
              className="w-8 h-8 rounded-full border border-gray-200 bg-white text-gray-600 hover:border-primary hover:text-primary flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
          <Link
            href="/categories"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary-dark hover:text-primary transition-colors group"
          >
            <span>مشاهده همه</span>
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
          </Link>
        </div>
      </div>

      <div
        ref={scrollRef}
        data-testid="category-scroll-strip"
        className="flex items-start gap-4 sm:gap-6 overflow-x-auto pb-2 pt-1 -mx-1 px-1 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((cat, idx) => (
          <div key={cat.slug || cat.id || idx} className="shrink-0 snap-start">
            <CategoryCard category={cat} size="lg" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategoryCircles;
