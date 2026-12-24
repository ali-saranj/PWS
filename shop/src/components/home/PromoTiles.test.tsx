import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PromoTiles, DEFAULT_PROMO_TILES } from './PromoTiles';

describe('PromoTiles', () => {
  it('renders decorative background images with accessible attributes for all 3 default tiles', () => {
    render(<PromoTiles />);

    const expectedImages: Record<string, string> = {
      'tile-sausage': '/images/promo-sausage-banner.jpg',
      'tile-dairy': '/images/promo-cheese-banner.jpg',
      'tile-condiments': '/images/promo-condiments-banner.jpg',
    };

    Object.entries(expectedImages).forEach(([id, src]) => {
      const img = screen.getByTestId(`promo-tile-bg-image-${id}`);
      expect(img).toBeInTheDocument();
      expect(img.tagName).toBe('IMG');
      expect(img).toHaveAttribute('src', src);
      expect(img).toHaveAttribute('alt', '');
      expect(img).toHaveAttribute('aria-hidden', 'true');
    });
  });

  it('renders RTL-aware colored gradient overlays above each tile background image', () => {
    render(<PromoTiles />);

    DEFAULT_PROMO_TILES.forEach((tile) => {
      const overlay = screen.getByTestId(`promo-tile-overlay-${tile.id}`);
      expect(overlay).toBeInTheDocument();
      expect(overlay.className).toContain('bg-gradient-to-l');
    });
  });

  it('allows overriding tile backgroundImageSrc via tiles prop', () => {
    const customTiles = [
      {
        ...DEFAULT_PROMO_TILES[0],
        backgroundImageSrc: '/images/custom-promo.jpg',
      },
    ];
    render(<PromoTiles tiles={customTiles} />);

    const img = screen.getByTestId('promo-tile-bg-image-tile-sausage');
    expect(img).toHaveAttribute('src', '/images/custom-promo.jpg');
  });

  it('preserves titles, badges, subtitles, and CTA links for all 3 tiles', () => {
    render(<PromoTiles />);

    expect(screen.getByText('سوسیس، هات‌داگ و ژامبون ممتاز')).toBeInTheDocument();
    expect(screen.getByText('انواع پنیر پیتزا، گودا و ورقه‌ای')).toBeInTheDocument();
    expect(screen.getByText('سس‌های خاص، خیارشور و ترشیجات')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /مشاهده و خرید/i })).toHaveAttribute(
      'href',
      '/products?categorySlug=sausage-hotdog'
    );
    expect(screen.getByRole('link', { name: /مشاهده پنیرها/i })).toHaveAttribute(
      'href',
      '/products?categorySlug=dairy-cheese'
    );
    expect(screen.getByRole('link', { name: /خرید مزه‌جات/i })).toHaveAttribute(
      'href',
      '/products?categorySlug=pickles'
    );
  });
});
