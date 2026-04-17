import type { BusinessType, OperationType } from './api-types'

/**
 * Optional date range filter shared by dashboard features.
 */
export interface DateRangeFilter {
  /**
   * Inclusive lower bound for record date filtering.
   * Format: YYYY-MM-DD.
   */
  start_date?: string

  /**
   * Inclusive upper bound for record date filtering.
   * Format: YYYY-MM-DD.
   */
  end_date?: string
}

/**
 * Query params for GET /api/metrics/alerts.
 */
export interface AlertsParams extends DateRangeFilter {
  /**
   * Alert sensitivity ratio.
   * Valid range for UI input: 0.01 to 1.0.
   * Backend currently accepts values >= 0.
   */
  threshold: number

  /**
   * Optional grouping used by backend alert detection.
   * Default API value: 'month'.
   */
  group_by?: 'day' | 'week' | 'month'

  /**
   * Optional business segment filter.
   * Valid values: 'B2B' | 'B2C'.
   */
  business_type?: BusinessType
}

/**
 * Query params for GET /api/metrics/categories/top.
 */
export interface TopCategoriesParams extends DateRangeFilter {
  /**
   * Operation kind to rank categories.
   * For feature 3 this should be 'income'.
   */
  operation_type: OperationType

  /**
   * Maximum number of rows returned.
   * Backend valid range: integer 1 to 20.
   * Feature 3 fixed value: 5.
   */
  limit: number

  /**
   * Optional business segment filter used to compare B2B vs B2C.
   * Valid values: 'B2B' | 'B2C'.
   */
  business_type?: BusinessType
}
