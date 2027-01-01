/* eslint-disable */

export type ExtendsEntry = string | JSONSchemaForTheStylelintConfigurationFiles;
export type SimpleArrayStringRule = string[];
/**
 * Files that provide additional information (like animations, custom properties and custom media queries) to rules that check for unknown things.
 * https://stylelint.io/user-guide/configure#referencefiles
 */
export type ReferenceFiles = ReferenceFilesEntry | ReferenceFilesEntry[];
export type ReferenceFilesEntry =
  | string
  | {
      /**
       * A glob or array of globs that specify which files to parse
       */
      files: SimpleStringOrArrayStringRule;
      /**
       * A custom syntax to parse non-CSS reference files with
       */
      customSyntax?: string;
      /**
       * A PostCSS plugin to bundle CSS reference files with, e.g. postcss-import
       */
      loader?: string;
      [k: string]: unknown | undefined;
    };
export type SimpleStringOrArrayStringRule = string | SimpleArrayStringRule;
export type Directionality = 'top-to-bottom' | 'bottom-to-top' | 'left-to-right' | 'right-to-left';
export type AllRules = AtRule &
  Block &
  Color &
  Comment &
  CustomMedia &
  CustomProperty &
  Declaration &
  DeclarationBlock &
  Font &
  Function &
  GeneralSheet &
  KeyframeDeclaration &
  Length &
  Lightness &
  MediaFeature &
  MediaQuery &
  MediaQueryList &
  Number &
  Property &
  RootRule &
  Rule &
  Selector &
  SelectorList &
  ShorthandProperty &
  String &
  StylelintDisableComment &
  Time &
  Unit &
  Value &
  ValueList;
export type StringListRule = null | string | (string | SimpleArrayStringRule | CoreRule)[];
export type ArrayStringRule =
  | null
  | string
  | [
      [] | {[k: string]: never} | SimpleArrayStringRule | CoreRule,
      ...([] | {[k: string]: never} | SimpleArrayStringRule | CoreRule)[]
    ];
export type BooleanRule = null | boolean | [boolean | CoreRule, boolean | CoreRule];
export type LowerUpperRule =
  | null
  | 'lower'
  | 'upper'
  | []
  | ['lower' | 'upper' | {[k: string]: never} | CoreRule, 'lower' | 'upper' | {[k: string]: never} | CoreRule];
export type AlwaysMultiLineRule =
  | null
  | 'always'
  | 'always-multi-line'
  | []
  | [
      'always' | 'always-multi-line' | {[k: string]: never} | CoreRule,
      'always' | 'always-multi-line' | {[k: string]: never} | CoreRule
    ];
export type ObjectRule =
  | null
  | {
      [k: string]: SimpleStringOrArrayStringRule | undefined;
    }
  | [
      {
        [k: string]: SimpleStringOrArrayStringRule | undefined;
      },
      CoreRule
    ];
export type NewlineSpaceWithIgnoreRule =
  | null
  | 'always'
  | 'never'
  | 'always-single-line'
  | 'never-single-line'
  | 'always-multi-line'
  | 'never-multi-line'
  | []
  | [
      (
        | 'always'
        | 'always-single-line'
        | 'never-single-line'
        | 'always-multi-line'
        | 'never-multi-line'
        | {[k: string]: never}
        | (CoreRule & {
            ignoreAtRules?: SimpleStringOrArrayStringRule;
            [k: string]: unknown | undefined;
          })
      ),
      (
        | 'always'
        | 'always-single-line'
        | 'never-single-line'
        | 'always-multi-line'
        | 'never-multi-line'
        | {[k: string]: never}
        | (CoreRule & {
            ignoreAtRules?: SimpleStringOrArrayStringRule;
            [k: string]: unknown | undefined;
          })
      )
    ];
export type NewlineRule =
  | null
  | 'always'
  | 'always-multi-line'
  | 'never-multi-line'
  | []
  | [
      'always' | 'always-multi-line' | 'never-multi-line' | {[k: string]: never} | CoreRule,
      'always' | 'always-multi-line' | 'never-multi-line' | {[k: string]: never} | CoreRule
    ];
export type NewlineSpaceRule =
  | null
  | 'always'
  | 'never'
  | 'always-single-line'
  | 'never-single-line'
  | 'always-multi-line'
  | 'never-multi-line'
  | []
  | [
      (
        | 'always'
        | 'never'
        | 'always-single-line'
        | 'never-single-line'
        | 'always-multi-line'
        | 'never-multi-line'
        | {[k: string]: never}
        | CoreRule
      ),
      (
        | 'always'
        | 'never'
        | 'always-single-line'
        | 'never-single-line'
        | 'always-multi-line'
        | 'never-multi-line'
        | {[k: string]: never}
        | CoreRule
      )
    ];
export type StringRule = null | string | [string | CoreRule, string | CoreRule];
export type AlwaysNeverRule =
  | null
  | 'always'
  | 'never'
  | []
  | ['always' | 'never' | {[k: string]: never} | CoreRule, 'always' | 'never' | {[k: string]: never} | CoreRule];
export type NumberMapRule =
  | null
  | {
      [k: string]: number | undefined;
    }
  | [
      {
        [k: string]: number | undefined;
      },
      CoreRule
    ];
export type SpaceRule =
  | null
  | 'always'
  | 'never'
  | 'always-single-line'
  | 'never-single-line'
  | []
  | [
      'always' | 'never' | 'always-single-line' | 'never-single-line' | {[k: string]: never} | CoreRule,
      'always' | 'never' | 'always-single-line' | 'never-single-line' | {[k: string]: never} | CoreRule
    ];
export type IntegerRule = null | number | [number, CoreRule];
export type SingleDoubleRule =
  | null
  | 'single'
  | 'double'
  | []
  | ['single' | 'double' | {[k: string]: never} | CoreRule, 'single' | 'double' | {[k: string]: never} | CoreRule];
export type UnitRule =
  | null
  | 'em'
  | 'ex'
  | 'px'
  | '%'
  | 'rem'
  | 'vw'
  | 'vh'
  | 'vm'
  | 'vmin'
  | 'vmax'
  | 'ch'
  | 'in'
  | 'cm'
  | 'mm'
  | 'q'
  | 'pt'
  | 'pc'
  | 'deg'
  | 'grad'
  | 'rad'
  | 'turn'
  | 'ms'
  | 's'
  | 'Hz'
  | 'kHz'
  | 'dpi'
  | 'dpcm'
  | 'dppx'
  | 'fr'
  | []
  | [
      (
        | 'em'
        | 'ex'
        | 'px'
        | '%'
        | 'rem'
        | 'vw'
        | 'vh'
        | 'vm'
        | 'vmin'
        | 'vmax'
        | 'ch'
        | 'in'
        | 'cm'
        | 'mm'
        | 'q'
        | 'pt'
        | 'pc'
        | 'deg'
        | 'grad'
        | 'rad'
        | 'turn'
        | 'ms'
        | 's'
        | 'Hz'
        | 'kHz'
        | 'dpi'
        | 'dpcm'
        | 'dppx'
        | 'fr'
        | []
        | {[k: string]: never}
        | [
            (
              | 'em'
              | 'ex'
              | 'px'
              | '%'
              | 'rem'
              | 'vw'
              | 'vh'
              | 'vm'
              | 'vmin'
              | 'vmax'
              | 'ch'
              | 'in'
              | 'cm'
              | 'mm'
              | 'q'
              | 'pt'
              | 'pc'
              | 'deg'
              | 'grad'
              | 'rad'
              | 'turn'
              | 'ms'
              | 's'
              | 'Hz'
              | 'kHz'
              | 'dpi'
              | 'dpcm'
              | 'dppx'
              | 'fr'
            ),
            ...(
              | 'em'
              | 'ex'
              | 'px'
              | '%'
              | 'rem'
              | 'vw'
              | 'vh'
              | 'vm'
              | 'vmin'
              | 'vmax'
              | 'ch'
              | 'in'
              | 'cm'
              | 'mm'
              | 'q'
              | 'pt'
              | 'pc'
              | 'deg'
              | 'grad'
              | 'rad'
              | 'turn'
              | 'ms'
              | 's'
              | 'Hz'
              | 'kHz'
              | 'dpi'
              | 'dpcm'
              | 'dppx'
              | 'fr'
            )[]
          ]
        | (CoreRule & {
            /**
             * Ignore units in the values of declarations with the specified properties
             */
            ignoreProperties?: {
              [
                k:
                  | `${string}em${string}`
                  | `${string}ex${string}`
                  | `${string}ch${string}`
                  | `${string}vw${string}`
                  | `${string}vh${string}`
                  | `${string}cm${string}`
                  | `${string}mm${string}`
                  | `${string}in${string}`
                  | `${string}pt${string}`
                  | `${string}pc${string}`
                  | `${string}px${string}`
                  | `${string}vmax${string}`
                  | `${string}%${string}`
              ]: SimpleArrayStringRule | undefined;
              [k: string]: unknown | undefined;
            };
            [k: string]: unknown | undefined;
          })
      ),
      ...(
        | 'em'
        | 'ex'
        | 'px'
        | '%'
        | 'rem'
        | 'vw'
        | 'vh'
        | 'vm'
        | 'vmin'
        | 'vmax'
        | 'ch'
        | 'in'
        | 'cm'
        | 'mm'
        | 'q'
        | 'pt'
        | 'pc'
        | 'deg'
        | 'grad'
        | 'rad'
        | 'turn'
        | 'ms'
        | 's'
        | 'Hz'
        | 'kHz'
        | 'dpi'
        | 'dpcm'
        | 'dppx'
        | 'fr'
        | []
        | {[k: string]: never}
        | [
            (
              | 'em'
              | 'ex'
              | 'px'
              | '%'
              | 'rem'
              | 'vw'
              | 'vh'
              | 'vm'
              | 'vmin'
              | 'vmax'
              | 'ch'
              | 'in'
              | 'cm'
              | 'mm'
              | 'q'
              | 'pt'
              | 'pc'
              | 'deg'
              | 'grad'
              | 'rad'
              | 'turn'
              | 'ms'
              | 's'
              | 'Hz'
              | 'kHz'
              | 'dpi'
              | 'dpcm'
              | 'dppx'
              | 'fr'
            ),
            ...(
              | 'em'
              | 'ex'
              | 'px'
              | '%'
              | 'rem'
              | 'vw'
              | 'vh'
              | 'vm'
              | 'vmin'
              | 'vmax'
              | 'ch'
              | 'in'
              | 'cm'
              | 'mm'
              | 'q'
              | 'pt'
              | 'pc'
              | 'deg'
              | 'grad'
              | 'rad'
              | 'turn'
              | 'ms'
              | 's'
              | 'Hz'
              | 'kHz'
              | 'dpi'
              | 'dpcm'
              | 'dppx'
              | 'fr'
            )[]
          ]
        | (CoreRule & {
            /**
             * Ignore units in the values of declarations with the specified properties
             */
            ignoreProperties?: {
              [
                k:
                  | `${string}em${string}`
                  | `${string}ex${string}`
                  | `${string}ch${string}`
                  | `${string}vw${string}`
                  | `${string}vh${string}`
                  | `${string}cm${string}`
                  | `${string}mm${string}`
                  | `${string}in${string}`
                  | `${string}pt${string}`
                  | `${string}pc${string}`
                  | `${string}px${string}`
                  | `${string}vmax${string}`
                  | `${string}%${string}`
              ]: SimpleArrayStringRule | undefined;
              [k: string]: unknown | undefined;
            };
            [k: string]: unknown | undefined;
          })
      )[]
    ];

export interface JSONSchemaForTheStylelintConfigurationFiles {
  /**
   * Extend a configuration by path, package name, or inline configuration object. Arrays can mix these forms and later entries take precedence.
   * https://stylelint.io/user-guide/configure/#extends
   */
  extends?: ExtendsEntry | ExtendsEntry[];
  /**
   * Plugins are rules or sets of rules built by the community that support methodologies, toolsets, non-standard CSS features, or very specific use cases
   */
  plugins?: SimpleArrayStringRule;
  /**
   * Specify a custom syntax to use on your code.
   */
  customSyntax?: string;
  /**
   * Provide rule and behavior overrides for files that match particular glob patterns.
   */
  overrides?: {
    /**
     * A glob or array of globs that specify which files the configuration should be applied to
     */
    files: string | string[];
    /**
     * A description of the override's purpose
     */
    name?: string;
    customSyntax?: string;
    referenceFiles?: ReferenceFiles;
    languageOptions?: LanguageOptions;
    rules?: AllRules;
    [k: string]: unknown | undefined;
  }[];
  referenceFiles?: ReferenceFiles;
  languageOptions?: LanguageOptions;
  /**
   * Processors are functions that hook into stylelint's pipeline, modifying code on its way into stylelint and modifying results on their way out
   */
  processors?: (
    | string
    | ((
        | [string]
        | [
            string,
            {
              [k: string]: unknown | undefined;
            }
          ]
      ) &
        unknown[])
  )[];
  /**
   * Ignore stylelint-disable (e.g. /* stylelint-disable block-no-empty * /) comments.
   */
  ignoreDisables?: boolean;
  /**
   * Provide a glob or array of globs to ignore specific files
   */
  ignoreFiles?: SimpleStringOrArrayStringRule;
  /**
   * The default severity level for all rules that do not have a severity specified in their secondary options
   */
  defaultSeverity?: 'warning' | 'error';
  /**
   * Report stylelint-disable comments without a description.
   *
   * @default true
   */
  reportDescriptionlessDisables?: BooleanRule;
  /**
   * Report stylelint-disable comments that don't match rules that are specified in the configuration object.
   *
   * @default true
   */
  reportInvalidScopeDisables?: BooleanRule;
  /**
   * Report stylelint-disable comments that don't actually match any lints that need to be disabled
   *
   * @default true
   */
  reportNeedlessDisables?: BooleanRule;
  /**
   * Report configuration comments that are not scoped to at least one rule.
   * https://stylelint.io/user-guide/configure#reportunscopeddisables
   *
   * @default true
   */
  reportUnscopedDisables?: BooleanRule;
  /**
   * What configuration comments like /* stylelint-disable * / start with. Useful when running several instances of Stylelint with different configurations.
   * https://stylelint.io/user-guide/configure#configurationcomment
   */
  configurationComment?: string;
  /**
   * Do not throw an error when the glob pattern matches no files. Should not be overridden on a per-file basis.
   * https://stylelint.io/user-guide/configure#allowemptyinput
   */
  allowEmptyInput?: boolean;
  /**
   * Store the results of processed files so that Stylelint only operates on the changed ones. Should not be overridden on a per-file basis.
   * https://stylelint.io/user-guide/configure#cache
   */
  cache?: boolean;
  /**
   * Automatically fix, where possible, problems reported by rules. Should not be overridden on a per-file basis.
   * https://stylelint.io/user-guide/configure#fix
   */
  fix?: boolean;
  /**
   * The name of a provided formatter, or a path to a custom formatter.
   * https://stylelint.io/user-guide/configure#formatter
   */
  formatter?: 'compact' | 'json' | 'string' | 'tap' | 'unix' | 'verbose' | (string & {});
  /**
   * The maximum number of warnings accepted. Should not be overridden on a per-file basis.
   * https://stylelint.io/user-guide/configure#maxwarnings
   */
  maxWarnings?: number;
  /**
   * Only register problems for rules with an "error"-level severity (ignore "warning"-level).
   * https://stylelint.io/user-guide/options#quiet
   */
  quiet?: boolean;
  rules?: AllRules;
  [k: string]: unknown | undefined;
}
/**
 * Customize the CSS syntax and specify the directionality.
 * https://stylelint.io/user-guide/configure#languageoptions
 */
export interface LanguageOptions {
  /**
   * Extend or modify the default CSS syntax used by rules that check for unknown or invalid things.
   * https://stylelint.io/user-guide/configure#syntax
   */
  syntax?: {
    /**
     * Custom at-rules, with the syntax of their prelude and descriptors
     */
    atRules?: {
      [k: string]:
        | {
            comment?: string;
            prelude?: string;
            descriptors?: {
              [k: string]: string | undefined;
            };
            [k: string]: unknown | undefined;
          }
        | undefined;
    };
    /**
     * Extra CSS-wide keywords
     */
    cssWideKeywords?: string[];
    /**
     * The syntax of specific properties
     */
    properties?: {
      [k: string]: string | undefined;
    };
    /**
     * Type definitions used in property values
     */
    types?: {
      [k: string]: string | undefined;
    };
    /**
     * Extra units for each unit category
     */
    units?: {
      [k: string]: string[] | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * The direction of the block and inline axes, which must be perpendicular.
   * https://stylelint.io/user-guide/configure#directionality
   */
  directionality?: {
    block: Directionality;
    inline: Directionality;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface AtRule {
  /**
   * Specify a list of allowed at-rules
   * https://stylelint.io/user-guide/rules/at-rule-allowed-list/
   */
  'at-rule-allowed-list'?: StringListRule;
  /**
   * Specify a blacklist of disallowed at-rules
   */
  'at-rule-blacklist'?: ArrayStringRule;
  /**
   * Disallow unknown at-rule descriptors
   * https://stylelint.io/user-guide/rules/at-rule-descriptor-no-unknown/
   *
   * @default true
   */
  'at-rule-descriptor-no-unknown'?: BooleanRule;
  /**
   * Disallow unknown values for descriptors within at-rules
   * https://stylelint.io/user-guide/rules/at-rule-descriptor-value-no-unknown/
   *
   * @default true
   */
  'at-rule-descriptor-value-no-unknown'?: BooleanRule;
  /**
   * Specify a list of disallowed at-rules
   * https://stylelint.io/user-guide/rules/at-rule-disallowed-list/
   */
  'at-rule-disallowed-list'?: StringListRule;
  /**
   * Require or disallow an empty line before at-rules
   */
  'at-rule-empty-line-before'?:
    | null
    | 'always'
    | 'never'
    | []
    | [
        (
          | 'always'
          | 'never'
          | {[k: string]: never}
          | (CoreRule & {
              except?: [
                (
                  | 'all-nested'
                  | 'after-same-name'
                  | 'inside-block'
                  | 'blockless-after-same-name-blockless'
                  | 'blockless-after-blockless'
                  | 'first-nested'
                ),
                ...(
                  | 'all-nested'
                  | 'after-same-name'
                  | 'inside-block'
                  | 'blockless-after-same-name-blockless'
                  | 'blockless-after-blockless'
                  | 'first-nested'
                )[]
              ];
              ignore?: [
                (
                  | 'after-comment'
                  | 'first-nested'
                  | 'inside-block'
                  | 'blockless-after-same-name-blockless'
                  | 'blockless-after-blockless'
                ),
                ...(
                  | 'after-comment'
                  | 'first-nested'
                  | 'inside-block'
                  | 'blockless-after-same-name-blockless'
                  | 'blockless-after-blockless'
                )[]
              ];
              ignoreAtRules?: SimpleStringOrArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | 'always'
          | 'never'
          | {[k: string]: never}
          | (CoreRule & {
              except?: [
                (
                  | 'all-nested'
                  | 'after-same-name'
                  | 'inside-block'
                  | 'blockless-after-same-name-blockless'
                  | 'blockless-after-blockless'
                  | 'first-nested'
                ),
                ...(
                  | 'all-nested'
                  | 'after-same-name'
                  | 'inside-block'
                  | 'blockless-after-same-name-blockless'
                  | 'blockless-after-blockless'
                  | 'first-nested'
                )[]
              ];
              ignore?: [
                (
                  | 'after-comment'
                  | 'first-nested'
                  | 'inside-block'
                  | 'blockless-after-same-name-blockless'
                  | 'blockless-after-blockless'
                ),
                ...(
                  | 'after-comment'
                  | 'first-nested'
                  | 'inside-block'
                  | 'blockless-after-same-name-blockless'
                  | 'blockless-after-blockless'
                )[]
              ];
              ignoreAtRules?: SimpleStringOrArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Specify lowercase or uppercase for at-rules names
   * @deprecated
   */
  'at-rule-name-case'?: LowerUpperRule;
  /**
   * Require a newline after at-rule names
   * @deprecated
   */
  'at-rule-name-newline-after'?: AlwaysMultiLineRule;
  /**
   * Require a single space after at-rule names
   * @deprecated
   */
  'at-rule-name-space-after'?:
    | null
    | 'always'
    | 'always-single-line'
    | []
    | [
        'always' | 'always-single-line' | {[k: string]: never} | CoreRule,
        'always' | 'always-single-line' | {[k: string]: never} | CoreRule
      ];
  /**
   * Disallow deprecated at-rules
   * https://stylelint.io/user-guide/rules/at-rule-no-deprecated/
   *
   * @default true
   */
  'at-rule-no-deprecated'?: BooleanRule;
  /**
   * Disallow unknown at-rules
   */
  'at-rule-no-unknown'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignoreAtRules?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignoreAtRules?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow vendor prefixes for at-rules
   *
   * @default true
   */
  'at-rule-no-vendor-prefix'?: BooleanRule;
  /**
   * Disallow invalid preludes for at-rules
   * https://stylelint.io/user-guide/rules/at-rule-prelude-no-invalid/
   *
   * @default true
   */
  'at-rule-prelude-no-invalid'?: BooleanRule;
  /**
   * Specify a list of required properties (or descriptors) for an at-rule
   * https://stylelint.io/user-guide/rules/at-rule-property-required-list/
   */
  'at-rule-property-required-list'?: ObjectRule;
  /**
   * Require a newline after the semicolon of at-rules
   * @deprecated
   */
  'at-rule-semicolon-newline-after'?:
    null | 'always' | [] | ['always' | {[k: string]: never} | CoreRule, 'always' | {[k: string]: never} | CoreRule];
  /**
   * Require a single space or disallow whitespace before the semicolons of at-rules
   * @deprecated
   */
  'at-rule-semicolon-space-before'?: unknown;
  /**
   * Specify a whitelist of allowed at-rules
   */
  'at-rule-whitelist'?: ArrayStringRule;
  [k: string]: unknown | undefined;
}
export interface CoreRule {
  disableFix?: boolean;
  /**
   * Custom message that will be used in errors and warnings
   */
  message?: string;
  reportDisables?: boolean;
  /**
   * Message status
   */
  severity?: 'warning' | 'error';
  url?: string;
  [k: string]: unknown | undefined;
}
export interface Block {
  /**
   * Require or disallow an empty line before the closing brace of blocks
   * @deprecated
   */
  'block-closing-brace-empty-line-before'?:
    | null
    | 'always-multi-line'
    | 'never'
    | []
    | [
        'always-multi-line' | 'never' | {[k: string]: never} | CoreRule,
        'always-multi-line' | 'never' | {[k: string]: never} | CoreRule
      ];
  /**
   * Require a newline or disallow whitespace after the closing brace of blocks
   * @deprecated
   */
  'block-closing-brace-newline-after'?: NewlineSpaceWithIgnoreRule;
  /**
   * Require a newline or disallow whitespace before the closing brace of blocks
   * @deprecated
   */
  'block-closing-brace-newline-before'?: NewlineRule;
  /**
   * Require a single space or disallow whitespace after the closing brace of blocks
   * @deprecated
   */
  'block-closing-brace-space-after'?: NewlineSpaceRule;
  /**
   * Require a single space or disallow whitespace before the closing brace of blocks
   * @deprecated
   */
  'block-closing-brace-space-before'?: NewlineSpaceRule;
  /**
   * Disallow empty blocks
   *
   * @default true
   */
  'block-no-empty'?: BooleanRule;
  /**
   * Disallow redundant nested style rules within blocks
   * https://stylelint.io/user-guide/rules/block-no-redundant-nested-style-rules/
   *
   * @default true
   */
  'block-no-redundant-nested-style-rules'?: BooleanRule;
  /**
   * Disallow single-line blocks
   *
   * @default true
   */
  'block-no-single-line'?: BooleanRule;
  /**
   * Require a newline after the opening brace of blocks
   * @deprecated
   */
  'block-opening-brace-newline-after'?: NewlineRule;
  /**
   * Require a newline or disallow whitespace before the opening brace of blocks
   * @deprecated
   */
  'block-opening-brace-newline-before'?:
    | null
    | 'always'
    | 'always-single-line'
    | 'never-single-line'
    | 'always-multi-line'
    | 'never-multi-line'
    | []
    | [
        (
          | 'always'
          | 'always-single-line'
          | 'never-single-line'
          | 'always-multi-line'
          | 'never-multi-line'
          | {[k: string]: never}
          | CoreRule
        ),
        (
          | 'always'
          | 'always-single-line'
          | 'never-single-line'
          | 'always-multi-line'
          | 'never-multi-line'
          | {[k: string]: never}
          | CoreRule
        )
      ];
  /**
   * Require a single space or disallow whitespace after the opening brace of blocks
   * @deprecated
   */
  'block-opening-brace-space-after'?: NewlineSpaceRule;
  /**
   * Require a single space or disallow whitespace before the opening brace of blocks
   * @deprecated
   */
  'block-opening-brace-space-before'?: NewlineSpaceWithIgnoreRule;
  [k: string]: unknown | undefined;
}
export interface Color {
  /**
   * Specify alias notation for color-functions
   * https://stylelint.io/user-guide/rules/color-function-alias-notation/
   */
  'color-function-alias-notation'?: null | 'without-alpha' | 'with-alpha' | ['without-alpha' | 'with-alpha', CoreRule];
  /**
   * Specify modern or legacy notation for color-functions
   * https://stylelint.io/user-guide/rules/color-function-notation/
   */
  'color-function-notation'?: null | 'modern' | 'legacy' | ['modern' | 'legacy', CoreRule];
  /**
   * Require or disallow alpha channel for hex colors
   * https://stylelint.io/user-guide/rules/color-hex-alpha/
   */
  'color-hex-alpha'?: null | 'always' | 'never' | ['always' | 'never', CoreRule];
  /**
   * Specify lowercase or uppercase for hex colors
   * @deprecated
   */
  'color-hex-case'?: LowerUpperRule;
  /**
   * Specify short or long notation for hex colors
   */
  'color-hex-length'?:
    | null
    | 'short'
    | 'long'
    | []
    | ['short' | 'long' | {[k: string]: never} | CoreRule, 'short' | 'long' | {[k: string]: never} | CoreRule];
  /**
   * Require (where possible) or disallow named colors
   */
  'color-named'?:
    | null
    | 'always-where-possible'
    | 'never'
    | []
    | [
        (
          | 'always-where-possible'
          | 'never'
          | {[k: string]: never}
          | (CoreRule & {
              ignore?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | 'always-where-possible'
          | 'never'
          | {[k: string]: never}
          | (CoreRule & {
              ignore?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow hex colors
   *
   * @default true
   */
  'color-no-hex'?: BooleanRule;
  /**
   * Disallow invalid hex colors
   *
   * @default true
   */
  'color-no-invalid-hex'?: BooleanRule;
  [k: string]: unknown | undefined;
}
export interface Comment {
  /**
   * Require or disallow an empty line before comments
   */
  'comment-empty-line-before'?:
    | null
    | 'always'
    | 'never'
    | []
    | [
        (
          | 'always'
          | 'never'
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * Reverse the primary option for comments that are nested and the first child of their parent node
               */
              except?: ['first-nested', ...'first-nested'[]];
              /**
               * Don't require an empty line between comments
               */
              ignore?: [
                'between-comments' | 'after-comment' | 'stylelint-command' | 'stylelint-commands',
                ...('between-comments' | 'after-comment' | 'stylelint-command' | 'stylelint-commands')[]
              ];
              [k: string]: unknown | undefined;
            })
        ),
        (
          | 'always'
          | 'never'
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * Reverse the primary option for comments that are nested and the first child of their parent node
               */
              except?: ['first-nested', ...'first-nested'[]];
              /**
               * Don't require an empty line between comments
               */
              ignore?: [
                'between-comments' | 'after-comment' | 'stylelint-command' | 'stylelint-commands',
                ...('between-comments' | 'after-comment' | 'stylelint-command' | 'stylelint-commands')[]
              ];
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow empty comments
   *
   * @default true
   */
  'comment-no-empty'?: BooleanRule;
  /**
   * Specify a pattern for comments
   * https://stylelint.io/user-guide/rules/comment-pattern/
   */
  'comment-pattern'?: StringRule;
  /**
   * Require or disallow whitespace on the inside of comment markers
   */
  'comment-whitespace-inside'?: AlwaysNeverRule;
  /**
   * Specify a blacklist of disallowed words within comments
   */
  'comment-word-blacklist'?: ArrayStringRule;
  /**
   * Specify a list of disallowed words within comments
   * https://stylelint.io/user-guide/rules/comment-word-disallowed-list/
   */
  'comment-word-disallowed-list'?: StringListRule;
  [k: string]: unknown | undefined;
}
export interface CustomMedia {
  /**
   * Specify a pattern for custom media query names
   */
  'custom-media-pattern'?: StringRule;
  /**
   * Disallow unknown custom media queries
   */
  'no-unknown-custom-media'?: true | null | (([true | null] | [true | null, NoUnknownCustomMediaCoreRule]) & unknown[]);
  [k: string]: unknown | undefined;
}
export interface NoUnknownCustomMediaCoreRule {
  disableFix?: boolean;
  /**
   * Custom message that will be used in errors and warnings
   */
  message?: string;
  reportDisables?: boolean;
  /**
   * Message status
   */
  severity?: 'warning' | 'error';
  url?: string;
}
export interface CustomProperty {
  /**
   * Require or disallow an empty line before custom properties
   */
  'custom-property-empty-line-before'?:
    | null
    | 'always'
    | 'never'
    | []
    | [
        (
          | 'always'
          | 'never'
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * Reverse the primary option for custom properties that come after a block, comment, custom property or first child of their parent node
               */
              except?: [
                'after-block' | 'after-comment' | 'after-custom-property' | 'first-nested',
                ...('after-block' | 'after-comment' | 'after-custom-property' | 'first-nested')[]
              ];
              /**
               * Ignore custom properties that are preceded by comments or other custom properties, that are the first child of their parent node, or that are inside single-line blocks
               */
              ignore?: [
                'after-comment' | 'after-custom-property' | 'first-nested' | 'inside-single-line-block',
                ...('after-comment' | 'after-custom-property' | 'first-nested' | 'inside-single-line-block')[]
              ];
              [k: string]: unknown | undefined;
            })
        ),
        (
          | 'always'
          | 'never'
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * Reverse the primary option for custom properties that come after a block, comment, custom property or first child of their parent node
               */
              except?: [
                'after-block' | 'after-comment' | 'after-custom-property' | 'first-nested',
                ...('after-block' | 'after-comment' | 'after-custom-property' | 'first-nested')[]
              ];
              /**
               * Ignore custom properties that are preceded by comments or other custom properties, that are the first child of their parent node, or that are inside single-line blocks
               */
              ignore?: [
                'after-comment' | 'after-custom-property' | 'first-nested' | 'inside-single-line-block',
                ...('after-comment' | 'after-custom-property' | 'first-nested' | 'inside-single-line-block')[]
              ];
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow missing `var` function for custom properties
   * https://stylelint.io/user-guide/rules/custom-property-no-missing-var-function/
   *
   * @default true
   */
  'custom-property-no-missing-var-function'?: BooleanRule;
  /**
   * Disallow custom properties outside of `:root` rules
   *
   * @default true
   */
  'custom-property-no-outside-root'?: BooleanRule;
  /**
   * Specify a pattern for custom properties
   */
  'custom-property-pattern'?: StringRule;
  /**
   * Disallow unknown custom properties
   */
  'no-unknown-custom-properties'?:
    true | null | (([true | null] | [true | null, NoUnknownCustomPropertiesCoreRule]) & unknown[]);
  [k: string]: unknown | undefined;
}
export interface NoUnknownCustomPropertiesCoreRule {
  disableFix?: boolean;
  /**
   * Custom message that will be used in errors and warnings
   */
  message?: string;
  reportDisables?: boolean;
  /**
   * Message status
   */
  severity?: 'warning' | 'error';
  url?: string;
}
export interface Declaration {
  /**
   * Require a single space or disallow whitespace after the bang of declarations
   * @deprecated
   */
  'declaration-bang-space-after'?: AlwaysNeverRule;
  /**
   * Require a single space or disallow whitespace before the bang of declarations
   * @deprecated
   */
  'declaration-bang-space-before'?: AlwaysNeverRule;
  /**
   * Require a newline or disallow whitespace after the colon of declarations
   * @deprecated
   */
  'declaration-colon-newline-after'?: AlwaysMultiLineRule;
  /**
   * Require a single space or disallow whitespace after the colon of declarations
   * @deprecated
   */
  'declaration-colon-space-after'?:
    | null
    | 'always'
    | 'never'
    | 'always-single-line'
    | []
    | [
        'always' | 'never' | 'always-single-line' | {[k: string]: never} | CoreRule,
        'always' | 'never' | 'always-single-line' | {[k: string]: never} | CoreRule
      ];
  /**
   * Require a single space or disallow whitespace before the colon of declarations
   * @deprecated
   */
  'declaration-colon-space-before'?: AlwaysNeverRule;
  /**
   * Require or disallow an empty line before declarations
   */
  'declaration-empty-line-before'?:
    | null
    | 'always'
    | 'never'
    | []
    | [
        (
          | 'always'
          | 'never'
          | {[k: string]: never}
          | (CoreRule & {
              except?: [
                'after-block' | 'after-comment' | 'after-declaration' | 'first-nested',
                ...('after-block' | 'after-comment' | 'after-declaration' | 'first-nested')[]
              ];
              ignore?: [
                'after-comment' | 'after-declaration' | 'first-nested' | 'inside-single-line-block',
                ...('after-comment' | 'after-declaration' | 'first-nested' | 'inside-single-line-block')[]
              ];
              [k: string]: unknown | undefined;
            })
        ),
        (
          | 'always'
          | 'never'
          | {[k: string]: never}
          | (CoreRule & {
              except?: [
                'after-block' | 'after-comment' | 'after-declaration' | 'first-nested',
                ...('after-block' | 'after-comment' | 'after-declaration' | 'first-nested')[]
              ];
              ignore?: [
                'after-comment' | 'after-declaration' | 'first-nested' | 'inside-single-line-block',
                ...('after-comment' | 'after-declaration' | 'first-nested' | 'inside-single-line-block')[]
              ];
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow `!important` within declarations
   *
   * @default true
   */
  'declaration-no-important'?: BooleanRule;
  /**
   * Specify a list of allowed property and custom property pairs within declarations
   * https://stylelint.io/user-guide/rules/declaration-property-custom-property-allowed-list/
   */
  'declaration-property-custom-property-allowed-list'?: ObjectRule;
  /**
   * Limit the number of values for a list of properties within declarations
   * https://stylelint.io/user-guide/rules/declaration-property-max-values/
   */
  'declaration-property-max-values'?: NumberMapRule;
  /**
   * Specify a list of allowed property and unit pairs within declarations
   * https://stylelint.io/user-guide/rules/declaration-property-unit-allowed-list/
   */
  'declaration-property-unit-allowed-list'?: ObjectRule;
  /**
   * Specify a blacklist of disallowed property and unit pairs within declarations
   */
  'declaration-property-unit-blacklist'?: ObjectRule;
  /**
   * Specify a list of disallowed property and unit pairs within declarations
   * https://stylelint.io/user-guide/rules/declaration-property-unit-disallowed-list/
   */
  'declaration-property-unit-disallowed-list'?: ObjectRule;
  /**
   * Specify a whitelist of allowed property and unit pairs within declarations
   */
  'declaration-property-unit-whitelist'?: ObjectRule;
  /**
   * Specify a list of allowed property and value pairs within declarations
   * https://stylelint.io/user-guide/rules/declaration-property-value-allowed-list/
   */
  'declaration-property-value-allowed-list'?: ObjectRule;
  /**
   * Specify a blacklist of disallowed property and value pairs within declarations
   */
  'declaration-property-value-blacklist'?: ObjectRule;
  /**
   * Specify a list of disallowed property and value pairs within declarations
   * https://stylelint.io/user-guide/rules/declaration-property-value-disallowed-list/
   */
  'declaration-property-value-disallowed-list'?: ObjectRule;
  /**
   * Disallow deprecated keywords for properties within declarations
   * https://stylelint.io/user-guide/rules/declaration-property-value-keyword-no-deprecated/
   *
   * @default true
   */
  'declaration-property-value-keyword-no-deprecated'?: BooleanRule;
  /**
   * Disallow unknown values for properties within declarations
   */
  'declaration-property-value-no-unknown'?:
    | true
    | null
    | ((
        | [true | null]
        | [
            true | null,
            CoreRule & {
              ignoreProperties?: {
                [k: string]:
                  | string
                  | string[]
                  | {
                      [k: string]: unknown | undefined;
                    }
                  | (
                      | {
                          [k: string]: unknown | undefined;
                        }
                      | string
                    )[]
                  | undefined;
              };
              propertiesSyntax?: {
                [k: string]: string | string[] | undefined;
              };
              typesSyntax?: {
                [k: string]: string | string[] | undefined;
              };
              [k: string]: unknown | undefined;
            }
          ]
      ) &
        unknown[]);
  /**
   * Specify a whitelist of allowed property and value pairs within declarations
   */
  'declaration-property-value-whitelist'?: ObjectRule;
  [k: string]: unknown | undefined;
}
export interface DeclarationBlock {
  /**
   * Disallow duplicate custom properties within declaration blocks
   * https://stylelint.io/user-guide/rules/declaration-block-no-duplicate-custom-properties/
   *
   * @default true
   */
  'declaration-block-no-duplicate-custom-properties'?: BooleanRule;
  /**
   * Disallow duplicate properties within declaration blocks
   */
  'declaration-block-no-duplicate-properties'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignore?: [
                (
                  | 'consecutive-duplicates'
                  | 'consecutive-duplicates-with-different-values'
                  | 'consecutive-duplicates-with-different-syntaxes'
                  | 'consecutive-duplicates-with-same-prefixless-values'
                ),
                ...(
                  | 'consecutive-duplicates'
                  | 'consecutive-duplicates-with-different-values'
                  | 'consecutive-duplicates-with-different-syntaxes'
                  | 'consecutive-duplicates-with-same-prefixless-values'
                )[]
              ];
              ignoreProperties?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignore?: [
                (
                  | 'consecutive-duplicates'
                  | 'consecutive-duplicates-with-different-values'
                  | 'consecutive-duplicates-with-different-syntaxes'
                  | 'consecutive-duplicates-with-same-prefixless-values'
                ),
                ...(
                  | 'consecutive-duplicates'
                  | 'consecutive-duplicates-with-different-values'
                  | 'consecutive-duplicates-with-different-syntaxes'
                  | 'consecutive-duplicates-with-same-prefixless-values'
                )[]
              ];
              ignoreProperties?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow property values that are ignored due to another property value in the same rule
   *
   * @default true
   */
  'declaration-block-no-ignored-properties'?: BooleanRule;
  /**
   * Disallow longhand properties that can be combined into one shorthand property
   */
  'declaration-block-no-redundant-longhand-properties'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignoreShorthands?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignoreShorthands?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow shorthand properties that override related longhand properties
   *
   * @default true
   */
  'declaration-block-no-shorthand-property-overrides'?: BooleanRule;
  /**
   * Specify the order of properties within declaration blocks
   */
  'declaration-block-properties-order'?:
    | null
    | 'alphabetical'
    | []
    | [
        (
          | 'alphabetical'
          | []
          | {[k: string]: never}
          | (string & {})
          | SimpleArrayStringRule
          | (CoreRule &
              (
                | {
                    order?: never;
                  }
                | {
                    properties: SimpleArrayStringRule;
                  }
              ) &
              (
                | {
                    properties?: never;
                  }
                | {
                    order: 'strict' | 'flexible';
                  }
              ) & {
                /**
                 * These options only apply if you've defined your own array of properties
                 */
                unspecified?: 'top' | 'bottom' | 'bottomAlphabetical' | 'ignore';
                order?: 'strict' | 'flexible';
                properties?: SimpleArrayStringRule;
                [k: string]: unknown | undefined;
              })
        ),
        ...(
          | 'alphabetical'
          | []
          | {[k: string]: never}
          | (string & {})
          | SimpleArrayStringRule
          | (CoreRule &
              (
                | {
                    order?: never;
                  }
                | {
                    properties: SimpleArrayStringRule;
                  }
              ) &
              (
                | {
                    properties?: never;
                  }
                | {
                    order: 'strict' | 'flexible';
                  }
              ) & {
                /**
                 * These options only apply if you've defined your own array of properties
                 */
                unspecified?: 'top' | 'bottom' | 'bottomAlphabetical' | 'ignore';
                order?: 'strict' | 'flexible';
                properties?: SimpleArrayStringRule;
                [k: string]: unknown | undefined;
              })
        )[]
      ];
  /**
   * Require a newline or disallow whitespace after the semicolons of declaration blocks
   * @deprecated
   */
  'declaration-block-semicolon-newline-after'?: NewlineRule;
  /**
   * Require a newline or disallow whitespace before the semicolons of declaration blocks
   * @deprecated
   */
  'declaration-block-semicolon-newline-before'?: NewlineRule;
  /**
   * Require a single space or disallow whitespace after the semicolons of declaration blocks
   * @deprecated
   */
  'declaration-block-semicolon-space-after'?: SpaceRule;
  /**
   * Require a single space or disallow whitespace before the semicolons of declaration blocks
   * @deprecated
   */
  'declaration-block-semicolon-space-before'?: SpaceRule;
  /**
   * Limit the number of declaration within a single line declaration block
   */
  'declaration-block-single-line-max-declarations'?: IntegerRule;
  /**
   * Require or disallow a trailing semicolon within declaration blocks
   * @deprecated
   */
  'declaration-block-trailing-semicolon'?: AlwaysNeverRule;
  [k: string]: unknown | undefined;
}
export interface Font {
  /**
   * Specify whether or not quotation marks should be used around font family names
   */
  'font-family-name-quotes'?:
    | null
    | 'always-where-required'
    | 'always-where-recommended'
    | 'always-unless-keyword'
    | []
    | [
        (
          | 'always-where-required'
          | 'always-where-recommended'
          | 'always-unless-keyword'
          | {[k: string]: never}
          | CoreRule
        ),
        'always-where-required' | 'always-where-recommended' | 'always-unless-keyword' | {[k: string]: never} | CoreRule
      ];
  /**
   * Disallow duplicate names within font families
   * https://stylelint.io/user-guide/rules/font-family-no-duplicate-names/
   *
   * @default true
   */
  'font-family-no-duplicate-names'?: BooleanRule;
  /**
   * Disallow a missing generic family keyword within font families
   * https://stylelint.io/user-guide/rules/font-family-no-missing-generic-family-keyword/
   *
   * @default true
   */
  'font-family-no-missing-generic-family-keyword'?: BooleanRule;
  /**
   * Require numeric or named (where possible) `font-weight` values. Also, when named values are expected, require only valid names
   */
  'font-weight-notation'?:
    | null
    | 'numeric'
    | 'named-where-possible'
    | []
    | [
        (
          | 'numeric'
          | 'named-where-possible'
          | {[k: string]: never}
          | (CoreRule & {
              ignore?: ['relative', ...'relative'[]];
              [k: string]: unknown | undefined;
            })
        ),
        (
          | 'numeric'
          | 'named-where-possible'
          | {[k: string]: never}
          | (CoreRule & {
              ignore?: ['relative', ...'relative'[]];
              [k: string]: unknown | undefined;
            })
        )
      ];
  [k: string]: unknown | undefined;
}
export interface Function {
  /**
   * Specify a list of allowed functions
   * https://stylelint.io/user-guide/rules/function-allowed-list/
   */
  'function-allowed-list'?: StringListRule;
  /**
   * Specify a blacklist of disallowed functions
   */
  'function-blacklist'?: ArrayStringRule;
  /**
   * Disallow an unspaced operator within `calc` functions
   *
   * @default true
   */
  'function-calc-no-unspaced-operator'?: BooleanRule;
  /**
   * Require a newline or disallow whitespace after the commas of functions
   * @deprecated
   */
  'function-comma-newline-after'?: NewlineRule;
  /**
   * Require a newline or disallow whitespace before the commas of functions
   * @deprecated
   */
  'function-comma-newline-before'?: NewlineRule;
  /**
   * Require a single space or disallow whitespace after the commas of functions
   * @deprecated
   */
  'function-comma-space-after'?: SpaceRule;
  /**
   * Require a single space or disallow whitespace before the commas of functions
   * @deprecated
   */
  'function-comma-space-before'?: SpaceRule;
  /**
   * Specify a list of disallowed functions
   * https://stylelint.io/user-guide/rules/function-disallowed-list/
   */
  'function-disallowed-list'?: StringListRule;
  /**
   * Disallow direction values in `linear-gradient()` calls that are not valid according to the standard syntax
   *
   * @default true
   */
  'function-linear-gradient-no-nonstandard-direction'?: BooleanRule;
  /**
   * Limit the number of adjacent empty lines within functions
   * @deprecated
   */
  'function-max-empty-lines'?: IntegerRule;
  /**
   * Specify lowercase or uppercase for function names
   */
  'function-name-case'?:
    | null
    | 'lower'
    | 'upper'
    | []
    | [
        (
          | 'lower'
          | 'upper'
          | {[k: string]: never}
          | (CoreRule & {
              ignoreFunctions?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | 'lower'
          | 'upper'
          | {[k: string]: never}
          | (CoreRule & {
              ignoreFunctions?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow unknown functions
   * https://stylelint.io/user-guide/rules/function-no-unknown/
   *
   * @default true
   */
  'function-no-unknown'?: BooleanRule;
  /**
   * Require a newline or disallow whitespace on the inside of the parentheses of functions
   * @deprecated
   */
  'function-parentheses-newline-inside'?: NewlineRule;
  /**
   * Require a single space or disallow whitespace on the inside of the parentheses of functions
   * @deprecated
   */
  'function-parentheses-space-inside'?: SpaceRule;
  /**
   * Require or disallow data URIs for urls
   */
  'function-url-data-uris'?: AlwaysNeverRule;
  /**
   * Disallow scheme-relative urls
   *
   * @default true
   */
  'function-url-no-scheme-relative'?: BooleanRule;
  /**
   * Require or disallow quotes for urls
   */
  'function-url-quotes'?: AlwaysNeverRule;
  /**
   * Specify a list of allowed URL schemes
   * https://stylelint.io/user-guide/rules/function-url-scheme-allowed-list/
   */
  'function-url-scheme-allowed-list'?: StringListRule;
  /**
   * Specify a list of disallowed URL schemes
   * https://stylelint.io/user-guide/rules/function-url-scheme-disallowed-list/
   */
  'function-url-scheme-disallowed-list'?: StringListRule;
  /**
   * Specify a whitelist of allowed url schemes
   */
  'function-url-scheme-whitelist'?: ArrayStringRule;
  /**
   * Specify a whitelist of allowed functions
   */
  'function-whitelist'?: ArrayStringRule;
  /**
   * Require or disallow whitespace after functions
   * @deprecated
   */
  'function-whitespace-after'?: AlwaysNeverRule;
  [k: string]: unknown | undefined;
}
export interface GeneralSheet {
  /**
   * Specify indentation
   * @deprecated
   */
  indentation?:
    | null
    | number
    | 'tab'
    | []
    | [number, ...number[]]
    | [
        (
          | number
          | 'tab'
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * If `true`, the closing brace of a block (rule or at-rule) will be expected at the same indentation level as the block's inner nodes
               */
              indentInsideParens?: 'twice' | 'once-at-root-twice-in-block';
              /**
               * Do not indent for these things
               */
              except?: ['block' | 'param' | 'value', ...('block' | 'param' | 'value')[]];
              /**
               * Ignore the indentation inside parentheses
               */
              ignore?: ['inside-parens' | 'param' | 'value', ...('inside-parens' | 'param' | 'value')[]];
              [k: string]: unknown | undefined;
            })
        ),
        (
          | number
          | 'tab'
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * If `true`, the closing brace of a block (rule or at-rule) will be expected at the same indentation level as the block's inner nodes
               */
              indentInsideParens?: 'twice' | 'once-at-root-twice-in-block';
              /**
               * Do not indent for these things
               */
              except?: ['block' | 'param' | 'value', ...('block' | 'param' | 'value')[]];
              /**
               * Ignore the indentation inside parentheses
               */
              ignore?: ['inside-parens' | 'param' | 'value', ...('inside-parens' | 'param' | 'value')[]];
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Specify unix or windows linebreaks
   * @deprecated
   */
  linebreaks?: unknown;
  /**
   * Limit the number of adjacent empty lines
   * @deprecated
   */
  'max-empty-lines'?: IntegerRule;
  /**
   * Limit the length of a line
   * @deprecated
   */
  'max-line-length'?:
    | null
    | number
    | [
        (
          | number
          | (CoreRule & {
              ignore?: 'non-comments' | 'comments' | ['non-comments' | 'comments', ...('non-comments' | 'comments')[]];
              [k: string]: unknown | undefined;
            })
        ),
        (
          | number
          | (CoreRule & {
              ignore?: 'non-comments' | 'comments' | ['non-comments' | 'comments', ...('non-comments' | 'comments')[]];
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Limit the allowed nesting depth
   */
  'max-nesting-depth'?:
    | null
    | number
    | [
        (
          | number
          | (CoreRule & {
              ignore?: [
                'at-rules-without-declaration-blocks' | 'blockless-at-rules' | 'pseudo-classes',
                ...('at-rules-without-declaration-blocks' | 'blockless-at-rules' | 'pseudo-classes')[]
              ];
              ignoreAtRules?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | number
          | (CoreRule & {
              ignore?: [
                'at-rules-without-declaration-blocks' | 'blockless-at-rules' | 'pseudo-classes',
                ...('at-rules-without-declaration-blocks' | 'blockless-at-rules' | 'pseudo-classes')[]
              ];
              ignoreAtRules?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow browser hacks that are irrelevant to the browsers you are targeting
   */
  'no-browser-hacks'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              browsers?: SimpleStringOrArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              browsers?: SimpleStringOrArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow selectors of lower specificity from coming after overriding selectors of higher specificity
   *
   * @default true
   */
  'no-descending-specificity'?: BooleanRule;
  /**
   * Disallow duplicate selectors within a stylesheet
   *
   * @default true
   */
  'no-duplicate-selectors'?: BooleanRule;
  /**
   * Disallow empty first lines
   * @deprecated
   */
  'no-empty-first-line'?: unknown;
  /**
   * Disallow empty sources
   *
   * @default true
   */
  'no-empty-source'?: BooleanRule;
  /**
   * Disallow end-of-line whitespace
   * @deprecated
   */
  'no-eol-whitespace'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignore?: ['empty-lines', ...'empty-lines'[]];
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignore?: ['empty-lines', ...'empty-lines'[]];
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow extra semicolons
   * @deprecated
   * @default true
   */
  'no-extra-semicolons'?: BooleanRule;
  /**
   * Disallow colors that are suspiciously close to being identical
   */
  'no-indistinguishable-colors'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * @default 3
               */
              threshold?: number;
              ignore?: SimpleArrayStringRule;
              /**
               * An array of color pairs to ignore. Each pair is an array with two items
               */
              whitelist?: [SimpleArrayStringRule, ...SimpleArrayStringRule[]];
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * @default 3
               */
              threshold?: number;
              ignore?: SimpleArrayStringRule;
              /**
               * An array of color pairs to ignore. Each pair is an array with two items
               */
              whitelist?: [SimpleArrayStringRule, ...SimpleArrayStringRule[]];
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow double-slash comments `(//...)` which are not supported by CSS and could lead to unexpected results
   *
   * @default true
   */
  'no-invalid-double-slash-comments'?: BooleanRule;
  /**
   * Disallow missing end-of-source newlines
   * @deprecated
   * @default true
   */
  'no-missing-end-of-source-newline'?: BooleanRule;
  /**
   * Disallow animation names that do not correspond to a `@keyframes` declaration
   *
   * @default true
   */
  'no-unknown-animations'?: BooleanRule;
  /**
   * Require or disallow Unicode BOM
   * @deprecated
   */
  'unicode-bom'?: AlwaysNeverRule;
  /**
   * Disallow features that are unsupported by the browsers that you are targeting
   */
  'no-unsupported-browser-features'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              browsers?: string;
              ignore?: SimpleStringOrArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              browsers?: string;
              ignore?: SimpleStringOrArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Specify percentage or number notation for alpha-values
   * https://stylelint.io/user-guide/rules/alpha-value-notation/
   */
  'alpha-value-notation'?: null | 'number' | 'percentage' | ['number' | 'percentage', CoreRule];
  /**
   * Disallow unknown annotations
   * https://stylelint.io/user-guide/rules/annotation-no-unknown/
   *
   * @default true
   */
  'annotation-no-unknown'?: BooleanRule;
  /**
   * Disallow invalid `@charset` rules
   * https://stylelint.io/user-guide/rules/at-charset-rule-no-invalid/
   *
   * @default true
   */
  'at-charset-rule-no-invalid'?: BooleanRule;
  /**
   * Specify a pattern for container names
   * https://stylelint.io/user-guide/rules/container-name-pattern/
   */
  'container-name-pattern'?: StringRule;
  /**
   * Specify short or full notation for the `display` property
   * https://stylelint.io/user-guide/rules/display-notation/
   */
  'display-notation'?: null | 'full' | 'short' | ['full' | 'short', CoreRule];
  /**
   * Specify number or angle notation for degree hues
   * https://stylelint.io/user-guide/rules/hue-degree-notation/
   */
  'hue-degree-notation'?: null | 'angle' | 'number' | ['angle' | 'number', CoreRule];
  /**
   * Specify string or URL notation for `@import` rules
   * https://stylelint.io/user-guide/rules/import-notation/
   */
  'import-notation'?: null | 'string' | 'url' | ['string' | 'url', CoreRule];
  /**
   * Disallow duplicate selectors within keyframe blocks
   * https://stylelint.io/user-guide/rules/keyframe-block-no-duplicate-selectors/
   *
   * @default true
   */
  'keyframe-block-no-duplicate-selectors'?: BooleanRule;
  /**
   * Specify keyword or percentage notation for keyframe selectors
   * https://stylelint.io/user-guide/rules/keyframe-selector-notation/
   */
  'keyframe-selector-notation'?:
    | null
    | 'keyword'
    | 'percentage'
    | 'percentage-unless-within-keyword-only-block'
    | ['keyword' | 'percentage' | 'percentage-unless-within-keyword-only-block', CoreRule];
  /**
   * Specify a pattern for keyframe names
   * https://stylelint.io/user-guide/rules/keyframes-name-pattern/
   */
  'keyframes-name-pattern'?: StringRule;
  /**
   * Specify a pattern for layer names
   * https://stylelint.io/user-guide/rules/layer-name-pattern/
   */
  'layer-name-pattern'?: StringRule;
  /**
   * Disallow deprecated media types
   * https://stylelint.io/user-guide/rules/media-type-no-deprecated/
   *
   * @default true
   */
  'media-type-no-deprecated'?: BooleanRule;
  /**
   * Disallow invalid named grid areas
   * https://stylelint.io/user-guide/rules/named-grid-areas-no-invalid/
   *
   * @default true
   */
  'named-grid-areas-no-invalid'?: BooleanRule;
  /**
   * Disallow missing scoping root for nesting selectors
   * https://stylelint.io/user-guide/rules/nesting-selector-no-missing-scoping-root/
   *
   * @default true
   */
  'nesting-selector-no-missing-scoping-root'?: BooleanRule;
  /**
   * Disallow duplicate `@import` rules
   * https://stylelint.io/user-guide/rules/no-duplicate-at-import-rules/
   *
   * @default true
   */
  'no-duplicate-at-import-rules'?: BooleanRule;
  /**
   * Disallow invalid position `@import` rules
   * https://stylelint.io/user-guide/rules/no-invalid-position-at-import-rule/
   *
   * @default true
   */
  'no-invalid-position-at-import-rule'?: BooleanRule;
  /**
   * Disallow invalid position declarations
   * https://stylelint.io/user-guide/rules/no-invalid-position-declaration/
   *
   * @default true
   */
  'no-invalid-position-declaration'?: BooleanRule;
  /**
   * Disallow irregular whitespace
   * https://stylelint.io/user-guide/rules/no-irregular-whitespace/
   *
   * @default true
   */
  'no-irregular-whitespace'?: BooleanRule;
  /**
   * Specify explicit or implicit nesting notation for relative selectors
   * https://stylelint.io/user-guide/rules/relative-selector-nesting-notation/
   */
  'relative-selector-nesting-notation'?: null | 'explicit' | 'implicit' | ['explicit' | 'implicit', CoreRule];
  /**
   * Disallow invalid syntax strings
   * https://stylelint.io/user-guide/rules/syntax-string-no-invalid/
   *
   * @default true
   */
  'syntax-string-no-invalid'?: BooleanRule;
  /**
   * Specify flow-relative or physical layout mappings for value keywords
   * https://stylelint.io/user-guide/rules/value-keyword-layout-mappings/
   */
  'value-keyword-layout-mappings'?: null | 'flow-relative' | 'physical' | ['flow-relative' | 'physical', CoreRule];
  /**
   * Disallow invalid values
   * https://stylelint.io/user-guide/rules/value-no-invalid/
   *
   * @default true
   */
  'value-no-invalid'?: BooleanRule;
  /**
   * Specify a list of value types that require custom properties
   * https://stylelint.io/user-guide/rules/value-type-custom-property-required-list/
   */
  'value-type-custom-property-required-list'?: StringListRule;
  [k: string]: unknown | undefined;
}
export interface KeyframeDeclaration {
  /**
   * Disallow !important within keyframe declarations
   *
   * @default true
   */
  'keyframe-declaration-no-important'?: BooleanRule;
  [k: string]: unknown | undefined;
}
export interface Length {
  /**
   * Disallow units for zero lengths
   *
   * @default true
   */
  'length-zero-no-unit'?: BooleanRule;
  [k: string]: unknown | undefined;
}
export interface Lightness {
  /**
   * Specify number or percentage notation for lightness
   */
  'lightness-notation'?:
    | 'percentage'
    | 'number'
    | null
    | ((['percentage' | 'number' | null] | ['percentage' | 'number' | null, LightnessNotationCoreRule]) & unknown[]);
  [k: string]: unknown | undefined;
}
export interface LightnessNotationCoreRule {
  disableFix?: boolean;
  /**
   * Custom message that will be used in errors and warnings
   */
  message?: string;
  reportDisables?: boolean;
  /**
   * Message status
   */
  severity?: 'warning' | 'error';
  url?: string;
}
export interface MediaFeature {
  /**
   * Require a single space or disallow whitespace after the colon in media features
   * @deprecated
   */
  'media-feature-colon-space-after'?: AlwaysNeverRule;
  /**
   * Require a single space or disallow whitespace before the colon in media features
   * @deprecated
   */
  'media-feature-colon-space-before'?: AlwaysNeverRule;
  /**
   * Specify lowercase or uppercase for media feature names
   * @deprecated
   */
  'media-feature-name-case'?: LowerUpperRule;
  /**
   * Disallow unknown media feature names
   */
  'media-feature-name-no-unknown'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignoreMediaFeatureNames?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignoreMediaFeatureNames?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow unknown values for media features
   */
  'media-feature-name-value-no-unknown'?: true | null | (([true | null] | [true | null, CoreRule]) & unknown[]);
  /**
   * Disallow vendor prefixes for media feature names
   *
   * @default true
   */
  'media-feature-name-no-vendor-prefix'?: BooleanRule;
  /**
   * Specify a list of allowed name and unit pairs within media features
   */
  'media-feature-name-unit-allowed-list'?:
    | {
        [k: string]: string | string[] | undefined;
      }
    | null
    | ((
        | [
            {
              [k: string]: string | string[] | undefined;
            } | null
          ]
        | [
            {
              [k: string]: string | string[] | undefined;
            } | null,
            MediaFeatureNameUnitAllowedListCoreRule
          ]
      ) &
        unknown[]);
  /**
   * Disallow missing punctuation for non-boolean media features
   *
   * @default true
   */
  'media-feature-no-missing-punctuation'?: BooleanRule;
  /**
   * Require a single space or disallow whitespace on the inside of the parentheses within media features
   * @deprecated
   */
  'media-feature-parentheses-space-inside'?: AlwaysNeverRule;
  /**
   * Specify context or prefix notation for media feature ranges
   */
  'media-feature-range-notation'?:
    | 'prefix'
    | 'context'
    | null
    | ((['prefix' | 'context' | null] | ['prefix' | 'context' | null, CoreRule]) & unknown[]);
  /**
   * Require a single space or disallow whitespace after the range operator in media features
   * @deprecated
   */
  'media-feature-range-operator-space-after'?: AlwaysNeverRule;
  /**
   * Require a single space or disallow whitespace before the range operator in media features
   * @deprecated
   */
  'media-feature-range-operator-space-before'?: AlwaysNeverRule;
  /**
   * Specify a list of allowed media feature names
   * https://stylelint.io/user-guide/rules/media-feature-name-allowed-list/
   */
  'media-feature-name-allowed-list'?: StringListRule;
  /**
   * Specify a list of disallowed media feature names
   * https://stylelint.io/user-guide/rules/media-feature-name-disallowed-list/
   */
  'media-feature-name-disallowed-list'?: StringListRule;
  /**
   * Specify a list of allowed media feature name and value pairs
   * https://stylelint.io/user-guide/rules/media-feature-name-value-allowed-list/
   */
  'media-feature-name-value-allowed-list'?: ObjectRule;
  [k: string]: unknown | undefined;
}
export interface MediaFeatureNameUnitAllowedListCoreRule {
  disableFix?: boolean;
  /**
   * Custom message that will be used in errors and warnings
   */
  message?: string;
  reportDisables?: boolean;
  /**
   * Message status
   */
  severity?: 'warning' | 'error';
  url?: string;
}
export interface MediaQuery {
  /**
   * Disallow invalid media queries
   */
  'media-query-no-invalid'?: true | null | (([true | null] | [true | null, CoreRule]) & unknown[]);
  [k: string]: unknown | undefined;
}
export interface MediaQueryList {
  /**
   * Require a newline or disallow whitespace after the commas of media query lists
   * @deprecated
   */
  'media-query-list-comma-newline-after'?: NewlineRule;
  /**
   * Require a newline or disallow whitespace before the commas of media query lists
   * @deprecated
   */
  'media-query-list-comma-newline-before'?: NewlineRule;
  /**
   * Require a single space or disallow whitespace after the commas of media query lists
   * @deprecated
   */
  'media-query-list-comma-space-after'?: SpaceRule;
  /**
   * Require a single space or disallow whitespace before the commas of media query lists
   * @deprecated
   */
  'media-query-list-comma-space-before'?: SpaceRule;
  [k: string]: unknown | undefined;
}
export interface Number {
  /**
   * Require or disallow a leading zero for fractional numbers less than 1
   * @deprecated
   */
  'number-leading-zero'?: AlwaysNeverRule;
  /**
   * Limit the number of decimal places allowed in numbers
   */
  'number-max-precision'?: IntegerRule;
  /**
   * Disallow trailing zeros in numbers
   * @deprecated
   * @default true
   */
  'number-no-trailing-zeros'?: BooleanRule;
  [k: string]: unknown | undefined;
}
export interface Property {
  /**
   * Specify a list of allowed properties
   * https://stylelint.io/user-guide/rules/property-allowed-list/
   */
  'property-allowed-list'?: StringListRule;
  /**
   * Specify a blacklist of disallowed properties
   */
  'property-blacklist'?: ArrayStringRule;
  /**
   * Specify lowercase or uppercase for properties
   * @deprecated
   */
  'property-case'?: LowerUpperRule;
  /**
   * Specify a list of disallowed properties
   * https://stylelint.io/user-guide/rules/property-disallowed-list/
   */
  'property-disallowed-list'?: StringListRule;
  /**
   * Specify flow-relative or physical layout mappings for properties
   * https://stylelint.io/user-guide/rules/property-layout-mappings/
   */
  'property-layout-mappings'?: null | 'flow-relative' | 'physical' | ['flow-relative' | 'physical', CoreRule];
  /**
   * Disallow deprecated properties
   * https://stylelint.io/user-guide/rules/property-no-deprecated/
   *
   * @default true
   */
  'property-no-deprecated'?: BooleanRule;
  /**
   * Disallow unknown properties
   */
  'property-no-unknown'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignoreProperties?: SimpleArrayStringRule;
              /**
               * If `true`, this rule will check vendor-prefixed properties
               */
              checkPrefixed?: boolean;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignoreProperties?: SimpleArrayStringRule;
              /**
               * If `true`, this rule will check vendor-prefixed properties
               */
              checkPrefixed?: boolean;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow vendor prefixes for properties
   *
   * @default true
   */
  'property-no-vendor-prefix'?: BooleanRule;
  /**
   * Specify a whitelist of allowed properties
   */
  'property-whitelist'?: ArrayStringRule;
  [k: string]: unknown | undefined;
}
export interface RootRule {
  /**
   * Disallow standard properties inside `:root` rules
   *
   * @default true
   */
  'root-no-standard-properties'?: BooleanRule;
  [k: string]: unknown | undefined;
}
export interface Rule {
  /**
   * Require or disallow an empty line before rules
   * https://stylelint.io/user-guide/rules/rule-empty-line-before/
   */
  'rule-empty-line-before'?:
    | null
    | 'always'
    | 'never'
    | 'always-multi-line'
    | 'never-multi-line'
    | ['always' | 'never' | 'always-multi-line' | 'never-multi-line', CoreRule];
  /**
   * Require or disallow an empty line before nested rules
   */
  'rule-nested-empty-line-before'?:
    | null
    | 'always'
    | 'never'
    | 'always-multi-line'
    | 'never-multi-line'
    | []
    | [
        (
          | 'always'
          | 'never'
          | 'always-multi-line'
          | 'never-multi-line'
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * Reverse the primary option if the rule is the first in a block
               */
              except?: ['first-nested', ...'first-nested'[]];
              /**
               * Ignore rules that come after a comment
               */
              ignore?: ['after-comment', ...'after-comment'[]];
              [k: string]: unknown | undefined;
            })
        ),
        (
          | 'always'
          | 'never'
          | 'always-multi-line'
          | 'never-multi-line'
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * Reverse the primary option if the rule is the first in a block
               */
              except?: ['first-nested', ...'first-nested'[]];
              /**
               * Ignore rules that come after a comment
               */
              ignore?: ['after-comment', ...'after-comment'[]];
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Require rules to be nested in specific at-rules
   * https://stylelint.io/user-guide/rules/rule-nesting-at-rule-required-list/
   */
  'rule-nesting-at-rule-required-list'?: StringListRule;
  /**
   * Require or disallow an empty line before non-nested rules
   */
  'rule-non-nested-empty-line-before'?:
    | null
    | 'always'
    | 'never'
    | 'always-multi-line'
    | 'never-multi-line'
    | []
    | [
        (
          | 'always'
          | 'never'
          | 'always-multi-line'
          | 'never-multi-line'
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * Reverse the primary option if the rule is the first in a block
               */
              except?: ['after-single-line-comment', ...'after-single-line-comment'[]];
              /**
               * Ignore rules that come after a comment
               */
              ignore?: ['after-comment', ...'after-comment'[]];
              [k: string]: unknown | undefined;
            })
        ),
        (
          | 'always'
          | 'never'
          | 'always-multi-line'
          | 'never-multi-line'
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * Reverse the primary option if the rule is the first in a block
               */
              except?: ['after-single-line-comment', ...'after-single-line-comment'[]];
              /**
               * Ignore rules that come after a comment
               */
              ignore?: ['after-comment', ...'after-comment'[]];
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Specify a list of disallowed properties for selectors within rules
   * https://stylelint.io/user-guide/rules/rule-selector-property-disallowed-list/
   */
  'rule-selector-property-disallowed-list'?: ObjectRule;
  [k: string]: unknown | undefined;
}
export interface Selector {
  /**
   * Disallow unmatchable An+B selectors
   */
  'selector-anb-no-unmatchable'?:
    true | null | (([true | null] | [true | null, SelectorAnbNoUnmatchableCoreRule]) & unknown[]);
  /**
   * Require a single space or disallow whitespace on the inside of the brackets within attribute selector
   * @deprecated
   */
  'selector-attribute-brackets-space-inside'?: AlwaysNeverRule;
  /**
   * Specify a blacklist of disallowed attribute operators
   */
  'selector-attribute-operator-blacklist'?: ArrayStringRule;
  /**
   * Require a single space or disallow whitespace after operators within attribute selectors
   * @deprecated
   */
  'selector-attribute-operator-space-after'?: AlwaysNeverRule;
  /**
   * Require a single space or disallow whitespace before operators within attribute selectors
   * @deprecated
   */
  'selector-attribute-operator-space-before'?: AlwaysNeverRule;
  /**
   * Specify a whitelist of allowed attribute operators
   */
  'selector-attribute-operator-whitelist'?: ArrayStringRule;
  /**
   * Require or disallow quotes for attribute values
   */
  'selector-attribute-quotes'?: AlwaysNeverRule;
  /**
   * Specify a pattern for class selectors
   */
  'selector-class-pattern'?:
    | null
    | string
    | [
        (
          | string
          | (CoreRule & {
              /**
               * This option will resolve nested selectors with `&` interpolation
               *
               * @default false
               */
              resolveNestedSelectors?: boolean;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | string
          | (CoreRule & {
              /**
               * This option will resolve nested selectors with `&` interpolation
               *
               * @default false
               */
              resolveNestedSelectors?: boolean;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Require a single space or disallow whitespace after the combinators of selectors
   * @deprecated
   */
  'selector-combinator-space-after'?: AlwaysNeverRule;
  /**
   * Require a single space or disallow whitespace before the combinators of selectors
   * @deprecated
   */
  'selector-combinator-space-before'?: AlwaysNeverRule;
  /**
   * Disallow non-space characters for descendant combinators of selectors
   * @deprecated
   * @default true
   */
  'selector-descendant-combinator-no-non-space'?: BooleanRule;
  /**
   * Specify a pattern for id selectors
   */
  'selector-id-pattern'?: StringRule;
  /**
   * Limit the number of compound selectors in a selector
   */
  'selector-max-compound-selectors'?: IntegerRule;
  /**
   * Limit the specificity of selectors
   */
  'selector-max-specificity'?: StringRule;
  /**
   * Specify a pattern for the selectors of rules nested within rules
   */
  'selector-nested-pattern'?: StringRule;
  /**
   * Disallow attribute selectors
   *
   * @default true
   */
  'selector-no-attribute'?: BooleanRule;
  /**
   * Disallow combinators in selectors
   *
   * @default true
   */
  'selector-no-combinator'?: BooleanRule;
  /**
   * Disallow id selectors
   *
   * @default true
   */
  'selector-no-id'?: BooleanRule;
  /**
   * Disallow qualifying a selector by type
   */
  'selector-no-qualifying-type'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignore?: ['attribute' | 'class' | 'id', ...('attribute' | 'class' | 'id')[]];
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignore?: ['attribute' | 'class' | 'id', ...('attribute' | 'class' | 'id')[]];
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow type selectors
   */
  'selector-no-type'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignore?: ['compounded' | 'descendant', ...('compounded' | 'descendant')[]];
              ignoreTypes?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignore?: ['compounded' | 'descendant', ...('compounded' | 'descendant')[]];
              ignoreTypes?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow the universal selector
   *
   * @default true
   */
  'selector-no-universal'?: BooleanRule;
  /**
   * Disallow vendor prefixes for selectors
   *
   * @default true
   */
  'selector-no-vendor-prefix'?: BooleanRule;
  /**
   * Specify lowercase or uppercase for pseudo-class selectors
   * @deprecated
   */
  'selector-pseudo-class-case'?: LowerUpperRule;
  /**
   * Disallow unknown pseudo-class selectors
   */
  'selector-pseudo-class-no-unknown'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignorePseudoClasses?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignorePseudoClasses?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Require a single space or disallow whitespace on the inside of the parentheses within pseudo-class selectors
   * @deprecated
   */
  'selector-pseudo-class-parentheses-space-inside'?: AlwaysNeverRule;
  /**
   * Specify a whitelist of allowed pseudo-class selectors
   */
  'selector-pseudo-class-whitelist'?: ArrayStringRule;
  /**
   * Specify lowercase or uppercase for pseudo-element selectors
   * @deprecated
   */
  'selector-pseudo-element-case'?: LowerUpperRule;
  /**
   * Specify single or double colon notation for applicable pseudo-elements
   */
  'selector-pseudo-element-colon-notation'?: SingleDoubleRule;
  /**
   * Disallow unknown pseudo-element selectors
   */
  'selector-pseudo-element-no-unknown'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignorePseudoElements?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignorePseudoElements?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow the composition of :root in selectors
   *
   * @default true
   */
  'selector-root-no-composition'?: BooleanRule;
  /**
   * Specify lowercase or uppercase for type selectors
   */
  'selector-type-case'?: LowerUpperRule;
  /**
   * Disallow unknown type selectors
   */
  'selector-type-no-unknown'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignoreTypes?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignoreTypes?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Limit the number of adjacent empty lines within selectors
   * @deprecated
   */
  'selector-max-empty-lines'?: IntegerRule;
  /**
   * Specify a list of disallowed attribute names
   * https://stylelint.io/user-guide/rules/selector-attribute-name-disallowed-list/
   */
  'selector-attribute-name-disallowed-list'?: StringListRule;
  /**
   * Specify a list of allowed attribute operators
   * https://stylelint.io/user-guide/rules/selector-attribute-operator-allowed-list/
   */
  'selector-attribute-operator-allowed-list'?: StringListRule;
  /**
   * Specify a list of disallowed attribute operators
   * https://stylelint.io/user-guide/rules/selector-attribute-operator-disallowed-list/
   */
  'selector-attribute-operator-disallowed-list'?: StringListRule;
  /**
   * Specify a list of allowed combinators
   * https://stylelint.io/user-guide/rules/selector-combinator-allowed-list/
   */
  'selector-combinator-allowed-list'?: StringListRule;
  /**
   * Specify a list of disallowed combinators
   * https://stylelint.io/user-guide/rules/selector-combinator-disallowed-list/
   */
  'selector-combinator-disallowed-list'?: StringListRule;
  /**
   * Specify a list of disallowed selectors
   * https://stylelint.io/user-guide/rules/selector-disallowed-list/
   */
  'selector-disallowed-list'?: StringListRule;
  /**
   * Limit the number of attribute selectors in a selector
   * https://stylelint.io/user-guide/rules/selector-max-attribute/
   */
  'selector-max-attribute'?: IntegerRule;
  /**
   * Limit the number of classes in a selector
   * https://stylelint.io/user-guide/rules/selector-max-class/
   */
  'selector-max-class'?: IntegerRule;
  /**
   * Limit the number of combinators in a selector
   * https://stylelint.io/user-guide/rules/selector-max-combinators/
   */
  'selector-max-combinators'?: IntegerRule;
  /**
   * Limit the number of ID selectors in a selector
   * https://stylelint.io/user-guide/rules/selector-max-id/
   */
  'selector-max-id'?: IntegerRule;
  /**
   * Limit the number of pseudo-classes in a selector
   * https://stylelint.io/user-guide/rules/selector-max-pseudo-class/
   */
  'selector-max-pseudo-class'?: IntegerRule;
  /**
   * Limit the number of type selectors in a selector
   * https://stylelint.io/user-guide/rules/selector-max-type/
   */
  'selector-max-type'?: IntegerRule;
  /**
   * Limit the number of universal selectors in a selector
   * https://stylelint.io/user-guide/rules/selector-max-universal/
   */
  'selector-max-universal'?: IntegerRule;
  /**
   * Disallow deprecated selectors
   * https://stylelint.io/user-guide/rules/selector-no-deprecated/
   *
   * @default true
   */
  'selector-no-deprecated'?: BooleanRule;
  /**
   * Disallow invalid selectors
   * https://stylelint.io/user-guide/rules/selector-no-invalid/
   *
   * @default true
   */
  'selector-no-invalid'?: BooleanRule;
  /**
   * Disallow unmatchable selectors
   * https://stylelint.io/user-guide/rules/selector-no-unmatchable/
   *
   * @default true
   */
  'selector-no-unmatchable'?: BooleanRule;
  /**
   * Specify simple or complex notation for `:not()` pseudo-class selectors
   * https://stylelint.io/user-guide/rules/selector-not-notation/
   */
  'selector-not-notation'?: null | 'simple' | 'complex' | ['simple' | 'complex', CoreRule];
  /**
   * Specify a list of allowed pseudo-class selectors
   * https://stylelint.io/user-guide/rules/selector-pseudo-class-allowed-list/
   */
  'selector-pseudo-class-allowed-list'?: StringListRule;
  /**
   * Specify a list of disallowed pseudo-class selectors
   * https://stylelint.io/user-guide/rules/selector-pseudo-class-disallowed-list/
   */
  'selector-pseudo-class-disallowed-list'?: StringListRule;
  /**
   * Specify a list of allowed pseudo-element selectors
   * https://stylelint.io/user-guide/rules/selector-pseudo-element-allowed-list/
   */
  'selector-pseudo-element-allowed-list'?: StringListRule;
  /**
   * Specify a list of disallowed pseudo-element selectors
   * https://stylelint.io/user-guide/rules/selector-pseudo-element-disallowed-list/
   */
  'selector-pseudo-element-disallowed-list'?: StringListRule;
  [k: string]: unknown | undefined;
}
export interface SelectorAnbNoUnmatchableCoreRule {
  disableFix?: boolean;
  /**
   * Custom message that will be used in errors and warnings
   */
  message?: string;
  reportDisables?: boolean;
  /**
   * Message status
   */
  severity?: 'warning' | 'error';
  url?: string;
}
export interface SelectorList {
  /**
   * Require a newline or disallow whitespace after the commas of selector lists
   * @deprecated
   */
  'selector-list-comma-newline-after'?: NewlineRule;
  /**
   * Require a newline or disallow whitespace before the commas of selector lists
   * @deprecated
   */
  'selector-list-comma-newline-before'?: NewlineRule;
  /**
   * Require a single space or disallow whitespace after the commas of selector lists
   * @deprecated
   */
  'selector-list-comma-space-after'?: SpaceRule;
  /**
   * Require a single space or disallow whitespace before the commas of selector lists
   * @deprecated
   */
  'selector-list-comma-space-before'?: SpaceRule;
  [k: string]: unknown | undefined;
}
export interface ShorthandProperty {
  /**
   * Disallow redundant values in shorthand properties
   *
   * @default true
   */
  'shorthand-property-no-redundant-values'?: BooleanRule;
  [k: string]: unknown | undefined;
}
export interface String {
  /**
   * Disallow (unescaped) newlines in strings
   *
   * @default true
   */
  'string-no-newline'?: BooleanRule;
  /**
   * Specify single or double quotes around strings
   * @deprecated
   */
  'string-quotes'?: SingleDoubleRule;
  [k: string]: unknown | undefined;
}
export interface StylelintDisableComment {
  /**
   * Require a reason comment before or after `stylelint-disable` comments
   */
  'stylelint-disable-reason'?:
    | null
    | 'always-before'
    | 'always-after'
    | []
    | [
        'always-before' | 'always-after' | {[k: string]: never} | CoreRule,
        'always-before' | 'always-after' | {[k: string]: never} | CoreRule
      ];
  [k: string]: unknown | undefined;
}
export interface Time {
  /**
   * Limit the minimum number of milliseconds for time values
   * https://stylelint.io/user-guide/rules/time-min-milliseconds/
   */
  'time-min-milliseconds'?: IntegerRule;
  /**
   * Disallow `animation` and `transition` less than or equal to 100ms
   *
   * @default true
   */
  'time-no-imperceptible'?: BooleanRule;
  [k: string]: unknown | undefined;
}
export interface Unit {
  /**
   * Specify a list of allowed units
   * https://stylelint.io/user-guide/rules/unit-allowed-list/
   */
  'unit-allowed-list'?: StringListRule;
  /**
   * Specify a blacklist of disallowed units
   */
  'unit-blacklist'?: UnitRule;
  /**
   * Specify lowercase or uppercase for units
   * @deprecated
   */
  'unit-case'?: LowerUpperRule;
  /**
   * Specify a list of disallowed units
   * https://stylelint.io/user-guide/rules/unit-disallowed-list/
   */
  'unit-disallowed-list'?: StringListRule;
  /**
   * Specify flow-relative or physical layout mappings for units
   * https://stylelint.io/user-guide/rules/unit-layout-mappings/
   */
  'unit-layout-mappings'?: null | 'flow-relative' | 'physical' | ['flow-relative' | 'physical', CoreRule];
  /**
   * Disallow unknown units
   */
  'unit-no-unknown'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignoreUnits?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignoreUnits?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Specify a whitelist of allowed units
   */
  'unit-whitelist'?: UnitRule;
  [k: string]: unknown | undefined;
}
export interface Value {
  /**
   * Specify lowercase or uppercase for keywords values
   */
  'value-keyword-case'?:
    | null
    | 'lower'
    | 'upper'
    | []
    | [
        (
          | 'lower'
          | 'upper'
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * Ignore case of keywords values
               */
              ignoreKeywords?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | 'lower'
          | 'upper'
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * Ignore case of keywords values
               */
              ignoreKeywords?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow vendor prefixes for values
   *
   * @default true
   */
  'value-no-vendor-prefix'?: BooleanRule;
  [k: string]: unknown | undefined;
}
export interface ValueList {
  /**
   * Require a newline or disallow whitespace after the commas of value lists
   * @deprecated
   */
  'value-list-comma-newline-after'?: NewlineRule;
  /**
   * Require a newline or disallow whitespace before the commas of value lists
   * @deprecated
   */
  'value-list-comma-newline-before'?: NewlineRule;
  /**
   * Require a single space or disallow whitespace after the commas of value lists
   * @deprecated
   */
  'value-list-comma-space-after'?: SpaceRule;
  /**
   * Require a single space or disallow whitespace before the commas of value lists
   * @deprecated
   */
  'value-list-comma-space-before'?: SpaceRule;
  /**
   * Limit the number of adjacent empty lines within value lists
   * @deprecated
   */
  'value-list-max-empty-lines'?: IntegerRule;
  [k: string]: unknown | undefined;
}
