/**
 * Shared literal types derived from backend API enums.
 */
export type OperationType = 'income' | 'outcome'

/**
 * Business segment used to split dashboard data.
 */
export type BusinessType = 'B2B' | 'B2C'

/**
 * Category names available in the financial dataset.
 */
export type Category =
  | 'suppliers'
  | 'sales'
  | 'operational'
  | 'administrative'
  | 'others'

/**
 * Response of GET /api/metrics/facets.
 */
export interface FacetsResponse {
  /**
   * Allowed values for operation_type filters.
   * Valid values: 'income' | 'outcome'.
   */
  operation_types: OperationType[]

  /**
   * Available business segments in the dataset.
   * Valid values: 'B2B' | 'B2C'.
   */
  business_types: BusinessType[]

  /**
   * Available category filters for movements.
   * Valid values are predefined Category literals.
   */
  categories: Category[]

  /**
   * Earliest available record date in dataset.
   * Format: YYYY-MM-DD (ISO date string).
   */
  min_date: string

  /**
   * Latest available record date in dataset.
   * Format: YYYY-MM-DD (ISO date string).
   */
  max_date: string
}

/**
 * Single anomaly row returned by GET /api/metrics/alerts.
 */
export interface AlertEntry {
  /**
   * Aggregation key where anomaly was detected.
   * Monthly format by default: YYYY-MM.
   * Can change if endpoint group_by changes.
   */
  period: string

  /**
   * Total outcome amount for the period.
   * Decimal number in currency units.
   */
  outcome_total: number

  /**
   * Mean outcome from prior periods used as baseline.
   * Decimal number in currency units.
   */
  baseline_average: number

  /**
   * Relative increase over baseline represented as ratio.
   * Example: 0.35 means +35% over baseline.
   */
  increase_ratio: number
}

/**
 * Response of GET /api/metrics/alerts.
 * API returns a plain array of alerts.
 */
export type AlertsResponse = AlertEntry[]

/**
 * Single row returned by GET /api/metrics/categories/top.
 */
export interface CategoryEntry {
  /**
   * Category identifier in the ranking.
   * Valid values are predefined Category literals.
   */
  category: Category

  /**
   * Operation type used to build the ranking.
   * For feature 3 this should be 'income'.
   */
  operation_type: OperationType

  /**
   * Total aggregated amount for this category.
   * Decimal number in currency units.
   */
  total_amount: number
}

/**
 * Response of GET /api/metrics/categories/top.
 * API returns a plain array sorted by total_amount desc.
 */
export type TopCategoriesResponse = CategoryEntry[]
