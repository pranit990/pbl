# Cyclie — Smart Waste & Recycling Logistics Platform

A B2B Eco-SaaS platform connecting housing societies (RWAs), schools, and offices directly to verified recyclers and industrial cement kilns (RDF), featuring a high-converting landing page and a full interactive React dashboard.

## Project Structure

- `index.html`, `styles.css`, `app.js` — Responsive SaaS landing page with interactive Waste-Sorter preview, 60s walkthrough tour, pricing tiers, and `localStorage`-backed auth flow.
- `dashboard/` — Full React (Vite) + Tailwind CSS + Lucide React + Recharts + Framer Motion B2B SaaS dashboard with 6 interactive modules:
  1. **Overview** (Live KPIs, 7D/14D Stacked Bar/Area charts, Donut chart, Pickup & RDF status)
  2. **Segregation Log** (Daily weight tracker, category filters, search, add/delete with `localStorage`)
  3. **Smart Sorter** (10+ presets, routing guide, simulated 1.5s AI Photo Scanner)
  4. **Recycler Pickups** (Marketplace booking, 8% commission calculation, 4-step order tracker)
  5. **RDF Diversion** (5-building Neighborhood Pool toward 1,000 kg dispatch threshold)
  6. **Compliance & EPR** (Printable Monthly Municipal Compliance Certificate, CSV export, EPR Credit Ledger)
- `vercel.json` — Ready-to-deploy Vercel build configuration serving `/` (landing page) and `/dashboard/dist/` (built React dashboard).

## Local Development

### Landing Page + Built Dashboard
```bash
python3 -m http.server 8765
```
Open `http://localhost:8765/` for the landing page and `http://localhost:8765/dashboard/dist/` for the dashboard.

### Dashboard Dev Server (Vite)
```bash
cd dashboard
npm install
npm run dev
```

## Deploying on Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep default settings — `vercel.json` automatically builds `dashboard/` and outputs both the landing page and dashboard.
