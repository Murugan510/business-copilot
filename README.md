# Business Copilot

Ask questions. Get insights. No dashboards to learn.

## Stack

- React + TypeScript + Vite
- Tailwind CSS + shadcn/ui
- React Router, Zustand, Framer Motion

## Scripts

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run test     # Vitest (analytics engine)
npm run lint     # ESLint
npm run format   # Prettier
```

## Project structure

Feature folders under `src/` are scaffolded for incremental development. Step 1 includes routing, layout shell, placeholder pages, and a minimal Zustand store only.

## Step 2 — Analytics data layer

Curated Q1 2025 demo catalogs live in `src/data/fixtures/catalogs/`. Intent classification (`classifyIntent`) and query execution (`runQuery`) are in `src/services/nlp` and `src/services/analytics`. See `docs/analytics-examples.md` for sample questions and outputs.

## Step 3 — Mock insight engine

Template-driven narratives and KPI cards (`buildInsight`) live in `src/services/insightsEngine` with English and Tamil catalogs. See `docs/insight-examples.md`.

## Step 4 — State orchestration

`useAppStore` wires `sendMessage` → `processQuestion` (classify → query → insight). Developer harness: `runSendMessageHarness('How are sales this month?')` from `src/dev/sendMessageHarness.ts`.

## Step 5 — Chat + Insight Canvas UI

Open `/ask` for the split workspace: chat on the left, insight canvas on the right. Starter chips and follow-ups call `sendMessage()` from the Zustand store.

## Step 6 — Chart evidence (Plotly)

`buildCharts(intent, analytics)` in `src/services/chartBuilder` renders line, bar, horizontal bar, comparison, and donut charts on the insight canvas. Run `npx vitest run src/services/chartBuilder/printChartExamples.test.ts --reporter=verbose` for intent → chart type mapping.

## Step 7 — Multilingual (English + Tamil)

UI strings and insight template catalogs live in `src/features/i18n/locales/`. Use the header language selector; analytics and KPI values remain from the curated data layer.

## Step 8 — Optional Gemini enhancement

When `VITE_GEMINI_API_KEY` is set (see `.env.example`), `sendMessage` shows mock insights first, then optionally enhances summary, observations, and follow-ups via `src/services/ai/`. Analytics, KPIs, and charts always come from `runQuery` / `buildInsight` — Gemini never computes metrics.

Without an API key, behavior is unchanged (mock insight engine only).

## Step 9 — Voice-enabled companion

Browser Web Speech API powers voice input (microphone in chat) and Speech Synthesis powers **Listen** on the insight summary. Recognition and narration follow the selected locale (`en-IN` / `ta-IN`). Voice controls are hidden when the browser does not support the APIs.

See `docs/voice-examples.md` for sample English/Tamil queries and narration scripts.
