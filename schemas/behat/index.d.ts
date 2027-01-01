/* eslint-disable */

export type SuiteContexts = (
  | string
  | {
      [k: string]: unknown | undefined;
    }
)[];

export interface JSONSchemaForBehatConfigurationFiles {
  default?: Profile;
  imports?: string[];
  [k: string]: Profile | string[] | undefined;
}
export interface Profile {
  autoload?: {
    [k: string]: string | undefined;
  };
  /**
   * @default "pretty"
   */
  formatters?: HowToFormatTestsOutput;
  suites?: TestSuites;
  extensions?: BehatExtensions;
  [k: string]: unknown | undefined;
}
export interface HowToFormatTestsOutput {
  /**
   * Prints the feature as is
   */
  pretty?: boolean;
  /**
   * Prints one character per step
   */
  progress?: boolean;
  /**
   * Outputs the failures in JUnit compatible files.
   */
  junit?: boolean;
}
export interface TestSuites {
  [k: string]: TestSuite | undefined;
}
export interface TestSuite {
  /**
   * Paths to execute
   */
  paths?: string[];
  contexts?: SuiteContexts;
  filters?: SuiteFilters;
  [k: string]: unknown | undefined;
}
export interface SuiteFilters {
  tags?: string;
  role?: string;
  [k: string]: unknown | undefined;
}
export interface BehatExtensions {
  [k: string]:
    | {
        [k: string]: unknown | undefined;
      }
    | undefined;
}
