import type { Product, Region, SalesDailyRecord, TargetsCatalog } from '@/types/catalog'

import productsData from './fixtures/catalogs/products.json'
import regionsData from './fixtures/catalogs/regions.json'
import salesDailyData from './fixtures/catalogs/sales_daily.json'
import targetsData from './fixtures/catalogs/targets.json'

export interface BusinessCatalog {
  regions: Region[]
  products: Product[]
  salesDaily: SalesDailyRecord[]
  targets: TargetsCatalog
}

let cachedCatalog: BusinessCatalog | null = null

export function loadCatalog(): BusinessCatalog {
  if (cachedCatalog) {
    return cachedCatalog
  }

  cachedCatalog = {
    regions: regionsData as Region[],
    products: productsData as Product[],
    salesDaily: salesDailyData as SalesDailyRecord[],
    targets: targetsData as TargetsCatalog,
  }

  return cachedCatalog
}

export function resetCatalogCache(): void {
  cachedCatalog = null
}
