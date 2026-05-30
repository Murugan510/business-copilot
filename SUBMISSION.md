# Mitra — Assignment Submission

**Your AI Business Companion**

Plain-language business intelligence for sales managers — answers, actions, and charts without SQL or dashboard complexity.

---

## Links

| Item | URL |
|------|-----|
| **Live demo** | https://sales-mitra.vercel.app/ |
| **Repository** | https://github.com/Murugan510/business-copilot |
| **Architecture** | [ARCHITECTURE.md](./ARCHITECTURE.md) |
| **Local run** | `npm install && npm run dev` → http://localhost:5173 |

---

## 1. Problem & approach

**Problem:** Sales managers need to know what changed in the business, why it changed, and what to do next — but traditional BI tools assume technical users, SQL, and time spent building dashboards.

**Approach:** Build **Mitra**, a conversation-first companion that:

- Accepts questions in plain English (plus Tamil and Hindi)
- Returns a **structured narrative**: summary → key numbers → charts → recommended actions → optional coaching
- Uses a **small, polished intent set** instead of an open-ended analytics platform

This matches the brief: a focused BI tool for **non-technical business users**, not a half-finished Looker alternative.

---

## 2. Scope decisions (what we built vs skipped)

### Built

- **Home** — daily priorities, attention center (severity-coded), quarter snapshot, fixed Ask Mitra bar with voice
- **Companion** — single-column chat with inline insight cards
- **Five analytics intents** — sales overview, regional performance, top products, revenue decline, attention needed
- **Coaching mode** — advice questions with Mitra Coach (Gemini-enhanced, static fallback)
- **Conversation mode** — greetings and small talk (“Hi”) without erroring
- **Plotly charts** — all visual evidence via Plotly only
- **i18n** — EN / TA / HI + language selector
- **Voice** — speech-to-text input and listen-out on insights

### Deliberately skipped

- SQL / filter builders / custom dashboard designer
- User auth and live data warehouse
- Broad charting library mix (Plotly only, per requirement)
- Dozens of half-done report types

**Rationale:** Sharp scope beats a wide feature wishlist. Every flow in the demo is end-to-end polished.

---

## 3. Design decisions

| Decision | Why |
|----------|-----|
| **Conversation-first layout** | Business users think in questions, not panel layouts. One feed mirrors ChatGPT-style mental models. |
| **Static engine + optional Gemini** | KPIs and charts must be trustworthy and repeatable in demos. AI adds coaching and tone, not invented numbers. |
| **Quarter snapshot vs “Daily Briefing” label** | Metrics are Q1 (Jan–Mar); UI renamed to “Quarter snapshot” with `Q1 · Jan–Mar` badge to avoid misleading “daily” framing. |
| **Insight card order** | Summary → numbers → charts → actions → coach (collapsed) → explore further — prioritizes evidence before advice. |
| **Read-only Plotly charts** | Prevents accidental pan/zoom; keeps charts presentational for business users. |
| **Color-coded briefing KPIs** | Green/amber/blue signals match Attention Center severity language — scannable at a glance. |

---

## 4. How to verify assignment requirements

### React frontend

- `package.json`: `react`, `react-dom`, `@vitejs/plugin-react`
- Entry: `src/main.tsx` → `src/app/App.tsx`

### Plotly-only charts

- Dependencies: `plotly.js-dist-min`, `react-plotly.js`
- Implementation: `src/features/charts/PlotlyChart.tsx`, `src/services/chartBuilder/buildCharts.ts`
- No other chart libraries in dependencies

### Business-user focus

- No SQL, code, or filter UI exposed
- Starter prompts: “How are sales this month?”, “What needs attention?”, “Show top products.”
- Responses use headlines, bullets, KPI cards, and plain-language actions

### Interactive BI behavior

Open **Companion** and try:

1. “How are sales this month?” → KPIs + monthly revenue trend (Plotly line)
2. “Show regional performance” → bar chart by region
3. “What needs attention?” → priority narrative + channel momentum chart
4. “Hi” → friendly conversational reply (not an error)
5. “How can I improve sales?” → coaching mode + Mitra Coach accordion

---

## 5. AI tools used

| Tool | How it was used |
|------|-----------------|
| **Cursor (AI-assisted IDE)** | Implementation, refactors, i18n, UX iterations, voice bug fixes, rebrand to Mitra |
| **Google Gemini API** | Optional coach layer, daily focus, conversational replies (`gemini-2.0-flash`) |
| **Static fallbacks** | Ensures demo works without API keys or network |

All architectural and product decisions were reviewed and scoped intentionally; AI accelerated implementation rather than defining requirements.

---

## 6. Architecture summary

See **[ARCHITECTURE.md](./ARCHITECTURE.md)** for the full walkthrough.

```
User question
  → processUserQuestion()
      ├─ analytics  → static engine (KPIs + Plotly) + async Gemini coach
      ├─ coaching   → coach shell + async Gemini
      └─ conversation → friendly reply (static + optional Gemini)
```

Data: JSON fixtures under `src/data/fixtures/` (Q1 2025 sales story).

---

## 7. Demo script (2–3 minutes)

1. **Home** — Show Attention Center (critical / warning / opportunity colors) and Quarter snapshot.
2. **Ask Mitra** — Tap “What needs attention?” or use voice.
3. **Companion** — Walk through one analytics answer: summary → key numbers → chart → actions.
4. **Expand Mitra Coach** — show AI coaching (or static fallback without API key).
5. **Language** — Switch to Tamil or Hindi; show UI + insight copy update.
6. **Conversation** — Type “Hi” to show non-analytics handling.

---

## 8. Known limitations

- Demo data is fixture-based, not a live warehouse
- Intent matching is keyword-based (not ML classification)
- Gemini requires `VITE_GEMINI_API_KEY` for enhanced coach/conversation; app works without it
- No write-up video included in repo — this document serves as the written submission; a short Loom can be linked above

---

## 9. Next steps (if this were production)

1. Connect to Snowflake / BigQuery / Looker semantic layer API
2. Role-based access (regional managers see only their regions)
3. Saved conversations and shared insight links
4. Stronger NLP (embeddings or small classifier) for intent routing
5. Streaming responses and coach citations tied to metric IDs

---

## 10. Checklist vs assignment

| Requirement | Status |
|-------------|--------|
| BI tool for non-technical users | ✅ |
| Plain-language interaction | ✅ |
| Focused scope / polished workflows | ✅ |
| Interactive insights (KPIs, actions, charts) | ✅ |
| React frontend | ✅ (see repo) |
| Plotly for all charts | ✅ (see repo) |
| Architecture walkthrough | ✅ (this repo — ARCHITECTURE.md) |
| Brief write-up | ✅ (this document) |
| Live URL | ✅ https://sales-mitra.vercel.app/ |
| Optional video | ☐ Record and link if required |

---

**Author:** Murugan  
**Project:** Mitra (business-copilot)  
**Stack:** React · TypeScript · Vite · Plotly · Zustand · i18next · Gemini (optional)
