import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { HeroBanner } from './HeroBanner';

describe('HeroBanner', () => {
  it('renders the default decorative deli background image with accessible attributes', () => {
    render(<HeroBanner />);

    const bgImg = screen.getByTestId('hero-banner-bg-image');
    expect(bgImg).toBeInTheDocument();
    expect(bgImg.tagName).toBe('IMG');
    expect(bgImg).toHaveAttribute('src', '/images/hero-deli-banner.jpg');
    expect(bgImg).toHaveAttribute('alt', '');
    expect(bgImg).toHaveAttribute('aria-hidden', 'true');
  });

  it('allows overriding the background image via backgroundImageSrc prop', () => {
    render(<HeroBanner backgroundImageSrc="/images/custom-hero.jpg" />);

    const bgImg = screen.getByTestId('hero-banner-bg-image');
    expect(bgImg).toHaveAttribute('src', '/images/custom-hero.jpg');
  });

  it('renders the emerald brand gradient overlay above the background image', () => {
    render(<HeroBanner />);

    const overlay = screen.getByTestId('hero-banner-overlay');
    expect(overlay).toBeInTheDocument();
    expect(overlay.className).toContain('bg-gradient-to-l');
    expect(overlay.className).toContain('from-emerald-800');
  });

  it('preserves headline, subtitle, discount pill, CTAs, and cold-chain feature card', () => {
    render(<HeroBanner />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('پروتئین ایرانی');
    expect(screen.getByText(/تخفیف‌های ویژه تا ۵۰٪/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /خرید محصولات/i })).toHaveAttribute('href', '/products');
    expect(screen.getByRole('link', { name: /پیشنهادهای شگفت‌انگیز/i })).toHaveAttribute('href', '/discounts');
    expect(screen.getByText('زنجیره سرمایش اختصاصی')).toBeInTheDocument();
  });
});
