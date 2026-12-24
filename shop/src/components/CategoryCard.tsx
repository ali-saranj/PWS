'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { getCategoryVisual } from '@/lib/categoryVisuals';

export interface CategoryCardItem {
  id?: number | string;
  nameFa: string;
  slug: string;
  imageUrl?: string;
}

export type MedallionSize = 'sm' | 'md' | 'lg';

const sizeClasses: Record<
  MedallionSize,
  { circle: string; img: string; icon: string }
> = {
  sm: {
    circle: 'w-16 h-16',
    img: 'w-[86%] h-[86%]',
    icon: 'w-7 h-7',
  },
  md: {
    circle: 'w-20 h-20 sm:w-24 sm:h-24',
    img: 'w-[88%] h-[88%]',
    icon: 'w-9 h-9',
  },
  lg: {
    circle: 'w-[84px] h-[84px] sm:w-[100px] sm:h-[100px] lg:w-[108px] lg:h-[108px]',
    img: 'w-[90%] h-[90%]',
    icon: 'w-9 h-9 sm:w-10 sm:h-10',
  },
};

export interface CategoryMedallionProps {
  slug?: string;
  nameFa: string;
  imageUrl?: string;
  size?: MedallionSize;
  className?: string;
}

export const CategoryMedallion: React.FC<CategoryMedallionProps> = ({
  slug,
  nameFa,
  imageUrl,
  size = 'lg',
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const visual = getCategoryVisual(slug);
  const resolvedSrc = imageUrl || visual.imageSrc;
  const FallbackIcon = visual.fallbackIcon;
  const dims = sizeClasses[size];

  return (
    <div
      className={`relative shrink-0 rounded-full bg-[#F3F4F6] flex items-center justify-center transition-all duration-300 group-hover:bg-gray-200/75 group-hover:-translate-y-1 group-hover:shadow-sm ${dims.circle} ${className}`}
    >
      {resolvedSrc && !imgFailed ? (
        <img
          src={resolvedSrc}
          alt={nameFa}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className={`${dims.img} object-contain mix-blend-multiply select-none pointer-events-none transition-transform duration-300 group-hover:scale-110`}
        />
      ) : (
        <FallbackIcon
          className={`${dims.icon} text-gray-500 group-hover:text-primary transition-colors duration-300`}
          aria-hidden="true"
        />
      )}
    </div>
  );
};

export interface CategoryCardProps {
  category: CategoryCardItem;
  size?: MedallionSize;
  href?: string;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({
  category,
  size = 'lg',
  href,
}) => {
  const targetHref =
    href ||
    (category.slug
      ? `/products?categorySlug=${encodeURIComponent(category.slug)}`
      : `/products?categoryId=${category.id}`);

  return (
    <Link
      href={targetHref}
      className="group flex flex-col items-center text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl p-1.5 transition-transform active:scale-95"
    >
      <CategoryMedallion
        slug={category.slug}
        nameFa={category.nameFa}
        imageUrl={category.imageUrl}
        size={size}
      />
      <span className="mt-3 text-xs sm:text-[13px] font-bold text-gray-800 group-hover:text-primary transition-colors leading-snug line-clamp-2 max-w-[116px]">
        {category.nameFa}
      </span>
    </Link>
  );
};

export default CategoryCard;
