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
  UsePublicAnalysisMethod?: null | boolean;
  DownloadDependencies?: null | boolean;
  /**
   * Custom DotNet kernel startup parameters
   */
  CustomParameters?: null | string;
  /**
   * Dsl rules
   *
   * Path to the dsl rules directory
   */
  DslRulesRelativePath?: null | string;
  /**
   * Path that the DotNet kernel will use as a dependencies dir
   */
  DependenciesPath?: null | string;
} | null;
export type TypeOfApplication = 'None' | 'Solution';
export type GoScanOptions = {
  DownloadDependencies?: null | boolean;
  UsePublicAnalysisMethod?: null | boolean;
  /**
   * Custom Go kernel startup parameters
   */
  CustomParameters?: null | string;
  /**
   * Dsl rules
   *
   * Path to the dsl rules directory
   */
  DslRulesRelativePath?: null | string;
  /**
   * Path that the Go kernel will use as a vendor path
   */
  DependenciesPath?: null | string;
} | null;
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
  UsePublicAnalysisMethod?: null | boolean;
  DownloadDependencies?: null | boolean;
  /**
   * Path that the Java kernel will use as a classPath
   */
  DependenciesPath?: null | string;
  /**
   * Custom Java kernel startup parameters
   */
  CustomParameters?: null | string;
  /**
   * Dsl rules
   *
   * Path to the dsl rules directory
   */
  DslRulesRelativePath?: null | string;
} | null;
export type JDKVersion = '8' | '11' | '17' | '21' | '25';
export type JavaScriptScanOptions = {
  UsePublicAnalysisMethod?: null | boolean;
  /**
   * Use taint analysis method
   */
  UseTaintAnalysis?: null | boolean;
  /**
   * Use jsa core for analysis
   */
  UseJsaAnalysis?: null | boolean;
  DownloadDependencies?: null | boolean;
  /**
   * Custom JavaScript kernel startup parameters
   */
  CustomParameters?: null | string;
  /**
   * Dsl rules
   *
   * Path to the dsl rules directory
   */
  DslRulesRelativePath?: null | string;
} | null;
export type PhpScanOptions = {
  UsePublicAnalysisMethod?: null | boolean;
  DownloadDependencies?: null | boolean;
  /**
   * Custom Php kernel startup parameters
   */
  CustomParameters?: null | string;
  /**
   * Dsl rules
   *
   * Path to the dsl rules directory
   */
  DslRulesRelativePath?: null | string;
  /**
   * Path that the PHP kernel will use as a dependencies dir
   */
  DependenciesPath?: null | string;
} | null;
export type PmTaintScanOptions = {
  UsePublicAnalysisMethod?: null | boolean;
  /**
   * List of enabled PM group names
   */
  PMGroups?: string[];
  /**
   * Custom PmTaint kernel startup parameters
   */
  CustomParameters?: null | string;
} | null;
export type PythonScanOptions = {
  UsePublicAnalysisMethod?: null | boolean;
  DownloadDependencies?: null | boolean;
  /**
   * Path to venv or path to directory with dependencies if venv was not used to restore them
   */
  DependenciesPath?: null | string;
  /**
   * Custom Python kernel startup parameters
   */
  CustomParameters?: null | string;
  /**
   * Dsl rules
   *
   * Path to the dsl rules directory
   */
  DslRulesRelativePath?: null | string;
} | null;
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
export type RubyScanOptions = {
  UsePublicAnalysisMethod?: null | boolean;
  /**
   * Custom Ruby kernel startup parameters
   */
  CustomParameters?: null | string;
  /**
   * Dsl rules
   *
   * Path to the dsl rules directory
   */
  DslRulesRelativePath?: null | string;
} | null;
export type SCAScanOptions = {
  /**
   * Custom SCA kernel startup parameters
   */
  CustomParameters?: null | string;
  /**
   * Build bependencies graph
   */
  BuildDependenciesGraph?: null | boolean;
} | null;
export type ASINTScanOptions = {
  /**
   * Enable Naira integration for ASINT
   */
  UseNaira?: null | boolean;
} | null;
export type ActiveScanningLanguages = (
  | 'Java'
  | 'CSharp (Windows, Linux)'
  | 'CSharp (Windows)'
  | 'Php'
  | 'JavaScript'
  | 'Python'
  | 'ObjectiveC'
  | 'Swift'
  | 'CAndCPlusPlus'
  | 'Go'
  | 'Kotlin'
  | 'Sql'
  | 'Ruby'
  | 'Solidity'
  | 'Scala'
  | 'OneC'
  | 'Dart'
  | 'Perl'
)[];
export type EnabledModules = (
  | 'Configuration'
  | 'Components'
  | 'BlackBox'
  | 'PatternMatching'
  | 'StaticCodeAnalysis'
  | 'SoftwareCompositionAnalysis'
  | 'SecretDetection'
  | 'MaliciousCodeDetection'
  | 'RaceConditionDetection'
  | 'Asint'
)[];
/**
 * Minimum issue severity for automated AI triage
 */
export type AutomatedAITriageMinimumSeverity = 'None' | 'Potential' | 'Low' | 'Medium' | 'High';

/**
 * Settings for project analysis by the Application Inspector
 */
export interface Aiproj {
  $schema?: string;
  Version?:
    '1.0' | '1.1' | '1.2' | '1.3' | '1.4' | '1.5' | '1.6' | '1.7' | '1.8' | '1.9' | '1.10' | '1.11' | '1.12' | '1.13';
  BlackBoxSettings?: BlackBoxAndAutocheckOptions;
  DotNetSettings?: NETScanOptions;
  GoSettings?: GoScanOptions;
  JavaSettings?: JavaScanOptions;
  JavaScriptSettings?: JavaScriptScanOptions;
  PhpSettings?: PhpScanOptions;
  PmTaintSettings?: PmTaintScanOptions;
  PythonSettings?: PythonScanOptions;
  MailingProjectSettings?: MailSettings;
  RubySettings?: RubyScanOptions;
  ScaSettings?: SCAScanOptions;
  AsintSettings?: ASINTScanOptions;
  ProgrammingLanguages: ActiveScanningLanguages;
  ProjectName: string;
  BranchName?: string | null;
  ScanModules: EnabledModules;
  /**
   * Exclude from scanning the files from the .gitignore file
   */
  SkipGitIgnoreFiles?: boolean;
  /**
   * Apply all PM rules
   */
  ApplyAllPMRules?: boolean;
  /**
   * Check for compliance with the security policy
   */
  UseSecurityPolicies?: boolean;
  /**
   * Enable automated AI triage for project findings
   */
  AutomatedAiTriage?: boolean;
  AutomatedAiTriageMinSeverity?: AutomatedAITriageMinimumSeverity;
  /**
   * Search for weaknesses
   *
   * Enables code weakness detection
   */
  UseWeaknessDetection?: boolean;
}
