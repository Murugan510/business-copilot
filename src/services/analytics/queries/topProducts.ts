import { loadCatalog } from '@/data/loadCatalog'
import type { AnalyticsEntities, AnalyticsResult } from '@/types/analytics'

import { filterByDateRange, formatCurrency, groupBy, sumRevenue } from '../utils'

const DEFAULT_START = '2025-01-01'
const DEFAULT_END = '2025-03-31'

export function queryTopProducts(entities: AnalyticsEntities): AnalyticsResult {
  const { products, salesDaily } = loadCatalog()
  const start = entities.periodStart ?? DEFAULT_START
  const end = entities.periodEnd ?? DEFAULT_END

  const periodRows = filterByDateRange(salesDaily, start, end)
  const categoryRevenue = groupBy(periodRows, (row) => row.category)

  const productScores = products.map((product) => {
    const categoryRows = categoryRevenue.get(product.category) ?? []
    const categoryTotal = sumRevenue(categoryRows)
    const categoryProducts = products.filter((item) => item.category === product.category)
    const weight =
      categoryProducts.reduce((sum, item) => sum + item.unitPrice, 0) || product.unitPrice
    const estimatedRevenue = Math.round(categoryTotal * (product.unitPrice / weight))

    return {
      id: product.id,
      label: product.name,
      value: estimatedRevenue,
      category: product.category,
    }
  })

  const ranked = productScores
    .sort((a, b) => b.value - a.value)
    .slice(0, 5)
    .map((item, index) => ({
      id: item.id,
      label: item.label,
      value: item.value,
      share: 0,
      rank: index + 1,
    }))

  const topTotal = ranked.reduce((sum, item) => sum + item.value, 0)
  const grandTotal = sumRevenue(periodRows)
  const breakdown = ranked.map((item) => ({
    ...item,
    share: topTotal === 0 ? 0 : Number(((item.value / topTotal) * 100).toFixed(1)),
  }))

  const top = breakdown[0]

  return {
    intent: 'top_products',
    entities: { periodStart: start, periodEnd: end, category: entities.category },
    summary: `${top?.label ?? 'Top product'} leads Q1 with ${formatCurrency(top?.value ?? 0)} estimated revenue. Electronics SKUs dominate the top five.`,
    metrics: [
      {
        key: 'top_product_revenue',
        label: 'Top product revenue',
        value: top?.value ?? 0,
        unit: 'currency',
      },
      {
        key: 'electronics_share',
        label: 'Electronics share of top 5',
        value: Number(
          (
            (breakdown
              .filter(
                (item) =>
                  products.find((product) => product.id === item.id)?.category === 'electronics',
              )
              .reduce((sum, item) => sum + item.value, 0) /
              topTotal) *
            100
          ).toFixed(1),
        ),
        unit: 'percent',
      },
      {
        key: 'catalog_coverage',
        label: 'Share of total Q1 revenue (top 5)',
        value: Number(((topTotal / grandTotal) * 100).toFixed(1)),
        unit: 'percent',
      },
    ],
    breakdown,
    generatedAt: new Date().toISOString(),
  }
}
