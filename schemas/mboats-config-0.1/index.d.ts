/* eslint-disable */

export interface Properties {
  mboats: MBOATSProperties;
  app: ApplicationProperties;
  [k: string]: unknown | undefined;
}
export interface MBOATSProperties {
  /**
   * @default 60
   */
  pageLoadTimeout?: number;
  /**
   * @default 8
   */
  elementFindTimeout?: number;
  /**
   * @default false
   */
  soundfx?: boolean;
  /**
   * @default false
   */
  headless?: boolean;
  /**
   * @default 1
   */
  invocationCount?: number;
  /**
   * @default "local"
   */
  mode?: 'local' | 'remote';
  /**
   * @default "feature"
   */
  runnerParallelism?: 'feature' | 'scenario';
  /**
   * @default 1
   */
  threadCount?: number;
  /**
   * @default "chrome"
   */
  clients?: 'chrome' | 'firefox' | 'edge';
  /**
   * @default "stacked"
   */
  clientParallelism?: 'stacked' | 'interleaved';
  video?: Video;
  networkLogs?: NetworkLogs;
  email?: EmailConfiguration;
  mongodb?: MongoDBConfiguration;
  awss3?: AWSS3Configuration;
  awsec2?: AWSEC2Configuration;
  threadbare?: ThreadbareConfiguration;
}
export interface Video {
  enabled: boolean;
  location: string;
  format: string;
  prefix: string;
}
export interface NetworkLogs {
  enabled: boolean;
  request: Request;
  response: Request;
}
export interface Request {
  headers: boolean;
  cookies: boolean;
  body: boolean;
}
export interface EmailConfiguration {
  auth: Auth;
  invitationLinkRegex: string;
  oktaTokenRegex: string;
}
export interface Auth {
  $clientId: string;
  $clientSecret: string;
  $refreshToken: string;
  $refreshUrl: string;
}
export interface MongoDBConfiguration {
  enabled: boolean;
  username: string;
  password: string;
  connectionString: string;
  database: string;
  collection: Collection;
}
export interface Collection {
  report: string;
}
export interface AWSS3Configuration {
  enabled: boolean;
  accessKeyId: string;
  secretAccessKey: string;
  region: string;
  bucket: string;
  identityPoolId: string;
}
export interface AWSEC2Configuration {
  publicName: string;
  serverPort: number;
}
export interface ThreadbareConfiguration {
  server: null;
}
export interface ApplicationProperties {
  /**
   * @default "MBOAPPL"
   */
  appId: string;
  /**
   * @default "MBO Application"
   */
  appName: string;
  [k: string]: unknown | undefined;
}
