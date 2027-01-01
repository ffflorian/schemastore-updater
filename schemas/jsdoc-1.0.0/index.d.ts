/* eslint-disable */

/**
 * Determines how input files are parsed
 */
export type SpecifyingSourceType = 'module' | 'script';
/**
 * Only display symbols with the given access levels. By default, JSDoc excludes private symbols.
 */
export type SymbolAccess = AccessLevel | AccessLevel[];
export type AccessLevel = 'all' | 'package' | 'private' | 'protected' | 'public' | 'undefined';
/**
 * Determines how to handle unrecognized tags
 */
export type UnknownTags = boolean | JSDocTag[];
export type JSDocTag = string;
export type Dictionary = 'jsdoc' | 'closure';
/**
 * Controls which tags JSDoc recognizes and how they are interpreted
 */
export type JSDocDictionaries = Dictionary[];

export interface JSONSchemaForJSDocConfigurationFiles {
  /**
   * Configuring plugins
   *
   * Enables plugins for JSDoc
   *
   * @default []
   */
  plugins?: unknown[];
  /**
   * Specifying recursion depth
   *
   * Controls recursion depth for source files and tutorials
   *
   * @default 10
   */
  recurseDepth?: number;
  source?: SpecifyingInputFiles;
  /**
   * @default "module"
   */
  sourceType?: SpecifyingSourceType;
  opts?: IncorporatingCLIOptions;
  tags?: ConfiguringTagsAndTagDictionaries;
  templates?: ConfiguringTemplates;
  [k: string]: unknown | undefined;
}
/**
 * Determines the set of input files
 */
export interface SpecifyingInputFiles {
  /**
   * Input files paths
   *
   * An array of paths to input files
   */
  include?: unknown[];
  /**
   * Input files exclusion paths
   *
   * An array of paths to exclude from input
   */
  exclude?: unknown[];
  /**
   * Inclusion RegExp
   *
   * Forces input filenames to match regular expression
   *
   * @default ".+\\.js(doc|x)?$"
   */
  includePattern?: string;
  /**
   * Exclusion RegExp
   *
   * Forces input filenames to match regular expression
   *
   * @default "(^|\\/|\\\\)_"
   */
  excludePattern?: string;
}
/**
 * Determines flags that `jsdoc` command will be invoked with
 */
export interface IncorporatingCLIOptions {
  access?: SymbolAccess;
  /**
   * Log debug info
   *
   * Log information that can help debug issues in JSDoc itself
   */
  debug?: boolean;
  /**
   * Output folder
   *
   * The path to the output folder for the generated documentation
   *
   * @default "./out/"
   */
  destination?: string;
  /**
   * Input files encoding
   *
   * Assume this encoding when reading all source files
   *
   * @default "utf8"
   */
  encoding?: string;
  /**
   * The `package.json` file that contains the project name, version, and other details
   */
  package?: string;
  /**
   * Treat errors as fatal errors, and treat warnings as errors
   *
   * @default false
   */
  pedantic?: boolean;
  /**
   * Include private symbols
   *
   * Include symbols marked with the @private tag in the generated documentation
   *
   * @default false
   */
  private?: boolean;
  /**
   * README.md
   *
   * The README.md file to include in the generated documentation
   */
  readme?: string;
  /**
   * Recurse to subdirectories
   *
   * Recurses to subdirectories when searching input files
   *
   * @default false
   */
  recurse?: boolean;
  /**
   * Output template
   *
   * The path to the template to use for generating output
   *
   * @default "templates/default"
   */
  template?: string;
  /**
   * Run tests
   *
   * Run JSDoc's test suite, and print the results to the console
   *
   * @default false
   */
  test?: boolean;
  /**
   * Tutorials path
   *
   * Directory in which JSDoc should search for tutorials
   */
  tutorials?: string;
}
/**
 * Controls allowed JSDoc tags and their interpretation
 */
export interface ConfiguringTagsAndTagDictionaries {
  /**
   * @default true
   */
  allowUnknownTags?: UnknownTags;
  /**
   * @default ["jsdoc","closure"]
   */
  dictionaries?: JSDocDictionaries;
}
/**
 * Affects the appearance and content of generated documentation
 */
export interface ConfiguringTemplates {
  /**
   * @link URL
   *
   * Controls @link tag text rendering
   *
   * @default false
   */
  cleverLinks?: boolean;
  default?: {
    /**
     * Showing the current date
     *
     * Controls if current date is displayed in the footer of documentation
     *
     * @default true
     */
    includeDate?: boolean;
    /**
     * Overriding layout file
     *
     * Path to layout file to use for documentation template
     *
     * @default "layout.tmpl"
     */
    layoutFile?: string;
    /**
     * Generating pretty-printed source files
     *
     * Disables pretty-printed source files
     *
     * @default true
     */
    outputSourceFiles?: boolean;
    staticFiles?: CopyingStaticFiles;
    /**
     * Showing longnames
     *
     * Controls if shortened or longhand version of a symbol will be shown in documentation
     *
     * @default false
     */
    useLongnameInNav?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * @link text
   *
   * Controls @link tag text rendering
   *
   * @default false
   */
  monospaceLinks?: boolean;
  [k: string]: unknown | undefined;
}
export interface CopyingStaticFiles {
  /**
   * An array of paths that should not be copied to the output directory
   */
  exclude?: string[];
  /**
   * A regular expression indicating which files to skip
   */
  excludePattern?: string;
  /**
   * An array of paths whose contents should be copied to the output directory
   */
  include?: string[];
  /**
   * A regular expression indicating which files to copy
   */
  includePattern?: string;
}
