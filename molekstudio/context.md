# Molek Studio - Micro-Tools & Games

## Project Overview
Molek Studio is a scalable platform for viral micro-tools and games, built with React, Vite, and Tailwind CSS. It features a "High Density" design theme, optimized for technical precision and high information density. The platform is configured for **molekstudio.com** and is fully localized in **English and French (Bilingual)**.

## Tech Stack
- **Framework**: React 18 (Vite SPA)
- **Routing**: React Router 7
- **Styling**: Tailwind CSS 4 with High Density Theme
- **Localization**: Custom robust Language Provider (EN/FR)
- **Icons**: Lucide React
- **Animations**: Framer Motion (motion)
- **Typography**: @tailwindcss/typography

## Design Theme: High Density
- **Color Palette**: Off-white Canvas background (`slate-50`), Molek Navy (`#1A3365`), vibrant Yellow (`#FFBB00`), and striking Red (`#FF4343`) for action vectors.
- **Layout**: Fixed sidebar on desktop, bottom navigation on mobile with smooth toggles.
- **Typography**: Heavy black custom display headings ("Outfit") coupled with sleek interface typography ("Inter") and technical monospaces ("JetBrains Mono").

## Core Features
1. **Strategic Responsive Layout**:
   - High-density sidebar for desktop navigation with built-in Language Selectors.
   - Fixed header with integrated global search for 150+ micro-tools.
   - Full-width mobile experience with responsive tab-bar access and branding.
2. **True Dynamic Localization (Bilingual)**:
   - Dynamic real-time language toggling (EN <-> FR) using standard local storage hooks.
   - Comprehensive translation mappings across all layout elements, settings forms, and active status streams.
   - Multi-language dynamic articles and structural SEO paragraphs.
3. **Monetization**:
   - Structural Ad Slots: 728x90 footer placer and vertical sidebar placeholder.
   - `SmartLinkButton`: Incentivized click-through component matching Molek aesthetics.
4. **Dynamic Content & Frame Engines**:
   - Slug-based routing for tools (`/tools/[slug]`).
   - Clean embedded sandboxed iframe engine integration (`/engines/`) triggering upon visual initialization.
5. **Runtime Robustness & Sandbox Protections**:
   - Custom `window.fetch` getter/setter mitigation inside `index.html` to eliminate `Uncaught TypeError` caused by third-party extensions, sandboxed iframes, or tracking scripts trying to override the standard `fetch` property on Chrome's read-only prototype.
6. **Production Deployment Integrations**:
   - Integrated `vercel.json` routing rules to bypass Vercel server 404s, ensuring direct-route and page-refresh requests rewrite gracefully to `/index.html` for client-side React SPA routing execution.

## Usage Guide
To add a new tool:
1. Define tool properties, translation-specific fields (`name_en`, `name_fr`, `description_en`, `description_fr`, `article_en`, `article_fr`) in `src/data/tools.ts`.
2. Select a category (`Game`, `Music`, `Utility`) to apply color-coding.
3. Establish the file folder directory for your engine in `public/engines/...` and map the target url path to `engineUrl`.
