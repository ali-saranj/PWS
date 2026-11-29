# Proposal

## Why

The storefront homepage currently displays inaccurate product categorization ("انواع سس‌های دیپ و ساندویچ") and outdated third-party brand names ("آندره، ۲۰۲ و کاله") that do not reflect the store's actual sauce packaging formats or stocked supplier brands. Updating these homepage sections aligns customer-facing messaging with real inventory and wholesale/retail offerings.

## What Changes

- Update the condiments promotional tile subtitle in `PromoTiles.tsx` to replace "انواع سس‌های دیپ و ساندویچ" with packaging-based sauce categories: "سس‌های دبه‌ای، کارتنی، تک‌نفره/فشاری و ساندویچی".
- Update the hero cold-chain card brand highlight in `HeroBanner.tsx` to list "تهران کارو، سروش و رهنمود" instead of "آندره، ۲۰۲ و کاله".
- Update the homepage bottom quick-links brand pill in `HomePageClient.tsx` to list "تهران کارو، سروش، الکا، رهنمود و تبسم" instead of "آندره، کاله، ۲۰۲ و سروش".
- Add unit test assertions covering the updated promo tile copy, hero banner brand highlight, and homepage brand quick-link text.

## Capabilities

### New Capabilities
- `storefront/homepage-merchandising`: Defines the storefront homepage promotional tile copy, hero cold-chain brand highlights, and quick-link reputable brand callouts.

### Modified Capabilities

## Impact

- `shop/src/components/home/PromoTiles.tsx`
- `shop/src/components/home/HeroBanner.tsx`
- `shop/src/app/HomePageClient.tsx`
- `shop/src/app/HomePage.test.tsx` (and/or component unit tests for `PromoTiles` and `HeroBanner`)
- No backend API, database schema, or routing changes required.
