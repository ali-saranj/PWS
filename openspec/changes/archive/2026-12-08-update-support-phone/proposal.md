# Proposal

## Why

The store's official customer support phone number is changing from the Isfahan landline (`۰۳۱-۳۵۳۲۳۲۴۰`) to the mobile support number `09134828153` (`۰۹۱۳۴۸۲۸۱۵۳`). Updating the centralized storefront brand configuration ensures customers see the active support line across all pages and structured data.

## What Changes

- Replace the official support telephone in the storefront branding configuration (`shop/src/config/branding.ts`):
  - `phoneFa`: `'۰۳۱-۳۵۳۲۳۲۴۰'` → `'۰۹۱۳۴۸۲۸۱۵۳'`
  - `phoneRaw`: `'03135323240'` → `'09134828153'`
- Update unit tests asserting the support telephone in `Footer.test.tsx` and `jsonLd.test.ts`.
- Keep all existing page layouts, copy, and `tel:` link behavior unchanged (out of scope: adding new `tel:` links or retaining the old landline alongside the mobile number).

## Capabilities

### New Capabilities

### Modified Capabilities
- `store/branding`: Update `Support and Contact Point Identification` requirement and scenarios to specify the official support telephone `۰۹۱۳۴۸۲۸۱۵۳` instead of `۰۳۱-۳۵۳۲۳۲۴۰`.

## Impact

- **Storefront (`shop/`)**: `shop/src/config/branding.ts` (propagates automatically to `Footer.tsx`, `TrustPageContainer.tsx`, `/contact`, `/wholesale`, `/payment-methods`, `/track/[trackingCode]`, and `jsonLd.ts`), plus `Footer.test.tsx` and `jsonLd.test.ts`.
- **Backend (`api/`) & Admin (`admin/`)**: No changes required (no references to the support telephone).
