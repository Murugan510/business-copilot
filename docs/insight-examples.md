# Mock insight engine examples (Step 3)

Pipeline:

```ts
const analytics = runQuery(intent, entities)
const insight = buildInsight(intent, analytics, locale)
```

`insight.source` is always `"mock"`.

Run live samples:

```bash
npx vitest run src/services/insightsEngine/printInsightExamples.test.ts --reporter=verbose
```

See Step 2 `docs/analytics-examples.md` for underlying analytics inputs.
