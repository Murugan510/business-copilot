# Analytics engine examples (Step 2)

All examples use Q1 2025 curated demo data (`2025-01-01` → `2025-03-31`).

## 1. `sales_overview`

**Question:** `Give me a Q1 sales overview`

**Detected intent:** `sales_overview` (keywords: `overview`, `q1`)

**Sample output shape:**

```json
{
  "intent": "sales_overview",
  "summary": "Q1 sales reached $X (Y% of target). Revenue grew Z% from January to March.",
  "metrics": [
    { "key": "total_revenue", "label": "Total revenue", "value": 0, "unit": "currency" },
    { "key": "target_attainment", "label": "Target attainment", "value": 0, "unit": "percent" },
    { "key": "jan_to_mar_change", "label": "Jan → Mar change", "value": 0, "unit": "percent" }
  ],
  "series": [
    { "label": "Jan", "value": 0 },
    { "label": "Feb", "value": 0 },
    { "label": "Mar", "value": 0 }
  ]
}
```

Run `npm test` for live computed values from the datasets.

## 2. `top_products`

**Question:** `What are our top products this quarter?`

**Detected intent:** `top_products`

**Expected narrative:** Electronics SKUs (e.g. NovaBook Pro 14) lead the top-five list.

## 3. `regional_performance`

**Question:** `Which region is performing best?`

**Detected intent:** `regional_performance`

**Expected narrative:** South is rank #1 by revenue and share.

## 4. `revenue_decline`

**Question:** `Why did revenue decline in February?`

**Detected intent:** `revenue_decline` (keyword: `decline`)

**Expected narrative:** Week of Feb 10–16 is materially lower than Feb 3–9 (negative `changePercent`).

## 5. `channel_mix`

**Question:** `How is our online channel mix trending in Q1?`

**Detected intent:** `channel_mix` (keywords: `channel`, `online`, `mix`)

**Expected narrative:** Online share increases; Jan → Mar online revenue growth is positive.

## Usage

```ts
import { classifyIntent } from '@/services/nlp'
import { runQuery } from '@/services/analytics'

const { intent, entities } = classifyIntent('Give me a Q1 sales overview')
const result = runQuery(intent, entities)
```
