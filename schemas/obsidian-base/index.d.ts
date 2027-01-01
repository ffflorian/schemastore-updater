/* eslint-disable */

export type Filter =
  | string
  /**
   * A group of filter expressions or nested groups under one logical operator.
   */
  | {
      and?: FilterList;
      or?: FilterList;
      not?: FilterList;
    };
export type FilterList = Filter[];

/**
 * YAML definitions for Obsidian Bases.
 * https://help.obsidian.md/bases/syntax
 */
export interface ObsidianBase {
  /**
   * Filters applied to all views in the base.
   */
  filters?: Filter;
  /**
   * Named formula expressions that can be displayed as properties.
   */
  formulas?: {
    [k: string]: string | undefined;
  };
  /**
   * Display settings by note, file, or formula property.
   */
  properties?: {
    [k: string]:
      | {
          /**
           * The label shown for this property.
           */
          displayName?: string;
          [k: string]: unknown | undefined;
        }
      | undefined;
  };
  /**
   * Named expressions for custom summary calculations.
   */
  summaries?: {
    [k: string]: string | undefined;
  };
  /**
   * Views that present data from the base.
   */
  views?: View[];
  [k: string]: unknown | undefined;
}
export interface View {
  /**
   * The identifier of a built-in or plugin-provided layout.
   */
  type?: string;
  /**
   * The label shown in the view selector.
   */
  name?: string;
  /**
   * The maximum number of results shown in the view.
   */
  limit?: number;
  /**
   * Filters applied to this view in addition to the base-level filters.
   */
  filters?: Filter;
  /**
   * The property and direction used to group entries.
   */
  groupBy?: PropertyOrder;
  /**
   * The visible groups in display order. Use null for entries without a value for the grouped property.
   */
  groupOrder?: unknown[];
  /**
   * Properties used to order entries.
   */
  sort?: PropertyOrder[];
  /**
   * The properties displayed in the view, in order.
   */
  order?: string[];
  /**
   * The name of the summary to compute for each listed property.
   */
  summaries?: {
    [k: string]: string | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface PropertyOrder {
  /**
   * The property used to group or sort entries.
   */
  property?: string;
  /**
   * The direction used to order property values.
   */
  direction?: string;
  [k: string]: unknown | undefined;
}
