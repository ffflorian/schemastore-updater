/* eslint-disable */

/**
 * YAML definition of a Databricks Unity Catalog metric view (CREATE VIEW ... WITH METRICS LANGUAGE YAML)
 * https://docs.databricks.com/aws/en/uc-semantics/metric-views/yaml-reference
 */
export type DatabricksUnityCatalogMetricView = (
  | {
      fields: unknown;
      [k: string]: unknown | undefined;
    }
  | {
      dimensions: unknown;
      [k: string]: unknown | undefined;
    }
  | {
      measures: unknown;
      [k: string]: unknown | undefined;
    }
) & {
  /**
   * metric view spec version
   *
   * @default 1.1
   */
  version: 0.1 | 1.1 | '0.1' | '1.1';
  /**
   * description of the metric view (spec 1.1)
   */
  comment?: string;
  /**
   * catalog.schema.table (table, view or metric view) or a SQL query
   */
  source: string;
  /**
   * SQL boolean expression applied to every query
   */
  filter?: string;
  /**
   * query parameters referenced by name in expressions
   */
  parameters?: {
    /**
     * parameter name
     */
    name: string;
    /**
     * SQL type, e.g. INT, DATE, STRING
     */
    data_type: string;
    /**
     * default value, castable to data_type
     */
    default?: unknown;
    /**
     * description of the parameter
     */
    comment?: string;
    [k: string]: unknown | undefined;
  }[];
  joins?: Join[];
  /**
   * dimensions to group and filter by
   */
  fields?: Field[];
  /**
   * synonym of fields, kept for backward compatibility
   */
  dimensions?: Field[];
  /**
   * aggregated values
   */
  measures?: Measure[];
  /**
   * pre-computed aggregations
   * https://docs.databricks.com/aws/en/uc-semantics/metric-views/materialization
   */
  materialization?: {
    mode: 'relaxed';
    /**
     * refresh schedule, e.g. every 6 hours
     */
    schedule?: string;
    materialized_views: {
      /**
       * name of the materialized view
       */
      name: string;
      type: 'aggregated' | 'unaggregated';
      /**
       * field names to pre-aggregate by; '*' or '* EXCEPT (a, b)' for all
       */
      dimensions?: string[];
      /**
       * measure names to pre-aggregate; '*' or '* EXCEPT (a, b)' for all
       */
      measures?: string[];
      cluster_by?: {
        cols?: string[];
        auto?: boolean;
        [k: string]: unknown | undefined;
      };
      partition_by?: string[];
      /**
       * auto, incremental, incremental strict or full (spec 1.1)
       */
      refresh_policy?: string;
      [k: string]: unknown | undefined;
    }[];
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
};
/**
 * display format used by BI and AI tools (spec 1.1)
 * https://docs.databricks.com/aws/en/uc-semantics/agent-metadata
 */
export type Format = (
  | {
      type: 'number';
      decimal_places?: DecimalPlaces;
      /**
       * hide the thousands separator
       */
      hide_group_separator?: boolean;
      /**
       * how large numbers are abbreviated
       */
      abbreviation?: 'none' | 'compact' | 'scientific';
    }
  | {
      type: 'currency';
      decimal_places?: DecimalPlaces;
      /**
       * hide the thousands separator
       */
      hide_group_separator?: boolean;
      /**
       * how large numbers are abbreviated
       */
      abbreviation?: 'none' | 'compact' | 'scientific';
      /**
       * ISO 4217 currency code
       */
      currency_code: string;
    }
  | {
      type: 'percentage';
      decimal_places?: DecimalPlaces;
      /**
       * hide the thousands separator
       */
      hide_group_separator?: boolean;
    }
  | {
      type: 'byte';
      decimal_places?: DecimalPlaces;
      /**
       * hide the thousands separator
       */
      hide_group_separator?: boolean;
    }
  | {
      type: 'date';
      date_format: 'locale_short_month' | 'locale_long_month' | 'year_month_day' | 'locale_number_month' | 'year_week';
      leading_zeros?: boolean;
    }
  | {
      type: 'date_time';
      date_format?:
        'locale_short_month' | 'locale_long_month' | 'year_month_day' | 'locale_number_month' | 'year_week' | 'no_date';
      time_format?: 'no_time' | 'locale_hour_minute' | 'locale_hour_minute_second';
      leading_zeros?: boolean;
    }
) & {
  /**
   * kind of value being formatted
   */
  type: 'number' | 'currency' | 'percentage' | 'byte' | 'date' | 'date_time';
  [k: string]: unknown | undefined;
};

/**
 * LEFT OUTER join to another table
 * https://docs.databricks.com/aws/en/uc-semantics/metric-views/joins
 */
export interface Join {
  /**
   * alias used to reference the joined table as <name>.<column>
   */
  name: string;
  /**
   * catalog.schema.table name or SQL query
   */
  source: string;
  /**
   * join condition; qualify the parent side with source. (or the parent join name)
   */
  on?: string;
  /**
   * columns that exist on both sides of the join
   */
  using?: [string, ...string[]];
  /**
   * relationship from the parent to this table (spec 1.1 for one_to_many)
   *
   * @default "many_to_one"
   */
  cardinality?: 'many_to_one' | 'one_to_many';
  /**
   * optimizer hints that are trusted, not validated
   */
  rely?: {
    /**
     * each row matches at most one row on the other side
     *
     * @default false
     */
    at_most_one_match?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * nested (snowflake) joins
   */
  joins?: Join[];
  [k: string]: unknown | undefined;
}
/**
 * dimension column
 */
export interface Field {
  /**
   * unique name of the column (case-insensitive across fields and measures)
   */
  name?: string;
  /**
   * SQL expression; may reference source columns, join columns (alias.column) and earlier fields
   * https://docs.databricks.com/aws/en/uc-semantics/metric-views/yaml-reference
   */
  expr: string;
  /**
   * description of the column (spec 1.1)
   */
  comment?: string;
  /**
   * human-readable label shown in tools (spec 1.1)
   */
  display_name?: string;
  format?: Format;
  /**
   * alternative names that help AI tools such as Genie find this column (spec 1.1)
   */
  synonyms?:
    | []
    | [string]
    | [string, string]
    | [string, string, string]
    | [string, string, string, string]
    | [string, string, string, string, string]
    | [string, string, string, string, string, string]
    | [string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string];
  [k: string]: unknown | undefined;
}
/**
 * how many decimal places to show
 */
export interface DecimalPlaces {
  type: 'max' | 'exact' | 'all';
  places?: number;
  [k: string]: unknown | undefined;
}
/**
 * aggregated column; expr must use an aggregate function or MEASURE()
 */
export interface Measure {
  /**
   * unique name of the column (case-insensitive across fields and measures)
   */
  name?: string;
  /**
   * SQL expression; may reference source columns, join columns (alias.column) and earlier fields
   * https://docs.databricks.com/aws/en/uc-semantics/metric-views/yaml-reference
   */
  expr: string;
  /**
   * description of the column (spec 1.1)
   */
  comment?: string;
  /**
   * human-readable label shown in tools (spec 1.1)
   */
  display_name?: string;
  format?: Format;
  /**
   * alternative names that help AI tools such as Genie find this column (spec 1.1)
   */
  synonyms?:
    | []
    | [string]
    | [string, string]
    | [string, string, string]
    | [string, string, string, string]
    | [string, string, string, string, string]
    | [string, string, string, string, string, string]
    | [string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string];
  /**
   * Items: window spec for a measure
   * https://docs.databricks.com/aws/en/uc-semantics/metric-views/advanced-techniques
   */
  window?: {
    /**
     * name of the field that orders the window (usually a date field)
     */
    order: string;
    /**
     * current, cumulative, all, or trailing|leading <n> [day|month|year] [inclusive|exclusive]
     */
    range: string;
    /**
     * which value to keep when the measure can't be summed over the order field
     *
     * @default "last"
     */
    semiadditive?: 'first' | 'last';
    /**
     * shift the window, e.g. -12 month for year over year (spec 1.1)
     */
    offset?: string | number;
    [k: string]: unknown | undefined;
  }[];
  [k: string]: unknown | undefined;
}
