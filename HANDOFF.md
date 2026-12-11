# Disha website: developer handoff

Status: front end complete and building. Backend, real contact details, real content and legal review are still open.

## Run it
    npm install
    npm run dev                 # http://localhost:3000
    npm run build && npm start  # production check
Node 20 or newer. Stack: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4.

## Where things are
- `app/page.tsx`: the home page. Static markup plus client islands. Styles are in `app/landing.css`, scoped under `.dl` so they cannot affect other pages.
- `lib/landing-effects.ts`: the home page's motion and interactions (hero arrows, shortlist board, chat, pinned scroll funnel, ledger rows, closing arrow loop, pause control). Ported directly from `reference/landing-reference.html`, so it is plain DOM code with `// @ts-nocheck`. It returns a disposer and is started by `components/landing/LandingEffects.tsx`. Rewriting it as typed React is optional follow-up work.
- `components/landing/CallbackForm.tsx` and `PartnerBand.tsx` (partner band and both dialogs): React forms on the shared lead layer.
- `components/MobileEnquiryBar.tsx`: phone action bar. Hidden at the top of the home page and while `#callback` is on screen.
- `app/globals.css`: design tokens (`@theme`). Fonts are Newsreader (headings) and Geist (body), loaded through `@fontsource-variable`. Headings sit in `@layer base` so utility classes can override them.
- `lib/site.ts`: brand and contact details. `lib/data/*`: demo content. `lib/forms.ts`: validators and form definitions. `lib/leads.ts`: lead storage.
- `reference/landing-reference.html`: approved single-file design reference. Use it to compare behaviour.

## Must do before launch
1. **Backend for enquiries.** `saveLead()` in `lib/leads.ts` writes to localStorage only. Replace it with a server route that validates, rate limits, stores and notifies. Keep the same input and return shape (`Lead` with `id`) so the three forms need no changes. Server-side validation must repeat the client rules: Indian mobile `/^(?:\+91|91|0)?[6-9]\d{9}$/`, consent required, honeypot field `website` must be empty.
2. **Lead types and fields now sent.**
   - `student` or `professional` (callback form): fullName, mobile, audience (Student, Parent or Working professional), stage, cityState, language, callTime.
   - `institution` (partner dialog): institution, fullName, designation, email, mobile, institutionType, message (optional).
   - Marketing consent is sent as false. Attribution comes from `captureAttribution()`.
3. **Placeholders** in `lib/site.ts`: name, phone, WhatsApp, email, address, hours, social links. Search for `PLACEHOLDER`. The home page shows a visible placeholder note under the call and WhatsApp buttons; remove that line in `app/page.tsx` once real numbers are in.
4. **Environment:** `NEXT_PUBLIC_SITE_URL` (canonical URL, sitemap, share tags), optional `NEXT_PUBLIC_GA_ID` (loads only after consent).
5. **Share image:** add `app/opengraph-image.png` (1200x630) and a title and description review.
6. **Content:** all institutions, courses, FAQs, articles and testimonials are demo data. Fees, rankings and placement figures must appear only once verified. No testimonials until real, consented ones exist.
7. **Copy needing business sign-off:** the three commitments under "Three things we will not do" and the policy lines in the "How listings work" dialog.
8. **Legal pages** (privacy, terms, disclaimer) are drafts and need legal review.
9. **Photography:** none included. Add licensed images under `public/images`.

## Product rules to keep
- No guarantees of admission, jobs or salary. No invented ratings, rankings, fees or placement numbers.
- "Official Partner" label only for confirmed partners; otherwise "Information listing".
- Commission terms are never shown publicly.
- OTP is a future integration and is not implemented.

## Accessibility and QA already done
- axe-core (WCAG 2A and 2AA) reports no violations on the home page and the inner pages that were scanned, at desktop and phone widths.
- Touch targets are at least 44px, the skip link works, dialogs trap and restore focus, reduced motion is respected, and a visible pause control stops all decorative motion (preference stored in localStorage).
- Not tested: Safari, Firefox, real phones, screen readers. Please run these before launch.

## Known limits
- The Logo uses `public/logo.png` and `logo-light.png` (transparent PNGs cut from the supplied image). Replace them with the original vector or SVG files when available.
- The logo navy (about `#04305A`) differs slightly from the page token `#173B5B`. Align the tokens to the logo if the brand team wants one set.
- Primary buttons use `#1A6E52` (emerald-deep), not `#238B68`, because the lighter green fails text contrast at button size.
- Admin dashboard and CRM are a later phase and are not in this repo.
