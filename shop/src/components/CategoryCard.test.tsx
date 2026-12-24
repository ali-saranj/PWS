import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CategoryCard, CategoryMedallion } from './CategoryCard';

describe('CategoryCard & CategoryMedallion', () => {
  it('renders a category card with circular photo medallion, label, and link', () => {
    render(
      <CategoryCard
        category={{
          id: 9,
          nameFa: 'سوسیس و کالباس',
          slug: 'sausages-deli-meats',
        }}
      />
    );

    const link = screen.getByRole('link', { name: /سوسیس و کالباس/i });
    expect(link).toHaveAttribute('href', '/products?categorySlug=sausages-deli-meats');

    const img = screen.getByRole('img', { name: 'سوسیس و کالباس' });
    expect(img).toHaveAttribute('src', '/images/categories/sausages-deli-meats.png');
    expect(img.parentElement).toHaveClass('rounded-full', 'overflow-hidden', 'aspect-square');
    expect(screen.getByText('سوسیس و کالباس')).toBeInTheDocument();
  });

  it('resolves legacy alias slugs to their corresponding category image', () => {
    render(<CategoryMedallion slug="sausage-hotdog" nameFa="سوسیس و هات‌داگ" />);

    const img = screen.getByRole('img', { name: 'سوسیس و هات‌داگ' });
    expect(img).toHaveAttribute('src', '/images/categories/sausages-deli-meats.png');
  });

  it('renders a fallback icon when slug has no mapped image', () => {
    const { container } = render(
      <CategoryMedallion slug="unknown-future-category" nameFa="دسته جدید" />
    );

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('falls back to icon gracefully when image fails to load', () => {
    const { container } = render(
      <CategoryMedallion slug="pickles" nameFa="خیارشور" />
    );

    const img = screen.getByRole('img', { name: 'خیارشور' });
    fireEvent.error(img);

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(container.querySelector('svg')).toBeInTheDocument();
  });
});
