# Monsoon Salon & Spa — Website

Premium salon & spa website built per the Phase 1 (Business Strategy) and
Phase 1.5 (Creative Direction & UX Blueprint) documents.

## Stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS v4 (CSS-based `@theme` design tokens in `src/index.css`)
- Framer Motion (component-level micro-interactions)
- GSAP + ScrollTrigger (hero entrance choreography, bridal parallax/mask reveal)
- lucide-react (iconography)

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

## Project structure

```
src/
├── components/
│   ├── ui/          Button, Container, SectionHeading - shared primitives
│   ├── layout/       Navbar, Footer, FloatingCTA (WhatsApp / sticky mobile bar)
│   └── sections/     Hero, About, Services, WhyChooseUs, BridalHighlight,
│                      Gallery, Testimonials, PricingPreview, FAQ, Contact
├── lib/utils.ts       cn() class merge helper
├── index.css          Design tokens (color, type, radius, spacing) + base styles
└── App.tsx            Homepage section assembly, in blueprint order
```

## Design system

All design tokens (color, typography, spacing, radius) live in `src/index.css`
under the Tailwind v4 `@theme` block, matching the Phase 1.5 Creative
Direction document exactly - update tokens there to restyle the whole site
consistently.

## Notes for next steps

- Photography is currently sourced from Unsplash placeholders - swap in real
  salon/bridal photography per the Photography Direction section before launch.
- Contact form currently simulates submission client-side; wire to a real
  backend/email service (e.g. Formspree, a serverless function, or Netlify
  Forms) before production use.
- Google Maps embed uses a generic Andheri West query string - replace with
  the exact business place embed link once available.
- Replace placeholder phone number (+91 98765 43210) throughout with the
  real business WhatsApp/phone number.
