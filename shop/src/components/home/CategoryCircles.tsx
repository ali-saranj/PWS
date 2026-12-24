import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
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
  const gridClass =
    items.length >= 9
      ? 'grid-cols-3 sm:grid-cols-5 lg:grid-cols-9'
      : 'grid-cols-3 sm:grid-cols-4 md:grid-cols-8';

  return (
    <section
      className="bg-white rounded-3xl border border-gray-100/90 shadow-sm px-5 py-6 sm:px-8 sm:py-7"
      aria-label="دسته‌بندی‌های اصلی"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg sm:text-2xl font-extrabold text-gray-900 tracking-tight">
          خرید بر اساس دسته‌بندی
        </h2>
        <Link
          href="/categories"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary-dark hover:text-primary transition-colors group"
        >
          <span>مشاهده همه</span>
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
        </Link>
      </div>

      <div className={`grid ${gridClass} gap-x-3 gap-y-5 sm:gap-x-4 sm:gap-y-6`}>
        {items.map((cat, idx) => (
          <CategoryCard
            key={cat.slug || cat.id || idx}
            category={cat}
            size="lg"
          />
        ))}
      </div>
    </section>
  );
};

export default CategoryCircles;
