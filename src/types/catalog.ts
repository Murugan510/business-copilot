export interface Region {
  id: string
  name: string
  tier: string
}

export interface Product {
  id: string
  name: string
  category: string
  unitPrice: number
}

export interface SalesDailyRecord {
  date: string
  regionId: string
  channel: string
  category: string
  revenue: number
  units: number
}

export interface TargetsCatalog {
  period: string
  currency: string
  totalRevenue: number
  byRegion: Record<string, number>
  byChannel: Record<string, number>
  byCategory: Record<string, number>
}
