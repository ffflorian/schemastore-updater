/* eslint-disable */

export type SchemaForPrettierrc = OptionsDefinition & OverridesDefinition;

export interface OptionsDefinition {
  /**
   * Include parentheses around a sole arrow function parameter.
   *
   * @default "avoid"
   */
  arrowParens?: 'avoid' | 'always';
  /**
   * Print spaces between brackets in object literals.
   *
   * @default true
   */
  bracketSpacing?: boolean;
  /**
   * Insert @format pragma into file's first docblock comment.
   *
   * @default false
   */
  insertPragma?: boolean;
  /**
   * Put the > of a multi-line JSX element at the end of the last line instead of being alone on the next line.
   *
   * @default false
   */
  jsxBracketSameLine?: boolean;
  /**
   * Specify which parser to use.
   *
   * @default "babylon"
   */
  parser?: 'babylon' | 'flow' | 'typescript' | 'postcss' | 'json' | 'graphql' | 'markdown';
  /**
   * Specify the line length that the printer will wrap on.
   *
   * @default 80
   */
  printWidth?: number;
  /**
   * How to wrap prose.
   *
   * @default "preserve"
   */
  proseWrap?: 'always' | 'never' | 'preserve';
  /**
   * Require either '@prettier' or '@format' to be present in the file's first docblock comment in order for it to be formatted.
   *
   * @default false
   */
  requirePragma?: boolean;
  /**
   * Print semicolons at the ends of statements.
   *
   * @default true
   */
  semi?: boolean;
  /**
   * Use single quotes instead of double quotes.
   *
   * @default false
   */
  singleQuote?: boolean;
  /**
   * Specify the number of spaces per indentation-level.
   *
   * @default 2
   */
  tabWidth?: number;
  /**
   * Print trailing commas wherever possible.
   *
   * @default "none"
   */
  trailingComma?: 'none' | 'all' | 'es5';
  /**
   * Indent lines with tabs instead of spaces.
   *
   * @default false
   */
  useTabs?: boolean;
  [k: string]: unknown | undefined;
}
export interface OverridesDefinition {
  /**
   * Provide a list of patterns to override prettier configuration.
   */
  overrides?: {
    /**
     * Include these files in this override.
     */
    files: string | string[];
    /**
     * Exclude these files from this override.
     */
    excludeFiles?: string | string[];
    /**
     * The options to apply for this override.
     */
    options?: OptionsDefinition;
  }[];
  [k: string]: unknown | undefined;
}
