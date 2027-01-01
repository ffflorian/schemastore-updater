/* eslint-disable */

export type ABCAnalyticsItem = TimeSeries | AnalyticsNoteItem;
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
/**
 * The aggregation level for time series data display
 */
export type TimeAggregateType = 'Annual' | 'Quarterly' | 'Monthly';
/**
 * How to display the quantities for this metric. Null means quantity-display selection does not apply to this metric type.
 */
export type ShowQuantitiesAs = (('Units' | 'Lots' | 'Monetary') & string) | null;
/**
 * Present only when metricType is customMetric. An arithmetic expression over named references to time series.
 */
export type CustomMetricFormula = {
  seriesReferences: [
    {
      referenceLabel: string;
      planID: string | null;
      metricType:
        | 'enrolled'
        | 'active'
        | 'completed'
        | 'kitDemand'
        | 'sites'
        | 'screened'
        | 'screenedOut'
        | 'droppedOut'
        | 'siteSeedingKitDemand'
        | 'kitItemDemand'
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
        | 'workInProgress';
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
        | 'enrolled'
        | 'active'
        | 'completed'
        | 'kitDemand'
        | 'sites'
        | 'screened'
        | 'screenedOut'
        | 'droppedOut'
        | 'siteSeedingKitDemand'
        | 'kitItemDemand'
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
        | 'workInProgress';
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
 * Phase of the clinical trial.
 */
export type StudyPhase = 'phase_i' | 'phase_ii' | 'phase_iii' | 'phase_iv';
export type KitNode = KitContainer | KitItem;
/**
 * Type of container.
 */
export type KitContainerDeliveryForm = 'bottle' | 'carton' | 'dose_pack' | 'blister_pack';
/**
 * Type of pharmaceutical item.
 */
export type KitItemDeliveryForm = 'tablet' | 'capsule' | 'vial' | 'syringe' | 'sachet';
/**
 * Discriminated union: either an active regimen definition (isPlacebo: false) or a placebo definition (isPlacebo: true).
 */
export type DosingRegimenDefinition = ActiveRegimenDefinition | PlaceboRegimenDefinition;
/**
 * Unit of treatment duration.
 */
export type TreatmentDurationUnit = 'days' | 'weeks' | 'months' | 'years';
/**
 * Ordered array of dosing phases. Single-phase regimens have one element. Multi-phase regimens list phases in chronological order; the last phase has repeatFor: 0 (fills remainder of treatment).
 */
export type DosingPhases =
  | [DosingPhase]
  | [DosingPhase, DosingPhase]
  | [DosingPhase, DosingPhase, DosingPhase]
  | [DosingPhase, DosingPhase, DosingPhase, DosingPhase]
  | [DosingPhase, DosingPhase, DosingPhase, DosingPhase, DosingPhase]
  | [DosingPhase, DosingPhase, DosingPhase, DosingPhase, DosingPhase, DosingPhase]
  | [DosingPhase, DosingPhase, DosingPhase, DosingPhase, DosingPhase, DosingPhase, DosingPhase]
  | [DosingPhase, DosingPhase, DosingPhase, DosingPhase, DosingPhase, DosingPhase, DosingPhase, DosingPhase]
  | [
      DosingPhase,
      DosingPhase,
      DosingPhase,
      DosingPhase,
      DosingPhase,
      DosingPhase,
      DosingPhase,
      DosingPhase,
      DosingPhase
    ]
  | [
      DosingPhase,
      DosingPhase,
      DosingPhase,
      DosingPhase,
      DosingPhase,
      DosingPhase,
      DosingPhase,
      DosingPhase,
      DosingPhase,
      DosingPhase
    ];
/**
 * Time granularity. 'days' = fixed-length day cycle. 'months' = calendar month cycle.
 */
export type CycleUnit = 'days' | 'months';
/**
 * Unit for repeatFor. Ignored when repeatFor is 0 (convention: match cycleUnit).
 */
export type RepeatForUnit = 'days' | 'weeks' | 'months' | 'years';
/**
 * Configuration for fixed dose regimens. Null if using another regimen type.
 */
export type FixedConfigFixedDoseConfiguration = FixedDoseConfiguration | null;
/**
 * Configuration for dose escalation regimens. Null if using another regimen type.
 */
export type DoseEscalationConfigDoseEscalationConfiguration = DoseEscalationConfiguration | null;
/**
 * Individual dose escalation level configuration. This is a discriminated union with three variants: First level (isFirstLevel=true), Intermediate level (isFinalLevel=false, has adverseEventRate), and Final level (isFinalLevel=true, no duration).
 */
export type DoseEscalationLevel =
  | (FirstDoseEscalationLevel & {
      adverseEventRate?: never;
    })
  | (IntermediateDoseEscalationLevel & {
      isFirstLevel?: never;
    })
  | FinalDoseEscalationLevel;
/**
 * First escalation level. Has isFirstLevel=true, isFinalLevel=false, duration and durationUnit. Does NOT have adverseEventRate because adverse events occur when trialing a level, and there is no previous level to trial from.
 */
export type FirstDoseEscalationLevel = DoseEscalationLevelBase & {
  kitItemQuantities: unknown;
  /**
   * Must be true for first level.
   */
  isFirstLevel: true;
  /**
   * Must be false for first level (first level cannot also be final).
   */
  isFinalLevel: false;
  /**
   * Duration of this escalation level.
   */
  duration: number;
  /**
   * Unit of duration for this level.
   */
  durationUnit: DurationUnit;
  ordering: unknown;
};
export type DurationUnit = 'days' | 'weeks' | 'months' | 'years';
/**
 * Intermediate escalation level (not first, not final). Has isFinalLevel=false, duration, durationUnit, and adverseEventRate. Does NOT have isFirstLevel property.
 */
export type IntermediateDoseEscalationLevel = DoseEscalationLevelBase & {
  kitItemQuantities: unknown;
  /**
   * Must be false for intermediate level.
   */
  isFinalLevel: false;
  /**
   * Duration of this escalation level.
   */
  duration: number;
  /**
   * Unit of duration for this level.
   */
  durationUnit: DurationUnit;
  /**
   * Fraction of subjects who experience adverse events when TRIALING THIS level from the previous level (0–1, where 0.10 means 10%).
   */
  adverseEventRate: number;
  ordering: unknown;
};
/**
 * Final escalation level. Has isFinalLevel=true and adverseEventRate. Does NOT have duration or durationUnit (subjects continue at final level until treatment ends).
 */
export type FinalDoseEscalationLevel = DoseEscalationLevelBase & {
  kitItemQuantities: unknown;
  /**
   * Must be true for final level.
   */
  isFinalLevel: true;
  /**
   * Fraction of subjects who experience adverse events when TRIALING THIS level from the previous level (0–1, where 0.10 means 10%).
   */
  adverseEventRate: number;
  ordering: unknown;
};
/**
 * Configuration for weight-based dosing regimens. Null if using another regimen type.
 */
export type WeightBasedConfigWeightBasedConfiguration = WeightBasedConfiguration | null;
/**
 * Unit of weight measurement.
 */
export type WeightUnit = 'lbs' | 'kg';
/**
 * Configuration for age-based dosing regimens. Null if using another regimen type.
 */
export type AgeBasedConfigAgeBasedConfiguration = AgeBasedConfiguration | null;
/**
 * Unit of age measurement.
 */
export type AgeUnit = 'years' | 'months';
export type ABCDispensationIntervals = number[];
/**
 * Unit for dispensationIntervals. Independent of treatmentDurationUnit.
 */
export type DispensationIntervalUnit = 'days' | 'weeks' | 'months' | 'years';
/**
 * How the kits dispensed at each visit are counted: derived from the Dosing Regimen's consumption, or fixed amounts stated per visit on the Dispensation Schedule.
 */
export type AmountDispensedAtEachVisit = 'derivedFromDosingRegimen' | 'fixedByDispensationSchedule';
/**
 * Whole kits dispensed at each visit, one entry per dispensation event in visit order, each keyed by kit definition ID. Null unless amountDispensedAtEachVisit is fixedByDispensationSchedule.
 */
export type FixedAmountsDispensedPerVisit = FixedAmountsAtOneVisit[] | null;
export type SequencePeriod = TreatmentPeriod | WashoutPeriod;
export type RegionConfig = RegionContainer | RegionLeaf;
export type SiteSeeding = null | {
  [k: string]: number | undefined;
};
/**
 * Trial design type: parallel (single regimen per arm) or crossOver (sequence of treatments with washout periods).
 */
export type TrialDesign = 'parallel' | 'crossOver';
/**
 * Calculation warnings: problems the calculation found that do not stop it but mean the forecast may be wrong, such as fixed amounts dispensed per visit that run out before the next visit. Recomputed on every calculation; empty when there are none.
 */
export type Warnings = ClinicalDemandForecastWarning[];

/**
 * Schema defining the structure of ABCClinicalDemandForecast used for clinical trial demand forecasting in ABC-Plan.
 */
export interface ABCClinicalDemandForecastJSONSchema {
  /**
   * Link to https://json.schemastore.org/abc-clinical-demand-forecast-6.1.0.json
   */
  $schema: 'https://json.schemastore.org/abc-clinical-demand-forecast-6.1.0.json';
  /**
   * Optional notes about the clinical demand forecast plan.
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
  /**
   * All algorithm inputs that affect forecast calculation. Any change to this object invalidates clinicalDemandCalculatedForecast.
   */
  clinicalDemandForecastConfiguration: ClinicalDemandForecastConfiguration;
  /**
   * Calculated demand forecast with atomic monthly data per-region, per-arm.
   */
  clinicalDemandCalculatedForecast: ClinicalDemandCalculatedForecast;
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
  timeAggregateType: TimeAggregateType;
  metrics: {
    metricType:
      | 'enrolled'
      | 'active'
      | 'completed'
      | 'kitDemand'
      | 'sites'
      | 'screened'
      | 'screenedOut'
      | 'droppedOut'
      | 'siteSeedingKitDemand'
      | 'kitItemDemand'
      | 'customMetric'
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
      | 'workInProgress';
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
    showQuantitiesAs: ShowQuantitiesAs;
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
/**
 * All algorithm inputs that affect forecast calculation. Any change to this object should invalidate the calculated forecast.
 */
export interface ClinicalDemandForecastConfiguration {
  /**
   * Basic information about the clinical trial study.
   */
  studyOverview: StudyOverview;
  /**
   * Patient enrollment targets and rates.
   */
  enrollment: Enrollment;
  kitConfiguration: KitConfiguration;
  dosingRegimens: DosingRegimens;
  treatmentArms: TreatmentArms;
  /**
   * Site supply and region configuration.
   */
  subjectFlow: SubjectFlow;
  /**
   * Actual enrollment data entered by users to reconcile with forecast.
   */
  actuals: ClinicalDemandActuals;
  /**
   * @default "parallel"
   */
  trialDesign: TrialDesign;
}
/**
 * Basic study information from wizard step 1.
 */
export interface StudyOverview {
  /**
   * Name of the clinical trial study.
   */
  studyName: string;
  studyPhase: StudyPhase;
  /**
   * Summary of the trial protocol. Optional field with recommended default: empty string.
   */
  protocolSummary: string;
  /**
   * Disease category being treated (e.g., Oncology, CNS, Rare Disease). Will be normalized by LLM for benchmarking. Required field with recommended default: empty string.
   */
  therapeuticArea: string;
}
/**
 * Enrollment configuration from wizard step 2.
 */
export interface Enrollment {
  /**
   * Target number of subjects to complete the trial.
   */
  targetCompleted: number;
  /**
   * Fraction of subjects who fail screening (0–1, where 0.20 means 20%).
   */
  screenFailureRate: number;
  /**
   * Fraction of enrolled subjects who drop out of the study entirely and stop receiving all doses (0–1, where 0.05 means 5%). NOTE: This is different from adverse events in dose escalation regimens. Attrition causes subjects to exit the study early, while adverse events only prevent dose escalation but subjects continue receiving doses at their maximum tolerated level.
   */
  attritionRate: number;
}
/**
 * Configuration of kits with containers and items, keyed by kit ID.
 */
export interface KitConfiguration {
  [k: string]: Kit | undefined;
}
/**
 * A kit containing items and containers. The kit ID is the key in the kitConfiguration map.
 */
export interface Kit {
  /**
   * Kit Name
   *
   * Display name of the kit.
   */
  name: string;
  items: Items;
}
/**
 * Items and containers within this kit, keyed by node ID.
 */
export interface Items {
  [k: string]: KitNode | undefined;
}
/**
 * A structural container (bottle, blister pack) that holds other nodes. The container ID is the key in the parent items/children map.
 */
export interface KitContainer {
  /**
   * Discriminator identifying this as a container node.
   */
  nodeType: 'container';
  /**
   * Name of the container.
   */
  name: string;
  deliveryForm: KitContainerDeliveryForm;
  children: Children;
  /**
   * Display order of this node within its parent. Lower numbers appear first.
   */
  ordering: number;
}
/**
 * Items contained within this container, keyed by node ID.
 */
export interface Children {
  [k: string]: KitNode | undefined;
}
/**
 * An actual pharmaceutical item (tablet, capsule, vial) with dosage. The item ID is the key in the parent items/children map.
 */
export interface KitItem {
  /**
   * Discriminator identifying this as an item node.
   */
  nodeType: 'item';
  /**
   * Name of the item.
   */
  name: string;
  deliveryForm: KitItemDeliveryForm;
  /**
   * Number of units contained in this item within one kit. For example, if this is a bottle containing tablets, quantity=10 means the bottle contains 10 tablets. This is NOT the same as dosingRegimen.kitItemQuantities, which specifies consumption per dose. This quantity field defines the container/packaging size.
   */
  quantity: number;
  /**
   * Dosage amount.
   */
  dosage: number;
  /**
   * Units of dosage (e.g., mg, ml).
   */
  units: string;
  /**
   * Display order of this node within its parent. Lower numbers appear first.
   */
  ordering: number;
}
/**
 * Available dosing regimens for the study, keyed by ID.
 */
export interface DosingRegimens {
  [k: string]: DosingRegimen | undefined;
}
/**
 * Dosing regimen configuration with nested dosingRegimenDefinition discriminated union.
 */
export interface DosingRegimen {
  /**
   * Name of the dosing regimen.
   */
  name: string;
  /**
   * Description of the dosing regimen.
   */
  description: string;
  dosingRegimenDefinition: DosingRegimenDefinition;
}
/**
 * Definition for an active (non-placebo) dosing regimen.
 */
export interface ActiveRegimenDefinition {
  /**
   * Discriminator: false for active regimens.
   */
  isPlacebo: false;
  /**
   * Total duration of treatment for all subjects. Must be greater than zero.
   */
  treatmentDuration: number;
  treatmentDurationUnit: TreatmentDurationUnit;
  dosingFrequencyByKitItemDefinitionID: DosingFrequencyByKitItem;
  fixedConfig: FixedConfigFixedDoseConfiguration;
  doseEscalationConfig: DoseEscalationConfigDoseEscalationConfiguration;
  weightBasedConfig: WeightBasedConfigWeightBasedConfiguration;
  ageBasedConfig: AgeBasedConfigAgeBasedConfiguration;
  /**
   * Non-empty array of intervals between consecutive dispensation events, in dispensationIntervalUnit.
   */
  dispensationIntervals: ABCDispensationIntervals;
  dispensationIntervalUnit: DispensationIntervalUnit;
  amountDispensedAtEachVisit: AmountDispensedAtEachVisit;
  fixedAmountsDispensedPerVisit: FixedAmountsDispensedPerVisit;
}
/**
 * How often each kit item is dosed, keyed by kit item ID. Every kit item the dosing regimen doses (a quantity per dose above 0) must have an entry.
 */
export interface DosingFrequencyByKitItem {
  [k: string]: DosingFrequency | undefined;
}
/**
 * Phased dosing frequency. Each phase defines a repeating cycle pattern. The last phase runs for the remainder of the treatment.
 */
export interface DosingFrequency {
  /**
   * Human-readable description of the dosing frequency (e.g., 'BID', 'capecitabine 14/7', 'weekly for 6 weeks then monthly'). Doubles as the AI generation prompt. null when created manually without AI.
   */
  description: string | null;
  phases: DosingPhases;
}
/**
 * A single phase within a dosing frequency. Defines a repeating cycle pattern and a repeat duration. repeatFor: 0 means terminal (remainder of treatment).
 */
export interface DosingPhase {
  /**
   * Element i = doses in unit i of the repeating cycle. For cycleUnit 'days', element = doses on that day. For 'months', element = total doses in that calendar month.
   *
   * @maxItems 365
   */
  cycleDoses: [number, ...number[]];
  cycleUnit: CycleUnit;
  /**
   * How many units of repeatForUnit the cycle repeats for. 0 = terminal phase (remainder of treatment).
   */
  repeatFor: number;
  repeatForUnit: RepeatForUnit;
}
/**
 * Configuration for fixed dose regimens.
 */
export interface FixedDoseConfiguration {
  /**
   * Mapping of kit item IDs to quantities consumed per dose.
   */
  kitItemQuantities: KitItemQuantities;
}
export interface KitItemQuantities {
  [k: string]: number | undefined;
}
/**
 * Configuration for dose escalation levels.
 */
export interface DoseEscalationConfiguration {
  levels: EscalationLevels;
}
/**
 * Map of level IDs to dose escalation levels. Use ordering property to maintain display order.
 */
export interface EscalationLevels {
  [k: string]: DoseEscalationLevel | undefined;
}
/**
 * Base properties shared by all dose escalation level variants.
 */
export interface DoseEscalationLevelBase {
  /**
   * Mapping of kit item IDs to quantities consumed per dose at this escalation level.
   */
  kitItemQuantities: KitItemQuantities;
  /**
   * Display order of this level within the escalation sequence. Lower numbers appear first.
   */
  ordering: number;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for weight-based dosing.
 */
export interface WeightBasedConfiguration {
  weightUnit: WeightUnit;
  ranges: WeightRanges;
}
/**
 * Map of range IDs to weight ranges for kit assignment. Use ordering property to maintain display order.
 */
export interface WeightRanges {
  [k: string]: WeightRange | undefined;
}
/**
 * Weight range configuration for dosing.
 */
export interface WeightRange {
  /**
   * Mapping of kit item IDs to quantities consumed per dose for subjects in THIS weight range. Each value represents the number of units (e.g., tablets) of that item required for a single dose. Different weight ranges can specify different quantities for the same item.
   */
  kitItemQuantities: KitItemQuantities;
  /**
   * Minimum weight for this range (null for no lower bound).
   */
  fromWeight: number | null;
  /**
   * Maximum weight for this range (null for no upper bound).
   */
  toWeight: number | null;
  /**
   * Expected fraction of subjects in this weight range (0–1, where 0.25 means 25%).
   */
  expectedPercentage: number;
  /**
   * Display order of this range. Lower numbers appear first.
   */
  ordering: number;
}
/**
 * Configuration for age-based dosing.
 */
export interface AgeBasedConfiguration {
  ageUnit: AgeUnit;
  ranges: AgeRanges;
}
/**
 * Map of range IDs to age ranges for kit assignment. Use ordering property to maintain display order.
 */
export interface AgeRanges {
  [k: string]: AgeRange | undefined;
}
/**
 * Age range configuration for dosing.
 */
export interface AgeRange {
  /**
   * Mapping of kit item IDs to quantities consumed per dose for subjects in THIS age range. Each value represents the number of units (e.g., tablets) of that item required for a single dose. Different age ranges can specify different quantities for the same item.
   */
  kitItemQuantities: KitItemQuantities;
  /**
   * Minimum age for this range (null for no lower bound).
   */
  fromAge: number | null;
  /**
   * Maximum age for this range (null for no upper bound).
   */
  toAge: number | null;
  /**
   * Expected fraction of subjects in this age range (0–1, where 0.25 means 25%).
   */
  expectedPercentage: number;
  /**
   * Display order of this range. Lower numbers appear first.
   */
  ordering: number;
}
/**
 * Whole kits dispensed at one visit, keyed by kit definition ID.
 */
export interface FixedAmountsAtOneVisit {
  [k: string]: number | undefined;
}
/**
 * Definition for a placebo regimen that references an active regimen.
 */
export interface PlaceboRegimenDefinition {
  /**
   * Discriminator: true for placebo regimens.
   */
  isPlacebo: true;
  /**
   * ID of the active dosing regimen this placebo references. Placebo inherits all dosing configuration from the active regimen.
   */
  placeboOf: string;
}
/**
 * Treatment arms in the clinical trial, keyed by ID.
 */
export interface TreatmentArms {
  [k: string]: TreatmentArm | undefined;
}
/**
 * Treatment arm configuration from wizard step 5.
 */
export interface TreatmentArm {
  /**
   * Name of the treatment arm.
   */
  name: string;
  /**
   * Fraction of subjects allocated to this arm (0–1, where 0.50 means 50%).
   */
  allocationPercentage: number;
  /**
   * Sequence of treatment and washout periods for this treatment arm.
   */
  dosingRegimenSequence: SequencePeriods;
  /**
   * Treatment Arm Enrollment Start Offset
   *
   * Months from when the trial begins until this arm starts enrolling. 0 means the arm begins enrolling at the start of the trial.
   *
   * @default 0
   */
  armEnrollmentStartOffset: number;
}
/**
 * Ordered sequence of treatment and washout periods, keyed by unique period ID.
 */
export interface SequencePeriods {
  [k: string]: SequencePeriod | undefined;
}
/**
 * Treatment period in a dosing regimen sequence.
 */
export interface TreatmentPeriod {
  /**
   * Discriminator identifying this as a treatment period.
   */
  periodType: 'treatment';
  /**
   * ID of the dosing regimen used during this treatment period.
   */
  dosingRegimenId: string;
  /**
   * Order position of this period in the sequence.
   */
  ordering: number;
}
/**
 * Washout period (no dosing) in a dosing regimen sequence.
 */
export interface WashoutPeriod {
  /**
   * Discriminator identifying this as a washout period.
   */
  periodType: 'washout';
  /**
   * Duration of the washout period.
   */
  duration: number;
  /**
   * Unit of washout duration.
   */
  durationUnit: DurationUnit;
  /**
   * Order position of this period in the sequence.
   */
  ordering: number;
}
/**
 * Site supply and region configuration from wizard step 6.
 */
export interface SubjectFlow {
  regions: Countries;
}
/**
 * Region-specific site configuration, keyed by ID.
 */
export interface Countries {
  [k: string]: RegionConfig | undefined;
}
/**
 * Container node for grouping regions. Has subregions but no sites.
 */
export interface RegionContainer {
  /**
   * Discriminator identifying this as a container node.
   */
  nodeType: 'container';
  /**
   * Name of the region container.
   */
  regionName: string;
  subregions: Subregions;
  /**
   * Activation start date inherited by descendant regions whose own value is null. Null at this container means the value is itself inherited from the nearest ancestor that sets it.
   */
  activationStartDate: string | null;
  /**
   * Subjects screened per site per month, inherited by descendant regions whose own value is null. Null at this container means the value is itself inherited from the nearest ancestor that sets it.
   */
  screenRate: number | null;
  /**
   * Sites activated per month, inherited by descendant regions whose own value is null. Null at this container means the value is itself inherited from the nearest ancestor that sets it.
   */
  siteActivationRate: number | null;
  /**
   * Maximum Enrollment Per Site
   *
   * Maximum patients enrollable per site, inherited by descendant regions whose own value is null. Null at this container means the value is itself inherited from the nearest ancestor that sets it.
   */
  maxEnrollmentPerSite: number | null;
  /**
   * Site seeding quantity per kit, as a map of kit ID to quantity, inherited by descendant regions. When a descendant has its own non-null map, ancestor entries are merged underneath (descendant keys win on conflict). Null at this container means the value is itself inherited from the nearest ancestor that sets it.
   */
  siteSeeding: SiteSeeding;
  /**
   * Months from site activation until first enrollment (First Patient In lead time), inherited by descendant regions whose own value is null. Null at this container means the value is itself inherited from the nearest ancestor that sets it; the resolved value falls back to 0 if no ancestor sets it.
   *
   * @default 0
   */
  enrollmentStartOffset: number | null;
}
/**
 * Child regions within this container.
 */
export interface Subregions {
  [k: string]: RegionConfig | undefined;
}
/**
 * Leaf node representing an operational region with sites.
 */
export interface RegionLeaf {
  /**
   * Discriminator identifying this as a leaf region node.
   */
  nodeType: 'region';
  /**
   * Name of the region.
   */
  regionName: string;
  /**
   * Total number of sites in this region.
   */
  numberOfSites: number;
  /**
   * Date when site activation begins. Null inherits the value from the nearest ancestor that sets it.
   */
  activationStartDate: string | null;
  /**
   * Number of subjects screened per site per month. Null inherits the value from the nearest ancestor that sets it.
   */
  screenRate: number | null;
  /**
   * Number of sites activated per month. Null inherits the value from the nearest ancestor that sets it.
   */
  siteActivationRate: number | null;
  /**
   * Maximum Enrollment Per Site
   *
   * Maximum number of patients enrollable per site. Null inherits the value from the nearest ancestor that sets it (uncapped if no ancestor sets one).
   */
  maxEnrollmentPerSite: number | null;
  /**
   * Site seeding quantity per kit, as a map of kit ID to quantity. Null inherits the ancestor map. When non-null, ancestor entries are merged underneath this map (this region's keys win on conflict).
   */
  siteSeeding: SiteSeeding;
  /**
   * Months from site activation until first enrollment (First Patient In lead time). Null inherits the value from the nearest ancestor that sets it; the resolved value falls back to 0 if no ancestor sets it.
   *
   * @default 0
   */
  enrollmentStartOffset: number | null;
}
/**
 * Actual enrollment data entered by users to reconcile with forecast.
 */
export interface ClinicalDemandActuals {
  /**
   * Actual enrollment by region and month.
   */
  enrollment: ABCEnrollmentActuals;
  /**
   * Actual site counts by region and month.
   */
  sites: ABCSitesActuals;
  notes: ActualsNotes;
  siteNotes: SiteActualsNotes;
}
export interface ABCEnrollmentActuals {
  [k: string]:
    | {
        [k: string]:
          | {
              /**
               * Total Enrolled
               *
               * Total subjects enrolled for this region and month.
               */
              total: number;
              byArm: EnrollmentByArm;
            }
          | undefined;
      }
    | undefined;
}
/**
 * Enrollment count per treatment arm.
 */
export interface EnrollmentByArm {
  [k: string]: number | undefined;
}
export interface ABCSitesActuals {
  [k: string]:
    | {
        [k: string]: number | undefined;
      }
    | undefined;
}
/**
 * Explanatory notes for enrollment actuals by region and month.
 */
export interface ActualsNotes {
  [k: string]:
    | {
        [k: string]: string | undefined;
      }
    | undefined;
}
/**
 * Explanatory notes for site activation actuals by region and month.
 */
export interface SiteActualsNotes {
  [k: string]:
    | {
        [k: string]: string | undefined;
      }
    | undefined;
}
/**
 * Atomic monthly forecast data. Contains per-region data only. UI computes global totals and cumulative views.
 */
export interface ClinicalDemandCalculatedForecast {
  byRegion: ByRegion;
  warnings: Warnings;
}
/**
 * Region-specific forecast data keyed by region ID.
 */
export interface ByRegion {
  [k: string]: RegionForecast | undefined;
}
/**
 * Atomic monthly forecast data for a single region. All values are monthly (not cumulative). UI computes cumulative views.
 */
export interface RegionForecast {
  /**
   * Monthly count of sites opened this month.
   */
  sites: PositiveDateMap;
  /**
   * Monthly count of subjects screened this month.
   */
  subjectsScreened: PositiveDateMap;
  /**
   * Monthly count of subjects who failed screening this month.
   */
  subjectsScreenedOut: PositiveDateMap;
  /**
   * Monthly subjects enrolled, broken down by treatment arm.
   */
  subjectsEnrolled: ByArmDateMap;
  /**
   * Monthly change in active subjects (new active this month), broken down by treatment arm.
   */
  subjectsActive: ByArmDateMap;
  /**
   * Monthly subjects who completed treatment, broken down by treatment arm.
   */
  subjectsCompleted: ByArmDateMap;
  /**
   * Monthly subjects who dropped out, broken down by treatment arm.
   */
  subjectsDroppedOut: ByArmDateMap;
  /**
   * Monthly kit demand (whole kits rounded up), broken down by treatment arm and kit ID. Use this for supply planning - it accounts for buffer/waste in partially-used bottles.
   */
  kitDemand: ByArmSequenceKitDateMap;
  /**
   * Monthly kit item consumption (what patients actually receive), broken down by treatment arm and item ID. Displayed as 'Dosing' in the UI. Note: This is consumption, not supply demand - it does not include buffer/waste from partially-used bottles. For supply planning, use kitDemand.
   */
  kitItemDemand: ByArmSequenceKitItemDateMap;
  /**
   * Site seeding kit demand - kits shipped when sites activate (not treatment-driven). Keyed by kit ID.
   */
  siteSeedingKitDemand: ByKitDateMap;
}
/**
 * Mapping of dates to positive numerical values.
 */
export interface PositiveDateMap {
  /**
   * This interface was referenced by `PositiveDateMap`'s JSON-Schema definition
   * via the `patternProperty` "^\d{4}-(0[1-9]|1[0-2])-01$".
   */
  [k: `${string}-0${string}-01` | `${string}-1${string}-01`]: number | undefined;
}
/**
 * Mapping of treatment arm IDs to date-value maps. Each arm ID maps to a PositiveDateMap.
 */
export interface ByArmDateMap {
  [k: string]: PositiveDateMap | undefined;
}
/**
 * Mapping of treatment arm IDs to sequence periods to kit demand. Structure: arm → sequenceId → kit → KitDemandEntry. The sequence ID matches keys in dosingRegimenSequence.
 */
export interface ByArmSequenceKitDateMap {
  /**
   * Mapping of sequence period IDs to kit demand for this arm.
   */
  [k: string]:
    | {
        /**
         * Mapping of kit IDs to KitDemandEntry for this sequence period.
         */
        [k: string]:
          | {
              [k: string]: KitDemandEntry | undefined;
            }
          | undefined;
      }
    | undefined;
}
/**
 * Kit demand with placeboOf tagging for active/placebo separation.
 */
export interface KitDemandEntry {
  /**
   * Monthly kit demand values keyed by YYYY-MM-DD date.
   */
  demand: PositiveDateMap;
  /**
   * Regimen ID this is placebo of, or null if active.
   */
  placeboOf: string | null;
}
/**
 * Mapping of treatment arm IDs to sequence periods to kit item consumption. Structure: arm → sequenceId → item → KitItemDemandEntry. The sequence ID matches keys in dosingRegimenSequence. Displayed as 'Dosing' in the UI.
 */
export interface ByArmSequenceKitItemDateMap {
  /**
   * Mapping of sequence period IDs to kit item demand for this arm.
   */
  [k: string]:
    | {
        /**
         * Mapping of item IDs to KitItemDemandEntry for this sequence period.
         */
        [k: string]:
          | {
              [k: string]: KitItemDemandEntry | undefined;
            }
          | undefined;
      }
    | undefined;
}
/**
 * Kit item consumption entry with placeboOf tagging for active/placebo separation. Represents what patients actually receive, not supply demand.
 */
export interface KitItemDemandEntry {
  /**
   * Monthly kit item demand values keyed by YYYY-MM-DD date.
   */
  demand: PositiveDateMap;
  /**
   * Regimen ID this is placebo of, or null if active.
   */
  placeboOf: string | null;
}
/**
 * Mapping of kit IDs to date-value maps for site-level kit demand (not per-arm).
 */
export interface ByKitDateMap {
  [k: string]: PositiveDateMap | undefined;
}
/**
 * One calculation warning. The code identifies the kind of warning and selects its message; the details fill in the message.
 */
export interface ClinicalDemandForecastWarning {
  /**
   * The kind of warning.
   */
  code: 'FIXED_AMOUNTS_RUN_SHORT';
  details: Details;
}
/**
 * Values the warning's message names, such as the Dosing Regimen, visit and kit.
 */
export interface Details {
  [k: string]: string | number | undefined;
}
