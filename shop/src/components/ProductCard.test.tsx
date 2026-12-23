import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import { ProductCard } from './ProductCard';
import { useCartStore } from '@/lib/cartStore';

describe('ProductCard Component', () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
  });

  const sampleProduct = {
    id: 10,
    slug: 'smoked-turkey-ham',
    nameFa: 'ژامبون بوقلمون دودی',
    brandNameFa: 'آندره',
    priceToman: 240000,
    compareAtPriceToman: 300000,
    discountPercent: 20,
    inStock: true,
    totalStock: 50,
    badges: ['ویژه'],
    defaultVariantId: 101,
  };

  it('renders product information with Persian price and discount', () => {
    render(<ProductCard product={sampleProduct as any} />);

    expect(screen.getByText('ژامبون بوقلمون دودی')).toBeDefined();
    expect(screen.getByText('آندره')).toBeDefined();
    expect(screen.getByText(/۲۴۰/)).toBeDefined();
    expect(screen.getByText('٪')).toBeDefined();
    expect(screen.getByText('۲۰')).toBeDefined();
  });

  it('renders brand as link to /products?brandId={id} when brandId is provided', () => {
    render(<ProductCard product={{ ...sampleProduct, brandId: 5 } as any} />);

    const brandLink = screen.getByRole('link', { name: 'آندره' });
    expect(brandLink).toBeDefined();
    expect(brandLink).toHaveAttribute('href', '/products?brandId=5');
  });

  it('shows out of stock badge when inStock is false', () => {
    render(<ProductCard product={{ ...sampleProduct, inStock: false } as any} />);

    expect(screen.getAllByText('ناموجود').length).toBeGreaterThan(0);
  });

  it('adds product with defaultVariantId to cart when clicking quick add', () => {
    render(<ProductCard product={sampleProduct as any} />);

    const addButton = screen.getByRole('button', { name: /افزودن به سبد/i });
    fireEvent.click(addButton);

    const items = useCartStore.getState().items;
    expect(items).toHaveLength(1);
    expect(items[0].productId).toBe(10);
    expect(items[0].variantId).toBe(101);
    expect(items[0].priceToman).toBe(240000);
  });

  it('links directly to /products/:slug without redirect path', () => {
    render(<ProductCard product={sampleProduct as any} />);

    const links = screen.getAllByRole('link', { name: /ژامبون بوقلمون دودی/i });
    expect(links.length).toBeGreaterThan(0);
    expect(links[0]).toHaveAttribute('href', '/products/smoked-turkey-ham');
  });

  it('transitions to in-cart stepper after adding, supports increment/decrement, and removes item at qty 1', () => {
    render(<ProductCard product={sampleProduct as any} />);

    fireEvent.click(screen.getByRole('button', { name: /افزودن به سبد/i }));

    // Add button replaced by in-cart stepper showing 1 and remove button
    expect(screen.queryByRole('button', { name: /افزودن به سبد/i })).not.toBeInTheDocument();
    expect(screen.getByText('۱')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /حذف محصول/i })).toBeInTheDocument();

    // Increment to 2
    fireEvent.click(screen.getByRole('button', { name: /افزایش تعداد/i }));
    expect(useCartStore.getState().items[0].quantity).toBe(2);
    expect(screen.getByText('۲')).toBeInTheDocument();

    // Decrement back to 1
    fireEvent.click(screen.getByRole('button', { name: /کاهش تعداد/i }));
    expect(useCartStore.getState().items[0].quantity).toBe(1);

    // Click remove at qty 1 -> reverts to Add button
    fireEvent.click(screen.getByRole('button', { name: /حذف محصول/i }));
    expect(useCartStore.getState().items).toHaveLength(0);
    expect(screen.getByRole('button', { name: /افزودن به سبد/i })).toBeInTheDocument();
  });

  it('allows keyboard entry of quantity on product card and removes when 0 is entered', () => {
    render(<ProductCard product={sampleProduct as any} />);

    fireEvent.click(screen.getByRole('button', { name: /افزودن به سبد/i }));

    // Click quantity number to type Persian digits
    fireEvent.click(screen.getByRole('button', { name: /تغییر تعداد با کیبورد/i }));
    const input = screen.getByRole('textbox', { name: /تعداد/i });
    fireEvent.change(input, { target: { value: '۶' } });
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(useCartStore.getState().items[0].quantity).toBe(6);
    expect(screen.getByText('۶')).toBeInTheDocument();

    // Typing 0 removes item from cart
    fireEvent.click(screen.getByRole('button', { name: /تغییر تعداد با کیبورد/i }));
    const input2 = screen.getByRole('textbox', { name: /تعداد/i });
    fireEvent.change(input2, { target: { value: '0' } });
    fireEvent.keyDown(input2, { key: 'Enter' });

    expect(useCartStore.getState().items).toHaveLength(0);
    expect(screen.getByRole('button', { name: /افزودن به سبد/i })).toBeInTheDocument();
  });
});
