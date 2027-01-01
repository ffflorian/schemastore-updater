/* eslint-disable */

/**
 * JSON Schema for Starflow Data Pipeline
 */
export type StarflowDataPipeline = StarlakeV1Base & {
  version: 1;
  [k: string]: unknown | undefined;
};
export type StarlakeV1Base = {
  types?: TypeV1[];
  dag?: DagGenerationConfigV1;
  extract?: JDBCSchemasV1 | OpenAPIsV1 | RestAPIsV1;
  load?: DomainV1;
  transform?: AutoJobDescV1;
  task?: AutoTaskDescV1;
  env?: MapString;
  table?: TableV1;
  refs?: RefV1[];
  application?: AppConfigV1;
  [k: string]: unknown | undefined;
} & (
  | {
      extract: unknown;
      [k: string]: unknown | undefined;
    }
  | {
      load: unknown;
      [k: string]: unknown | undefined;
    }
  | {
      transform: unknown;
      [k: string]: unknown | undefined;
    }
  | {
      env: unknown;
      [k: string]: unknown | undefined;
    }
  | {
      types: unknown;
      [k: string]: unknown | undefined;
    }
  | {
      tables: unknown;
      [k: string]: unknown | undefined;
    }
  | {
      table: unknown;
      [k: string]: unknown | undefined;
    }
  | {
      task: unknown;
      [k: string]: unknown | undefined;
    }
  | {
      application: unknown;
      [k: string]: unknown | undefined;
    }
  | {
      refs: unknown;
      [k: string]: unknown | undefined;
    }
  | {
      dag: unknown;
      [k: string]: unknown | undefined;
    }
);
export type ConvertibleToString = string | boolean | number | null;
/**
 * Define the value type
 */
export type PrimitiveTypeV1 = ConvertibleToString &
  /**
   * Any string that match the '.*' regex
   */
  (
    | 'string'
    /**
     * Any whole number that match the '[-|+|0-9][0-9]*' regex.
     * ints are mapped to as 'int' in some database whereas 'longs are mapped as 'bigint' and shorts as 'smallint'
     */
    | 'long'
    /**
     * Any whole number that match the '[-|+|0-9][0-9]*' regex.
     * ints are mapped to as 'int' in some database whereas 'longs are mapped as 'bigint' and shorts as 'smallint'
     */
    | 'int'
    /**
     * Any whole number that match the '[-|+|0-9][0-9]*' regex.
     * ints are mapped to as 'int' in some database whereas 'longs are mapped as 'bigint' and shorts as 'smallint'
     */
    | 'short'
    /**
     * Any decimal number that match the '[-+]?\d*\.?\d+[Ee]?[-+]?\d*' regex
     */
    | 'double'
    /**
     * Any string that match the '(?i)true|yes|[y1]<-TF->(?i)false|no|[n0]' regex,
     * where the value on the left of '<-T' represent true and values on the right of 'F->' represent the false
     */
    | 'boolean'
    /**
     * Any single char
     */
    | 'byte'
    /**
     * Any date that match the 'yyyy-MM-dd' regex (2023-12-31)
     */
    | 'date'
    /**
     * date/time that match the 'yyyy-MM-dd HH:mm:ss' regex s (2019-12-31 23:59:02).
     * For epoch timestamp, set pattern attribute to 'epoch_second' or 'epoch_milli'
     */
    | 'timestamp'
    /**
     * Any floating value that match the '-?\d*\.{0,1}\d+' regex
     */
    | 'decimal'
    /**
     * Semi structured data type eq. JSON / XML
     */
    | 'variant'
    /**
     * Any attribute that has children. Set the array to true if this attribute is made of a list of attributes
     */
    | 'struct'
  );
export type JDBCSchemasV1 = ExtractV1Base & {
  /**
   * Describe what to fetch from a database connection. Scope: Schema and Data extraction.
   */
  jdbcSchemas?: JDBCSchemaV1[];
  /**
   * Connection used to read/store audit from it. If not defined, fallbacks to connectionRef. Expected connection name as defined in the connections section of the application.conf file. Scope: Data extraction.
   */
  auditConnectionRef?: ConvertibleToString;
  /**
   * Define the output format of data extraction. Scope: Data extraction.
   */
  output?: OutputV1;
  /**
   * Configuration merged into each of the jdbcSchemas defined in the YAML file. Scope: Schema and Data extraction.
   */
  default?: JDBCSchemaBase;
  openAPI?: never;
  restAPI?: never;
  [k: string]: unknown | undefined;
};
export type AttributeNameIsSanitizedAndStoredAsRenamePropertyWhenAttributeSNameDiffersFromSanitizedName = 'ON_LOAD';
export type JDBCSchemaV1 = JDBCSchemaBase & {
  /**
   * List of tables to extract. Scope: Schema and Data extraction.
   */
  tables?: JDBCTableV1[];
  /**
   * List of tables to exclude. Applied on tables list. Scope: Schema and Data extraction.
   */
  exclude?: ConvertibleToString[];
  [k: string]: unknown | undefined;
};
/**
 * Table types supported by the Extract module
 */
export type TableTypeV1 = ConvertibleToString & (TableTypeBase | ConvertibleToString);
/**
 * Table types supported by the Extract module
 */
export type TableTypeBase = ConvertibleToString &
  /**
   * SQL Table
   */
  (
    | 'TABLE'
    /**
     * SQL View
     */
    | 'VIEW'
    /**
     * Database specific system table
     */
    | 'SYSTEM TABLE'
    /**
     * SQL Materialized View
     */
    | 'MATERIALIZED VIEW'
    /**
     * Global temporary table visible across sessions until explicitly dropped
     */
    | 'GLOBAL TEMPORARY'
    /**
     * Local temporary table visible only within the current session
     */
    | 'LOCAL TEMPORARY'
    /**
     * Table alias
     */
    | 'ALIAS'
    /**
     * Table synonym
     */
    | 'SYNONYM'
  );
/**
 * How to trim the input string
 */
export type TrimV1 = ConvertibleToString &
  /**
   * Remove all leading space chars from the input
   */
  (
    | 'LEFT'
    /**
     * Remove all trailing spaces from the input
     */
    | 'RIGHT'
    /**
     * Remove all leading and trailing spaces from the input
     */
    | 'BOTH'
    /**
     * Do not remove leading or trailing spaces from the input
     */
    | 'NONE'
  );
export type OpenAPIsV1 = ExtractV1Base & {
  /**
   * Describe how to extract domains and tables from OpenAPI spec
   */
  openAPI: OpenAPIV1;
  [k: string]: unknown | undefined;
};
export type RetainOperationOfTypePOSTInOpenAPI = 'POST';
export type KeepPropertiesOfTypeObjectOrArray = 'ALL';
export type KeepPropertiesOfTypeObjectDonTDiveOnArrayType = 'OBJECT';
export type KeepPropertiesOfTypeArrayIfEncountersAnObjectDiveDeeper = 'ARRAY';
export type RestAPIsV1 = ExtractV1Base & {
  /**
   * Describe how to extract data from REST API endpoints
   */
  restAPI: RestAPIV1;
  [k: string]: unknown | undefined;
};
/**
 * DSV by default. Supported file formats are :\n- DSV : Delimiter-separated values file. Delimiter value is specified in the "separator" field.\n- POSITION : FIXED format file where values are located at an exact position in each line.\n- JSON_FLAT : For optimisation purpose, we differentiate JSON with top level values from JSON\n  with deep level fields. JSON_FLAT are JSON files with top level fields only.\n- JSON :  Deep JSON file. Use only when your json documents contain sub-documents, otherwise prefer to\n  use JSON_FLAT since it is much faster.\n- XML : XML files
 */
export type FormatV1 = ConvertibleToString &
  /**
   * Loader is developer responsibility. loader attribute references a python file that returns a dataframe
   */
  (
    | 'DATAFRAME'
    /**
     * any single or multiple character delimited file. Separator is specified in the separator field
     */
    | 'DSV'
    /**
     * any fixed position file. Positions are specified in the position field
     */
    | 'POSITION'
    /**
     * any deep json file.
     * To improve performance, prefer the JSON_FLAT format if your json documents are flat
     */
    | 'JSON'
    /**
     * any json file containing an array of json objects.
     */
    | 'JSON_ARRAY'
    /**
     * any flat json file.
     * To improve performance, prefer this format if your json documents are flat
     */
    | 'JSON_FLAT'
    /**
     * any xml file. Use the metadata.xml.rowTag field to specify the root tag of your xml file
     */
    | 'XML'
    /**
     * Used for privacy jobs
     */
    | 'TEXT_XML'
    /**
     * Kafka topic ingestion. Configure the Kafka connection in the application settings
     */
    | 'KAFKA'
    /**
     * Kafka streaming ingestion for real-time data processing
     */
    | 'KAFKASTREAM'
    /**
     * Generic format for custom file types. Requires a custom loader implementation
     */
    | 'GENERIC'
    /**
     * Any parquet file
     */
    | 'PARQUET'
  );
/**
 * Table types supported by the Sink option
 */
export type Materialization = ConvertibleToString &
  /**
   * SQL Table
   */
  (
    | 'TABLE'
    /**
     * SQL View
     */
    | 'VIEW'
    /**
     * SQL Materialized View
     */
    | 'MATERIALIZED_VIEW'
    /**
     * Snowflake OLTP tables
     */
    | 'HYBRID'
  );
/**
 * Write strategy type including custom strategies. Allows predefined strategies or custom strategy names
 */
export type OpenWriteStrategyTypeV1 = ConvertibleToString & (WriteStrategyTypeBase | ConvertibleToString);
/**
 * Write strategy type that determines how data is written to the target table
 */
export type WriteStrategyTypeBase = ConvertibleToString &
  /**
   * Truncate table before writing new data
   */
  (
    | 'OVERWRITE'
    /**
     * Append incoming data to the target table
     */
    | 'APPEND'
    /**
     * Append incoming data to the target table and update existing records using the column key(s)
     */
    | 'UPSERT_BY_KEY'
    /**
     * Append incoming data to the target table and update existing records using the column key(s) and timestamp
     */
    | 'UPSERT_BY_KEY_AND_TIMESTAMP'
    /**
     * Delete all records in the target table and insert incoming data
     */
    | 'DELETE_THEN_INSERT'
    /**
     * Slowly changing dimension type 2: Append incoming data to the target table and update existing records using the column key(s) and timestamp.
     *   If the target table does not have a start and end date columns, they will be added automatically.
     *   If the target table does not have a current flag column, it will be added automatically.
     *   If the target table does not have a version column, it will be added automatically.
     *   If the target table does not have a hash column, it will be added automatically.
     *   If the target table does not have a hash column, it will be added automatically.
     */
    | 'SCD2'
    /**
     * Overwrite the partition(s) of the target table with the incoming data and append new ones
     */
    | 'OVERWRITE_BY_PARTITION'
  );
export type MergeOnV1 =
  /**
   * Merge operation will be applied on the target table only but not on the incoming data
   */
  | 'TARGET'
  /**
   * Merge operation will be applied on the incoming source data and target tables
   */
  | 'SOURCE_AND_TARGET';
/**
 * Used to compute metrics on column values.
 */
export type MetricTypeV1 = ConvertibleToString &
  /**
   * Compute metrics for categorical/discrete values: count, distinct count, frequency distribution
   */
  (
    | 'DISCRETE'
    /**
     * Compute metrics for numeric/continuous values: min, max, mean, median, standard deviation, percentiles
     */
    | 'CONTINUOUS'
    /**
     * Compute metrics for text values: min/max length, pattern analysis, null ratio
     */
    | 'TEXT'
    /**
     * Do not compute any metrics for this column
     */
    | 'NONE'
  );
/**
 * Should this YAML table schema be synchronized with the source table ?
 */
export type TableSync = ConvertibleToString &
  /**
   * Do not synchronize this table schema with the source table
   */
  (
    | 'NONE'
    /**
     * Add missing attributes to the table schema, but do not remove any existing attributes
     */
    | 'ADD'
    /**
     * Synchronize this table schema with the source table, removing any attributes that are not present in the source table and adding any missing attributes
     */
    | 'ALL'
  );
export type OrderPendingFilesByCreationDateTime = 'ai.starlake.job.load.IngestionTimeStrategy';

/**
 * Custom type definition. Custom types are defined in the types/types.sl.yml file
 */
export interface TypeV1 {
  /**
   * unique id for this type
   */
  name: ConvertibleToString;
  /**
   * Regex used to validate the input field
   */
  pattern: ConvertibleToString;
  /**
   * To what primitive type should this type be mapped.
   *  This is the memory representation of the type, When saving, this primitive type is mapped to the database specific type. Default: string
   */
  primitiveType?: PrimitiveTypeV1;
  /**
   * Context-specific parsing configuration:
   * - For double: locale for decimal parsing (e.g., 'fr_FR' for comma as decimal separator)
   * - For decimal: precision and scale as 'precision,scale' (e.g., '38,9')
   * - For timestamp: timezone (e.g., 'UTC', 'Europe/Paris')
   */
  zone?: ConvertibleToString;
  /**
   * This field makes sure that the pattern matches the value you want to match. This will be checked on startup
   */
  sample?: ConvertibleToString;
  /**
   * Describes this type
   */
  comment?: ConvertibleToString;
  /**
   * Configure here the type mapping for each datawarehouse.\nWill be used when inferring DDL from schema.
   */
  ddlMapping?: MapString;
  [k: string]: unknown | undefined;
}
/**
 * Map of string
 */
export interface MapString {
  [k: string]: ConvertibleToString | undefined;
}
/**
 * Dag configuration.
 */
export interface DagGenerationConfigV1 {
  /**
   * Dag config description
   */
  comment?: ConvertibleToString;
  /**
   * Dag template to use for this config. Usually a .py.j2 file
   */
  template: ConvertibleToString;
  /**
   * {schedule}, {domain}, {table} in the file name are used for DAG generation purposes
   */
  filename: ConvertibleToString;
  /**
   * DAG generation options
   */
  options?: MapString;
  [k: string]: unknown | undefined;
}
export interface ExtractV1Base {
  sanitizeAttributeName?: /**
   * attribute name is sanitized and stored as field name. Default.
   */
  ('ON_EXTRACT' | AttributeNameIsSanitizedAndStoredAsRenamePropertyWhenAttributeSNameDiffersFromSanitizedName) & string;
  /**
   * With OpenAPI: connection used to reference OpenAPI spec. Supports file (local, storage) or public http url. With others, connection used to retrieve schema and then data. If not defined, fallback to application settings.
   */
  connectionRef?: ConvertibleToString;
  [k: string]: unknown | undefined;
}
export interface JDBCSchemaBase {
  /**
   * Optional catalog name in the source database. Scope: Schema and Data extraction.
   */
  catalog?: ConvertibleToString;
  /**
   * Database schema where source tables are located. For mysql use this instead of catalog. Scope: Schema and Data extraction.
   */
  schema?: ConvertibleToString;
  /**
   * Query template used to retrieve table remarks. Available variables: catalog, schema, table. Scope: Schema extraction.
   */
  tableRemarks?: ConvertibleToString;
  /**
   * Query template used to retrieve all columns' remark of a table. Available variables: catalog, schema, table. Scope: Schema extraction.
   */
  columnRemarks?: ConvertibleToString;
  /**
   * One or many of the predefined table types. Scope: Schema and Data extraction.
   */
  tableTypes?: TableTypeV1[];
  /**
   * Template used during schema extraction in order to generate load files (domain and tables). Scope: Schema extraction.
   */
  template?: ConvertibleToString;
  /**
   * Pattern template used to define load tables' file pattern. Available variables: catalog, schema, table. Scope: Schema extraction.
   */
  pattern?: ConvertibleToString;
  /**
   * Trim strategies applied to numeric fields set on load table's definition. Scope: Schema extraction.
   */
  numericTrim?: TrimV1;
  /**
   * Column to use in order to parallelize data extraction. Scope: Data extraction.
   */
  partitionColumn?: ConvertibleToString;
  /**
   * Number of data partitions to create. Scope: Data extraction.
   */
  numPartitions?: number;
  /**
   * Options to set on database connection if no connectionRef is provided. Scope: Data extraction.
   */
  connectionOptions?: MapString;
  /**
   * Number of rows to be fetched from the database when additional rows are needed. By default, most JDBC drivers use a fetch size of 10, so if you are reading 1000 objects, increasing the fetch size to 256 can significantly reduce the time required to fetch the query's results. The optimal fetch size is not always obvious. Scope: Data extraction.
   */
  fetchSize?: number;
  /**
   * SQL template used on partition column's of type String. Some implementations are already defined, see ai.starlake.extract.JdbcDbUtils.getStringPartitionFunc. Mandatory variables: col, nb_partitions. Scope: Data extraction.
   */
  stringPartitionFunc?: ConvertibleToString;
  /**
   * Define if we should fetch the entire table's or not. If not, maximum value of partitionColumn seen during last extraction is used in order to fetch incremental data. Scope: Data extraction.
   */
  fullExport?: boolean;
  /**
   * Sanitize domain's name by keeping alpha numeric characters only. Scope: Schema and Data extraction.
   */
  sanitizeName?: boolean;
  [k: string]: unknown | undefined;
}
export interface JDBCTableV1 {
  /**
   * Table name. Set to '*' to extract all tables. Scope: Schema and Data extraction.
   */
  name?: ConvertibleToString;
  /**
   * Optional SQL SELECT statement used to extract schema and data. Ignore columns attribute if set. Generated by default
   */
  sql?: ConvertibleToString;
  /**
   * List of columns to extract. All columns by default.
   */
  columns?: [
    (
      | ConvertibleToString
      | {
          /**
           * Column name to extract. Scope: Schema and Data extraction.
           */
          name: ConvertibleToString;
          /**
           * Rename database column name. Scope: Schema and Data extraction.
           */
          rename?: ConvertibleToString;
          [k: string]: unknown | undefined;
        }
    ),
    ...(
      | ConvertibleToString
      | {
          /**
           * Column name to extract. Scope: Schema and Data extraction.
           */
          name: ConvertibleToString;
          /**
           * Rename database column name. Scope: Schema and Data extraction.
           */
          rename?: ConvertibleToString;
          [k: string]: unknown | undefined;
        }
    )[]
  ];
  /**
   * Column to use in order to parallelize data extraction. Scope: Data extraction.
   */
  partitionColumn?: ConvertibleToString;
  /**
   * Number of data partitions to create. Scope: Data extraction.
   */
  numPartitions?: number;
  /**
   * Options to set on database connection, only when connectionRef is not defined. Scope: Data extraction.
   */
  connectionOptions?: MapString;
  /**
   * Number of rows to be fetched from the database when additional rows are needed. By default, most JDBC drivers use a fetch size of 10, so if you are reading 1000 objects, increasing the fetch size to 256 can significantly reduce the time required to fetch the query's results. The optimal fetch size is not always obvious. Scope: Data extraction.
   */
  fetchSize?: number;
  /**
   * If true, extract all data from the table. Scope: Data extraction.
   */
  fullExport?: boolean;
  /**
   * Optional SQL WHERE clause to filter data. This is used to exclude part of the data. This is not related to incremental extraction which is handled automatically by Starflow. Scope: Data extraction.
   */
  filter?: ConvertibleToString;
  /**
   * SQL template used on partition column's of type String. Some implementations are already defined, see ai.starlake.extract.JdbcDbUtils.getStringPartitionFunc. Mandatory variables: col, nb_partitions. Scope: Data extraction.
   */
  stringPartitionFunc?: ConvertibleToString;
  [k: string]: unknown | undefined;
}
/**
 * Output configuration for a domain
 */
export interface OutputV1 {
  /**
   * Specifies encoding (charset) of saved CSV files.
   */
  encoding?: ConvertibleToString;
  /**
   * If true, writes the names of columns as the first line.
   */
  withHeader?: boolean;
  /**
   * Character used as a separator for each field and value.
   */
  separator?: ConvertibleToString;
  /**
   * Character used for escaping quoted values where the separator can be part of the value.
   */
  quote?: ConvertibleToString;
  /**
   * Character used for escaping quotes inside an already quoted value.
   */
  escape?: ConvertibleToString;
  /**
   * String representation of a null value.
   */
  nullValue?: ConvertibleToString;
  /**
   * Java date pattern to apply on date object. Have a look at https://docs.oracle.com/javase/8/docs/api/java/time/format/DateTimeFormatter.html
   */
  datePattern?: ConvertibleToString;
  /**
   * Java timestamp pattern to apply on timestamp object. Have a look at https://docs.oracle.com/javase/8/docs/api/java/time/format/DateTimeFormatter.html
   */
  timestampPattern?: ConvertibleToString;
  [k: string]: unknown | undefined;
}
export interface OpenAPIV1 {
  /**
   * Common base path used to remove from path in order to generate final table name.
   */
  basePath?: ConvertibleToString;
  /**
   * mapping a format used for string and the starlake attribute type
   */
  formatTypeMapping?: MapString;
  /**
   * Describe what to fetch from data connection. Scope: Schema and Data extraction.
   */
  domains?: [OpenAPIDomainV1, ...OpenAPIDomainV1[]];
  [k: string]: unknown | undefined;
}
export interface OpenAPIDomainV1 {
  /**
   * Domain name used to group tables extracted from openAPI spec
   */
  name: ConvertibleToString;
  /**
   * Common base path used to remove from path in order to generate final table name.
   */
  basePath?: ConvertibleToString;
  /**
   * Describe what to fetch from data connection. Scope: Schema and Data extraction.
   */
  schemas?: OpenAPIObjectSchemasV1;
  /**
   * Describe what to fetch from data connection. Scope: Schema and Data extraction.
   */
  routes?: [OpenAPIRoutesV1, ...OpenAPIRoutesV1[]];
  [k: string]: unknown | undefined;
}
export interface OpenAPIObjectSchemasV1 {
  /**
   * List of regex used to include open api schemas (#/components/schemas). Defaults to ['.*']. 'Includes' is evaluated before 'excludes'
   */
  include?: [ConvertibleToString, ...ConvertibleToString[]];
  /**
   * List of regex used to exclude open api schemas (#/components/schemas). Defaults to [].
   */
  exclude?: ConvertibleToString[];
  [k: string]: unknown | undefined;
}
export interface OpenAPIRoutesV1 {
  /**
   * List of regex used to include open api path '.*'
   */
  paths?: [ConvertibleToString, ...ConvertibleToString[]];
  /**
   * Force all routes matching the pattern to be saved as the given name if they don't conflict
   */
  as?: ConvertibleToString;
  /**
   * List of operations to retrieve schema from. Defaults to ['GET']. Supported values are GET and POST.
   */
  operations?: [
    /**
     * Retain operation of type GET in openAPI
     */
    'GET' | RetainOperationOfTypePOSTInOpenAPI,
    ...(
      /**
       * Retain operation of type GET in openAPI
       */
      'GET' | RetainOperationOfTypePOSTInOpenAPI
    )[]
  ];
  /**
   * List of regex used to excludes api path []
   */
  exclude?: [ConvertibleToString, ...ConvertibleToString[]];
  /**
   * List of regex used to excludes fields. Fields and their subfields are separated by _.
   */
  excludeFields?: [ConvertibleToString, ...ConvertibleToString[]];
  /**
   * Explodes on route's object and split the schema.
   */
  explode?: OpenAPIRouteObjectExplosionV1;
  [k: string]: unknown | undefined;
}
export interface OpenAPIRouteObjectExplosionV1 {
  /**
   * Explode route's object to more object definition. Use object's path with route path as final name. Defaults to ALL
   */
  on?: (
    | KeepPropertiesOfTypeObjectOrArray
    | KeepPropertiesOfTypeObjectDonTDiveOnArrayType
    | KeepPropertiesOfTypeArrayIfEncountersAnObjectDiveDeeper
  ) &
    string;
  /**
   * filter out on field path. Each field is separated by _. Default to []
   */
  exclude?: ConvertibleToString[];
  /**
   * Regex applied on object path. If matches, use the given name otherwise fallback to route_path + object path as final name
   */
  rename?: {
    [k: string]: ConvertibleToString | undefined;
  };
  [k: string]: unknown | undefined;
}
/**
 * REST API extraction configuration
 */
export interface RestAPIV1 {
  /**
   * Base URL of the REST API (e.g. https://api.example.com/v2).
   */
  baseUrl: ConvertibleToString;
  /**
   * Authentication configuration.
   */
  auth?: RestAPIAuthV1;
  /**
   * Global HTTP headers applied to all requests.
   */
  headers?: MapString;
  /**
   * Rate limiting configuration.
   */
  rateLimit?: RestAPIRateLimitV1;
  /**
   * Retry configuration with exponential backoff.
   */
  retry?: RestAPIRetryV1;
  /**
   * Connection and read timeout configuration.
   */
  timeout?: RestAPITimeoutV1;
  /**
   * HTTP proxy configuration for corporate environments.
   */
  proxy?: RestAPIProxyV1;
  /**
   * TLS/SSL configuration for mTLS or custom CA certificates.
   */
  tls?: RestAPITlsV1;
  /**
   * Default settings applied to all endpoints.
   */
  defaults?: RestAPIDefaultsV1;
  /**
   * List of API endpoints to extract data from.
   */
  endpoints: [RestAPIEndpointV1, ...RestAPIEndpointV1[]];
  [k: string]: unknown | undefined;
}
/**
 * Authentication configuration for REST API extraction
 */
export interface RestAPIAuthV1 {
  /**
   * Authentication type
   */
  type: 'bearer' | 'api_key' | 'basic' | 'oauth2_client_credentials';
  /**
   * Bearer token value. Supports {{ENV_VAR}} syntax.
   */
  token?: ConvertibleToString;
  /**
   * API key value for api_key auth.
   */
  key?: ConvertibleToString;
  /**
   * Header name for api_key auth. Defaults to X-API-Key.
   */
  header?: ConvertibleToString;
  /**
   * Username for basic auth.
   */
  username?: ConvertibleToString;
  /**
   * Password for basic auth.
   */
  password?: ConvertibleToString;
  /**
   * Token endpoint URL for OAuth2 client credentials.
   */
  tokenUrl?: ConvertibleToString;
  /**
   * Client ID for OAuth2.
   */
  clientId?: ConvertibleToString;
  /**
   * Client secret for OAuth2.
   */
  clientSecret?: ConvertibleToString;
  /**
   * OAuth2 scope (optional).
   */
  scope?: ConvertibleToString;
  [k: string]: unknown | undefined;
}
export interface RestAPIRateLimitV1 {
  /**
   * Maximum number of requests per second. Defaults to 10.
   *
   * @default 10
   */
  requestsPerSecond?: number;
  [k: string]: unknown | undefined;
}
/**
 * Retry configuration for REST API requests
 */
export interface RestAPIRetryV1 {
  /**
   * Maximum number of retry attempts. Defaults to 3.
   *
   * @default 3
   */
  maxRetries?: number;
  /**
   * Initial backoff in milliseconds before first retry. Doubles on each subsequent retry. Defaults to 1000.
   *
   * @default 1000
   */
  initialBackoffMs?: number;
  /**
   * Maximum backoff in milliseconds. Defaults to 30000.
   *
   * @default 30000
   */
  maxBackoffMs?: number;
  [k: string]: unknown | undefined;
}
/**
 * Timeout configuration for REST API connections
 */
export interface RestAPITimeoutV1 {
  /**
   * Connection timeout in milliseconds. Defaults to 30000.
   *
   * @default 30000
   */
  connectTimeoutMs?: number;
  /**
   * Read timeout in milliseconds. Defaults to 60000.
   *
   * @default 60000
   */
  readTimeoutMs?: number;
  [k: string]: unknown | undefined;
}
/**
 * HTTP proxy configuration
 */
export interface RestAPIProxyV1 {
  /**
   * Proxy hostname.
   */
  host: ConvertibleToString;
  /**
   * Proxy port.
   */
  port: number;
  /**
   * Proxy authentication username (optional). Supports {{ENV_VAR}}.
   */
  username?: ConvertibleToString;
  /**
   * Proxy authentication password (optional). Supports {{ENV_VAR}}.
   */
  password?: ConvertibleToString;
  [k: string]: unknown | undefined;
}
/**
 * TLS/SSL configuration for mTLS or custom certificates
 */
export interface RestAPITlsV1 {
  /**
   * Path to the trust store file (JKS format). Supports {{ENV_VAR}}.
   */
  trustStorePath?: ConvertibleToString;
  /**
   * Trust store password. Supports {{ENV_VAR}}.
   */
  trustStorePassword?: ConvertibleToString;
  /**
   * Path to the key store file for client certificates (JKS format). Supports {{ENV_VAR}}.
   */
  keyStorePath?: ConvertibleToString;
  /**
   * Key store password. Supports {{ENV_VAR}}.
   */
  keyStorePassword?: ConvertibleToString;
  /**
   * Trust all certificates (development only). Defaults to false.
   *
   * @default false
   */
  insecure?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Default settings applied to all endpoints
 */
export interface RestAPIDefaultsV1 {
  /**
   * Default pagination strategy for all endpoints.
   */
  pagination?: RestAPIPaginationV1;
  /**
   * Default headers applied to all endpoints.
   */
  headers?: MapString;
  /**
   * Default query parameters applied to all endpoints.
   */
  queryParams?: MapString;
  [k: string]: unknown | undefined;
}
/**
 * Pagination strategy for REST API endpoints
 */
export interface RestAPIPaginationV1 {
  /**
   * Pagination strategy type
   */
  type: 'offset' | 'cursor' | 'link_header' | 'page_number';
  /**
   * Query parameter name for page size limit.
   */
  limitParam?: ConvertibleToString;
  /**
   * Query parameter name for offset (offset pagination).
   */
  offsetParam?: ConvertibleToString;
  /**
   * Query parameter name for cursor value (cursor pagination).
   */
  cursorParam?: ConvertibleToString;
  /**
   * JSONPath to extract cursor from response (e.g. $.meta.next_cursor).
   */
  cursorPath?: ConvertibleToString;
  /**
   * Query parameter name for page number (page_number pagination).
   */
  pageParam?: ConvertibleToString;
  /**
   * Number of records per page. Defaults to 100.
   *
   * @default 100
   */
  pageSize?: number;
  [k: string]: unknown | undefined;
}
/**
 * REST API endpoint definition for data extraction
 */
export interface RestAPIEndpointV1 {
  /**
   * API endpoint path (e.g. /api/v2/customers).
   */
  path: ConvertibleToString;
  /**
   * HTTP method. Defaults to GET.
   *
   * @default "GET"
   */
  method?: 'GET' | 'POST';
  /**
   * Table name override. If not set, derived from the last path segment.
   */
  as?: ConvertibleToString;
  /**
   * Domain name to group this endpoint under. Defaults to 'default'.
   *
   * @default "default"
   */
  domain?: ConvertibleToString;
  /**
   * Additional HTTP headers for this endpoint.
   */
  headers?: MapString;
  /**
   * Additional query parameters for this endpoint.
   */
  queryParams?: MapString;
  /**
   * JSON request body for POST endpoints.
   */
  requestBody?: ConvertibleToString;
  /**
   * Pagination strategy for this endpoint. Overrides defaults.
   */
  pagination?: RestAPIPaginationV1;
  /**
   * JSONPath to the data array in the response (e.g. $.data or $.results).
   */
  responsePath?: ConvertibleToString;
  /**
   * Field name used for incremental extraction. The max value is saved between runs.
   */
  incrementalField?: ConvertibleToString;
  /**
   * Child endpoints that depend on parent records. Use {parent.fieldName} in path.
   */
  children?: RestAPIEndpointV1[];
  /**
   * List of regex patterns to exclude fields from extraction.
   */
  excludeFields?: ConvertibleToString[];
  /**
   * JSONPath to check for error indicators in 200 responses (e.g. $.error). If the value at this path is non-null, the response is treated as an error.
   */
  errorPath?: ConvertibleToString;
  [k: string]: unknown | undefined;
}
/**
 * A schema in JDBC database or a folder in HDFS or a dataset in BigQuery.
 */
export interface DomainV1 {
  /**
   * Domain name. Make sure you use a name that may be used as a folder name on the target storage.
   *                    - When using HDFS or Cloud Storage,  files once ingested are stored in a sub-directory named after the domain name.
   *                    - When used with BigQuery, files are ingested and sorted in tables under a dataset named after the domain name.
   */
  name?: ConvertibleToString;
  metadata?: MetadataV1;
  /**
   * Domain Description (free text)
   */
  comment?: ConvertibleToString;
  /**
   * Set of string to attach to this domain
   */
  tags?: ConvertibleToString[];
  /**
   * If present, the domain is renamed to this name in the target database
   */
  rename?: ConvertibleToString;
  /**
   * Output Database (refer to a project id in BigQuery). Default to SL_DATABASE env var if set.
   */
  database?: ConvertibleToString;
  [k: string]: unknown | undefined;
}
export interface MetadataV1 {
  format?: FormatV1;
  /**
   * UTF-8 if not specified.
   */
  encoding?: ConvertibleToString;
  /**
   * are json objects on a single line or multiple line ? Single by default.  false means single. false also means faster
   */
  multiline?: boolean;
  /**
   * Is the json stored as a single object array ? false by default. This means that by default we have on json document per line.
   */
  array?: boolean;
  /**
   * does the dataset has a header ? true by default
   */
  withHeader?: boolean;
  /**
   * the values delimiter,  ';' by default value may be a multichar string starting from Spark3
   */
  separator?: ConvertibleToString;
  /**
   * The String quote char, '"' by default
   */
  quote?: ConvertibleToString;
  /**
   * escaping char '\' by default
   */
  escape?: ConvertibleToString;
  sink?: AllSinksV1;
  /**
   * Folder on the local filesystem where incoming files are stored.
   *  Typically, this folder will be scanned periodically to move the dataset to the cluster for ingestion.
   *                      Files located in this folder are moved to the stage folder for ingestion by the "import" command.
   */
  directory?: ConvertibleToString;
  /**
   * recognized filename extensions. json, csv, dsv, psv are recognized by default.
   * Only files with these extensions will be moved to the stage folder.
   */
  extensions?: ConvertibleToString[];
  /**
   * Ack extension used for each file. ".ack" if not specified.
   * Files are moved to the stage folder only once a file with the same name as the source file and with this extension is present.
   * To move a file without requiring an ack file to be present, set explicitly this property to the empty string value "".
   */
  ack?: ConvertibleToString;
  /**
   * Options to add to the spark reader
   */
  options?: MapString;
  /**
   * Loader to use, 'spark' or 'native'. Default to 'spark' of SL_LOADER env variable is set to 'native'
   */
  loader?: ConvertibleToString;
  /**
   * Treat empty columns as null in DSV files. Default to false
   */
  emptyIsNull?: boolean;
  /**
   * Cron expression to use for this domain/table
   */
  dagRef?: ConvertibleToString;
  /**
   * Configure freshness checks on this dataset
   */
  freshness?: FreshnessV1;
  /**
   * Treat a specific input string as a null value indicator
   */
  nullValue?: ConvertibleToString;
  /**
   * Cron expression to use for this domain/table
   */
  schedule?: ConvertibleToString;
  /**
   * Write strategy to use when writing the data. Default is APPEND
   */
  writeStrategy?: WriteStrategyV1;
  [k: string]: unknown | undefined;
}
export interface AllSinksV1 {
  /**
   * JDBC: Connection String
   */
  connectionRef?: ConvertibleToString;
  /**
   * FS or BQ: List of attributes to use for clustering
   */
  clustering?: ConvertibleToString[];
  /**
   * BQ: Number of days before this table is set as expired and deleted. Never by default.
   */
  days?: number;
  /**
   * BQ: Should be require a partition filter on every request ? No by default.
   */
  requirePartitionFilter?: boolean;
  /**
   * Should we materialize as a table or as a view when saving the results ? TABLE by default.
   */
  materializedView?: Materialization;
  /**
   * BQ: Enable automatic refresh of materialized view ? false by default.
   */
  enableRefresh?: boolean;
  /**
   * BQ: Refresh interval in milliseconds. Default to BigQuery default value
   */
  refreshIntervalMs?: number;
  /**
   * ES: Attribute to use as id of the document. Generated by Elasticsearch if not specified.
   */
  id?: ConvertibleToString;
  /**
   * FS: File format
   */
  format?: ConvertibleToString;
  /**
   * FS: File extension
   */
  extension?: ConvertibleToString;
  /**
   * columns to use for sharding. table will be named table_{sharding(0)}_{sharding(1)}
   */
  sharding?: ConvertibleToString[];
  /**
   * FS or BQ: List of partition attributes
   */
  partition?: string[];
  /**
   * When outputting files, should we coalesce it to a single file. Useful when CSV is the output format.
   */
  coalesce?: boolean;
  /**
   * Optional path attribute if you want to save the file outside of the default location (datasets folder)
   */
  path?: string;
  /**
   * Additional Spark writer options (e.g., compression, partitionOverwriteMode)
   */
  options?: MapString;
  [k: string]: unknown | undefined;
}
export interface FreshnessV1 {
  /**
   * How old may be the data before a warning is raised. Use syntax like '3 day' or '2 hour' or '30 minute'
   */
  warn?: ConvertibleToString;
  /**
   * How old may be the data before an error is raised. Use syntax like '3 day' or '2 hour' or '30 minute'
   */
  error?: ConvertibleToString;
  [k: string]: unknown | undefined;
}
export interface WriteStrategyV1 {
  /**
   * Write strategy type: OVERWRITE, APPEND, UPSERT_BY_KEY, UPSERT_BY_KEY_AND_TIMESTAMP, DELETE_THEN_INSERT, SCD2, or OVERWRITE_BY_PARTITION
   */
  type?: OpenWriteStrategyTypeV1;
  /**
   * Map of connection type to write strategy. Allows different strategies per target database
   */
  types?: {
    [k: string]: OpenWriteStrategyTypeV1 | undefined;
  };
  /**
   * List of columns to use as key(s) for the target table.
   *   This is used to update existing records in the target table.
   */
  key?: ConvertibleToString[];
  /**
   * timestamp column to use for the target table.
   *  This is used to update existing records in the target table by strategies UPSERT_BY_KEY_AND_TIMESTAMP and SCD2.
   */
  timestamp?: ConvertibleToString;
  /**
   * SQL WHERE clause filter applied when reading from the target table during merge operations
   */
  queryFilter?: ConvertibleToString;
  /**
   * Merge strategy: TARGET or SOURCE_AND_TARGET.
   *   TARGET means that the merge operation will be applied on the target table only.
   *   SOURCE_AND_TARGET means that the merge operation will be applied on the incoming source data and target tables.
   */
  on?: MergeOnV1;
  /**
   * column name to use for the start timestamp.
   *  This is used to update existing records in the target table by strategy SCD2.
   */
  startTs?: ConvertibleToString;
  /**
   * column name to use for the end timestamp.
   *  This is used to update existing records in the target table by strategy SCD2.
   */
  endTs?: ConvertibleToString;
  [k: string]: unknown | undefined;
}
export interface AutoJobDescV1 {
  /**
   * Optional name. If not specified, the name of the file without the extension is used.
   */
  name?: ConvertibleToString;
  /**
   * Items: List of transform tasks to execute
   */
  tasks?: AutoTaskDescV1[];
  /**
   * Optional description.
   */
  comment?: ConvertibleToString;
  /**
   * Default task properties to apply to all tasks defined in tasks section and in included files
   */
  default?: AutoTaskDescV1;
  [k: string]: unknown | undefined;
}
export interface AutoTaskDescV1 {
  /**
   * Task name. If not specified, defaults to the filename without extension
   */
  name?: ConvertibleToString;
  /**
   * Used internally. The SQL should always be written in a separate file named after the transform name. If the transform is named transf.sl.yml then then the sql should be stored in the file transf.sql. It will contain the main SQL request to execute
   */
  sql?: ConvertibleToString;
  /**
   * attach streams to task (Snowflake only)
   */
  streams?: ConvertibleToString[];
  /**
   * List of columns that make up the primary key for the output table
   */
  primaryKey?: ConvertibleToString[];
  /**
   * Output Database (refer to a project id in BigQuery). Default to SL_DATABASE env var if set.
   */
  database?: ConvertibleToString;
  /**
   * Output domain in output Area (Will be the Database name in Hive or Dataset in BigQuery)
   */
  domain?: ConvertibleToString;
  /**
   * Dataset Name in output Area (Will be the Table name in Hive & BigQuery)
   */
  table?: ConvertibleToString;
  /**
   * List of columns used for partitioning the output.
   */
  partition?: ConvertibleToString[];
  /**
   * List of SQL requests to executed before the main SQL request is run
   */
  presql?: ConvertibleToString[];
  /**
   * List of SQL requests to executed after the main SQL request is run
   */
  postsql?: ConvertibleToString[];
  sink?: AllSinksV1;
  rls?: RowLevelSecurityV1[];
  /**
   * Expectations to check after Load / Transform has succeeded
   */
  expectations?: ExpectationItemV1[];
  /**
   * Map of rolename -> List[Users].
   */
  acl?: AccessControlEntryV1[];
  /**
   * Output table description
   */
  comment?: ConvertibleToString;
  /**
   * Configure freshness checks on the output table
   */
  freshness?: FreshnessV1;
  /**
   * Attributes
   */
  attributes?: AttributeV1[];
  /**
   * Python script URI to execute instead of the SQL request
   */
  python?: ConvertibleToString;
  /**
   * Set of string to attach to the output table
   */
  tags?: ConvertibleToString[];
  /**
   * Write strategy to use when writing the data. Default is APPEND
   */
  writeStrategy?: WriteStrategyV1;
  /**
   * Cron expression to use for this task
   */
  schedule?: ConvertibleToString;
  /**
   * Cron expression to use for this domain/table
   */
  dagRef?: ConvertibleToString;
  /**
   * Number of milliseconds before a communication timeout.
   */
  taskTimeoutMs?: number;
  /**
   * Should we parse this SQL make it update the table according to write strategy or just execute it ?
   */
  parseSQL?: boolean;
  /**
   * Used when the default connection ref present in the application.sl.yml file is not the one to use to run the SQL request for this task.
   */
  connectionRef?: string;
  /**
   * Schema synchronization strategy: NONE (no sync), ADD (add missing columns), or ALL (full sync with source)
   */
  syncStrategy?: TableSync;
  /**
   * Dataset triggering strategy to determine when this task should be executed based on dataset changes: & and | operators are allowed (dataset1 & dataset2) | dataset3
   */
  dataset_triggering_strategy?: string;
  [k: string]: unknown | undefined;
}
/**
 * Row level security policy to apply to the output data.
 */
export interface RowLevelSecurityV1 {
  /**
   * This Row Level Security unique name
   */
  name: ConvertibleToString;
  /**
   * The condition that goes to the WHERE clause and limit the visible rows.
   */
  predicate?: ConvertibleToString;
  /**
   * user / groups / service accounts to which this security level is applied.
   * ex : user:me@mycompany.com,group:group@mycompany.com,serviceAccount:mysa@google-accounts.com
   */
  grants: ConvertibleToString[];
  /**
   * Description for this access policy
   */
  description?: ConvertibleToString;
  [k: string]: unknown | undefined;
}
export interface ExpectationItemV1 {
  /**
   * SQL expression that must evaluate to true for the expectation to pass. Use {{table}} to reference the output table
   */
  expect?: ConvertibleToString;
  /**
   * should load / transform fail on expectation error ?
   */
  failOnError?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Column level security policy to apply to the attribute.
 */
export interface AccessControlEntryV1 {
  /**
   * This role to give to the granted users
   */
  role: ConvertibleToString;
  /**
   * user / groups / service accounts to which this security level is applied.
   * ex : user:me@mycompany.com,group:group@mycompany.com,serviceAccount:mysa@google-accounts.com
   */
  grants: ConvertibleToString[];
  /**
   * This Access Control Entry unique name
   */
  name?: ConvertibleToString;
  [k: string]: unknown | undefined;
}
export interface AttributeV1 {
  /**
   * Attribute name as defined in the source dataset and as received in the file
   */
  name: ConvertibleToString;
  /**
   * Semantic type of the attribute. Can be a primitive type (string, long, int, double, boolean, date, timestamp, decimal) or a custom type defined in types.sl.yml. Default is 'string'
   */
  type?: ConvertibleToString;
  /**
   * Is this attribute an array/list of values? Default is false
   */
  array?: boolean;
  /**
   * Should this attribute always be present in the source. Default to true.
   */
  required?: boolean;
  /**
   * Should this attribute be applied a privacy transformation at ingestion time
   */
  privacy?: ConvertibleToString;
  /**
   * Column description that will be stored as column comment in the target database
   */
  comment?: ConvertibleToString;
  /**
   * If present, the attribute is renamed with this name
   */
  rename?: ConvertibleToString;
  /**
   * Sample data for this attribute
   */
  sample?: ConvertibleToString;
  /**
   * If present, what kind of stat should be computed for this field
   */
  metricType?: MetricTypeV1;
  /**
   * List of sub-attributes (valid for JSON and XML files only)
   */
  attributes?: AttributeV1[];
  position?: PositionV1;
  /**
   * Default value for this attribute when it is not present.
   */
  default?: ConvertibleToString;
  /**
   * Tags associated with this attribute
   */
  tags?: ConvertibleToString[];
  trim?: TrimV1;
  /**
   * Scripted field : SQL request on renamed column
   */
  script?: ConvertibleToString;
  /**
   * If this attribute is a foreign key, reference to [domain.]table[.attribute]
   */
  foreignKey?: ConvertibleToString;
  /**
   * Should this attribute be ignored on ingestion. Default to false
   */
  ignore?: boolean;
  /**
   * Policy tag to assign to this attribute. Used for column level security
   */
  accessPolicy?: ConvertibleToString;
  [k: string]: unknown | undefined;
}
/**
 * First and last char positions of an attribute in a fixed length record
 */
export interface PositionV1 {
  /**
   * Zero based position of the first character for this attribute
   */
  first: number;
  /**
   * Zero based position of the last character to include in this attribute
   */
  last: number;
  [k: string]: unknown | undefined;
}
/**
 * Table Schema definition.
 */
export interface TableV1 {
  /**
   * Schema name, must be unique among all the schemas belonging to the same domain.
   *   *                     Will become the hive table name On Premise or BigQuery Table name on GCP.
   */
  name: ConvertibleToString;
  /**
   * filename pattern to which this schema must be applied.
   *   *                     This instructs the framework to use this schema to parse any file with a filename that match this pattern.
   */
  pattern: ConvertibleToString;
  /**
   * Attributes parsing rules.
   */
  attributes: AttributeV1[];
  /**
   * Dataset metadata
   */
  metadata?: MetadataV1;
  /**
   * Table description that will be stored as table comment in the target database
   */
  comment?: ConvertibleToString;
  /**
   * attach streams to table (Snowflake only)
   */
  streams?: ConvertibleToString[];
  /**
   * Reserved for future use.
   */
  presql?: ConvertibleToString[];
  /**
   * List of SQL requests to executed after the table has been loaded.
   */
  postsql?: ConvertibleToString[];
  /**
   * Set of string to attach to this Schema
   */
  tags?: ConvertibleToString[];
  /**
   *  Row level security on this schema.
   */
  rls?: RowLevelSecurityV1[];
  /**
   * Expectations to check after Load / Transform has succeeded
   */
  expectations?: ExpectationItemV1[];
  /**
   * List of columns that make up the primary key
   */
  primaryKey?: ConvertibleToString[];
  /**
   * Map of rolename -> List[Users].
   */
  acl?: AccessControlEntryV1[];
  /**
   * If present, the table is renamed with this name. Useful when use in conjunction with the 'extract' module
   */
  rename?: ConvertibleToString;
  /**
   * Store here a couple of records illustrating the table data.
   */
  sample?: ConvertibleToString;
  /**
   * remove all records that do not match this condition
   */
  filter?: ConvertibleToString;
  /**
   * Sample of filename matching this schema
   */
  patternSample?: ConvertibleToString;
  [k: string]: unknown | undefined;
}
/**
 * Describe how to resolve a reference in a transform task
 */
export interface RefV1 {
  /**
   * The input table to resolve
   */
  input: InputRefV1;
  /**
   * The output table resolved with the domain and database
   */
  output: OutputRefV1;
  [k: string]: unknown | undefined;
}
/**
 * Input for ref object
 */
export interface InputRefV1 {
  /**
   * Database pattern to match, none if any database
   */
  database?: ConvertibleToString;
  /**
   * Domain pattern to match, none if any domain match
   */
  domain?: ConvertibleToString;
  /**
   * Table pattern to match
   */
  table: ConvertibleToString;
  [k: string]: unknown | undefined;
}
/**
 * Output for ref object
 */
export interface OutputRefV1 {
  /**
   * Target database name for the resolved reference
   */
  database: ConvertibleToString;
  /**
   * Target domain/dataset name for the resolved reference
   */
  domain: ConvertibleToString;
  /**
   * Target table name for the resolved reference
   */
  table: ConvertibleToString;
  [k: string]: unknown | undefined;
}
export interface AppConfigV1 {
  /**
   * Default environment to use. May be also set using the SL_ENV environment variable
   */
  env?: ConvertibleToString;
  /**
   * When using filesystem storage, default path to store the datasets
   */
  datasets?: ConvertibleToString;
  /**
   * Incoming folder to use during autoload
   */
  incoming?: ConvertibleToString;
  /**
   * DAG generation config folder. metadata/dags by default
   */
  dags?: ConvertibleToString;
  /**
   * types config folder. metadata/types by default
   */
  types?: ConvertibleToString;
  /**
   * Macros config folder. metadata/macros by default
   */
  macros?: ConvertibleToString;
  /**
   * Path to tests folder. Default is ${metadata}/tests
   */
  tests?: ConvertibleToString;
  /**
   * Pre-compute incoming partitions to prune partitions on merge statement
   */
  prunePartitionOnMerge?: boolean;
  /**
   * Location where are located user defined write strategies; Default is ${metadata}/write-strategies
   */
  writeStrategies?: ConvertibleToString;
  /**
   * Location where are located user defined load strategies; Default is ${metadata}/load-strategies
   */
  loadStrategies?: ConvertibleToString;
  /**
   * default metadata folder name. May be also set using the SL_METADATA environment variable
   */
  metadata?: ConvertibleToString;
  metrics?: MetricsV1;
  /**
   * Validate the YAML file when loading it. If set to true fails on any error
   */
  validateOnLoad?: boolean;
  /**
   * Add value along with the rejection error. Not enabled by default for security reason. Default: false
   */
  rejectWithValue?: boolean;
  audit?: AuditV1;
  /**
   * Should ingested files be archived after ingestion ?
   */
  archive?: boolean;
  /**
   * Should invalid records be stored in a replay file ?
   */
  sinkReplayToFile?: boolean;
  lock?: LockV1;
  /**
   * Default write format in Spark. parquet is the default
   */
  defaultWriteFormat?: ConvertibleToString;
  /**
   * Default write format in Spark for rejected records. parquet is the default
   */
  defaultRejectedWriteFormat?: ConvertibleToString;
  /**
   * Default write format in Spark for audit records. parquet is the default
   */
  defaultAuditWriteFormat?: ConvertibleToString;
  /**
   * output files in CSV format ? Default is false
   */
  csvOutput?: boolean;
  /**
   * CSV file extension when csvOutput is true. Default is .csv
   */
  csvOutputExt?: ConvertibleToString;
  /**
   * Only generate privacy tasks. Reserved for internal use
   */
  privacyOnly?: boolean;
  /**
   * Should empty strings be considered as null values ?
   */
  emptyIsNull?: boolean;
  /**
   * Default loader to use when none is specified in the schema. Valid values are 'spark' or 'native'. Default is 'spark'
   */
  loader?: ConvertibleToString;
  /**
   * Custom row validator class for advanced validation logic. Must implement RowValidator interface
   */
  rowValidatorClass?: ConvertibleToString;
  /**
   * In what order should the files for a same table be loaded ? By time (default) or by or name ?
   *
   */
  loadStrategyClass?: ConvertibleToString &
    /**
     * Order pending files by name
     */
    ('ai.starlake.job.load.IngestionNameStrategy' | OrderPendingFilesByCreationDateTime);
  /**
   * Should we load of the files to be stored in the same table in a single task or one by one ?
   */
  grouped?: boolean;
  /**
   * Maximum number of files to be stored in the same table in a single task
   */
  groupedMax?: number;
  /**
   * Column name to use for SCD2 start timestamp.@
   */
  scd2StartTimestamp?: ConvertibleToString;
  /**
   * Column name to use for SCD2 end timestamp.
   */
  scd2EndTimestamp?: ConvertibleToString;
  /**
   * stage, ingesting ... areas configuration
   */
  area?: AreaV1;
  /**
   * Hadoop configuration if applicable
   */
  hadoop?: MapString;
  /**
   * Connections configurations
   */
  connections?: MapConnectionV1;
  /**
   * JDBC engine configurations
   */
  jdbcEngines?: MapJdbcEngineV1;
  /**
   * Privacy algorithms
   */
  privacy?: PrivacyV1;
  /**
   * Root folder for the application. May be also set using the SL_ROOT environment variable
   */
  root?: ConvertibleToString;
  /**
   * Internal configuration
   */
  internal?: InternalV1;
  /**
   * Access policies configuration
   */
  accessPolicies?: AccessPoliciesV1;
  /**
   * Spark Job scheduling configuration
   */
  sparkScheduling?: SparkSchedulingV1;
  /**
   * Coma separated list of UDF to register in Spark jobs. May be also set using the SL_UDFS environment variable
   */
  udfs?: ConvertibleToString;
  /**
   * Expectations configuration
   */
  expectations?: ExpectationsConfigV1;
  /**
   * Pattern to use to replace parameters in SQL queries in addition to the jinja syntax {{param}}. Default is ${param}
   */
  sqlParameterPattern?: ConvertibleToString;
  /**
   * Should we reject all records when an error occurs ? Default is false
   */
  rejectAllOnError?: ConvertibleToString;
  /**
   * Maximum number of records to reject when an error occurs. Default is 100
   */
  rejectMaxRecords?: number;
  /**
   * Maximum number of parallel file copy operations during import. Default is 1
   */
  maxParCopy?: number;
  /**
   * Kafka configuration for streaming ingestion and message processing
   */
  kafka?: KafkaConfigV1;
  /**
   * DSV ingestion extra options
   */
  dsvOptions?: MapString;
  /**
   * reserved
   */
  forceViewPattern?: ConvertibleToString;
  /**
   * reserved
   */
  forceDomainPattern?: ConvertibleToString;
  /**
   * reserved
   */
  forceTablePattern?: ConvertibleToString;
  /**
   * reserved
   */
  forceJobPattern?: ConvertibleToString;
  /**
   * reserved
   */
  forceTaskPattern?: ConvertibleToString;
  /**
   * reserved
   */
  useLocalFileSystem?: ConvertibleToString;
  /**
   * reserved
   */
  sessionDurationServe?: ConvertibleToString;
  /**
   * Default target database (projectId in GCP). May be also set using the SL_DATABASE environment variable
   */
  database?: ConvertibleToString;
  /**
   * reserved
   */
  tenant?: ConvertibleToString;
  /**
   * Default connection to use when loading / transforming data
   */
  connectionRef?: ConvertibleToString;
  /**
   * Default connection to use when loading / transforming data
   */
  loadConnectionRef?: ConvertibleToString;
  /**
   * Default connection to use when loading / transforming data
   */
  transformConnectionRef?: ConvertibleToString;
  /**
   * Map of schedule preset names to cron expressions for reusable scheduling patterns
   */
  schedulePresets?: MapString;
  /**
   * How many job to run simultaneously in dev mode (experimental)
   */
  maxParTask?: number;
  /**
   * Reference mappings for resolving table references in SQL queries across different environments
   */
  refs?: RefV1[];
  /**
   * Default DAG configuration references for load and transform tasks
   */
  dagRef?: DagRefV1;
  /**
   * Force application to stop even when there is some pending thread.
   */
  forceHalt?: boolean;
  /**
   * Environment variable name containing the job ID for tracking purposes
   */
  jobIdEnvName?: ConvertibleToString;
  /**
   * Pattern for naming archive tables. Use {table} as placeholder for the original table name
   */
  archiveTablePattern?: ConvertibleToString;
  /**
   * Enable table archiving before overwrite operations. Default is false
   */
  archiveTable?: boolean;
  /**
   * Application configuration version for compatibility tracking
   */
  version?: ConvertibleToString;
  /**
   * Automatically export table schemas after load/transform operations. Default is false
   */
  autoExportSchema?: boolean;
  /**
   * Timeout in milliseconds for long-running jobs. Default is 3600000 (1 hour)
   */
  longJobTimeoutMs?: number;
  /**
   * Timeout in milliseconds for short-running jobs. Default is 300000 (5 minutes)
   */
  shortJobTimeoutMs?: number;
  /**
   * Automatically create database schema/dataset if it does not exist. Default is true
   */
  createSchemaIfNotExists?: boolean;
  /**
   * HTTP server configuration for the Starflow REST API
   */
  http?: HttpV1;
  /**
   * Default timezone for date/time operations. Default is UTC
   */
  timezone?: ConvertibleToString;
  /**
   * Maximum number of records to return in interactive query mode. Default is 1000
   */
  maxInteractiveRecords?: number;
  /**
   * is duckdb mode active
   */
  duckdbMode?: boolean;
  /**
   * Comma separated list of duckdb extensions to load. Default is spatial, json, httpfs
   */
  duckdbExtensions?: string;
  /**
   * Where to store duckdb files if not using default
   */
  duckdbPath?: ConvertibleToString;
  /**
   * null string value in tests
   */
  testCsvNullString?: ConvertibleToString;
  /**
   * Internal use only
   */
  hiveInTest?: ConvertibleToString;
  /**
   * Map of string
   */
  spark?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Map of string
   */
  extra?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Allow DuckDB to load / Save data from / to external sources. Default to true
   */
  duckDbEnableExternalAccess?: boolean;
  /**
   * Update attributes in YAMl file when SQL is updated. Default to true
   */
  syncSqlWithYaml?: boolean;
  /**
   * Update database with YAML transform is run. Default to true
   */
  syncYamlWithDb?: boolean;
  /**
   * Number of retries on transient exceptions
   */
  onExceptionRetries?: number;
  /**
   * Directory containing python libraries to use instead of pip install
   */
  pythonLibsDir?: string;
  [k: string]: unknown | undefined;
}
export interface MetricsV1 {
  /**
   * When using filesystem storage, the path to the metrics file
   */
  path?: ConvertibleToString;
  /**
   * Max number of unique values accepted for a discrete column. Default is 10
   */
  discreteMaxCardinality?: number;
  /**
   * Should metrics be computed ?
   */
  active?: boolean;
  [k: string]: unknown | undefined;
}
export interface AuditV1 {
  /**
   * Path where audit logs are stored when using filesystem storage
   */
  path?: ConvertibleToString;
  /**
   * Sink configuration for audit logs storage
   */
  sink?: AllSinksV1;
  /**
   * Maximum number of errors to tolerate before failing the job. Default is unlimited
   */
  maxErrors?: ConvertibleToString;
  /**
   * Database name where audit tables are stored (project ID in BigQuery)
   */
  database?: ConvertibleToString;
  /**
   * Domain/dataset name for audit tables. Default is 'audit'
   */
  domain?: ConvertibleToString;
  /**
   * Domain/dataset name for expectation results. Default is 'expectations'
   */
  domainExpectation?: ConvertibleToString;
  /**
   * Domain/dataset name for rejected records. Default is 'rejected'
   */
  domainRejected?: ConvertibleToString;
  /**
   * Create individual entry for each ingested file instead of a global one. Default: false
   */
  detailedLoadAudit?: boolean;
  /**
   * Enable or disable audit logging. Default is true
   */
  active?: boolean;
  /**
   * Custom SQL query to use for audit table creation or data insertion
   */
  sql?: ConvertibleToString;
  [k: string]: unknown | undefined;
}
export interface LockV1 {
  /**
   * Name of the lock
   */
  path?: ConvertibleToString;
  /**
   * reserved
   */
  timeout?: number;
  /**
   * Default 5 seconds
   */
  pollTime?: number;
  /**
   * Default 5 seconds
   */
  refreshTime?: number;
  [k: string]: unknown | undefined;
}
export interface AreaV1 {
  /**
   * Files are read from  this folder for ingestion by the "import" command.
   */
  incoming?: ConvertibleToString;
  /**
   * Files recognized by the extensions property are moved to this folder for ingestion by the "import" command.
   */
  stage?: ConvertibleToString;
  /**
   * Files that cannot be ingested (do not match by any table pattern) are moved to this folder.
   */
  unresolved?: ConvertibleToString;
  /**
   * Files that have been ingested are moved to this folder if SL_ARCHIVE is set to true.
   */
  archive?: ConvertibleToString;
  /**
   * Files that are being ingested are moved to this folder.
   */
  ingesting?: ConvertibleToString;
  /**
   * Invalid records are stored in this folder in source format when SL_SINK_REPLAY_TO_FILE is set to true.
   */
  replay?: ConvertibleToString;
  /**
   * Hive database name to use when running on Spark with Hive support enabled
   */
  hiveDatabase?: ConvertibleToString;
  [k: string]: unknown | undefined;
}
/**
 * Map of jdbc engines
 */
export interface MapConnectionV1 {
  [k: string]: ConnectionV1 | undefined;
}
/**
 * Connection properties to a datawarehouse.
 */
export interface ConnectionV1 {
  /**
   * Connection type: jdbc, bigquery, snowflake, redshift, databricks, duckdb, or any Spark-supported format
   */
  type: ConvertibleToString;
  /**
   * Spark data source format to use (e.g., 'jdbc', 'bigquery', 'parquet'). Required when using Spark engine
   */
  sparkFormat?: ConvertibleToString;
  /**
   * Loader we should use with this connection. Superseded by the loader defined in the YAML table metadata
   */
  loader?: ConvertibleToString;
  /**
   * Character to use when quoting column and table names
   */
  quote?: ConvertibleToString;
  /**
   * Catalog/schema separator character used in fully qualified table names. Default is '.'
   */
  separator?: ConvertibleToString;
  /**
   * Connection options
   */
  options?: MapString;
  /**
   * Source SQL dialect of the transform statements executed over this connection. When set, SELECT statements are transpiled from this dialect to the connection engine dialect at run time (e.g. run BigQuery-dialect SQL locally on DuckDB). ANY stands for generic SQL
   */
  _transpileDialect?: null | 'ANY' | 'AMAZON_REDSHIFT' | 'DATABRICKS' | 'DUCK_DB' | 'GOOGLE_BIG_QUERY' | 'SNOWFLAKE';
  [k: string]: unknown | undefined;
}
/**
 * Map of jdbc engines
 */
export interface MapJdbcEngineV1 {
  [k: string]: JdbcEngineV1 | undefined;
}
/**
 * Jdbc engine
 */
export interface JdbcEngineV1 {
  /**
   * List of all SQL create statements used to create audit tables for this JDBC engine.
   * Tables are created only if the execution of the pingSQL statement fails
   */
  tables: MapTableDdlV1;
  /**
   * How to quote identifiers
   */
  quote: string;
  /**
   * When creating views, how they should be prefixed. Some databases like redshift require view name to be prefixed by the character '#'.
   * This is not required for other databases like snowflake or bigquery.
   * Default is empty string
   */
  viewPrefix?: string;
  /**
   * SQL statements to execute immediately after the database connection is opened (e.g., SET commands)
   */
  preActions?: string;
  /**
   * keyword used to partition the table. Default is PARTITION BY
   */
  partitionBy?: string;
  /**
   * keyword used to cluster the table. Default is CLUSTER BY
   */
  clusterBy?: string;
  /**
   * Override the default strategy builder used to write data. A strategy is a folder located under metadata/templates/write-strategies/[strategyBuilder]
   */
  strategyBuilder: string;
  /**
   * How to get column remarks
   */
  columnRemarks?: string;
  /**
   * How to get table remarks
   */
  tableRemarks?: string;
  [k: string]: unknown | undefined;
}
/**
 * Map of table ddl
 */
export interface MapTableDdlV1 {
  [k: string]: TableDdlV1 | undefined;
}
/**
 * DDL used to create a table
 */
export interface TableDdlV1 {
  /**
   * SQL CREATE DDL statement
   */
  createSql: ConvertibleToString;
  /**
   * How to test if the table exist.
   * Use the following statement by default: 'select count(*) from tableName where 1=0'
   */
  pingSql?: ConvertibleToString;
  /**
   * Override the default select defined by Starflow
   */
  selectSql?: ConvertibleToString;
  [k: string]: unknown | undefined;
}
export interface PrivacyV1 {
  /**
   * Privacy strategies. The following default strategies are defined by default:
   * - none: Leave the data as is
   * - hide: replace the data with an empty string
   * - hideX("s", n): replace the string with n occurrences of the string 's'
   * - md5: Redact the data using the MD5 algorithm
   * - sha1: Redact the data using the SHA1 algorithm
   * - sha256: Redact the data using the SHA256 algorithm
   *  - sha512: Redact the data using the SHA512 algorithm
   * - initials: keep only the first char of each word in the data
   */
  options?: MapString;
  [k: string]: unknown | undefined;
}
/**
 * configure Spark internal options
 */
export interface InternalV1 {
  /**
   * How the dataframe are cached. Default is MEMORY_AND_DISK_SER.
   * Available options are (https://spark.apache.org/docs/latest/api/java/index.html?org/apache/spark/storage/StorageLevel.html):
   * - MEMORY_ONLY
   * - MEMORY_AND_DISK
   * - MEMORY_ONLY_SER
   * - MEMORY_AND_DISK_SER
   * - DISK_ONLY
   * - OFF_HEAP
   */
  cacheStorageLevel?: ConvertibleToString;
  /**
   * May be parquet or ORC. Default is parquet. Used for BigQuery intermediate storage. Use ORC for for JSON files to keep the original data structure.
   * https://stackoverflow.com/questions/53674838/spark-writing-parquet-arraystring-converts-to-a-different-datatype-when-loadin
   */
  intermediateBigqueryFormat?: ConvertibleToString;
  /**
   * The GCS bucket that temporarily holds the data before it is loaded to BigQuery.
   */
  temporaryGcsBucket?: ConvertibleToString;
  /**
   * Internal use. Do not modify.
   */
  substituteVars?: boolean;
  /**
   * Should audit logs when using BigQuery be saved in batch or interactive mode ? Interactive by default (false)
   */
  bqAuditSaveInBatchMode?: boolean;
  [k: string]: unknown | undefined;
}
export interface AccessPoliciesV1 {
  /**
   * Should access policies be enforced ?
   */
  apply?: boolean;
  /**
   * GCP project location. Required if apply is true.
   */
  location?: ConvertibleToString;
  /**
   * GCP Project id. Required if apply is true.
   */
  database?: ConvertibleToString;
  /**
   * Taxonomy name. Required if apply is true.
   */
  taxonomy?: ConvertibleToString;
  [k: string]: unknown | undefined;
}
export interface SparkSchedulingV1 {
  /**
   * Max number of Spark jobs to run in parallel, default is 1
   */
  maxJobs?: number;
  /**
   * Pool name to use for Spark jobs, default is 'default'
   */
  poolName?: ConvertibleToString;
  /**
   * This can be FIFO or FAIR, to control whether jobs within the pool queue up behind each other (the default) or share the pool’s resources fairly.
   */
  mode?: ConvertibleToString;
  /**
   * Scheduler filename in the metadata folder. If not set, defaults to fairscheduler.xml.
   */
  file?: ConvertibleToString;
  [k: string]: unknown | undefined;
}
export interface ExpectationsConfigV1 {
  /**
   * When using filesystem storage, the path to the expectations file
   */
  path?: ConvertibleToString;
  /**
   * should expectations be executed ?
   */
  active?: boolean;
  /**
   * should load / transform fail on expectation error ?
   */
  failOnError?: boolean;
  [k: string]: unknown | undefined;
}
export interface KafkaConfigV1 {
  /**
   * Kafka server connection options (e.g., bootstrap.servers, security.protocol)
   */
  serverOptions?: MapString;
  /**
   * Map of topic name to topic configuration
   */
  topics?: {
    [k: string]: KafkaTopicConfigV1 | undefined;
  };
  /**
   * Offset management mode: 'STREAM' for Spark streaming checkpoints or 'FILE' for file-based offset tracking
   */
  cometOffsetsMode?: ConvertibleToString;
  /**
   * Map of custom deserializer class names for specific data formats (e.g., Avro, Protobuf)
   */
  customDeserializers?: MapString;
  [k: string]: unknown | undefined;
}
export interface KafkaTopicConfigV1 {
  /**
   * Kafka topic name to consume from or produce to
   */
  topicName?: ConvertibleToString;
  /**
   * Maximum number of records to read from the topic in a single batch. Default is unlimited
   */
  maxRead?: number;
  /**
   * List of fields to extract from Kafka messages
   */
  fields?: ConvertibleToString[];
  /**
   * Number of partitions for the Kafka topic when creating it
   */
  partitions?: number;
  /**
   * Replication factor for the Kafka topic when creating it
   */
  replicationFactor?: number;
  /**
   * Additional options passed when creating the Kafka topic
   */
  createOptions?: MapString;
  /**
   * Kafka consumer/producer configuration options (e.g., security settings, serializers)
   */
  accessOptions?: MapString;
  /**
   * HTTP headers to include when accessing Kafka via HTTP proxy
   */
  headers?: {
    [k: string]: MapString | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface DagRefV1 {
  /**
   * Dag config to use for load tasks. May be redefined at the table level
   */
  load?: ConvertibleToString;
  /**
   * Dag config to use for transform tasks. May be redefined at the task level
   */
  transform?: ConvertibleToString;
  [k: string]: unknown | undefined;
}
export interface HttpV1 {
  /**
   * Network interface to bind the HTTP server to. Default is '0.0.0.0' (all interfaces)
   */
  interface?: ConvertibleToString;
  /**
   * Port number for the HTTP server. Default is 8080
   */
  port?: number;
  [k: string]: unknown | undefined;
}
