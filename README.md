# NACE
NACE Travels Website  A responsive business website for NACE Travels, a private mobility and luxury transport service in Colombo. Built with  HTML, CSS, JavaScript, and JSON ,featuring services, vehicles, company information, and contact details with a modern premium design.


# NACE Private Mobility

> **Discreet Journeys. Exceptional Vehicles.**

A premium private mobility website for **NACE Private Mobility**, designed to showcase the fleet, communicate the brand, and make it easy for customers to request executive transportation, airport transfers, wedding transportation, tours, and private journeys.

---

## Overview

NACE is positioned as a premium private mobility and executive transportation brand.

The website should communicate:

- Luxury
- Discretion
- Professionalism
- Comfort
- Reliability
- Exceptional vehicles
- Personalized service

The visual direction should use a dark, cinematic, premium aesthetic with strong vehicle photography, clean typography, subtle animations, and clear calls to action.

---

## Website Structure

```mermaid
graph TD
    A[NACE Private Mobility] --> B[Home]
    A --> C[Fleet]
    A --> D[About Us]
    A --> E[Contact Us]

    B --> B1[Hero Section]
    B --> B2[Services]
    B --> B3[Featured Fleet]
    B --> B4[Why NACE]
    B --> B5[Call to Action]

    C --> C1[Executive Cars]
    C --> C2[Luxury Coaches]
    C --> C3[Vehicle Details]
    C --> C4[Booking Enquiry]

    D --> D1[Our Story]
    D --> D2[Our Philosophy]
    D --> D3[Service Standards]
    D --> D4[Service Areas]

    E --> E1[Contact Form]
    E --> E2[WhatsApp]
    E --> E3[Phone]
    E --> E4[Email]
```

---

## Tech Stack

Built with [Astro](https://astro.build) — static-site generation for fast, SEO-friendly pages with minimal client-side JavaScript.

```
src/
  layouts/Layout.astro   Shared header, nav, footer, and SEO meta tags
  pages/                 index.astro, about.astro, fleet.astro, contact.astro
  styles/global.css      Shared stylesheet (design tokens, layout, components)
public/
  images/                Site images
  robots.txt
```

## Getting Started

Requires [Node.js](https://nodejs.org) 22.12+.

```bash
npm install        # install dependencies
npm run dev        # start the dev server at http://localhost:4321
npm run build      # build the static site to dist/
npm run preview    # preview the production build locally
```

Before deploying, set the real production domain in `astro.config.mjs` (`site: '...'`) — it feeds canonical URLs, Open Graph tags, and `sitemap.xml`.
