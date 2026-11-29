# Tasks

## 1. Homepage Copy & Brand Alignment (TDD)

- [x] 1.1 Add failing unit test assertions in `shop/src/app/HomePage.test.tsx` for the updated condiments promo tile subtitle (`سس‌های دبه‌ای، کارتنی، تک‌نفره/فشاری و ساندویچی`), hero cold-chain brand highlight (`تهران کارو، سروش و رهنمود`), and `/brands` quick-link text (`تهران کارو، سروش، الکا، رهنمود و تبسم`); verify `npx vitest run src/app/HomePage.test.tsx` fails on the new assertions.
- [x] 1.2 Update `shop/src/components/home/PromoTiles.tsx` (`tile-condiments` subtitle) to `خیارشور ویژه ترد، ترشیجات اصیل و انواع سس‌های دبه‌ای، کارتنی، تک‌نفره/فشاری و ساندویچی` and verify the promo tile test assertion passes.
- [x] 1.3 Update `shop/src/components/home/HeroBanner.tsx` cold-chain brand list item to `تأمین روزانه از برندهای برتر تهران کارو، سروش و رهنمود` and verify the hero banner test assertion passes.
- [x] 1.4 Update `shop/src/app/HomePageClient.tsx` `/brands` quick-link text to `مشاهده برندهای معتبر (تهران کارو، سروش، الکا، رهنمود و تبسم)` and verify `npx vitest run src/app/HomePage.test.tsx` passes completely.

## 2. Storefront Verification

- [x] 2.1 Run `cd shop && npm test && npm run lint && npm run build` and verify all unit tests, ESLint checks, and the Next.js production build succeed with zero errors.
