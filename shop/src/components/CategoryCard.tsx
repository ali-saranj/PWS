'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Layers } from 'lucide-react';

export interface CategoryCardItem {
  id?: number | string;
  nameFa: string;
  slug: string;
  imageUrl?: string | null;
}

export type MedallionSize = 'sm' | 'md' | 'lg';

const sizeClasses: Record<
  MedallionSize,
  { circle: string; img: string; icon: string }
> = {
  sm: {
    circle: 'w-16 h-16 p-2',
    img: 'w-full h-full',
    icon: 'w-7 h-7',
  },
  md: {
    circle: 'w-24 h-24 sm:w-28 sm:h-28 p-2.5 sm:p-3',
    img: 'w-full h-full',
    icon: 'w-9 h-9',
  },
  lg: {
    circle: 'w-[88px] h-[88px] sm:w-[104px] sm:h-[104px] lg:w-[112px] lg:h-[112px] p-2.5 sm:p-3',
    img: 'w-full h-full',
    icon: 'w-9 h-9 sm:w-10 sm:h-10',
  },
};

export interface CategoryMedallionProps {
  slug?: string;
  nameFa: string;
  imageUrl?: string | null;
  size?: MedallionSize;
  className?: string;
}

export const CategoryMedallion: React.FC<CategoryMedallionProps> = ({
  nameFa,
  imageUrl,
  size = 'lg',
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [imageUrl]);

  const resolvedSrc = imageUrl || undefined;
  const dims = sizeClasses[size];

  return (
    <div
      className={`relative shrink-0 aspect-square rounded-full overflow-hidden bg-[#F2F4F7] ring-1 ring-gray-200/90 shadow-sm flex items-center justify-center transition-all duration-300 group-hover:bg-gray-100 group-hover:ring-primary/40 group-hover:-translate-y-1 group-hover:shadow-md ${dims.circle} ${className}`}
    >
      {resolvedSrc && !imgFailed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={resolvedSrc}
          alt={nameFa}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className={`${dims.img} object-contain drop-shadow-sm select-none pointer-events-none transition-transform duration-300 group-hover:scale-110`}
        />
      ) : (
        <Layers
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
