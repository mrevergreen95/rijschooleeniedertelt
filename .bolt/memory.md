# Project memory

## Product intent & audience

- Website voor **Rijschool Een Ieder Telt**, een rijschool in **Zaandam** (Zaanstreek). Site in het Nederlands.
- Doel: leads via meerstaps aanmeldformulier, telefoon en WhatsApp; lokale SEO-focus.
- 11 dienstpagina's (o.a. proefles, 2toDrive, tussentijdse toets, spoed, schakelauto) en 12 hyperlokale plaatspagina's in de Zaanstreek, plus **Pakketten & Tarieven**: 4 pakketten (Basic → Gold) en 9 losse tarieven.
- Statische pagina's: Over Mij (ik-vorm), Contact, Review, Privacyverklaring, Algemene Voorwaarden.

## Brand personality & voice

- Persoonlijke eenmansrijschool: ik-vorm op Over Mij/juridische pagina's, **je-vorm** in gebruikersgerichte copy.
- Vriendelijk en benaderbaar; nadruk op begeleiding, geduld en slaagkans.

## Visual design & UX direction

- Hero "Jouw rijschool in Zaandam" met zoomende foto, USP-strip, 4 specialisatiekaarten, filterbare dienstengrid, galerijcarrousel, donkere pakketten-sectie.
- Hero-achtergrond is een foto van een geslaagde leerling; donkere overlay blijft actief voor leesbaarheid van witte hero-tekst; afbeelding wordt als LCP preload geladen.
- **Kleurenpalet**: donkerblauw als basiskleur, aangevuld met lichtblauw **#5197f9** als accentkleur — specifiek voor tekst/accenten op donkere achtergronden (hero-accentwoord "Zaandam", "één vaste prijs" in pakketten, galerijaccenten). Donkerblauwe accenten alleen op lichte achtergronden; contrast op donkere hero's is expliciet aandachtspunt.
- Werkgebied-sectie: interactieve Leaflet-kaart (OpenStreetMap/CartoDB, geen API keys), Zaandam als hub + 12 plaats-pins; **geen postcode-input of formulier bij de kaart**. Map lazy-loads; pin-click opent plaatspagina.
- LeadForm: meerstaps (situatie, schakelauto/2toDrive/spoed, startmoment). Oude besparingscalculator-stap is volledig verwijderd.
- WhatsApp-interceptor-patroon (naam + mobiel eerst, één-tap bevestiging) behouden.
- Dienstpagina's: sticky formulier (desktop), in-content formulier (mobiel), TOC, FAQ-accordion. Plaatspagina's: hyperlokale content, wijken, aankomsttijd, kaart.
- **Homepage-galerij (hernieuwd)**: sectie heet "Geslaagde leerlingen in beeld" (thema: geslaagde leerlingen, in je-vorm). Foto's worden in smalle **portretmodus-frames** getoond — op desktop 4 naast elkaar, tablets 2, mobiel 1; schuifstap van de carrousel aangepast zodat kaarten netjes uitgelijnd blijven. Gebruiker wil geen verticale foto's afgesneden zien.

## Decisions, constraints & rationale

- Stack: **Astro v5 + Tailwind v4**, volledig statisch, geen database; Lucide-iconen; `@/`-alias conform `.bolt/prompt`.
- Leads via bestaande Webdash-webhookrouter; browser-side fotocompressie met offline recovery.
- SEO: unieke content per dienst/plaatspagina; cross-links; structured data (LocalBusiness, BreadcrumbList, FAQPage); dynamische sitemap (incl. /pakketten), robots.txt, canonicals, LCP-hero-preload.
- Blog met auto-index/sitemap; 4 artikelen; oude loodgieter-content volledig verwijderd.
- Build geverifieerd: **35 pagina's**, geen fouten (ook na galerij-aanpassing).

## Open questions & assumptions

- Contactgegevens (telefoon, e-mail, WhatsApp), openingstijden en aankomsttijden per plaats moeten mogelijk nog door de gebruiker geverifieerd worden.
- Gebruiker vroeg om review van Over Mij-teksten en pakketten/tarieven-pagina; reactie pending.
- Google-review-URL en Telegram-ID eerder gemist; bevestigen of die nu van toepassing zijn.
- Aankomsttijden op de kaart zijn zone-based aannames tot correctie.
- Galerijfoto's zijn (vermoedelijk) staand/gecropt materiaal; bevestigen of de portretframes met het definitieve fotomateriaal goed ogen.