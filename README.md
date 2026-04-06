# Dhansamrat Toy Mart — Static Website

A premium, static single-brand website for **Dhansamrat Toy Mart**, inspired by bold sections, full-width hero, animated counters, franchise focus, testimonials, and product showcase.

## Stack

- **Vite** + **React** (JSX, no TypeScript)
- **Tailwind CSS** (custom brand colors and animations)
- **React Router DOM**
- No backend; all static content.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
npm run preview   # preview production build
```

## Brand

- **Colors:** brand-maroon, brand-cream, brand-teal, brand-gold, brand-dark (see `tailwind.config.js`)
- **Fonts:** Fredoka One (headings), Nunito (body), loaded via Google Fonts in `index.html`

## Structure

- `src/components/` — Navbar, Footer, Hero, StatsBar, About, ProductShowcase, Franchise, FounderSection, Testimonials, SupportSteps, CoreValues, PartnerLogos, ContactForm, ContactCTA, FadeInSection, ScrollToTop
- `src/pages/` — Home, About, Franchise, Products, Founders, Contact
- Routes: `/`, `/about`, `/franchise`, `/products`, `/founders`, `/contact`

## Features

- Full-viewport hero with CTA buttons and bouncing arrow
- Animated count-up stats (Intersection Observer)
- Fade-in on scroll for main sections
- Horizontal marquees (Core Values, Partner Logos)
- Auto-rotating testimonials (4s)
- Mobile hamburger menu and responsive layout
- Fixed navbar with scroll shadow
