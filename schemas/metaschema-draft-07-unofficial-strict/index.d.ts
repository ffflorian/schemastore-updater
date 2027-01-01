/* eslint-disable */

/**
 * A schema
 * https://json-schema.org/understanding-json-schema
 */
export type MetaschemaDraft07UnofficialStrict = EntityRequirementsAndDependencies & {
  /**
   * A schema used to validate this JSON schema
   */
  $schema?: string;
  /**
   * An id of the current property or definition
   * https://json-schema.org/learn/getting-started-step-by-step#create-a-schema-definition
   */
  $id?: string;
  $comment?: CommentProperty;
  $ref?: RefProperty;
  /**
   * Definitions
   */
  $defs?: {
    /**
     * A definition
     */
    [k: string]: SubSchemaEntity | undefined;
  };
  /**
   * Definitions
   */
  definitions?: {
    /**
     * A definition
     */
    [k: string]: SubSchemaEntity | undefined;
  };
  title?: TitleProperty;
  description?: DescriptionProperty;
  /**
   * @default "string"
   */
  type?: TypeProperty;
  /**
   * @default 0
   */
  minimum?: MinimumProperty;
  /**
   * @default 0
   */
  maximum?: MaximumProperty;
  /**
   * @default 0
   */
  exclusiveMinimum?: ExclusiveMinimumProperty;
  /**
   * @default 0
   */
  exclusiveMaximum?: ExclusiveMaximumProperty;
  /**
   * @default 1
   */
  multipleOf?: MultipleOfProperty;
  minLength?: MinLengthProperty;
  maxLength?: MaxLengthProperty;
  pattern?: PatternProperty;
  format?: FormatProperty;
  enum?: EnumProperty;
  items?: ItemsProperty;
  /**
   * @default 1
   */
  minItems?: MinItemsProperty;
  /**
   * @default 1
   */
  maxItems?: MaxItemsProperty;
  /**
   * @default false
   */
  uniqueItems?: UniqueItemsProperty;
  required?: RequiredProperty;
  properties?: PropertiesProperty;
  patternProperties?: PatternPropertiesProperty;
  additionalProperties?: AdditionalPropertiesProperty;
  /**
   * @default 1
   */
  minProperties?: MinPropertiesProperty;
  /**
   * @default 1
   */
  maxProperties?: MaxPropertiesProperty;
  const?: ConstProperty;
  default?: DefaultProperty;
  examples?: ExamplesProperty;
  not?: NotProperty;
  anyOf?: AnyOfProperty;
  oneOf?: OneOfProperty;
  allOf?: AllOfProperty;
  if?: IfProperty;
  then?: ThenProperty;
  else?: ElseProperty;
  [k: string]: unknown | undefined;
};
export type EntityRequirementsAndDependencies = {
  title: unknown;
  description: unknown;
  type: unknown;
  [k: string]: unknown | undefined;
};
/**
 * A comment of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/generic.html#id3
 */
export type CommentProperty = string;
/**
 * A reference of the current property or definition
 * https://json-schema.org/understanding-json-schema/structuring.html#ref
 */
export type RefProperty = string;
export type SubSchemaEntity = {
  $comment?: CommentProperty;
  $ref?: RefProperty;
  description?: string;
  id?: string;
  /**
   * @default "string"
   */
  type?: TypeProperty;
  /**
   * @default 0
   */
  minimum?: MinimumProperty;
  /**
   * @default 0
   */
  maximum?: MaximumProperty;
  /**
   * @default 0
   */
  exclusiveMinimum?: ExclusiveMinimumProperty;
  /**
   * @default 0
   */
  exclusiveMaximum?: ExclusiveMaximumProperty;
  /**
   * @default 1
   */
  multipleOf?: MultipleOfProperty;
  minLength?: MinLengthProperty;
  maxLength?: MaxLengthProperty;
  pattern?: PatternProperty;
  enum?: EnumProperty;
  items?: ItemsProperty;
  /**
   * @default 1
   */
  minItems?: MinItemsProperty;
  /**
   * @default 1
   */
  maxItems?: MaxItemsProperty;
  /**
   * @default false
   */
  uniqueItems?: UniqueItemsProperty;
  required?: RequiredProperty;
  properties?: PropertiesProperty;
  patternProperties?: PatternPropertiesProperty;
  additionalProperties?: AdditionalPropertiesProperty;
  /**
   * @default 1
   */
  minProperties?: MinPropertiesProperty;
  /**
   * @default 1
   */
  maxProperties?: MaxPropertiesProperty;
  const?: ConstProperty;
  default?: DefaultProperty;
  examples?: ExamplesProperty;
  not?: NotProperty;
  anyOf?: AnyOfProperty;
  oneOf?: OneOfProperty;
  allOf?: AllOfProperty;
  if?: IfProperty;
  then?: ThenProperty;
  else?: ElseProperty;
  [k: string]: unknown | undefined;
};
/**
 * A type of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/type.html
 */
export type TypeProperty = 'number' | 'integer' | 'null' | 'array' | 'object' | 'boolean' | 'string';
/**
 * A minimum of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/numeric.html?highlight=minimum#range
 */
export type MinimumProperty = number;
/**
 * A maximum of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/numeric.html?highlight=minimum#range
 */
export type MaximumProperty = number;
/**
 * An exclusive minimum of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/numeric.html?highlight=minimum#range
 */
export type ExclusiveMinimumProperty = number;
/**
 * An exclusive maximum of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/numeric.html?highlight=minimum#range
 */
export type ExclusiveMaximumProperty = number;
/**
 * A multiple of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/numeric.html?highlight=minimum#multiples
 */
export type MultipleOfProperty = number;
/**
 * A minimum length of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/string.html?highlight=minlength#length
 */
export type MinLengthProperty = number;
/**
 * A maximum length of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/string.html?highlight=minlength#length
 */
export type MaxLengthProperty = number;
/**
 * A pattern of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/string.html?highlight=minlength#regular-expressions
 */
export type PatternProperty = string;
/**
 * Valid values of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/generic.html?highlight=enum#enumerated-values
 *
 * Items: A valid value of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/generic.html?highlight=enum#enumerated-values
 */
export type EnumProperty = [SimpleType, ...SimpleType[]];
export type SimpleType = boolean | number | null | string;
/**
 * Items of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/array.html?highlight=items#items
 */
export type ItemsProperty = SubSchemaEntity;
/**
 * A minimum item count of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/array.html?highlight=items#length
 */
export type MinItemsProperty = number;
/**
 * A maximum item count of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/array.html?highlight=items#length
 */
export type MaxItemsProperty = number;
/**
 * Whether items of the current property or definition should be unique
 * https://json-schema.org/understanding-json-schema/reference/array.html?highlight=items#uniqueness
 */
export type UniqueItemsProperty = boolean;
/**
 * Required sub-properties of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/object.html?highlight=required#required-properties
 *
 * Items: A required sub-property of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/object.html?highlight=required#required-properties
 */
export type RequiredProperty = [string, ...string[]];
export type Entity = EntityRequirementsAndDependencies & {
  $comment?: CommentProperty;
  $ref?: RefProperty;
  title?: TitleProperty;
  description?: DescriptionProperty;
  /**
   * @default "string"
   */
  type?: TypeProperty;
  /**
   * @default 0
   */
  minimum?: MinimumProperty;
  /**
   * @default 0
   */
  maximum?: MaximumProperty;
  /**
   * @default 0
   */
  exclusiveMinimum?: ExclusiveMinimumProperty;
  /**
   * @default 0
   */
  exclusiveMaximum?: ExclusiveMaximumProperty;
  /**
   * @default 1
   */
  multipleOf?: MultipleOfProperty;
  minLength?: MinLengthProperty;
  maxLength?: MaxLengthProperty;
  pattern?: PatternProperty;
  format?: FormatProperty;
  enum?: EnumProperty;
  items?: ItemsProperty;
  /**
   * @default 1
   */
  minItems?: MinItemsProperty;
  /**
   * @default 1
   */
  maxItems?: MaxItemsProperty;
  /**
   * @default false
   */
  uniqueItems?: UniqueItemsProperty;
  required?: RequiredProperty;
  properties?: PropertiesProperty;
  patternProperties?: PatternPropertiesProperty;
  additionalProperties?: AdditionalPropertiesProperty;
  /**
   * @default 1
   */
  minProperties?: MinPropertiesProperty;
  /**
   * @default 1
   */
  maxProperties?: MaxPropertiesProperty;
  const?: ConstProperty;
  default?: DefaultProperty;
  examples?: ExamplesProperty;
  not?: NotProperty;
  anyOf?: AnyOfProperty;
  oneOf?: OneOfProperty;
  allOf?: AllOfProperty;
  if?: IfProperty;
  then?: ThenProperty;
  else?: ElseProperty;
  [k: string]: unknown | undefined;
};
/**
 * A title of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/generic.html?highlight=title#annotations
 */
export type TitleProperty = string;
/**
 * A description of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/generic.html?highlight=title#annotations
 */
export type DescriptionProperty = string;
/**
 * A format of the current property or definition
 * https://json-schema.org/draft/2020-12/draft-bhutton-json-schema-validation-00#rfc.section.7.2.1
 */
export type FormatProperty =
  | 'date'
  | 'time'
  | 'date-time'
  | 'duration'
  | 'regex'
  | 'email'
  | 'idn-email'
  | 'hostname'
  | 'idn-hostname'
  | 'ipv4'
  | 'ipv6'
  | 'json-pointer'
  | 'relative-json-pointer'
  | 'uri'
  | 'uri-reference'
  | 'uri-template'
  | 'uuid';
/**
 * Additional sub-properties of the current property or definition or whether to allow them
 * https://json-schema.org/understanding-json-schema/reference/object.html?highlight=required#additional-properties
 */
export type AdditionalPropertiesProperty = false | Entity;
/**
 * A minimum count of sub-properties of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/object.html?highlight=required#size
 */
export type MinPropertiesProperty = number;
/**
 * A maximum count of sub-properties of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/object.html?highlight=required#size
 */
export type MaxPropertiesProperty = number;
/**
 * A constant of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/generic.html?highlight=const#constant-values
 */
export type ConstProperty = SimpleType;
/**
 * A default of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/generic.html?highlight=default#annotations
 */
export type DefaultProperty = SimpleType;
/**
 * Examples of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/generic.html?highlight=default#annotations
 *
 * Items: An example of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/generic.html?highlight=default#annotations
 */
export type ExamplesProperty = SimpleType[];
/**
 * A sub-schema should not match of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/combining.html?highlight=anyof#not
 */
export type NotProperty = {
  $comment?: CommentProperty;
  $ref?: RefProperty;
  description?: string;
  id?: string;
  /**
   * @default "string"
   */
  type?: TypeProperty;
  /**
   * @default 0
   */
  minimum?: MinimumProperty;
  /**
   * @default 0
   */
  maximum?: MaximumProperty;
  /**
   * @default 0
   */
  exclusiveMinimum?: ExclusiveMinimumProperty;
  /**
   * @default 0
   */
  exclusiveMaximum?: ExclusiveMaximumProperty;
  /**
   * @default 1
   */
  multipleOf?: MultipleOfProperty;
  minLength?: MinLengthProperty;
  maxLength?: MaxLengthProperty;
  pattern?: PatternProperty;
  enum?: EnumProperty;
  items?: ItemsProperty;
  /**
   * @default 1
   */
  minItems?: MinItemsProperty;
  /**
   * @default 1
   */
  maxItems?: MaxItemsProperty;
  /**
   * @default false
   */
  uniqueItems?: UniqueItemsProperty;
  required?: RequiredProperty;
  properties?: PropertiesProperty;
  patternProperties?: PatternPropertiesProperty;
  additionalProperties?: AdditionalPropertiesProperty;
  /**
   * @default 1
   */
  minProperties?: MinPropertiesProperty;
  /**
   * @default 1
   */
  maxProperties?: MaxPropertiesProperty;
  const?: ConstProperty;
  default?: DefaultProperty;
  examples?: ExamplesProperty;
  not?: NotProperty;
  anyOf?: AnyOfProperty;
  oneOf?: OneOfProperty;
  allOf?: AllOfProperty;
  if?: IfProperty;
  then?: ThenProperty;
  else?: ElseProperty;
  [k: string]: unknown | undefined;
};
/**
 * A requirement to match at least one sub-schema of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/combining.html?highlight=anyof#anyof
 *
 * Items: A sub-schema of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/combining.html?highlight=anyof#anyof
 */
export type AnyOfProperty = [SubSchemaEntity, SubSchemaEntity, ...SubSchemaEntity[]];
/**
 * A requirement to match at one sub-schema of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/combining.html?highlight=anyof#oneof
 *
 * Items: A sub-schema of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/combining.html?highlight=anyof#oneof
 */
export type OneOfProperty = [SubSchemaEntity, SubSchemaEntity, ...SubSchemaEntity[]];
/**
 * A requirement to match all sub-schemas of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/combining.html?highlight=anyof#allof
 *
 * Items: A sub-schema of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/combining.html?highlight=anyof#allof
 */
export type AllOfProperty = [SubSchemaEntity, SubSchemaEntity, ...SubSchemaEntity[]];

/**
 * Sub-properties of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/object.html?highlight=properties#properties
 */
export interface PropertiesProperty {
  [k: string]: unknown | undefined;
}
/**
 * Pattern sub-properties of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/object.html?highlight=required#pattern-properties
 */
export interface PatternPropertiesProperty {
  /**
   * A pattern sub-property of the current property or definition
   * https://json-schema.org/understanding-json-schema/reference/object.html?highlight=required#pattern-properties
   */
  '.'?: Entity;
  [k: string]: unknown | undefined;
}
/**
 * A conditional header of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/conditionals.html?highlight=condition#if-then-else
 */
export interface IfProperty {
  /**
   * A mapping from sub-property names to conditions of the current property or definition
   * https://json-schema.org/understanding-json-schema/reference/conditionals.html?highlight=condition#if-then-else
   */
  properties: {
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
/**
 * A mapping from sub-property name to conditions of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/conditionals.html?highlight=condition#if-then-else
 *
 * This interface was referenced by `IfProperty`'s JSON-Schema definition
 * via the `patternProperty` ".".
 */
export interface ConditionEntity {
  $comment?: CommentProperty;
  $ref?: RefProperty;
  /**
   * @default "string"
   */
  type?: TypeProperty;
  /**
   * @default 0
   */
  minimum?: MinimumProperty;
  /**
   * @default 0
   */
  maximum?: MaximumProperty;
  /**
   * @default 0
   */
  exclusiveMinimum?: ExclusiveMinimumProperty;
  /**
   * @default 0
   */
  exclusiveMaximum?: ExclusiveMaximumProperty;
  /**
   * @default 1
   */
  multipleOf?: MultipleOfProperty;
  minLength?: MinLengthProperty;
  maxLength?: MaxLengthProperty;
  pattern?: PatternProperty;
  format?: FormatProperty;
  enum?: EnumProperty;
  items?: ConditionEntity;
  /**
   * @default 1
   */
  minItems?: MinItemsProperty;
  /**
   * @default 1
   */
  maxItems?: MaxItemsProperty;
  /**
   * @default false
   */
  uniqueItems?: UniqueItemsProperty;
  required?: RequiredProperty;
  properties?: PropertiesProperty;
  patternProperties?: PatternPropertiesProperty;
  additionalProperties?: AdditionalPropertiesProperty;
  /**
   * @default 1
   */
  minProperties?: MinPropertiesProperty;
  /**
   * @default 1
   */
  maxProperties?: MaxPropertiesProperty;
  const?: ConstProperty;
  default?: DefaultProperty;
  [k: string]: unknown | undefined;
}
/**
 * A conditional branch of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/conditionals.html?highlight=condition#if-then-else
 */
export interface ThenProperty {
  /**
   * A mapping from sub-property names to requirements of the current property or definition
   * https://json-schema.org/understanding-json-schema/reference/conditionals.html?highlight=condition#if-then-else
   */
  properties: {
    [k: string]: unknown | undefined;
  };
  additionalProperties?: AdditionalPropertiesProperty;
  /**
   * @default 1
   */
  minProperties?: MinPropertiesProperty;
  /**
   * @default 1
   */
  maxProperties?: MaxPropertiesProperty;
  [k: string]: unknown | undefined;
}
/**
 * A mapping from sub-property name to requirements of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/conditionals.html?highlight=condition#if-then-else
 *
 * This interface was referenced by `ElseProperty`'s JSON-Schema definition
 * via the `patternProperty` ".".
 */
export interface RequirementEntity {
  $comment?: CommentProperty;
  $ref?: RefProperty;
  title?: TitleProperty;
  description?: DescriptionProperty;
  /**
   * @default "string"
   */
  type?: TypeProperty;
  /**
   * @default 0
   */
  minimum?: MinimumProperty;
  /**
   * @default 0
   */
  maximum?: MaximumProperty;
  /**
   * @default 0
   */
  exclusiveMinimum?: ExclusiveMinimumProperty;
  /**
   * @default 0
   */
  exclusiveMaximum?: ExclusiveMaximumProperty;
  /**
   * @default 1
   */
  multipleOf?: MultipleOfProperty;
  minLength?: MinLengthProperty;
  maxLength?: MaxLengthProperty;
  pattern?: PatternProperty;
  format?: FormatProperty;
  enum?: EnumProperty;
  items?: RequirementEntity;
  /**
   * @default 1
   */
  minItems?: MinItemsProperty;
  /**
   * @default 1
   */
  maxItems?: MaxItemsProperty;
  /**
   * @default false
   */
  uniqueItems?: UniqueItemsProperty;
  required?: RequiredProperty;
  properties?: PropertiesProperty;
  patternProperties?: PatternPropertiesProperty;
  additionalProperties?: AdditionalPropertiesProperty;
  /**
   * @default 1
   */
  minProperties?: MinPropertiesProperty;
  /**
   * @default 1
   */
  maxProperties?: MaxPropertiesProperty;
  default?: DefaultProperty;
  examples?: ExamplesProperty;
  [k: string]: unknown | undefined;
}
/**
 * A conditional else branch of the current property or definition
 * https://json-schema.org/understanding-json-schema/reference/conditionals.html?highlight=condition#if-then-else
 */
export interface ElseProperty {
  /**
   * A mapping from sub-property names to requirements of the current property or definition
   * https://json-schema.org/understanding-json-schema/reference/conditionals.html?highlight=condition#if-then-else
   */
  properties: {
    [k: string]: unknown | undefined;
  };
  additionalProperties?: AdditionalPropertiesProperty;
  /**
   * @default 1
   */
  minProperties?: MinPropertiesProperty;
  /**
   * @default 1
   */
  maxProperties?: MaxPropertiesProperty;
  [k: string]: unknown | undefined;
}
