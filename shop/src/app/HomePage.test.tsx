import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import HomePage, { metadata } from './page';
import { useCartStore } from '@/lib/cartStore';

describe('HomePage', () => {
  beforeEach(() => {
    useCartStore.setState({
      items: [],
      isOpen: false,
    });
    // Reset global fetch mock if any
    vi.restoreAllMocks();
  });

  it('renders hero banner with headline, subtitle, discount pill and CTA', () => {
    render(<HomePage />);
    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1).toHaveTextContent('فروشگاه پروتئینی');
    expect(h1).toHaveTextContent('پروتئین ایرانی');
    expect(
      screen.getByText(/عرضه مستقیم تازه‌ترین سوسیس و ژامبون ممتاز، انواع پنیر پیتزا و گودا، سس‌های خاص، ترشیجات و خیارشور ترد با ارسال سریع در اصفهان/)
    ).toBeInTheDocument();
    expect(screen.getByText(/تخفیف‌های ویژه تا ۵۰٪/)).toBeInTheDocument();
    const ctaLink = screen.getByRole('link', { name: /خرید محصولات/i });
    expect(ctaLink).toBeInTheDocument();
    expect(ctaLink).toHaveAttribute('href', '/products');
    expect(
      screen.getByText('تأمین روزانه از برندهای برتر تهران کارو، سروش و رهنمود')
    ).toBeInTheDocument();
  });

  it('renders topical SEO intro section with internal links to categories, brands, wholesale, and shipping', () => {
    render(<HomePage />);
    expect(screen.getByRole('link', { name: /خرید سوسیس، کالباس و ژامبون/i })).toHaveAttribute('href', '/products?categorySlug=sausages-deli-meats');
    expect(screen.getByRole('link', { name: /خرید پنیر پیتزا و گودا/i })).toHaveAttribute('href', '/products?categorySlug=cheese');
    expect(screen.getByRole('link', { name: /خرید خیارشور ممتاز/i })).toHaveAttribute('href', '/products?categorySlug=pickles');
    expect(screen.getByRole('link', { name: /خرید ترشیجات/i })).toHaveAttribute('href', '/products?categorySlug=pickled-vegetables');
    expect(screen.getByRole('link', { name: /خرید سس و چاشنی/i })).toHaveAttribute('href', '/products?categorySlug=sauces-condiments');
    expect(screen.getByRole('link', { name: /خرید عمده سوسیس و کالباس و مواد اولیه فست‌فود/i })).toHaveAttribute('href', '/wholesale');
    expect(screen.getByRole('link', { name: /ارسال سریع با بسته‌بندی عایق و زنجیره سرد/i })).toHaveAttribute('href', '/shipping');
    const brandsLink = screen.getByRole('link', { name: /مشاهده برندهای معتبر/i });
    expect(brandsLink).toHaveAttribute('href', '/brands');
    expect(brandsLink).toHaveTextContent(
      'مشاهده برندهای معتبر (تهران کارو، سروش، الکا، رهنمود و تبسم)'
    );
  });

  it('renders dynamic category circles from /api/shop/catalog/home with uploaded imageUrl and hides when empty', async () => {
    vi.spyOn(global, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        categories: [
          {
            id: 9,
            nameFa: 'سوسیس و کالباس',
            slug: 'sausages-deli-meats',
            imageUrl: '/media/categories/9/sausages-400.webp',
          },
          {
            id: 10,
            nameFa: 'دسته بدون تصویر',
            slug: 'no-image-cat',
            imageUrl: null,
          },
        ],
        specialOffers: [],
        popularProducts: [],
      }),
    } as Response);

    render(<HomePage />);

    const categorySection = await screen.findByRole('region', { name: 'دسته‌بندی‌های اصلی' });
    const scrollContainer = categorySection.querySelector('[data-testid="category-scroll-strip"]');
    expect(scrollContainer).toHaveClass('flex', 'overflow-x-auto');

    const img = await within(categorySection).findByRole('img', { name: 'سوسیس و کالباس' });
    expect(img).toHaveAttribute('src', '/media/categories/9/sausages-400.webp');
    expect(within(categorySection).getByText('دسته بدون تصویر')).toBeInTheDocument();
    expect(within(categorySection).queryByRole('img', { name: 'دسته بدون تصویر' })).not.toBeInTheDocument();
    expect(within(categorySection).queryByText('خیارشور')).not.toBeInTheDocument();

    const allCategoriesLink = within(categorySection).getByRole('link', { name: /مشاهده همه/i });
    expect(allCategoriesLink).toHaveAttribute('href', '/categories');

    const sausageCircleLink = within(categorySection).getByRole('link', { name: /سوسیس و کالباس/i });
    expect(sausageCircleLink).toHaveAttribute('href', '/products?categorySlug=sausages-deli-meats');
  });

  it('renders promotional tiles with titles, discount badges, and links to /products', () => {
    render(<HomePage />);
    expect(screen.getByText(/سوسیس، هات‌داگ و ژامبون ممتاز/)).toBeInTheDocument();
    expect(screen.getByText(/انواع پنیر پیتزا، گودا و ورقه‌ای/)).toBeInTheDocument();
    expect(screen.getByText(/سس‌های خاص، خیارشور و ترشیجات/)).toBeInTheDocument();
    expect(
      screen.getByText(
        'خیارشور ویژه ترد، ترشیجات اصیل و انواع سس‌های دبه‌ای، کارتنی، تک‌نفره/فشاری و ساندویچی'
      )
    ).toBeInTheDocument();

    const promoLinks = screen.getAllByRole('link', { name: /(مشاهده و خرید|مشاهده پنیرها|خرید مزه‌جات)/i });
    expect(promoLinks[0]).toHaveAttribute('href', '/products?categorySlug=sausage-hotdog');
  });

  it('renders special offers carousel section with header and products', () => {
    render(<HomePage />);
    expect(
      screen.getByRole('heading', { name: 'پیشنهادهای شگفت‌انگیز' })
    ).toBeInTheDocument();
    expect(screen.getAllByText('مشاهده همه').length).toBeGreaterThan(0);
  });

  it('renders value badges including fast courier delivery banner', () => {
    render(<HomePage />);
    expect(
      screen.getByText(/تحویل سریع درب منزل با بسته‌بندی ایمن و استاندارد/)
    ).toBeInTheDocument();
  });

  it('renders popular products carousel section with star ratings and products', () => {
    render(<HomePage />);
    expect(screen.getByText('پرفروش‌ترین محصولات')).toBeInTheDocument();
  });

  it('increments cart count when clicking "افزودن به سبد"', () => {
    render(<HomePage />);
    expect(useCartStore.getState().getTotalItems()).toBe(0);

    const addButtons = screen.getAllByRole('button', { name: /افزودن به سبد/i });
    expect(addButtons.length).toBeGreaterThan(0);

    fireEvent.click(addButtons[0]);

    expect(useCartStore.getState().getTotalItems()).toBeGreaterThan(0);
  });

  it('exports exact SEO title for فروشگاه پروتئینی | پروتئین ایرانی without template duplication', () => {
    expect(metadata.title).toEqual({
      absolute: 'فروشگاه پروتئینی | پروتئین ایرانی',
    });
    expect(metadata.description).toContain('فروشگاه پروتئینی');
    expect(metadata.description).toContain('پروتئین ایرانی');
    expect(metadata.openGraph?.title).toBe('فروشگاه پروتئینی | پروتئین ایرانی');
    expect(metadata.alternates?.canonical).toBe('https://proteinirany.ir/');
  });
});
