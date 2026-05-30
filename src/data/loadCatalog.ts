import salesDaily from './fixtures/sales_daily.json'
import regions from './fixtures/regions.json'
import products from './fixtures/products.json'
import targets from './fixtures/targets.json'

export interface SalesRow {
  date: string
  revenue: number
  units: number
  region: string
  channel: string
}

export interface RegionRow {
  id: string
  name: string
  q1Revenue: number
  q1Target: number
  growthPercent: number
  status: string
}

export interface ProductRow {
  id: string
  name: string
  category: string
  q1Revenue: number
  sharePercent: number
  rank: number
}

export interface TargetsData {
  quarter: {
    id: string
    year: number
    periodLabel: string
  }
  q1Total: number
  q1Revenue: number
  monthly: Array<{ month: string; revenue: number; target: number }>
  channels: Array<{ channel: string; jan: number; feb: number; mar: number; target: number }>
  declineWeek: {
    priorWeekRevenue: number
    declineWeekRevenue: number
    changePercent: number
    region: string
    label: string
  }
}

export const catalog = {
  salesDaily: salesDaily as SalesRow[],
  regions: regions as RegionRow[],
  products: products as ProductRow[],
  targets: targets as TargetsData,
}
