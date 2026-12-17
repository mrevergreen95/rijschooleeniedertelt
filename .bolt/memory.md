# Project memory

## Product intent & audience

- Website is now for **Rijschool Een Ieder Telt**, a driving school in **Zaandam** (Zaanstreek). Fully rebuilt from the previous loodgieter/ABC Loodgieter project; no Heerlen/Parkstad references remain. Site language: Dutch.
- Goal: leads via a multi-step application form, phone and WhatsApp; local SEO focus.
- Services organized as 11 service pages (incl. trial lesson, 2toDrive, tussentijdse toets, spoed, schakelauto, etc.) and 12 hyperlocal place pages across the Zaanstreek, plus a **Pakketten & Tarieven** page: 4 packages (Basic → Gold, incl. free trial lesson, practical exam, installment payment) plus 9 standalone exam/extra rates.
- Static pages: Over Mij (first-person, sections: Over mij, Ontstaan, Toekomst, Waarom kiezen), Contact, Review, Privacyverklaring, Algemene Voorwaarden.

## Brand personality & voice

- Personal, one-person driving school: ik-vorm on the Over Mij / legal pages, **je-vorm** throughout user-facing copy (forms, success/error messages).
- Friendly and approachable rather than corporate; emphasis on guidance, patience and exam success.

## Visual design & UX direction

- Hero "Jouw rijschool in Zaandam" with zooming photo, USP strip, 4 specialization cards, filterable services grid, gallery carousel, blog section, dark packages teaser.
- Work-area section: interactive Leaflet map (OpenStreetMap/CartoDB tiles, no API keys) with Zaandam as main hub plus 12 Zaanstreek place pins; **no postcode input or form at the map** (previously explicitly removed). Map lazy-loads on scroll; pin click opens place page.
- LeadForm: multi-step questions about driving lessons (situation, schakelauto/2toDrive/spoed, start moment). The former savings-calculator ("Besparingscheck") step was **fully removed**, including its JS.
- WhatsApp-interceptor pattern (capture name + mobile first, one-tap confirmation) retained.
- Service pages: sticky form (desktop), in-content form (mobile), TOC, FAQ accordion. Place pages: hyperlocal content, neighborhoods, arrival time, embedded map.
- New hero + 4 specialization images, 6 gallery images, og image; old plumber imagery removed.

## Decisions, constraints & rationale

- Stack: **Astro v5 + Tailwind v4**, fully static, no database; Lucide icons only; `@/` alias per `.bolt/prompt` (not restated further).
- Leads via existing Webdash webhook router to portal + notifications; browser-side photo compression with offline recovery.
- SEO: unique content per service and place page; cross-links services ↔ places ↔ blog; structured data (LocalBusiness, BreadcrumbList, FAQPage); dynamic sitemap (now includes /pakketten), robots.txt, canonicals, social tags, LCP hero preload.
- Blog engine with auto-updating index/sitemap; 4 new articles (trial lesson, tussentijdse toets, driving anxiety/fear of failure, 2toDrive for parents) with matching images; old plumber articles deleted.
- Build verified: **35 pages**, no errors; leftover missing `packages` import on homepage fixed; no residual plumber/Parkstad/Heerlen references anywhere.

## Open questions & assumptions

- Contact details (phone, email, WhatsApp number), opening hours and exact arrival times per place now reflect the driving school but may need verification from the user.
- User asked to review the Over Mij texts and the packages/tariffs page for copy adjustments; response pending.
- Google-review URL and Telegram-ID were previously missing; confirm whether they apply now.
- Arrival times on the map are zone-based assumptions until corrected.