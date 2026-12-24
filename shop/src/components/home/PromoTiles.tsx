import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Sparkles, Flame, ShieldCheck, Tag } from 'lucide-react';

export interface PromoTileData {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  ctaText: string;
  href: string;
  bgGradient: string;
  overlayGradient: string;
  vignetteGradient: string;
  backgroundImageSrc?: string;
  badgeBg: string;
  textColor: string;
  icon: 'flame' | 'shield' | 'tag';
}

export const DEFAULT_PROMO_TILES: PromoTileData[] = [
  {
    id: 'tile-sausage',
    title: 'سوسیس، هات‌داگ و ژامبون ممتاز',
    subtitle: 'انواع فرآورده‌های گوشتی تازه از بهترین برندها با کیفیت و طعم درجه یک',
    badge: 'تازه و باکیفیت',
    ctaText: 'مشاهده و خرید',
    href: '/products?categorySlug=sausage-hotdog',
    bgGradient: 'from-rose-600 via-rose-700 to-rose-900',
    overlayGradient: 'from-rose-900/92 via-rose-800/80 to-rose-700/60',
    vignetteGradient: 'from-rose-950/45 via-transparent to-rose-900/20',
    backgroundImageSrc: '/images/promo-sausage-banner.jpg',
    badgeBg: 'bg-white/20 text-white border-white/30',
    textColor: 'text-rose-100',
    icon: 'flame',
  },
  {
    id: 'tile-dairy',
    title: 'انواع پنیر پیتزا، گودا و ورقه‌ای',
    subtitle: 'پنیرهای فرآوری‌شده کش‌دار، ورقه‌ای برگر، گودا و چدار با تضمین کیفیت',
    badge: 'تنوع ویژه پنیر',
    ctaText: 'مشاهده پنیرها',
    href: '/products?categorySlug=dairy-cheese',
    bgGradient: 'from-emerald-600 via-emerald-700 to-teal-800',
    overlayGradient: 'from-emerald-900/92 via-emerald-800/80 to-teal-700/60',
    vignetteGradient: 'from-emerald-950/45 via-transparent to-emerald-900/20',
    backgroundImageSrc: '/images/promo-cheese-banner.jpg',
    badgeBg: 'bg-emerald-500/30 text-emerald-100 border-emerald-400/30',
    textColor: 'text-emerald-100',
    icon: 'shield',
  },
  {
    id: 'tile-condiments',
    title: 'سس‌های خاص، خیارشور و ترشیجات',
    subtitle: 'خیارشور ویژه ترد، ترشیجات اصیل و انواع سس‌های دبه‌ای، کارتنی، تک‌نفره/فشاری و ساندویچی',
    badge: 'چاشنی‌های لذیذ',
    ctaText: 'خرید مزه‌جات',
    href: '/products?categorySlug=pickles',
    bgGradient: 'from-amber-500 via-amber-600 to-amber-700',
    overlayGradient: 'from-amber-800/92 via-amber-700/80 to-amber-600/60',
    vignetteGradient: 'from-amber-950/45 via-transparent to-amber-900/20',
    backgroundImageSrc: '/images/promo-condiments-banner.jpg',
    badgeBg: 'bg-white/20 text-white border-white/30',
    textColor: 'text-amber-100',
    icon: 'tag',
  },
];

export interface PromoTilesProps {
  tiles?: PromoTileData[];
}

export const PromoTiles: React.FC<PromoTilesProps> = ({
  tiles = DEFAULT_PROMO_TILES,
}) => {
  return (
    <section className="py-4" aria-label="پیشنهادهای ویژه و بنرهای تبلیغاتی">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {tiles.map((tile) => {
          return (
            <div
              key={tile.id}
              className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${tile.bgGradient} p-6 text-white shadow-md hover:shadow-lg transition-all duration-300 flex flex-col justify-between min-h-[190px]`}
            >
              {/* Appetizing category background image */}
              {tile.backgroundImageSrc && (
                <img
                  src={tile.backgroundImageSrc}
                  alt=""
                  aria-hidden="true"
                  data-testid={`promo-tile-bg-image-${tile.id}`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-center opacity-55 scale-[1.02] group-hover:scale-105 transition-transform duration-500 pointer-events-none select-none"
                />
              )}

              {/* RTL-aware colored brand gradient scrim for crisp text legibility */}
              <div
                data-testid={`promo-tile-overlay-${tile.id}`}
                className={`absolute inset-0 bg-gradient-to-l ${tile.overlayGradient} pointer-events-none`}
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t ${tile.vignetteGradient} pointer-events-none`}
              />

              {/* Decorative shapes */}
              <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none" />
              <div className="absolute right-0 -top-8 w-24 h-24 bg-black/10 rounded-full blur-lg pointer-events-none" />

              <div className="relative z-10 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  {tile.badge ? (
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold border backdrop-blur-sm ${tile.badgeBg}`}
                    >
                      <Sparkles className="w-3 h-3" />
                      {tile.badge}
                    </span>
                  ) : (
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border backdrop-blur-sm ${tile.badgeBg}`}
                    >
                      <ShieldCheck className="w-3 h-3" />
                      تضمین سلامت
                    </span>
                  )}
                  {tile.icon === 'flame' && <Flame className="w-5 h-5 text-amber-300 animate-bounce" />}
                  {tile.icon === 'shield' && <ShieldCheck className="w-5 h-5 text-emerald-200" />}
                  {tile.icon === 'tag' && <Tag className="w-5 h-5 text-amber-200" />}
                </div>

                <h3 className="text-lg sm:text-xl font-bold leading-snug drop-shadow-sm pt-1">
                  {tile.title}
                </h3>
                <p className={`text-xs ${tile.textColor} line-clamp-2 leading-relaxed`}>
                  {tile.subtitle}
                </p>
              </div>

              <div className="relative z-10 pt-4">
                <Link
                  href={tile.href}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-white text-gray-900 hover:bg-gray-100 active:scale-95 text-xs sm:text-sm font-bold rounded-xl shadow-sm transition-all"
                >
                  <span>{tile.ctaText}</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default PromoTiles;
