# Disha (working name) website

Developer handoff notes: see HANDOFF.md.

Next.js 15, React 19, TypeScript, Tailwind CSS 4. Public website only (admin dashboard is a later phase).

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## Replace before launch
- lib/site.ts: brand name, phone, WhatsApp, email, address, social links (all PLACEHOLDER)
- lib/data/*: demo courses, universities, FAQs, articles, testimonials
- Photography: none included. Add licensed images and place them in public/images.
- Legal pages are drafts and need legal review.

## Backend integration
Enquiries are saved to browser localStorage only (lib/leads.ts, function saveLead). Replace it with a server route that validates, rate limits, stores and notifies. OTP is not implemented.
Set NEXT_PUBLIC_SITE_URL and optionally NEXT_PUBLIC_GA_ID (loads only after visitor consent).
# ed-tech
