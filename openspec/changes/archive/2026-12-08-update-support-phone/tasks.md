# Tasks

## 1. Update Support Telephone Configuration & Tests

- [x] 1.1 Update expected support telephone to `۰۹۱۳۴۸۲۸۱۵۳` in `shop/src/components/Footer.test.tsx` and `shop/src/lib/jsonLd.test.ts`, and verify both tests fail against the old number (`cd shop && npx vitest run src/components/Footer.test.tsx src/lib/jsonLd.test.ts`).
- [x] 1.2 Update `BRAND.phoneFa` to `'۰۹۱۳۴۸۲۸۱۵۳'` and `BRAND.phoneRaw` to `'09134828153'` in `shop/src/config/branding.ts`, and verify both unit tests pass (`cd shop && npx vitest run src/components/Footer.test.tsx src/lib/jsonLd.test.ts`).

## 2. Storefront Verification

- [x] 2.1 Verify zero remaining references to the old support number (`35323240` / `۳۵۳۲۳۲۴۰`) in `shop/src/` and confirm full storefront suite, lint, and production build pass (`cd shop && npm test && npm run lint && npm run build`).
