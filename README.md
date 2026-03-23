# OBSIDIAN_SIGS Next.js Application

Institutional-grade signals delivered with zero latency.

## Architecture

- **Frontend**: Next.js 16+ (App Router), TypeScript, Tailwind CSS.
- **Backend/Database**: Prisma ORM with PostgreSQL schema.
- **Design System**: Obsidian Sigs custom design tokens (Space Grotesk, Outfit, JetBrains Mono).

## Project Structure

- `src/app/`: App Router pages.
  - `page.tsx`: Landing Page.
  - `terminal/page.tsx`: Live Trading Terminal.
  - `performance/page.tsx`: Strategy Performance Ledger.
  - `pricing/page.tsx`: Pricing & Checkout.
  - `portal/page.tsx`: Client Management Portal.
  - `strategy/page.tsx`: Methodology Deep Dive.
  - `api/signals/route.ts`: Mock signal API.
- `src/lib/`: Shared utilities (Prisma client).
- `prisma/`: Database schema and configuration.

## Setup & Running

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Database**:
   Update the `DATABASE_URL` in `.env`.

3. **Generate Prisma Client**:
   ```bash
   npx prisma generate
   ```

4. **Run Development Server**:
   ```bash
   npm run dev
   ```

5. **Build for Production**:
   ```bash
   npm run build
   ```

## Key Features

- **Live Ticker**: Real-time signal simulations on the landing page.
- **Trading Terminal**: High-precision market view with Camarilla levels.
- **Bento Grid Layout**: Modern, responsive design for strategy insights.
- **Discord Integration**: Designed for seamless OAuth2 linkage.
