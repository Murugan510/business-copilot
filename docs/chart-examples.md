# Chart evidence examples (Step 6)

| Intent                 | Chart kind    | Caption                                          |
| ---------------------- | ------------- | ------------------------------------------------ |
| `sales_overview`       | line          | Revenue trend over the last 90 days              |
| `top_products`         | horizontalBar | Estimated revenue by top products                |
| `regional_performance` | bar           | Revenue contribution by region                   |
| `revenue_decline`      | comparison    | Week-over-week comparison (Feb 3–9 vs Feb 10–16) |
| `channel_mix`          | donut         | Revenue share by sales channel                   |

```bash
npx vitest run src/services/chartBuilder/printChartExamples.test.ts --reporter=verbose
```

Charts render on `/ask` after each insight, between KPIs and follow-ups.
