# Mitra — Architecture & Design Decisions

**Mitra** is an AI business companion for non-technical sales managers. Users ask plain-language questions; the app returns structured insights (summary, KPIs, charts, recommended actions, and optional coaching) without exposing SQL, filters, or dashboard complexity.

This document explains how the system is structured, why key decisions were made, and where to look in the codebase.

---

## Why this architecture

For this assignment, I wanted to balance two goals:

1. **Reliable business insights**
2. **AI-assisted business guidance**

One concern I had while designing the solution was ensuring that AI never became the source of truth for business metrics.

For that reason, I separated the application into three layers:

- **Analytics** — all KPIs, calculations, and chart data
- **Coaching** — recommendations, risks, opportunities, and next-step guidance
- **Conversation** — greetings, help requests, and general interactions

The Analytics layer is responsible for all KPIs, calculations, and chart data.

The Coaching layer is responsible for recommendations, risks, opportunities, and next-step guidance.

The Conversation layer handles greetings, help requests, and general interactions.

This separation allows the application to remain reliable even if AI services are unavailable. It also ensures that business numbers always come from the analytics engine while AI is used only to enhance the user experience.

Another deliberate decision was using a curated dataset instead of live integrations. Given the scope and timeline of the assignment, I wanted to focus on user experience, insight presentation, and product workflows rather than infrastructure setup. The architecture is designed so that fixture data can later be replaced with APIs or warehouse integrations with minimal changes to the UI layer.

---

## 1. High-level system diagram

```mermaid
flowchart TD
    User[User] --> UI[Mitra UI<br/>Home + Companion]
    UI --> Store[Zustand Store]
    Store --> Router[Intent Router<br/>processUserQuestion]

    Router --> Analytics[Analytics Engine<br/>classifyIntent → runQuery]
    Router --> Coach[Coach Engine<br/>classifyCoachIntent]
    Router --> Convo[Conversation Engine<br/>classifyConversation]

    Analytics --> Builder[Insight Builder<br/>buildInsight]
    Builder --> Charts[Plotly Charts<br/>buildCharts → PlotlyChart]
    Builder --> Card[Response Card<br/>KPIs · Actions · Follow-ups]

    Coach --> Gemini{Gemini API?}
    Convo --> Gemini
    Analytics --> Gemini

    Gemini -->|yes| Enrich[AI-enhanced coach / reply]
    Gemini -->|no| Static[Static fallbacks]
    Enrich --> Card
    Static --> Card
    Charts --> Card
    Card --> UI
```

**ASCII overview (same flow):**

```
User
 ↓
Mitra UI (React)
 ↓
Intent Router — processUserQuestion()
 ├─ Analytics Engine  → runQuery → buildInsight
 ├─ Coach Engine      → coach shell
 └─ Conversation Engine → friendly reply shell
 ↓
Insight Builder + Plotly Charts
 ↓
Response Card (inline in chat)
```

**Design principle:** Numbers, KPIs, and chart data always come from the **static analytics engine** and fixture catalog. Gemini is an **additive layer** for coaching tone, conversational replies, and narrative polish — never the source of truth for metrics.

---

## 2. Tech stack (assignment requirements)

| Layer | Choice | Notes |
|-------|--------|-------|
| **Frontend** | React 19 + TypeScript | Required. SPA via Vite. |
| **Charts** | Plotly only | `plotly.js-dist-min` + `react-plotly.js`. All charts go through `PlotlyChart.tsx` → `buildCharts.ts`. No Chart.js, Recharts, or D3. |
| **Routing** | React Router | `/` (Home), `/companion` (chat) |
| **State** | Zustand | Messages, locale, draft, processing flag |
| **Styling** | Tailwind CSS v4 + shadcn/ui | |
| **i18n** | i18next | English, Tamil, Hindi (extensible registry for Kannada/Telugu/Malayalam) |
| **Voice** | Web Speech API | STT per locale; TTS via `ListenButton` |
| **AI (optional)** | Google Gemini | `VITE_GEMINI_API_KEY`; static fallbacks when unavailable |

**Chart entry points**

- `src/features/charts/PlotlyChart.tsx` — lazy-loaded Plotly wrapper (read-only: no pan/zoom)
- `src/services/chartBuilder/buildCharts.ts` — intent → Plotly `data` / `layout` / `config`
- `src/components/companion/ChartRenderer.tsx` — renders charts inline in chat

---

## 3. Request flow (Companion)

1. **User input** — typed, voice, starter chip, or home “Ask Mitra” dock → `sendMessage()` in `useAppStore.ts`.

2. **Routing** — `processUserQuestion()` in `src/services/insightsEngine/processUserQuestion.ts`:
   - **Analytics** — matches intent keywords (`classifyIntent`) → `processQuestion()` → KPIs + charts from fixtures.
   - **Coaching** — advice-style questions (`classifyCoachIntent`) → coach shell; Gemini enriches risks/opportunities/actions.
   - **Conversation** — greetings, thanks, help (`classifyConversation`) → friendly reply; Gemini optional.

3. **Immediate UI** — static insight shell is rendered at once (headline, bullets, KPIs, charts, actions). User never waits on the network for core numbers.

4. **Async enrichment** — `loadInsightEnrichment()`:
   - Analytics/coaching → `fetchCoachEnhancement()` (Gemini or `staticCoachFallback`)
   - Conversation → `fetchConversationalReply()` (Gemini or `staticConversationFallback`)
   - Patches the same message in place via `coachPatch.ts`.

5. **Rendering** — `MessageBubble.tsx` orders sections:
   - Summary → Key numbers → Visual evidence (Plotly) → Recommended actions → Mitra Coach (accordion) → Explore further

---

## 4. Data layer

All demo data lives in **JSON fixtures** under `src/data/fixtures/`:

- `targets.json` — Q1 revenue, monthly series, quarter metadata
- `regions.json`, `products.json`, `sales_daily.json`

Loaded via `loadCatalog.ts`. Analytics queries in `src/services/analytics/` compute KPIs, breakdowns, and comparisons deterministically.

**Why fixtures for MVP:** Keeps demos reliable, reviewable, and free of backend setup. The architecture supports swapping fixtures for a real API without changing UI contracts (`InsightResponse` type).

---

## 5. NLP / intent layer

Lightweight keyword + pattern matching (no ML server):

| Module | Role |
|--------|------|
| `classifyIntent.ts` | Maps questions to analytics intents (`sales_overview`, `regional_performance`, `top_products`, `revenue_decline`, `attention_needed`) |
| `classifyCoachIntent.ts` | Detects coaching-only questions |
| `classifyConversation.ts` | Greetings, thanks, help (incl. Tamil/Hindi patterns) |

Priority: explicit coaching phrases can override ambiguous analytics matches.

---

## 6. Insight & chart building

```
classifyIntent(question)
       ↓
runQuery(intent, entities)     ← src/services/analytics/runQuery.ts
       ↓
buildInsight(analytics, locale) ← templates + i18n insight catalog
       ↓
buildCharts(intent, analytics)  ← Plotly specs only
```

**Supported chart types (all Plotly)**

| Intent | Chart |
|--------|-------|
| `sales_overview` | Line — monthly revenue trend |
| `regional_performance` | Bar — revenue by region |
| `top_products` | Horizontal bar — top products |
| `revenue_decline` | Comparison bar — week-over-week |
| `attention_needed` | Multi-line — channel momentum |

---

## 7. Gemini integration (optional)

| Service | Purpose |
|---------|---------|
| `geminiClient.ts` | JSON-mode `generateContent` calls |
| `coachService.ts` | Coach summary, causes, actions, risks, opportunities |
| `conversationService.ts` | Friendly replies for non-analytics input |
| `buildBusinessContext.ts` | Serializes fixture metrics into prompts |

**Fallback strategy:** Every Gemini path has a static counterpart. The app runs fully without `VITE_GEMINI_API_KEY`.

Environment variables (see `.env.example`):

- `VITE_GEMINI_API_KEY`
- `VITE_GEMINI_MODEL` (default: `gemini-2.0-flash`)
- `VITE_USER_NAME` (optional greeting personalization)

---

## 8. Internationalization & voice

- **Locales:** `en`, `ta`, `hi` active; registry stubbed for `kn`, `te`, `ml`.
- **Insight copy:** `insightCatalog` per locale — headlines, KPI labels, recommended actions, follow-ups.
- **Speech:** `getRecognitionLanguage()` maps locale → BCP-47 (`en-IN`, `ta-IN`, `hi-IN`).
- **Voice input:** `ComposerMicButton` + `useSpeechRecognition`; merge logic in `mergeVoiceTranscript.ts` prevents duplicate transcription.

---

## 9. Home vs Companion

| Surface | Purpose |
|---------|---------|
| **Home** | At-a-glance: time-based greeting, attention signals, quarter snapshot (color-coded KPIs), fixed “Ask Mitra” dock with chips + voice |
| **Companion** | Full conversation thread; inline insight cards; scroll-to-top of new answers |

Both share the same store and question pipeline.

---

## 10. Key files (quick reference)

```
src/
├── app/App.tsx, router.tsx
├── pages/HomePage.tsx, CompanionPage.tsx
├── store/useAppStore.ts          # orchestration
├── services/
│   ├── insightsEngine/           # processUserQuestion, buildInsight
│   ├── analytics/                # runQuery, fixtures
│   ├── chartBuilder/buildCharts.ts
│   ├── nlp/                      # intent classifiers
│   └── ai/                       # Gemini + fallbacks
├── components/companion/         # MessageBubble, ChartRenderer, CoachLayer
├── features/charts/PlotlyChart.tsx
└── features/i18n/locales/        # en.json, ta.json, hi.json
```

---

## 11. Scope decisions

The goal of this assignment was not to recreate a full BI platform.

I intentionally focused on a smaller set of complete workflows rather than a large number of partially implemented features.

The following capabilities were deliberately left out:

- SQL editors
- Dashboard builders
- User management
- Warehouse integrations
- Multi-tenant architecture
- Advanced reporting

This allowed more time to be spent on conversational workflows, recommendations, multilingual support, and user experience quality.

---

## 12. Suggested next steps (production path)

1. Replace fixtures with a read-only analytics API (warehouse or semantic layer).
2. Add auth + row-level security for regional data.
3. Persist conversation history server-side.
4. Expand locales (Kannada, Telugu, Malayalam already stubbed).
5. Eval harness for intent classification + regression tests on insight copy.
6. Streaming Gemini responses for coach layer.
