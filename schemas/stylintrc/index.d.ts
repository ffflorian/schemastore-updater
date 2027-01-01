/* eslint-disable */

/**
 * Expect the @block keyword when defining block variables.
 */
export type BlockKeywordPreference = 'never' | 'always' | false;
/**
 * Expect {} when declaring a selector.
 */
export type BracketsPreference = 'never' | 'always' | false;
/**
 * Expect : when declaring a property.
 */
export type ColonPreference = 'never' | 'always' | false;
/**
 * Enforce variables when defining hex values
 */
export type ColorsPreference = 'always' | false;
/**
 * Enforce or disallow spaces after commas.
 */
export type CommaSpacePreference = 'never' | 'always' | false;
/**
 * Enforce or disallow spaces after line comments ('// comment' vs '//comment').
 */
export type CommentSpacePreference = 'never' | 'always' | false;
/**
 * By default Stylint ignores @css blocks. If set to true however, it will throw a warning if @css is used.
 */
export type CssLiteralPreference = 'never' | false;
/**
 * Check for places where properties can be written more efficiently. (Example: prefer margin 0 over margin 0 0)
 */
export type PropertyEfficiencyPreference = 'never' | 'always' | false;
/**
 * Pass in either @extend or @extends to enforce one, or false to enforce neither.
 */
export type ExtendSPreference = '@extend' | '@extends' | false;
/**
 * Enforce or disallow unnecessary leading zeroes on decimal points.
 */
export type LeadingZeroPreference = 'never' | 'always' | false;
/**
 * Enforce a particular naming convention when declaring classes, ids, and variables. Throws a warning if you don't follow the convention.
 */
export type NamingConvention = 'lowercase-dash' | 'lowercase_underscore' | 'camelCase' | 'BEM' | false;
/**
 * If 'always' check for places where none used instead of 0. If 'never' check for places where 0 could be used instead of none.
 */
export type NonePreference = 'never' | 'always' | false;
/**
 * Enforce or disallow use of extra spaces inside parens.
 */
export type ParenSpacePreference = 'never' | 'always' | false;
/**
 * Enforce extending placeholder vars when using @extend(s) (prefer @extends $placeholder over $extends .some-class)
 */
export type PlaceholdersPreference = 'never' | 'always' | false;
/**
 * Enforce use of $ when defining a variable. In Stylus using a $ when defining a variable is optional, but is a good idea if you want to prevent ambiguity. Not including the $ sets up situations where you wonder: 'Is this a variable or a value?' For instance: padding $default is easier to understand than padding default.
 */
export type PrefixVarsWithDollarPreference = 'never' | 'always' | false;
/**
 * Enforce consistent quotation style.
 */
export type QuoteStylePreference = 'single' | 'double' | false;
/**
 * Enforce or disallow semicolons
 */
export type SemicolonPreference = 'never' | 'always' | false;
/**
 * Enforce putting properties on new lines.
 */
export type OneLinersPreference = 'never' | 'always' | false;
/**
 * An explanation about the purpose of this instance.
 */
export type TrailingWhitespacePreference = 'never' | false;
/**
 * Looks for instances of the inefficient * selector. Lots of resets use this, for good reason (resetting box model), but past that you really don't need this selector, and you should avoid it if possible.
 */
export type UniversalPreference = 'never' | false;
/**
 * Looks for instances of 0px. You don't need the px. Checks all units, not just px.
 */
export type ZeroUnitsPreference = 'never' | false;

export interface JSONSchemaForStylintConfigurationFiles {
  blocks?: BlockKeywordPreference;
  brackets?: BracketsPreference;
  colons?: ColonPreference;
  colors?: ColorsPreference;
  commaSpace?: CommaSpacePreference;
  commentSpace?: CommentSpacePreference;
  cssLiteral?: CssLiteralPreference;
  /**
   * Custom Properties array.
   *
   * In Stylus you have the option of using mixins transparently, like css properties. Because of how Stylus' syntax works, this rule also allows you to add adhoc support for custom properties as needed by just added the name of the property to this array.
   */
  customProperties?: unknown[];
  /**
   * Max selector depth preference
   *
   * Sets the max selector depth. If set to 4, max selector depth will be 4 indents. Pseudo selectors like &:first-child or &:hover won't count towards the limit. Set to false if you don't want to check for this
   */
  depthLimit?: boolean | number;
  /**
   * Duplicates preference
   *
   * Checks if selector or property duplicated unnecessarily.
   *
   * @default true
   */
  duplicates?: boolean;
  efficient?: PropertyEfficiencyPreference;
  /**
   * Exclude files preference
   *
   * Exclude certain file patterns from linting. (Example: ['vendor/** /*', 'node_modules/** /*'])
   */
  exclude?: unknown[];
  extendPref?: ExtendSPreference;
  /**
   * Global Duplicate rules preference
   *
   * Works in conjunction with duplicates. Does nothing on its own. If false, duplicates will check for dupes within individual files only. If true, duplicates will check for dupes across all files.
   *
   * @default false
   */
  globalDupe?: boolean;
  /**
   * GroupOutputByFile schema.
   *
   * Stylint's default setting groups errors and warnings by file when outputting. You can disable this if you want.
   *
   * @default true
   */
  groupOutputByFile?: boolean;
  /**
   * IndentPref preference.
   *
   * Number of spaces to indent.
   */
  indentPref?: boolean | number;
  leadingZero?: LeadingZeroPreference;
  /**
   * Max number of errors preference
   *
   * Set 'max' number of Errors.
   */
  maxErrors?: boolean | number;
  /**
   * Max number of warnings preference
   *
   * Set 'max' number of Warnings.
   */
  maxWarnings?: boolean | number;
  /**
   * Allow mixed hard & soft tabs
   *
   * Returns true if mixed spaces and tabs are found. If a number is passed to indentPref, it assumes soft tabs (ie, spaces), and if false is passed to indentPref it assumes hard tabs. If soft tabs, outputs warning/error if hard tabs used. If hard tabs, outputs warning/error if unnecessary extra spaces found.
   *
   * @default false
   */
  mixed?: boolean;
  /**
   * In Stylus you have the option of using mixins transparently, like css properties. Because of how Stylus' syntax works, this rule also allows you to add adhoc support for custom mixins as needed by just added the name of the mixin to this array.
   */
  mixins?: unknown[];
  namingConvention?: NamingConvention;
  /**
   * NamingConventionStrict schema.
   *
   * By default, namingConvention only looks at variable names. If namingConventionStrict is set to true, namingConvention will also look at class and id names. If you have a lot of 3rd party css you can't change you might want to leave this off.
   *
   * @default false
   */
  namingConventionStrict?: boolean;
  none?: NonePreference;
  /**
   * NoImportant preference.
   *
   * If true, show warning when !important is found.
   *
   * @default true
   */
  noImportant?: boolean;
  parenSpace?: ParenSpacePreference;
  placeholders?: PlaceholdersPreference;
  prefixVarsWithDollar?: PrefixVarsWithDollarPreference;
  quotePref?: QuoteStylePreference;
  reporterOptions?: ReporterOptionsSchema;
  semicolons?: SemicolonPreference;
  /**
   * Property sorting order preference
   *
   * Enforce a particular sort order when declaring properties. Throws a warning if you don't follow the order.
   */
  sortOrder?: boolean | string | unknown[];
  stackedProperties?: OneLinersPreference;
  trailingWhitespace?: TrailingWhitespacePreference;
  universal?: UniversalPreference;
  /**
   * Valid preference
   *
   * Check that a property is valid CSS or HTML.
   *
   * @default true
   */
  valid?: boolean;
  zeroUnits?: ZeroUnitsPreference;
  /**
   * ZIndexNormalize preference
   *
   * Enforce some (very) basic z-index sanity. Any number passed in will be used as the base for your z-index values. Throws an error if your value is not normalized.
   */
  zIndexNormalize?: boolean | number;
  [k: string]: unknown | undefined;
}
/**
 * Customize reporter output.
 */
export interface ReporterOptionsSchema {
  /**
   * Columns schema.
   *
   * Items: 3 schema.
   */
  columns?: string[];
  /**
   * ColumnSplitter schema.
   */
  columnSplitter?: boolean | string;
  /**
   * ShowHeaders schema.
   *
   * @default false
   */
  showHeaders?: boolean;
  /**
   * Truncate schema.
   *
   * @default true
   */
  truncate?: boolean;
  [k: string]: unknown | undefined;
}
