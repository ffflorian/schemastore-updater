/* eslint-disable */

export interface JSONSchemaForDrupalConfigurationSchemaFile {
  [k: string]: ConfigItem | undefined;
}
export interface ConfigItem {
  /**
   * The type of the value
   */
  type?: string;
  /**
   * User interface label for the value
   */
  label?: string;
  /**
   * Whether the defined type is translatable
   */
  translatable?: boolean;
  /**
   * The translation context the source string belongs to
   */
  'translation context'?: string;
  /**
   * Whether the value can be empty
   */
  nullable?: boolean;
  /**
   * Whether the key is required
   */
  requiredKey?: boolean;
  /**
   * The class implementing parsing
   */
  class?: string;
  /**
   * The definition class
   */
  definition_class?: string;
  /**
   * Determines how the sequence should be sorted
   */
  orderby?: string;
  constraints?: ValidationConstrains;
  sequence?: ConfigItem;
  mapping?: {
    [k: string]: ConfigItem | undefined;
  };
}
export interface ValidationConstrains {
  [k: string]: unknown | undefined;
}
