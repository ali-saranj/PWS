# storefront/homepage-merchandising Specification

## Purpose

Defines the storefront homepage promotional tile copy, hero cold-chain brand highlights, and quick-link reputable brand callouts so customer-facing merchandising reflects actual packaging formats and stocked supplier brands.

## Requirements

### Requirement: Condiments Promotional Tile Packaging Copy
The storefront homepage condiments promotional tile SHALL describe sauce offerings by packaging format (`سس‌های دبه‌ای، کارتنی، تک‌نفره/فشاری و ساندویچی`) rather than dip sauces.

#### Scenario: Customer views the condiments promotional tile on the homepage
- **WHEN** a user loads the storefront homepage
- **THEN** the condiments promotional tile subtitle displays `خیارشور ویژه ترد، ترشیجات اصیل و انواع سس‌های دبه‌ای، کارتنی، تک‌نفره/فشاری و ساندویچی`
- **AND** it does not display `سس‌های دیپ`

### Requirement: Hero Cold-Chain Brand Highlight
The storefront homepage hero cold-chain card SHALL highlight daily supply from `تهران کارو، سروش و رهنمود`.

#### Scenario: Customer views the hero cold-chain standard card
- **WHEN** a user loads the storefront homepage
- **THEN** the hero cold-chain list displays `تأمین روزانه از برندهای برتر تهران کارو، سروش و رهنمود`
- **AND** it does not display `آندره`، `۲۰۲`، or `کاله`

### Requirement: Homepage Quick-Link Reputable Brands Callout
The storefront homepage SEO intro section SHALL display a quick-link pill to `/brands` listing `تهران کارو، سروش، الکا، رهنمود و تبسم`.

#### Scenario: Customer views the reputable brands quick-link on the homepage
- **WHEN** a user loads the storefront homepage
- **THEN** the `/brands` quick-link displays `مشاهده برندهای معتبر (تهران کارو، سروش، الکا، رهنمود و تبسم)`
- **AND** it does not display `آندره`، `کاله`، or `۲۰۲`
