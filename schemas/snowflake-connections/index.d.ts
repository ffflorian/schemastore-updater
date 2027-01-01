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

export interface SnowflakeConnections {
  /**
   * The default connection to use
   */
  default?: SnowflakeConnectionConfiguration;
  [k: string]: SnowflakeConnectionConfiguration | undefined;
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
