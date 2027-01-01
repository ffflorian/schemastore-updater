/* eslint-disable */

/**
 * Modified JSON Schema draft v4 that includes the optional '$ref' and 'format'
 */
export type SchemaDraftV4 = (
  | {
      exclusiveMaximum?: never;
    }
  | {
      maximum: number;
    }
) &
  (
    | {
        exclusiveMinimum?: never;
      }
    | {
        minimum: number;
      }
  ) & {
    $schema?: string;
    $ref?: string;
    id?: string;
    format?: string;
    title?: string;
    description?: string;
    default?: unknown;
    multipleOf?: number;
    maximum?: number;
    /**
     * @default false
     */
    exclusiveMaximum?: boolean;
    minimum?: number;
    /**
     * @default false
     */
    exclusiveMinimum?: boolean;
    maxLength?: PositiveInteger;
    /**
     * @default 0
     */
    minLength?: PositiveIntegerDefault0;
    pattern?: string;
    /**
     * @default {}
     */
    additionalItems?: boolean | SchemaDraftV4;
    /**
     * @default {}
     */
    items?: SchemaDraftV4 | SchemaArray;
    maxItems?: PositiveInteger;
    /**
     * @default 0
     */
    minItems?: PositiveIntegerDefault0;
    /**
     * @default false
     */
    uniqueItems?: boolean;
    maxProperties?: PositiveInteger;
    /**
     * @default 0
     */
    minProperties?: PositiveIntegerDefault0;
    required?: StringArray;
    /**
     * @default {}
     */
    additionalProperties?: boolean | SchemaDraftV4;
    /**
     * @default {}
     */
    definitions?: {
      [k: string]: SchemaDraftV4 | undefined;
    };
    /**
     * @default {}
     */
    properties?: {
      [k: string]: SchemaDraftV4 | undefined;
    };
    /**
     * @default {}
     */
    patternProperties?: {
      [k: string]: SchemaDraftV4 | undefined;
    };
    dependencies?: {
      [k: string]: SchemaDraftV4 | StringArray | undefined;
    };
    enum?: [unknown, ...unknown[]];
    type?: SimpleTypes | [SimpleTypes, ...SimpleTypes[]];
    allOf?: SchemaArray;
    anyOf?: SchemaArray;
    oneOf?: SchemaArray;
    /**
     * @default {}
     */
    not?: SchemaDraftV4;
    [k: string]: unknown | undefined;
  };
export type PositiveInteger = number;
export type PositiveIntegerDefault0 = PositiveInteger;
export type SchemaArray = [SchemaDraftV4, ...SchemaDraftV4[]];
export type StringArray = [string, ...string[]];
export type SimpleTypes = 'array' | 'boolean' | 'integer' | 'null' | 'number' | 'object' | 'string';
