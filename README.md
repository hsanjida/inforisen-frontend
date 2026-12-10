# Inforisen — SMM Panel Landing Page

A responsive, pixel-faithful implementation of the **Inforisen** SMM Panel landing page built from the provided Figma design.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **UI Library:** [React 19](https://react.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/postcss`) + custom CSS gradients and light/dark theme overrides
- **Animations:** [Framer Motion](https://www.framer.com/motion/) (scroll-triggered reveals, floating 3D elements, animated counters, and 3s sliding testimonial carousel)
- **Icons:** [Lucide React](https://lucide.dev/) + custom inline brand SVGs (`PaymentBrandIcon`)
- **Typography:** Loaded via `next/font/google` — `Geist`, `Geist Mono`, `Inter`, and `Poetsen One`

## Features

- **Dark Mode Default + Light Mode Toggle:** Matches the Figma dark theme (`#000000` / `#231f20` with `#ff8a3d` → `#fe6511` orange accents) with a working theme switcher in the header.
- **Interactive Service Tabs:** Switch between 13 social media & traffic platforms (`Facebook`, `Instagram`, `YouTube`, `LinkedIn`, `X (Twitter)`, `TikTok`, `Telegram`, `Spotify`, `Sound Cloud`, `Threads`, `Discord`, `Traffic`, `Shopee`) with animated showcase transitions.
- **Animated Stats & Sliders:** Scroll-triggered count-up metrics, interactive Key Features cards, expandable `Who Can Benefit` & `FAQ` accordions, and an auto-sliding testimonial carousel (3s interval, pauses on hover) with progress track.
- **Auth Modal:** Interactive Sign In / Create An Account modal triggered from header and section CTAs.
- **Extracted Figma Assets:** Raster assets and vector backgrounds (`hero-globe.svg`, `how-to-world-map.svg`, `benefit-waves.svg`, `why-choose-bg.svg`, and `paystation-logo.png`) stored in `public/figma/`.

## Project Structure

```text
src/
├── app/
│   ├── globals.css          # Tailwind v4 setup, theme variables, button/card styles
│   ├── layout.tsx           # Google Fonts & root layout
│   └── page.tsx             # Main landing page composition
├── components/
│   ├── AuthModal.tsx
│   ├── BenefitAndAffiliate.tsx
│   ├── BlogsPaymentsFooter.tsx
│   ├── CountriesAndFaq.tsx
│   ├── GlobalGrowthAndStats.tsx
│   ├── HeroSection.tsx
│   ├── HowToUseAndPayments.tsx
│   ├── KeyFeaturesAndStory.tsx
│   ├── KeyPowerGrid.tsx
│   ├── Navbar.tsx
│   ├── PaymentBrandIcon.tsx
│   ├── SectionTag.tsx
│   ├── ServicesSection.tsx
│   └── TrustAndTestimonials.tsx
└── data/
    └── inforisenData.ts     # Structured copy, stats, platforms, FAQs, blogs, gateways
```

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
