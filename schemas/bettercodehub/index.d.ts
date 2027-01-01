/* eslint-disable */

export type SupportedProgrammingLanguage =
  | 'csharp'
  | 'cpp'
  | 'go'
  | 'groovy'
  | 'java'
  | 'javascript'
  | 'objectivec'
  | 'perl'
  | 'php'
  | 'python'
  | 'ruby'
  | 'scala'
  | 'script'
  | 'solidity'
  | 'swift'
  | 'typescript'
  | 'kotlin';
/**
 * Items: Pattern
 *
 * A regular expression for the path(s) to exclude.
 */
export type Exclude = string[];
export type Languages = (
  | SupportedProgrammingLanguage
  | {
      name?: SupportedProgrammingLanguage;
      production?: FileFilter;
      test?: FileFilter;
    }
)[];

/**
 * Configuration file for Better Code Hub to override the default configuration.
 */
export interface BetterCodeHub {
  /**
   * @default 1
   */
  component_depth?: number;
  languages?: Languages;
  exclude?: Exclude;
}
export interface FileFilter {
  /**
   * Items: Pattern
   *
   * A regular expression for the path(s) to include.
   */
  include?: string[];
  exclude?: Exclude;
}
