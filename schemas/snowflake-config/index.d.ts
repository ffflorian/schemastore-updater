/* eslint-disable */

/**
 * The name of the Snowflake authenticator to use, case-insensitive, or the URL endpoint of an Okta account for native Okta authentication
 * https://docs.snowflake.com/en/developer-guide/python-connector/python-connector-api#connect
 */
export type Authenticator =
  | 'externalbrowser'
  | 'id_token'
  | 'no_auth'
  | 'oauth'
  | 'oauth_client_credentials'
  | 'oauth_authorization_code'
  | 'okta'
  | 'programmatic_access_token'
  | 'snowflake_jwt'
  | 'snowflake'
  | 'tokenaccessor'
  | 'username_password_mfa'
  | 'workload_identity'
  | 'EXTERNALBROWSER'
  | 'ID_TOKEN'
  | 'NO_AUTH'
  | 'OAUTH'
  | 'OAUTH_CLIENT_CREDENTIALS'
  | 'OAUTH_AUTHORIZATION_CODE'
  | 'OKTA'
  | 'PROGRAMMATIC_ACCESS_TOKEN'
  | 'SNOWFLAKE_JWT'
  | 'SNOWFLAKE'
  | 'TOKENACCESSOR'
  | 'USERNAME_PASSWORD_MFA'
  | 'WORKLOAD_IDENTITY'
  | (string & {});
/**
 * The workload identity provider to use for WIF authentication
 */
export type WorkloadIdentityProvider = 'azure' | 'aws' | 'gcp' | 'oidc';
/**
 * The level of logs to output
 */
export type Level = 'debug' | 'info' | 'warning' | 'error';
/**
 * The default output format for command results, case-insensitive
 * https://docs.snowflake.com/en/developer-guide/snowflake-cli/connecting/configure-cli#set-a-default-output-format
 */
export type OutputFormat =
  'TABLE' | 'JSON' | 'JSON_EXT' | 'CSV' | 'PLAIN' | 'table' | 'json' | 'json_ext' | 'csv' | 'plain';

/**
 * Configuration for Snowflake
 */
export interface SnowflakeConfig {
  /**
   * Default Connection
   *
   * The default connection to use
   */
  default_connection_name?: string;
  connections?: {
    [k: string]: SnowflakeConnectionConfiguration | undefined;
  };
  cli?: {
    logs?: Logs;
    features?: Features;
    encoding?: Encoding;
    /**
     * Whether to automatically upgrade a standalone install of Snowflake CLI within the same major version
     * https://docs.snowflake.com/en/developer-guide/snowflake-cli/connecting/configure-cli#enable-automatic-upgrades
     *
     * @default false
     */
    auto_upgrade?: boolean;
    /**
     * Whether automatic upgrades may install the next major version
     * https://docs.snowflake.com/en/developer-guide/snowflake-cli/connecting/configure-cli#enable-automatic-upgrades
     *
     * @default false
     */
    auto_upgrade_allow_major?: boolean;
    /**
     * @default "TABLE"
     */
    output_format?: OutputFormat;
    /**
     * Whether to suppress notifications about newer Snowflake CLI versions
     * https://docs.snowflake.com/en/developer-guide/snowflake-cli/connecting/configure-cli#suppress-version-update-notifications
     *
     * @default false
     */
    ignore_new_version_warning?: boolean;
    /**
     * Whether Snowflake CLI runs in an air-gapped environment, which disables automatic upgrades
     * https://docs.snowflake.com/en/developer-guide/snowflake-cli/connecting/configure-cli#enable-automatic-upgrades
     *
     * @default false
     */
    air_gapped?: boolean;
  };
}
/**
 * Configuration settings for connecting to a Snowflake database instance
 */
export interface SnowflakeConnectionConfiguration {
  /**
   * Account Identifier
   *
   * The Snowflake account identifier
   */
  account?: string;
  /**
   * Username
   *
   * The username to authenticate with Snowflake
   */
  user?: string;
  /**
   * The password for authentication with Snowflake
   */
  password?: string;
  /**
   * The name of the Snowflake warehouse to use for queries
   */
  warehouse?: string;
  /**
   * The name of the Snowflake database to connect to
   */
  database?: string;
  /**
   * The name of the database schema to use
   */
  schema?: string;
  /**
   * The name of the Snowflake role to use
   */
  role?: string;
  /**
   * @default "snowflake"
   */
  authenticator?: Authenticator;
  /**
   * Private Key File for JWT Authentication
   *
   * The path to the private key file for the Snowflake JWT Authentication
   */
  private_key_file?: string;
  /**
   * Private Key File Password for JWT Authentication
   *
   * The password for the private key file for the Snowflake JWT Authentication
   */
  private_key_file_pwd?: string;
  /**
   * Private Key Path for Key Pair Authentication
   *
   * The path to the private key file for the Snowflake Key Pair Authentication
   */
  private_key_path?: string;
  /**
   * Private Key Passphrase for Key Pair Authentication
   *
   * The passphrase for the private key file for the Snowflake Key Pair Authentication
   */
  private_key_passphrase?: string;
  /**
   * Token File Path for OAuth
   *
   * The path to the token file for the Snowflake OAuth Authentication
   */
  token_file_path?: string;
  workload_identity_provider?: WorkloadIdentityProvider;
  /**
   * e resource to use for WIF authentication on Azure environment
   */
  workload_identity_entra_resource?: string;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for logging
 */
export interface Logs {
  /**
   * Whether to save logs to a file
   *
   * @default true
   */
  save_logs?: boolean;
  /**
   * @default "info"
   */
  level?: Level;
  /**
   * specifies the absolute path to save the log files. The format of the path varies based on your operating system. If not specified, the command creates a logs directory in the default config.toml file location.
   */
  path?: string;
}
/**
 * Configuration for features
 */
export interface Features {
  /**
   * When this access is enabled, specified users can access Snowflake CLI but not the other Snowflake drivers.
   *
   * @default false
   */
  enable_separate_authentication_policy_id?: boolean;
}
/**
 * Configuration for the encodings used by Snowflake CLI
 * https://docs.snowflake.com/en/developer-guide/snowflake-cli/connecting/configure-cli#configure-encoding
 */
export interface Encoding {
  /**
   * File I/O Encoding
   *
   * The encoding used to read and write project files such as SQL scripts and snowflake.yml
   */
  file_io?: string;
  /**
   * Subprocess Encoding
   *
   * The encoding used to decode output of external processes such as pip or docker
   */
  subprocess?: string;
  /**
   * Standard Output Encoding
   *
   * The encoding used for standard output
   */
  stdout?: string;
  [k: string]: unknown | undefined;
}
