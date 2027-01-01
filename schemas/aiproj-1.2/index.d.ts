/* eslint-disable */

export type BlackBoxAndAutocheckOptions = {
  AdditionalHttpHeaders?: AdditionalHTTPHeaders;
  WhiteListedAddresses?: WhitelistedAddresses;
  BlackListedAddresses?: BlacklistedAddresses;
  Authentication?: AuthenticationOptions;
  Level?: SearchMode;
  ProxySettings?: ProxySettings;
  /**
   * Run autocheck
   *
   * Autocheck vulnerabilities after scanning
   */
  RunAutocheckAfterScan?: boolean;
  ScanScope?: ScanScope;
  /**
   * Website address
   */
  Site?: string;
  /**
   * Check ssl connection
   */
  SslCheck?: boolean;
} | null;
/**
 * Dictionary of additional HTTP headers
 */
export type AdditionalHTTPHeaders =
  | {
      /**
       * Header
       */
      Key?: string;
      Value?: string;
      [k: string]: unknown | undefined;
    }[]
  | null;
/**
 * Addresses, that was added in white list
 */
export type WhitelistedAddresses =
  | {
      /**
       * Address value
       */
      Address?: string;
      Format?: AddressFormat;
      [k: string]: unknown | undefined;
    }[]
  | null;
/**
 * Type of address
 */
export type AddressFormat = 'Wildcard' | 'ExactMatch' | 'RegExp';
/**
 * Addresses, that was added in black list
 */
export type BlacklistedAddresses =
  | {
      /**
       * Address value
       */
      Address?: string;
      Format?: AddressFormat;
      [k: string]: unknown | undefined;
    }[]
  | null;
export type AuthenticationOptions =
  | ((
      | {
          Type: 'RawCookie';
          Cookie: {
            [k: string]: unknown | undefined;
          };
        }
      | {
          Type: 'Form';
          Form: {
            [k: string]: unknown | undefined;
          };
        }
      | {
          Type: 'Http';
          Http: {
            [k: string]: unknown | undefined;
          };
        }
      | {
          Type: 'None';
        }
    ) & {
      Cookie?: CookieOptions;
      Form?: Form;
      Http?: Http;
      Type?: TypeOfAuthentication;
    })
  | null;
/**
 * Cookie authentication options
 */
export type CookieOptions = {
  Cookie: string;
  /**
   * Verification address
   */
  ValidationAddress: string;
  /**
   * String to search for
   */
  ValidationTemplate: string;
} | null;
/**
 * Form-based authentication options
 */
export type Form =
  | ((
      | {
          FormDetection: 'Auto';
          FormAddress: string;
          FormXPath?: null | string;
          Login: string;
          LoginKey?: null | string;
          Password: string;
          PasswordKey?: null | string;
          ValidationTemplate: string;
        }
      | {
          FormDetection: 'Manual';
          FormAddress: string;
          FormXPath: string;
          Login: string;
          LoginKey: string;
          Password: string;
          PasswordKey: string;
          ValidationTemplate: string;
        }
    ) & {
      FormDetection?: Detection;
      /**
       * Sign-in form URL
       */
      FormAddress?: unknown;
      /**
       * Sign-in form XPath
       */
      FormXPath?: unknown;
      /**
       * User
       */
      Login?: unknown;
      /**
       * User identifier
       */
      LoginKey?: unknown;
      Password?: unknown;
      /**
       * Password identifier
       */
      PasswordKey?: unknown;
      /**
       * String to search for
       */
      ValidationTemplate?: unknown;
    })
  | null;
/**
 * Type of form authentication detection
 */
export type Detection = 'Auto' | 'Manual';
/**
 * HTTP Basic authentication options
 */
export type Http = {
  /**
   * User
   */
  Login: string;
  Password: string;
  ValidationAddress: string;
} | null;
export type TypeOfAuthentication = 'Form' | 'Http' | 'RawCookie' | 'None';
export type SearchMode = 'None' | 'Fast' | 'Full' | 'Normal';
/**
 * Proxy server settings
 */
export type ProxySettings = {
  Enabled?: boolean;
  /**
   * Address
   */
  Host?: null | string;
  /**
   * User
   */
  Login?: null | string;
  Password?: null | string;
  Port?: number;
  Type?: TypeOfProxy;
} | null;
export type TypeOfProxy = 'Http' | 'Socks4' | 'Socks5';
export type ScanScope = 'Domain' | 'Folder' | 'Path';
export type NETScanOptions = {
  ProjectType?: TypeOfApplication;
  /**
   * Path to a solution or project
   */
  SolutionFile?: null | string;
} | null;
export type TypeOfApplication = 'None' | 'Solution' | 'WebSite';
export type JavaScanOptions = {
  /**
   * JVM start options
   */
  Parameters?: null | string;
  /**
   * Unpack custom JAR files
   */
  UnpackUserPackages?: boolean;
  /**
   * Prefixes of custom packages
   */
  UserPackagePrefixes?: null | string;
  Version?: JDKVersion;
} | null;
export type JDKVersion = '8' | '11' | '17';
/**
 * Report mailing options
 */
export type MailSettings =
  | ((
      | {
          Enabled: true;
          MailProfileName: string;
          EmailRecipients:
            | [unknown]
            | [unknown, unknown]
            | [unknown, unknown, unknown]
            | [unknown, unknown, unknown, unknown]
            | [unknown, unknown, unknown, unknown, unknown]
            | [unknown, unknown, unknown, unknown, unknown, unknown]
            | [unknown, unknown, unknown, unknown, unknown, unknown, unknown]
            | [unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown]
            | [unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown]
            | [unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown];
        }
      | {
          Enabled: false;
          MailProfileName?: null | string;
          EmailRecipients?:
            | []
            | [unknown]
            | [unknown, unknown]
            | [unknown, unknown, unknown]
            | [unknown, unknown, unknown, unknown]
            | [unknown, unknown, unknown, unknown, unknown]
            | [unknown, unknown, unknown, unknown, unknown, unknown]
            | [unknown, unknown, unknown, unknown, unknown, unknown, unknown]
            | [unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown]
            | [unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown]
            | [unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown];
        }
    ) & {
      /**
       * Send a report by email after scanning
       */
      Enabled?: boolean;
      /**
       * Email profile name
       */
      MailProfileName?: null | string;
      /**
       * List of recipients
       */
      EmailRecipients?: string[];
    })
  | null;
export type ActiveScanningLanguage =
  | 'Java'
  | 'CSharp'
  | 'VB'
  | 'Php'
  | 'JavaScript'
  | 'Python'
  | 'ObjectiveC'
  | 'Swift'
  | 'CAndCPlusPlus'
  | 'Go'
  | 'Kotlin'
  | 'Sql';
export type EnabledModules = (
  'Configuration' | 'Components' | 'BlackBox' | 'DataFlowAnalysis' | 'PatternMatching' | 'VulnerableSourceCode'
)[];

/**
 * Settings for project analysis by the Application Inspector
 */
export interface Aiproj {
  $schema?: string;
  Version?: '1.0' | '1.1' | '1.2';
  BlackBoxSettings?: BlackBoxAndAutocheckOptions;
  /**
   * Custom kernel startup parameters
   */
  CustomParameters?: null | string;
  DotNetSettings?: NETScanOptions;
  JavaSettings?: JavaScanOptions;
  MailingProjectSettings?: MailSettings;
  ProgrammingLanguage: ActiveScanningLanguage;
  ProjectName: string;
  ScanModules: EnabledModules;
  /**
   * Exclude from scanning the files from the .gitignore file
   */
  SkipGitIgnoreFiles?: boolean;
  /**
   * Search from available public and protected methods
   */
  UsePublicAnalysisMethod?: boolean;
  /**
   * Enable SAST Analysis rules
   */
  UseSastRules?: boolean;
  /**
   * Enable custom PM rules
   */
  UseCustomPmRules?: boolean;
  /**
   * Check for compliance with the security policy
   */
  UseSecurityPolicies?: boolean;
  DownloadDependencies?: null | boolean;
}
