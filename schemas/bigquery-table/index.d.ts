/* eslint-disable */

export type Field = (
  | {
      type:
        | 'INT64'
        | 'INTEGER'
        | 'FLOAT64'
        | 'FLOAT'
        | 'NUMERIC'
        | 'BIGNUMERIC'
        | 'BOOL'
        | 'BOOLEAN'
        | 'STRING'
        | 'BYTES'
        | 'DATE'
        | 'DATETIME'
        | 'TIME'
        | 'TIMESTAMP'
        | 'JSON'
        | 'GEOGRAPHY';
    }
  | {
      type: 'STRUCT' | 'RECORD';
      fields: Field[];
    }
  | {
      type: 'RANGE';
      rangeElementType: FieldRangeElementType;
    }
) & {
  name: FieldName;
  type: FieldType;
  mode?: FieldMode;
  description?: FieldDescription;
  rangeElementType?: FieldRangeElementType;
  [k: string]: unknown | undefined;
};
export type FieldName = string;
export type FieldType =
  | 'INT64'
  | 'INTEGER'
  | 'FLOAT64'
  | 'FLOAT'
  | 'NUMERIC'
  | 'BIGNUMERIC'
  | 'BOOL'
  | 'BOOLEAN'
  | 'STRING'
  | 'BYTES'
  | 'DATE'
  | 'DATETIME'
  | 'TIME'
  | 'TIMESTAMP'
  | 'STRUCT'
  | 'RECORD'
  | 'JSON'
  | 'GEOGRAPHY'
  | 'RANGE';
export type FieldMode = 'NULLABLE' | 'REQUIRED' | 'REPEATED';
export type FieldDescription = string;
/**
 * BigQuery lets you specify a table's schema when you load data into a table or when you create an empty table. A table schema is a JSON file.
 */
export type BigqueryTable = Field[];

/**
 * The subtype of the RANGE, if the type of this field is RANGE
 * https://cloud.google.com/bigquery/docs/reference/rest/v2/tables#TableFieldSchema.FIELDS.range_element_type
 */
export interface FieldRangeElementType {
  type: 'DATE' | 'DATETIME' | 'TIMESTAMP';
  [k: string]: unknown | undefined;
}
