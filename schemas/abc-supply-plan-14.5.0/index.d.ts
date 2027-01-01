/* eslint-disable */

export type ABCAnalyticsItem = TimeSeries | AnalyticsNoteItem | DemandConsumptionAllocationItem;
/**
 * CSS font family for every text the chart draws, one of the fonts the chart settings offer.
 */
export type Font =
  | 'Arial, sans-serif'
  | 'Helvetica, Arial, sans-serif'
  | 'Times New Roman, serif'
  | 'Georgia, serif'
  | 'Courier New, monospace'
  | 'Roboto, sans-serif';
export type TimeAggregateType = 'Annual' | 'Quarterly' | 'Monthly';
/**
 * How to display the quantities for this metric. Null means quantity-display selection does not apply to this metric type.
 */
export type MetricsShowQuantitiesAs = (('Units' | 'Lots' | 'Monetary') & string) | null;
/**
 * Present only when metricType is customMetric. An arithmetic expression over named references to time series.
 */
export type CustomMetricFormula = {
  seriesReferences: [
    {
      referenceLabel: string;
      planID: string | null;
      metricType:
        | 'demand'
        | 'actuals'
        | 'otherDemand'
        | 'firmOrders'
        | 'plannedOrders'
        | 'firmRelease'
        | 'plannedRelease'
        | 'expiryAdjustments'
        | 'inventory'
        | 'mfc'
        | 'targetMFC'
        | 'moh'
        | 'capacityUtilization'
        | 'workInProgress'
        | 'enrolled'
        | 'active'
        | 'completed'
        | 'kitDemand'
        | 'sites'
        | 'screened'
        | 'screenedOut'
        | 'droppedOut'
        | 'siteSeedingKitDemand'
        | 'kitItemDemand';
      abcMaterialIDs: string[];
      regionID: string | null;
      armID: string | null;
      kitID: string | null;
      itemID: string | null;
      showQuantitiesAs: (('Units' | 'Lots' | 'Monetary') & string) | null;
      recipeRollupTargetABCMaterialID: string | null;
      /**
       * Isolate one sub-metric component of the reference's metric: for Demand or Consumption, the id of the direct-downstream material (Consumption) or a demand-details key (Demand) whose contribution to isolate. Absent or null means the whole metric, not a single component.
       */
      subMetricComponentID: string | null;
    },
    ...{
      referenceLabel: string;
      planID: string | null;
      metricType:
        | 'demand'
        | 'actuals'
        | 'otherDemand'
        | 'firmOrders'
        | 'plannedOrders'
        | 'firmRelease'
        | 'plannedRelease'
        | 'expiryAdjustments'
        | 'inventory'
        | 'mfc'
        | 'targetMFC'
        | 'moh'
        | 'capacityUtilization'
        | 'workInProgress'
        | 'enrolled'
        | 'active'
        | 'completed'
        | 'kitDemand'
        | 'sites'
        | 'screened'
        | 'screenedOut'
        | 'droppedOut'
        | 'siteSeedingKitDemand'
        | 'kitItemDemand';
      abcMaterialIDs: string[];
      regionID: string | null;
      armID: string | null;
      kitID: string | null;
      itemID: string | null;
      showQuantitiesAs: (('Units' | 'Lots' | 'Monetary') & string) | null;
      recipeRollupTargetABCMaterialID: string | null;
      /**
       * Isolate one sub-metric component of the reference's metric: for Demand or Consumption, the id of the direct-downstream material (Consumption) or a demand-details key (Demand) whose contribution to isolate. Absent or null means the whole metric, not a single component.
       */
      subMetricComponentID: string | null;
    }[]
  ];
  expression: string;
  scalarConstants: ScalarConstants;
  /**
   * Optional free-text unit shown on the chart axis and the export Units column for this Custom Metric (e.g. bottle, dose). Absent or null means unitless. Display-only; a Custom Metric formula can mix units, so this is neither derived nor validated.
   */
  unitsLabel: string | null;
  /**
   * How many decimal places to show for this Custom Metric on the chart axis, data labels, and tooltip. Zero shows whole numbers. A formula such as a ratio needs a nonzero value to display its fractional result.
   */
  decimalPrecision: number;
} | null;
/**
 * Planner-defined named scalar values (e.g. a currency-conversion rate) usable in the expression by name. Optional.
 */
export type ScalarConstants = {
  name: string;
  value: number;
}[];
/**
 * The shape of the material represented graphically.
 */
export type MaterialShape =
  'circle' | 'square' | 'diamond' | 'rectangle' | 'parallelogram' | 'trapezoid' | 'triangle' | 'pentagon' | 'hexagon';
/**
 * Colors may be specified in any string-based format supported by the Color constructor documented at https://www.npmjs.com/package/color
 */
export type Color = string;
/**
 * The method used for managing inventory levels, either target months forward coverage or minimum inventory.
 */
export type InventoryMethod = 'TargetMFC' | 'MinimumInventory';
/**
 * Defines a time-specific integer value within a valid date range, ensuring it is non-negative.
 */
export type NonNegativeIntegerTimeDependentValue = TemplateTimeDependentValue & NonNegativeIntegerConstraints;
/**
 * Array of time-dependent integer values, ensuring each is non-negative.
 */
export type NonNegativeIntegerTimeDependentValues = NonNegativeIntegerTimeDependentValue[];
/**
 * Defines a time-specific integer value that must always be positive, ensuring it meets the requirements of scenarios where zero or negative numbers are not permitted.
 */
export type PositiveIntegerTimeDependentValue = TemplateTimeDependentValue & PositiveIntegerConstraints;
/**
 * Array of time-dependent integer values, ensuring each is positive. This setup is intended for scenarios where values must always be greater than zero.
 */
export type PositiveIntegerTimeDependentValues = PositiveIntegerTimeDependentValue[];
export type ABCInitialInventories = InitialInventory[];
export type ABCFirmOrders = FirmOrder[];
/**
 * Link to the source plan this demand row was copied from. Null if not linked.
 */
export type SourceLink = null | ClinicalDemandForecastLink | SupplyPlanLink;
/**
 * Defines how quantities are represented, e.g., in units, lots, or monetary value.
 */
export type ABCMaterialStateShowQuantitiesAs = 'Units' | 'Lots' | 'Monetary';
/**
 * Determines the type of analysis to be performed on expiry data, focusing on expiration or stopship scenarios.
 */
export type ExpiryAnalysisType = 'Expiration' | 'Stopship';
/**
 * Method for allocating downstream consumption to upstream materials.
 */
export type ConsumptionAllocation = 'PercentAllocation' | 'PriorityAllocation';
/**
 * Defines a time-specific percentage value within a valid date range, adhering to percentage constraints.
 */
export type PercentTimeDependentValue = TemplateTimeDependentValue & PercentValueConstraints;
/**
 * Array of time-dependent percentage values, each specifying the allocation for a given period.
 */
export type PercentTimeDependentValues = PercentTimeDependentValue[];
/**
 * Defines a time-specific number within a valid range, ensuring it is non-negative.
 */
export type NonNegativeNumberTimeDependentValue = TemplateTimeDependentValue & NonNegativeNumberConstraints;
/**
 * Array of time-dependent non-negative numbers.
 */
export type NonNegativeNumberTimeDependentValues = NonNegativeNumberTimeDependentValue[];

/**
 * Schema defining the structure of ABCSupplyPlan used for managing plan data in ABC-Plan's MasterPlanner.
 */
export interface ABCSupplyPlanJSONSchema {
  /**
   * Link to https://json.schemastore.org/abc-supply-plan-14.5.0.json
   */
  $schema: 'https://json.schemastore.org/abc-supply-plan-14.5.0.json';
  /**
   * The start date for the plan.  Format: first day of a month.
   */
  planDate: string;
  /**
   * Notes or comments about the plan in a specified format.  Since there is no JSON Schema for draft-js, the underlying component for mui-rte, format abc-draft-js_RawDraftContentState is enforced by calling https://draftjs.org/docs/api-reference-data-conversion/#convertfromraw.  see also: https://github.com/facebookarchive/draft-js/issues/2071 and https://github.com/facebookarchive/draft-js/issues/1544
   */
  planNotes: string;
  analytics: {
    items: ABCAnalyticsItem[];
    layouts: {
      contentId: string;
      /**
       * Grid column position (0-11 for 12-column grid)
       */
      x: number;
      /**
       * Grid row position
       */
      y: number;
      /**
       * ID of the tab this layout item belongs to
       */
      tabID: string;
      /**
       * Width in grid units (1-12)
       */
      w: number;
      /**
       * Height in grid units
       */
      h: number;
      /**
       * Minimum height in grid units
       */
      minH: number;
      /**
       * Maximum height in grid units
       */
      maxH: number;
      /**
       * Minimum width in grid units
       */
      minW: number;
      /**
       * Maximum width in grid units
       */
      maxW: number;
      /**
       * Whether the item can be dragged
       */
      isDraggable: boolean;
      /**
       * Whether the item can be resized
       */
      isResizable: boolean;
    }[];
    tabs: {
      id: string;
      name: string;
      ordering: number;
    }[];
  };
  abcMaterialsMap: ABCMaterialsMap;
  recipeMap: RecipeMap;
}
export interface TimeSeries {
  id: string;
  name: string;
  type: 'TIME_SERIES';
  subtitle: string;
  textStyle: TextStyle;
  /**
   * Number of months to exclude from the beginning of the time series. Positive values trim, negative values add months before the plan start date.
   */
  excludeMonthsFromBeginning: number;
  /**
   * Number of months to exclude from the end of the time series. Positive values trim, negative values add months after the plan end date.
   */
  excludeMonthsFromEnd: number;
  /**
   * The aggregation level for time series data display
   */
  timeAggregateType: TimeAggregateType;
  metrics: {
    metricType:
      | 'demand'
      | 'actuals'
      | 'otherDemand'
      | 'firmOrders'
      | 'plannedOrders'
      | 'firmRelease'
      | 'plannedRelease'
      | 'expiryAdjustments'
      | 'inventory'
      | 'mfc'
      | 'targetMFC'
      | 'moh'
      | 'capacityUtilization'
      | 'workInProgress'
      | 'customMetric'
      | 'enrolled'
      | 'active'
      | 'completed'
      | 'kitDemand'
      | 'sites'
      | 'screened'
      | 'screenedOut'
      | 'droppedOut'
      | 'siteSeedingKitDemand'
      | 'kitItemDemand';
    abcMaterialIDs: string[];
    visualization:
      | {
          type: 'line';
          strokeWidth: number;
          strokeDasharray: string;
          dotSize: number;
          dotFill: string;
          /**
           * Display data point values directly on the chart
           */
          showDataPointValues: boolean;
        }
      | {
          type: 'bar';
          barWidth: number;
          radius: number;
          stackId: string;
          showAsPercent: boolean;
          /**
           * Display data point values directly on the chart
           */
          showDataPointValues: boolean;
        }
      | {
          type: 'area';
          fillOpacity: number;
          strokeWidth: number;
          stackId: string;
          showAsPercent: boolean;
          /**
           * Display data point values directly on the chart
           */
          showDataPointValues: boolean;
        };
    yAxisIndex: number;
    color: string;
    zIndex: number;
    label: string;
    showQuantitiesAs: MetricsShowQuantitiesAs;
    /**
     * ID of the comparison plan to overlay against this metric. Null means no comparison plan is attached.
     */
    comparisonPlanID: string | null;
    /**
     * Region filter for Clinical Demand Forecast metrics. Null means no region filter (Global).
     */
    regionID: string | null;
    /**
     * Treatment-arm filter for Clinical Demand Forecast metrics. Null means no arm filter (Overall).
     */
    armID: string | null;
    /**
     * Kit filter for Clinical Demand Forecast metrics. Null means no kit filter (All kits).
     */
    kitID: string | null;
    /**
     * Kit-item filter for Clinical Demand Forecast metrics. Null means no item filter (All items).
     */
    itemID: string | null;
    /**
     * Whether to display cumulative values for this metric. Null is treated as false (the cumulative toggle has not been set).
     */
    isCumulative: boolean | null;
    customFormula: CustomMetricFormula;
  }[];
}
/**
 * Font and text color of the chart's title, subtitle and axis labels.
 */
export interface TextStyle {
  fontFamily: Font;
  /**
   * Text Color
   *
   * Hex color of the title, subtitle and axis labels. Null means the standard colors.
   */
  color: string | null;
}
export interface AnalyticsNoteItem {
  id: string;
  name: string;
  type: 'ANALYTICS_NOTE';
  subtitle: string;
  /**
   * Hex color string for the note's background.
   */
  backgroundColor: string;
  /**
   * URL of an image to display in the note. Null means no image is set.
   */
  imageUrl: string | null;
  text: Text;
}
/**
 * Text content and formatting for the note.
 */
export interface Text {
  content: string;
  fontFamily: string;
  fontSize: number;
  color: string;
  horizontalAlignment: 'left' | 'center' | 'right';
  verticalAlignment: 'top' | 'center' | 'bottom';
}
export interface DemandConsumptionAllocationItem {
  id: string;
  name: string;
  type: 'DEMAND_OR_CONSUMPTION_ALLOCATION';
  subtitle: string;
  textStyle: TextStyle;
  /**
   * Single material ID for demand details analysis
   */
  materialId: string;
  /**
   * Visualization type for the demand details
   */
  visualizationType: 'PIE_CHART' | 'TIME_SERIES';
  /**
   * Chart type for time series visualization (defaults to bar)
   */
  chartType: 'line' | 'bar' | 'area';
  /**
   * Months to exclude from plan start (default: 0)
   */
  excludeMonthsFromBeginning: number;
  /**
   * Months to exclude from plan end (default: 0)
   */
  excludeMonthsFromEnd: number;
  /**
   * Time aggregation type for TIME_SERIES mode
   */
  timeAggregateType: 'Annual' | 'Quarterly' | 'Monthly';
  displayConfig: {
    /**
     * Show top N categories
     */
    showTopN: number;
    /**
     * Group remaining into Other
     */
    showOther: boolean;
    /**
     * Show percentages in labels
     */
    showPercentages: boolean;
    /**
     * Show legend
     */
    showLegend: boolean;
    /**
     * Min percentage to show separately
     */
    minSlicePercentage: number;
  };
  /**
   * Optional plan ID for comparison
   */
  planId: string | null;
}
/**
 * A mapping of material IDs to their respective states within the ABC system.
 */
export interface ABCMaterialsMap {
  [k: string]: ABCMaterialState | undefined;
}
/**
 * Represents the state of a material in the system including its attributes and planning parameters.
 *
 * This interface was referenced by `ABCMaterialsMap`'s JSON-Schema definition
 * via the `patternProperty` "^\d+$".
 */
export interface ABCMaterialState {
  /**
   * X Coordinate
   *
   * The X coordinate position of the material in a graphical representation.
   */
  x: number;
  /**
   * Y Coordinate
   *
   * The Y coordinate position of the material in a graphical representation.
   */
  y: number;
  /**
   * Numeric value representing the order or sequence of the material.
   */
  ordering: number;
  /**
   * Material Name
   *
   * The name of the material.
   */
  abcMaterialName: string;
  /**
   * Unit of Measure
   *
   * The unit of measure used for the material.
   */
  uom: string;
  materialShape: MaterialShape;
  materialColor: Color;
  /**
   * Expiry Carryover
   *
   * Indicates whether to carry over the expiry information for the material.
   */
  doExpiryCarryover: boolean;
  /**
   * Capacity Constraint Node
   *
   * Determines if the material is a node where capacity constraints are applied.
   */
  isCapacityConstraintNode: boolean;
  inventoryMethod: InventoryMethod;
  /**
   * The precision of decimal places allowed for numerical entries related to the material.
   */
  decimalPrecision: number;
  /**
   * The currency used for monetary calculations of the material.
   */
  currency: string;
  /**
   * The direct manufacturing cost per unit of the material.
   */
  manufacturingCost: number;
  /**
   * The standard cost per unit including overhead of the material.
   */
  standardCost: number;
  /**
   * The sales price per unit of the material.
   */
  salesPrice: number;
  /**
   * Batch size for orders. Must be greater than 0 to plan, etc.
   */
  lotSize: number;
  /**
   * Delay between Manufacture Date and Release Date.  Format: non-negative integer.
   */
  leadTime: number;
  /**
   * Time during which no Planned Orders are allowed.  Format: non-negative integer.
   */
  firmingPeriod: number;
  /**
   * Target Months Forward Coverage refers to a dynamic safety stock level—a buffer quantity of inventory designed to mitigate the risk of stock-outs caused by variability in Demand. In essence, it represents the number of months of Demand that could be satisfied assuming no additional material is manufactured. Each value is defined for a specific period of time.
   */
  targetMFCs: NonNegativeIntegerTimeDependentValues;
  /**
   * List of Minimum Inventory values, each defined for a specific period of time. Minimum Inventory denotes the lowest stock level to prevent outages, triggering restock.
   */
  minimumInventories: NonNegativeIntegerTimeDependentValues;
  /**
   * List of Planning Frequency values, each defined for a specific period of time.
   */
  planningFrequencies: PositiveIntegerTimeDependentValues;
  /**
   * List of Shelf Life values, each defined for a specific period of time.
   */
  shelfLives: NonNegativeIntegerTimeDependentValues;
  /**
   * Buffers to account for Stopship scenarios, listed for different periods.
   */
  stopshipBuffers: NonNegativeIntegerTimeDependentValues;
  /**
   * List of Initial Inventory records, each associated with specific lot and dates.
   */
  initialInventories: ABCInitialInventories;
  /**
   * List of Firm Orders with their respective quantities and dates.
   */
  firmOrders: ABCFirmOrders;
  /**
   * Map of demand rows, where each key is a unique ID and value is a DateMap containing demand values for specific dates. Every material has at least one demand row.
   */
  demand: PositiveDateMapMap;
  /**
   * Mapping of demand row IDs to their metadata including labels and ordering.
   */
  demandDetails: ABCDemandConsumptionAllocationMap;
  /**
   * Map of other types of demand not included in the primary demand values.
   */
  otherDemand: PositiveDateMap;
  /**
   * Annotations related to other demand entries, providing additional context.
   */
  otherDemandAnnotation: AnnotationMap;
  /**
   * Map of actual quantities, corresponding to real data collected.
   */
  actuals: PositiveDateMap;
  /**
   * Map of planned order quantities, anticipated ahead of time.
   */
  plannedOrders: PositiveDateMap;
  /**
   * Adjustments made to account for expired materials, reducing quantities.
   */
  expiryAdjustments: NegativeDateMap;
  /**
   * Annotations related to expiry adjustment entries, providing additional context such as lot numbers being written off.
   */
  expiryAdjustmentsAnnotation: AnnotationMap;
  /**
   * The aggregation level for planning and reporting, e.g., annual, quarterly, or monthly.
   */
  timeAggregateType: TimeAggregateType;
  showQuantitiesAs: ABCMaterialStateShowQuantitiesAs;
  expiryAnalysisType: ExpiryAnalysisType;
  /**
   * Indicates whether planning parameters are dependent on time, necessitating different values at different periods.
   */
  timeDependentPlanningParameters: boolean;
  /**
   * Material Number in the inventory management system
   *
   * For pulling inventory from the inventory management system into Initial Inventory and Firm Orders & Releases
   */
  inventorySystemMaterialNumber: string | null;
  /**
   * Location in the inventory management system
   *
   * For pulling inventory from the inventory management system into Initial Inventory and Firm Orders & Releases and filtering it by location
   */
  inventorySystemLocationName: string | null;
}
/**
 * Base template for defining time-dependent values, specifying the valid date ranges for such values.
 */
export interface TemplateTimeDependentValue {
  /**
   * The start date for the time-dependent value. Must be the first day of a month and within a valid date range.
   */
  startDate: string | null;
  /**
   * The end date for the time-dependent value. Must be the last day of a month and within a valid date range.
   */
  endDate: string | null;
  [k: string]: unknown | undefined;
}
/**
 * Defines constraints for integer values to ensure they are non-negative, used in various time-dependent value configurations.
 */
export interface NonNegativeIntegerConstraints {
  /**
   * An integer value that cannot be negative, typically representing quantities or counts in a time-dependent context.
   */
  timeDependentValue: number;
  [k: string]: unknown | undefined;
}
/**
 * Defines constraints for integer values to ensure they are positive, used in various configurations where a strictly positive value is required.
 */
export interface PositiveIntegerConstraints {
  /**
   * An integer value that must be positive, typically representing quantities or counts in contexts where zero is not a valid value.
   */
  timeDependentValue: number;
  [k: string]: unknown | undefined;
}
/**
 * Defines the initial inventory of a material, including lot number and associated dates.
 */
export interface InitialInventory {
  /**
   * The identifier for the lot number of the inventory item. It must be at least 1 character in length.
   */
  lotNumber: string;
  /**
   * The quantity of the inventory item when first recorded. This must be a non-negative number.
   */
  initialInventoryQuantity: number;
  /**
   * The date the item was manufactured. This date must be the first day of a month and fall within a valid date range.
   */
  manufactureDate: string;
  /**
   * The date the item will expire. This date must be the last day of a month and fall within a valid date range.
   */
  expirationDate: string;
  /**
   * Free-text notes for this initial inventory lot. May be empty when no notes are needed.
   */
  notes: string;
}
/**
 * Defines a firm order within the system, including order details and relevant dates.
 */
export interface FirmOrder {
  /**
   * The name or identifier of the firm order.
   */
  firmOrderName: string;
  /**
   * The quantity specified in the firm order. Must be a non-negative value.
   */
  firmOrderQuantity: number;
  /**
   * The date the goods are scheduled to be manufactured. Must be the first day of the month and within valid date range.
   */
  manufactureDate: string;
  /**
   * The date the goods are scheduled to be released. Must be the first day of the month and within valid date range.
   */
  releaseDate: string;
  /**
   * The expiration date of the product. Must be the last day of the month and within valid date range.
   */
  expirationDate: string;
  /**
   * Free-text notes for this firm order. May be empty when no notes are needed.
   */
  notes: string;
}
/**
 * Mapping of unique IDs to date maps, supporting multiple demand rows per material. Holds at least one demand row.
 */
export interface PositiveDateMapMap {
  [k: string]: PositiveDateMap | undefined;
}
/**
 * Mapping of dates to positive numerical values, typically representing demand or supply quantities.
 */
export interface PositiveDateMap {
  /**
   * This interface was referenced by `PositiveDateMap`'s JSON-Schema definition
   * via the `patternProperty` "^\d{4}-(0[1-9]|1[0-2])-01$".
   */
  [k: `${string}-0${string}-01` | `${string}-1${string}-01`]: number | undefined;
}
/**
 * Mapping of demand row IDs to their metadata including label, ordering, and optional source plan linkage.
 */
export interface ABCDemandConsumptionAllocationMap {
  [k: string]:
    | {
        /**
         * User-visible label for the demand row.
         */
        label: string;
        /**
         * Display order of the demand row within a material.
         */
        ordering: number;
        sourceLink: SourceLink;
      }
    | undefined;
}
/**
 * Link to a specific kit and region within a Clinical Demand Forecast.
 */
export interface ClinicalDemandForecastLink {
  planType: 'clinicalDemandForecast';
  /**
   * The ID of the source Clinical Demand Forecast.
   */
  planID: string;
  /**
   * The kit ID within the source Clinical Demand Forecast.
   */
  kitID: string;
  /**
   * The region ID within the source Clinical Demand Forecast.
   */
  regionID: string;
  /**
   * The treatment arm ID. Null includes all arms.
   */
  armID: string | null;
  /**
   * The kit item ID. Null includes all items.
   */
  itemID: string | null;
  /**
   * Whether this demand is for placebo kits. Null or false for commercial demand.
   */
  isPlacebo: boolean | null;
  /**
   * Whether kit demand (treatment-driven) is included.
   */
  includeDemand: boolean | null;
  /**
   * Whether site seeding demand is included.
   */
  includeSiteSeeding: boolean | null;
}
/**
 * Link to a specific material within a Supply Plan.
 */
export interface SupplyPlanLink {
  planType: 'supplyPlan';
  /**
   * The ID of the source Supply Plan.
   */
  planID: string;
  /**
   * The material ID within the source Supply Plan.
   */
  materialID: string;
}
/**
 * Mapping of dates to annotations or notes about specific entries.
 */
export interface AnnotationMap {
  /**
   * This interface was referenced by `AnnotationMap`'s JSON-Schema definition
   * via the `patternProperty` "^\d{4}-(0[1-9]|1[0-2])-01$".
   */
  [k: `${string}-0${string}-01` | `${string}-1${string}-01`]: string | undefined;
}
/**
 * Mapping of dates to negative numerical values, typically representing adjustments or reductions.
 */
export interface NegativeDateMap {
  /**
   * This interface was referenced by `NegativeDateMap`'s JSON-Schema definition
   * via the `patternProperty` "^\d{4}-(0[1-9]|1[0-2])-01$".
   */
  [k: `${string}-0${string}-01` | `${string}-1${string}-01`]: number | undefined;
}
/**
 * A mapping of recipes, representing the acyclic relationships among materials. abcAreAllocationMethodsHomogeneous requires no mixing of Allocation Methods.  A downstream material cannot have mixed upstream recipes.  An upstream material cannot have mixed downstream recipes.
 */
export interface RecipeMap {
  [k: `${string}-${string}`]: RecipeState | undefined;
}
/**
 * Defines a recipe within the system, including its components and yields.
 *
 * This interface was referenced by `RecipeMap`'s JSON-Schema definition
 * via the `patternProperty` "^\d+-\d+$".
 */
export interface RecipeState {
  /**
   * Recipe ID
   *
   * Unique identifier of the recipe.
   */
  recipe: number;
  allocationMethod: ConsumptionAllocation;
  /**
   * Percentage allocations of materials to the recipe over different periods.
   */
  percentAllocations: PercentTimeDependentValues;
  /**
   * Priority allocations of materials to the recipe over different periods.
   */
  priorityAllocations: NonNegativeNumberTimeDependentValues;
  /**
   * The yield percentage of the recipe, indicating efficiency.
   */
  percentYield: number;
}
/**
 * Constraints for percentage values, defining the valid range as 0% to 100%.
 */
export interface PercentValueConstraints {
  /**
   * During a particular period of time for this recipe, how much of the downstream consumption is allocated to the upstream material.  Format: 0-1 which correspond to 0%-100%.
   */
  timeDependentValue: number;
  [k: string]: unknown | undefined;
}
/**
 * Defines constraints for numbers to ensure they are non-negative, used in various contexts.
 */
export interface NonNegativeNumberConstraints {
  /**
   * Non-Negative Number
   *
   * A non-negative number, used in various contexts to represent quantities or counts.
   */
  timeDependentValue: number;
  [k: string]: unknown | undefined;
}
