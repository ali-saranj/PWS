import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Layers, ChevronLeft } from 'lucide-react';
import { fetchCategories, CategoryItem } from '@/lib/serverCatalog';
import { BRAND } from '@/config/branding';
import { CategoryMedallion } from '@/components/CategoryCard';

export const metadata: Metadata = {
  title: 'دسته‌بندی‌های محصولات',
  description: `انواع فرآورده‌های پروتئینی، لبنیات، چاشنی‌ها و اقلام مرغوب در فروشگاه ${BRAND.nameFa}`,
  alternates: {
    canonical: `${BRAND.domain}/categories`,
  },
};

export const dynamic = 'force-dynamic';

interface CategoryWithChildren extends CategoryItem {
  children: CategoryItem[];
}

export default async function CategoriesPage() {
  const allCategories = await fetchCategories();

  // Build hierarchy: root categories and direct children
  const categoryMap = new Map<number, CategoryItem>();
  allCategories.forEach((cat) => categoryMap.set(cat.id, cat));

  const roots: CategoryWithChildren[] = [];
  const childrenByParent = new Map<number, CategoryItem[]>();

  allCategories.forEach((cat) => {
    if (cat.parentId && categoryMap.has(cat.parentId)) {
      const list = childrenByParent.get(cat.parentId) || [];
      list.push(cat);
      childrenByParent.set(cat.parentId, list);
    }
  });

  allCategories.forEach((cat) => {
    if (!cat.parentId || !categoryMap.has(cat.parentId)) {
      roots.push({
        ...cat,
        children: childrenByParent.get(cat.id) || [],
      });
    }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-vazirmatn">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-primary transition-colors">
          صفحه اصلی
        </Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">دسته‌بندی‌های محصولات</span>
      </nav>

      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-gray-900 mb-2">
          دسته‌بندی‌های {BRAND.nameFa}
        </h1>
        <p className="text-gray-500 text-sm">
          انواع فرآورده‌های پروتئینی، لبنیات، چاشنی‌ها و اقلام سوپرمارکتی تازه و معتبر
        </p>
      </div>

      {roots.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-sm">
          <Layers className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h2 className="text-lg font-bold text-gray-800 mb-1">
            در حال حاضر دسته‌بندی فعالی وجود ندارد
          </h2>
          <p className="text-sm text-gray-500">
            لطفاً بعداً مراجعه کنید یا به صفحه اصلی بازگردید.
          </p>
          <Link
            href="/"
            className="inline-block mt-4 px-6 py-2.5 rounded-full bg-primary text-white text-sm font-medium hover:bg-primary-dark transition-colors"
          >
            بازگشت به صفحه اصلی
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-gray-100/90 shadow-sm p-6 sm:p-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-8">
            {roots.map((root) => {
              const rootHref = root.slug
                ? `/products?categorySlug=${encodeURIComponent(root.slug)}`
                : `/products?categoryId=${root.id}`;

              return (
                <div
                  key={root.id}
                  className="group flex flex-col items-center text-center"
                >
                  <Link
                    href={rootHref}
                    className="flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl p-1"
                  >
                    <CategoryMedallion
                      slug={root.slug}
                      nameFa={root.nameFa}
                      imageUrl={root.imageUrl}
                      size="lg"
                    />
                    <h2 className="mt-3.5 text-sm sm:text-base font-extrabold text-gray-900 group-hover:text-primary transition-colors">
                      {root.nameFa}
                    </h2>
                    {root.nameEn && (
                      <span className="text-xs text-gray-400 font-medium mt-0.5">
                        {root.nameEn}
                      </span>
                    )}
                  </Link>

                  {root.children.length > 0 && (
                    <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                      {root.children.map((child) => (
                        <Link
                          key={child.id}
                          href={
                            child.slug
                              ? `/products?categorySlug=${encodeURIComponent(child.slug)}`
                              : `/products?categoryId=${child.id}`
                          }
                          className="text-xs px-2.5 py-1 rounded-full bg-gray-50 hover:bg-primary/10 hover:text-primary text-gray-600 transition-colors border border-gray-100"
                        >
                          {child.nameFa}
                        </Link>
                      ))}
                    </div>
                  )}

                  <Link
                    href={rootHref}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary-dark hover:text-primary transition-colors"
                  >
                    <span>مشاهده همه محصولات {root.nameFa}</span>
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
