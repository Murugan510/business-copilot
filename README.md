# Mitra

**Your AI Business Companion**

AI business companion for sales managers — answers, not dashboards.

**Live demo:** https://sales-mitra.vercel.app/

**Submission brief:** [SUBMISSION.md](./SUBMISSION.md) — analysis, design decisions, next steps, AI usage (written in place of video)

## Documentation

- **[SUBMISSION.md](./SUBMISSION.md)** — assignment write-up, scope, demo script, requirement checklist
- **[ARCHITECTURE.md](./ARCHITECTURE.md)** — system design, data flow, React + Plotly proof points

## Stack

- React + TypeScript + Vite
- Tailwind CSS v4 + shadcn/ui
- React Router, Zustand, Framer Motion
- Plotly (automatic chart selection)
- i18next (English + Tamil + Hindi)
- Web Speech API (voice in / listen out)

## Scripts

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run lint
```

## Routes

| Path | Description |
|------|-------------|
| `/` | Home + quarter snapshot |
| `/companion` | Chat + insights |
| `*` | 404 |

## Architecture

```
User question → classifyIntent → runQuery → buildInsight → Insight Canvas
                                      ↘ buildCharts (Plotly)
```

## Supported intents

- `sales_overview` — line chart
- `top_products` — horizontal bar
- `regional_performance` — bar chart
- `revenue_decline` — comparison bar
- `attention_needed` — priority summary cards

## Data story (Q1 2025 fixtures)

- South region strongest
- North region declining / missed target
- Electronics top category
- Online channel growing
- March decline week (North)
