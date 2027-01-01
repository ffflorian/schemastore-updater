/* eslint-disable */

export type RuleCode =
  | {
      /**
       * Full URI for this rule.
       */
      uri?: string;
      /**
       * Name for this rule.
       */
      name?: string;
      /**
       * Description for this rule.
       */
      description?: string;
      /**
       * Keep the target elements for which there is not source data.
       */
      keep_missing_target_elements?: boolean;
      /**
       * Models for formats from/to which to map values.
       */
      formats?: RuleFormats;
      map: MapValuesForElements;
      /**
       * Define keys used in the rules. Example: weight: http://loinc.org/29463-7
       */
      define?: Define;
      /**
       * Define variables used in the rules. Example: default_bmi: randomNormalDistribution((27.6863+25.4960)/2, sqrt(18.65))
       */
      vars?: Vars;
      choices?: never;
      set?: never;
    }
  | {
      /**
       * Full URI for this rule.
       */
      uri?: string;
      /**
       * Name for this rule.
       */
      name?: string;
      /**
       * Description for this rule.
       */
      description?: string;
      /**
       * Keep the target elements for which there is not source data.
       */
      keep_missing_target_elements?: boolean;
      set: SetValuesOfElements;
      /**
       * Define keys used in the rules. Example: weight: http://loinc.org/29463-7
       */
      define?: Define;
      /**
       * Define variables used in the rules. Example: default_bmi: randomNormalDistribution((27.6863+25.4960)/2, sqrt(18.65))
       */
      vars?: Vars;
      /**
       * Define a list of choices from which a random item will be used.
       */
      choices?: Choices;
      formats?: never;
      map?: never;
    };
/**
 * This interface was referenced by `ValueIntervals`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
 */
export type IntervalAsLowHighExample110 = string;
export type OneOf = string[];
export type ValuesOfElementsForTheFormat = MapFormat[];
export type MapValuesForElements = Map1[];
export type Choices = ChoicesMapEntry[];
export type SetValuesOfElements = Set1[];

/**
 * Mapping for MapEHR.com v0.3.0
 */
export interface MapEHRMapping {
  /**
   * Define keys used in the rules. Example: weight: http://loinc.org/29463-7
   */
  define?: Define;
  /**
   * Define variables used in the rules. Example: default_bmi: randomNormalDistribution((27.6863+25.4960)/2, sqrt(18.65))
   */
  vars?: Vars;
  /**
   * Rules for LOINC codes, archetypes, templates.
   */
  rules?: Rules;
  /**
   * Keep the target elements for which there is not source data.
   */
  keep_missing_target_elements?: boolean;
}
export interface Define {
  /**
   * This interface was referenced by `Define`'s JSON-Schema definition
   * via the `patternProperty` "^.+$".
   */
  [k: string]: string | undefined;
}
export interface Vars {
  /**
   * This interface was referenced by `Vars`'s JSON-Schema definition
   * via the `patternProperty` "^.+$".
   */
  [k: string]: string | undefined;
}
/**
 * Rules for a LOINC codes, archetypes, templates.
 */
export interface Rules {
  /**
   * Rules for a LOINC codes, archetypes, templates.
   *
   * This interface was referenced by `Rules`'s JSON-Schema definition
   * via the `patternProperty` "^.+$".
   */
  [k: string]: RuleForALOINCCodeOrArchetype | undefined;
}
export interface RuleForALOINCCodeOrArchetype {
  /**
   * Rule for a LOINC code, archetype, template.
   *
   * This interface was referenced by `RuleForALOINCCodeOrArchetype`'s JSON-Schema definition
   * via the `patternProperty` "^.+$".
   */
  [k: string]: RuleCode | undefined;
}
export interface RuleFormats {
  /**
   * Mapping format (e.g. FHIR).
   */
  fhir?: RuleFormat;
}
export interface RuleFormat {
  /**
   * Full URI for the model in this format.
   */
  uri?: string;
  /**
   * Name for the model in this format.
   */
  name?: string;
  /**
   * Description for the model in this format.
   */
  description?: string;
  /**
   * Resource name for the model in this format.
   */
  resource?: string;
}
export interface Map1 {
  /**
   * Used to specify an RM attribute.
   */
  attribute?: string;
  /**
   * Used to specify an ADL path.
   */
  path?: string;
  /**
   * An RM element.
   */
  element?: AnRMElement;
  /**
   * RM elements.
   */
  elements?: Elements;
  /**
   * Define formats from/to which the data will be mapped.
   */
  formats?: MapFormats;
  /**
   * Define keys used in the rules. Example: weight: http://loinc.org/29463-7
   */
  define?: Define;
  /**
   * Define variables used in the rules. Example: default_bmi: randomNormalDistribution((27.6863+25.4960)/2, sqrt(18.65))
   */
  vars?: Vars;
}
export interface AnRMElement {
  /**
   * Used to specify an RM attribute.
   */
  attribute?: string;
  /**
   * Used to specify an ADL path.
   */
  path?: string;
  /**
   * RM elements.
   */
  elements?: Elements;
  /**
   * Value of the element. Can use formulas.
   */
  value?: string;
  /**
   * RM type of the element.
   */
  value_type?: string;
  /**
   * Value interval.
   */
  value_interval?: string;
  /**
   * Value intervals for each key (e.g. units).
   */
  value_intervals?: ValueIntervals;
  /**
   * The name of the key in the choices to use for this element.
   */
  choice_key?: string;
  /**
   * Interpretation interval for the value.
   */
  interpretation_interval?: InterpretationInterval;
  /**
   * Interpretation intervals for each key (e.g. units).
   */
  interpretation_intervals?: InterpretationIntervals;
}
export interface Elements {
  /**
   * This interface was referenced by `Elements`'s JSON-Schema definition
   * via the `patternProperty` "^.+$".
   */
  [k: string]: AnRMElement | null | undefined;
}
export interface ValueIntervals {
  [k: string]: IntervalAsLowHighExample110 | undefined;
}
/**
 * This interface was referenced by `InterpretationIntervals`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
 */
export interface InterpretationInterval {
  /**
   * Low value of the interpretation interval.
   */
  low: number;
  /**
   * High value of the interpretation interval.
   */
  high: number;
}
export interface InterpretationIntervals {
  [k: string]: InterpretationInterval | undefined;
}
export interface MapFormats {
  /**
   * Mapping format (e.g. FHIR).
   */
  fhir?: ValuesOfElementsForTheFormat;
}
export interface MapFormat {
  /**
   * Used to specify an attribute to the element.
   */
  attribute?: string;
  /**
   * Used to specify a path to the element.
   */
  path?: string;
  /**
   * Format element.
   */
  element?: MapFormatElement;
  /**
   * Format elements.
   */
  elements?: MapFormatElements;
  /**
   * Define keys used in the rules. Example: weight: http://loinc.org/29463-7
   */
  define?: Define;
  /**
   * Define variables used in the rules. Example: default_bmi: randomNormalDistribution((27.6863+25.4960)/2, sqrt(18.65))
   */
  vars?: Vars;
}
export interface MapFormatElement {
  /**
   * Used to specify an attribute.
   */
  attribute?: string;
  /**
   * Used to specify a path.
   */
  path?: string;
  /**
   * Format elements.
   */
  elements?: MapFormatElements;
  /**
   * List of keys to look for.
   */
  one_of?: OneOf;
}
export interface MapFormatElements {
  /**
   * This interface was referenced by `MapFormatElements`'s JSON-Schema definition
   * via the `patternProperty` "^.+$".
   */
  [k: string]: MapFormatElement | null | undefined;
}
export interface Set1 {
  /**
   * Used to specify an RM attribute.
   */
  attribute?: string;
  /**
   * Used to specify an ADL path.
   */
  path?: string;
  /**
   * RM type attributes.
   */
  attributes?: Attributes;
  /**
   * An RM element.
   */
  element?: AnRMElement;
  /**
   * RM elements.
   */
  elements?: Elements;
  /**
   * Define keys used in the rules. Example: weight: http://loinc.org/29463-7
   */
  define?: Define;
  /**
   * Define variables used in the rules. Example: default_bmi: randomNormalDistribution((27.6863+25.4960)/2, sqrt(18.65))
   */
  vars?: Vars;
  /**
   * Define a list of choices from which a random item will be used.
   */
  choices?: Choices;
  /**
   * Value intervals for each key (e.g. units).
   */
  value_intervals?: ValueIntervals;
  /**
   * Interpretation intervals for each key (e.g. units).
   */
  interpretation_intervals?: InterpretationIntervals;
}
export interface Attributes {
  /**
   * An RM type attributes.
   *
   * This interface was referenced by `Attributes`'s JSON-Schema definition
   * via the `patternProperty` "^.+$".
   */
  [k: string]: Attribute | undefined;
}
export interface Attribute {
  /**
   * RM type attributes.
   */
  attributes?: Attributes;
  /**
   * RM elements for the RM type attribute.
   */
  elements?: Elements;
  /**
   * Define keys used in the rules. Example: weight: http://loinc.org/29463-7
   */
  define?: Define;
  /**
   * Define variables used in the rules. Example: default_bmi: randomNormalDistribution((27.6863+25.4960)/2, sqrt(18.65))
   */
  vars?: Vars;
  /**
   * Define a list of choices from which a random item will be used.
   */
  choices?: Choices;
  /**
   * Value of the attribute. Can use formulas.
   */
  value?: string;
  /**
   * RM type of the attribute.
   */
  value_type?: string;
  /**
   * Value interval.
   */
  value_interval?: string;
  /**
   * Value intervals for each key (e.g. units).
   */
  value_intervals?: ValueIntervals;
  /**
   * The name of the key in the choices to use for this attribute.
   */
  choice_key?: string;
  /**
   * Interpretation interval for the value.
   */
  interpretation_interval?: InterpretationInterval;
  /**
   * Interpretation intervals for each key (e.g. units).
   */
  interpretation_intervals?: InterpretationIntervals;
}
export interface ChoicesMapEntry {
  /**
   * This interface was referenced by `ChoicesMapEntry`'s JSON-Schema definition
   * via the `patternProperty` "^.+$".
   */
  [k: string]: boolean | number | string | ChoicesMapEntry | undefined;
}
