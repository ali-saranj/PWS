import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CategoryCard, CategoryMedallion } from './CategoryCard';

describe('CategoryCard & CategoryMedallion', () => {
  it('renders a category card with dynamic circular photo medallion, label, and link', () => {
    render(
      <CategoryCard
        category={{
          id: 9,
          nameFa: 'سوسیس و کالباس',
          slug: 'sausages-deli-meats',
          imageUrl: '/media/categories/9/sausages-400.webp',
        }}
      />
    );

    const link = screen.getByRole('link', { name: /سوسیس و کالباس/i });
    expect(link).toHaveAttribute('href', '/products?categorySlug=sausages-deli-meats');

    const img = screen.getByRole('img', { name: 'سوسیس و کالباس' });
    expect(img).toHaveAttribute('src', '/media/categories/9/sausages-400.webp');
    expect(img.parentElement).toHaveClass('rounded-full', 'overflow-hidden', 'aspect-square');
    expect(screen.getByText('سوسیس و کالباس')).toBeInTheDocument();
  });

  it('does not use hard-coded static images when imageUrl is absent', () => {
    const { container } = render(
      <CategoryMedallion slug="sausages-deli-meats" nameFa="سوسیس و کالباس" />
    );

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('falls back to icon gracefully when dynamic image fails to load', () => {
    const { container } = render(
      <CategoryMedallion
        slug="pickles"
        nameFa="خیارشور"
        imageUrl="/media/categories/1/broken.webp"
      />
    );

    const img = screen.getByRole('img', { name: 'خیارشور' });
    fireEvent.error(img);

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(container.querySelector('svg')).toBeInTheDocument();
  });
});
