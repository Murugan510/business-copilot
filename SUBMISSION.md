# Mitra — Assignment Submission

**Your AI Business Companion**

Plain-language business intelligence for sales managers — answers, actions, and charts without SQL or dashboard complexity.

| | |
|---|---|
| **Live demo** | https://sales-mitra.vercel.app/ |
| **Repository** | https://github.com/Murugan510/business-copilot |
| **Architecture** | [ARCHITECTURE.md](./ARCHITECTURE.md) |

---

## Brief write-up

*This written submission replaces a video walkthrough. A live demo walkthrough can be provided on request.*

---

### 1. Analysis — what I found and what I decided to act on

**What I found**

Most BI tools (Looker, Power BI, Tableau) are built for analysts, not sales managers. The typical workflow is:

1. Open a dashboard  
2. Apply filters  
3. Interpret charts  
4. Derive actions manually  

That works when users are technical and have time. It fails for busy business users who want a direct answer: *What happened? Why? What should I do?*

I also noticed three recurring pain points in sales-intelligence scenarios:

- **Signal overload** — many metrics, unclear priority (North missed target vs online growing)
- **Context switching** — charts in one tool, actions discussed elsewhere
- **Language barrier** — global teams need plain language, not SQL or filter syntax

**What I decided to act on**

Instead of building another dashboard, I built **Mitra** — a companion that reverses the workflow:

```
Question → Insight → Evidence → Recommended Action
```

Concrete scope choices:

| Act on | Skip (for this timeline) |
|--------|---------------------------|
| 5 polished question paths (sales, regions, products, decline, attention) | Open-ended “ask anything” analytics |
| Structured insight cards (summary, KPIs, Plotly charts, actions) | SQL editor, custom dashboard builder |
| Home “attention center” for what needs eyes today | Live warehouse integration |
| Optional AI coach for *how* to respond, not *what* the numbers are | Letting LLMs invent KPIs |
| EN / TA / HI + voice input | Full enterprise auth / RBAC |

The fixture data tells a coherent Q1 story (South strong, North weak, online growing, March decline week) so every demo path feels realistic and decision-ready.

---

### 2. Design decisions — what I built and why

#### Why Mitra (vs traditional BI)

Traditional BI asks business users to **analyze**. Mitra **analyzes for them** and returns a decision-ready outcome.

| Traditional BI | Mitra |
|----------------|-------|
| Navigate dashboards | Ask in plain language |
| Configure filters | Intent understood automatically |
| Read raw charts | Narrative + evidence inline |
| Decide actions alone | Recommended actions + optional coach |

#### Product & UX

| Decision | Why |
|----------|-----|
| **Conversation-first Companion** | Matches how managers already use ChatGPT-style tools; one scrollable feed, not split panels. |
| **Home + Companion split** | Home = “what matters today”; Companion = deep Q&A. Fixed Ask Mitra bar keeps entry point always visible. |
| **Insight card order** | Summary → key numbers → Plotly charts → actions → Mitra Coach (collapsed) → explore further. Evidence before advice. |
| **Quarter snapshot labeling** | Data is Q1 (Jan–Mar); label says “Quarter snapshot” with `Q1 · Jan–Mar` badge — honest framing beats “Daily Briefing.” |
| **Severity colors on Home** | Critical / warning / opportunity cards train users to scan priority before chatting. |
| **Read-only Plotly charts** | Business users need clarity, not pan/zoom exploration. |
| **Three response modes** | Analytics (data), coaching (advice), conversation (Hi/thanks) — avoids “I don’t understand” errors on human input. |

#### Technical

| Decision | Why |
|----------|-----|
| **React + TypeScript + Vite** | Assignment requirement; fast iteration, component model fits insight cards. |
| **Plotly only** | Assignment requirement; one chart path (`buildCharts.ts` → `PlotlyChart.tsx`). |
| **Static analytics engine + fixtures** | Deterministic KPIs for demos and review; no backend dependency. |
| **Gemini as additive layer** | Coach tone and conversational polish; never the source of truth for numbers. |
| **Static fallbacks everywhere** | App works without API keys — reliable for reviewers and interviews. |
| **Zustand** | Lightweight chat/insight state without boilerplate. |
| **i18next** | India-relevant locales (EN, TA, HI) with extensible registry. |

#### Tradeoffs (explicit)

For the take-home timeline I accepted these tradeoffs:

- **Fixtures over live warehouse** — faster, reliable demo; architecture supports swapping in an API later.
- **Keyword intent routing over ML** — predictable, debuggable; good enough for five intents.
- **Gemini enhances coaching but does not generate KPI values** — prevents hallucinated metrics.
- **Read-only charts over interactive exploration** — clearer for non-technical users.
- **Written submission over video** — dense documentation for reviewers who skim; demo URL for interaction.

---

### 3. What I would build next (another week)

**Week 2 priority stack:**

1. **Real data connector** — Replace JSON fixtures with a read-only API (semantic layer or warehouse view). Keep `InsightResponse` shape stable.
2. **Intent robustness** — Small embedding classifier or LLM intent router with guardrails; fallback to current keyword matcher.
3. **Citation links on coach advice** — Tie each coaching bullet to a metric ID (“North attainment 78%”) so users trust AI suggestions.
4. **Saved threads + shareable insight links** — Managers forward “here’s what Mitra said about North” to their team.
5. **Screenshots + onboarding** — First-run tour on Home; 30-second “try these three questions” prompt.
6. **Streaming coach responses** — Progressive render instead of waiting for full JSON from Gemini.
7. **Accessibility pass** — Chart aria summaries, keyboard nav on chips, reduced-motion support.

If I had only **two more days**, I’d ship (1) data connector stub with one live endpoint and (3) coach citations — highest trust impact.

---

### 4. AI tools used — and why

| Tool | Role | Why this tool |
|------|------|----------------|
| **Cursor** | IDE + implementation assistant | Speed on boilerplate, refactors, i18n, and UX polish while I kept architecture and product calls manual. |
| **Google Gemini API** | Optional coach, daily focus, conversational replies | Good JSON-mode output; `gemini-2.0-flash` is fast/cheap for enhancement layers. |
| **Static fallbacks (hand-written)** | Default when no API key | Reviewers and users always get a working demo; AI is enhancement, not dependency. |

**Important:** AI was used to **accelerate implementation and iteration**. Business requirements, architecture, scope boundaries, UX flows, and data semantics were **designed and validated manually**. KPIs and chart values always come from the deterministic analytics engine — Gemini never invents revenue or attainment numbers.

---

## How to review (5 minutes)

1. Open https://sales-mitra.vercel.app/
2. **Home** — Attention Center colors + Quarter snapshot KPIs
3. Click **“What needs attention?”** or type in Ask Mitra
4. **Companion** — confirm: summary → KPIs → Plotly chart → actions → Mitra Coach accordion
5. Try **“Hi”** (conversation) and **“How can I improve sales?”** (coaching)
6. Switch language to **Tamil** or **Hindi**
7. Repo: confirm React + Plotly in `package.json` and [ARCHITECTURE.md](./ARCHITECTURE.md)

---

## Screenshots

*Add PNGs to `docs/` when ready — reviewers can use the live URL until then.*

| Screen | File |
|--------|------|
| Home | `docs/home.png` |
| Companion insight | `docs/companion.png` |
| Mitra Coach expanded | `docs/coach.png` |

---

## Requirement checklist

| Requirement | Status |
|-------------|--------|
| BI tool for non-technical users | ✅ |
| Plain-language interaction | ✅ |
| Focused, polished workflows | ✅ |
| Interactive insights (KPIs, actions, charts) | ✅ |
| React frontend | ✅ [`package.json`](./package.json) |
| Plotly for all charts | ✅ [`PlotlyChart.tsx`](./src/features/charts/PlotlyChart.tsx) |
| Architecture walkthrough | ✅ [ARCHITECTURE.md](./ARCHITECTURE.md) |
| Brief write-up | ✅ (this document) |
| Live URL | ✅ https://sales-mitra.vercel.app/ |
| Video | ✅ Replaced by written brief above |

---

**Author:** Murugan  
**Project:** Mitra  
**Stack:** React · TypeScript · Vite · Plotly · Zustand · i18next · Gemini (optional)
