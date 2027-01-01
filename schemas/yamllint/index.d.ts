/* eslint-disable */

/**
 * yamllint uses a set of rules to check YAML source files for problems.
 */
export type Yamllint = Ignorable & {
  /**
   * When writing a custom configuration file, you don’t need to redefine every rule. Just extend the default configuration (or any already-existing configuration file).
   *
   * @default "default"
   */
  extends?: string;
  /**
   * To configure what yamllint should consider as YAML files when listing directories, set yaml-files configuration option.
   *
   * @default ["*.yaml","*.yml",".yamllint"]
   */
  'yaml-files'?: string[];
  /**
   * This is passed to Python's locale.setlocale.
   */
  locale?: string;
  /**
   * When linting a document with yamllint, a series of rules are checked against. A configuration file can be used to enable or disable these rules, to set their level (error or warning), but also to tweak their options.
   */
  rules?: {
    /**
     * Use this rule to report duplicated anchors and aliases referencing undeclared anchors.
     *
     * @default "enable"
     */
    anchors?:
      | Toggle
      | (Rule & {
          /**
           * Set forbid-undeclared-aliases to true to avoid aliases that reference an anchor that hasn't been declared (either not declared at all, or declared later in the document).
           *
           * @default true
           */
          'forbid-undeclared-aliases'?: boolean;
          /**
           * Set forbid-duplicated-anchors to true to avoid duplications of a same anchor.
           *
           * @default false
           */
          'forbid-duplicated-anchors'?: boolean;
          /**
           * Set forbid-unused-anchors to true to avoid anchors being declared but not used anywhere in the YAML document via alias.
           *
           * @default false
           */
          'forbid-unused-anchors'?: boolean;
        });
    /**
     * @default "enable"
     */
    braces?: Braces;
    /**
     * @default "enable"
     */
    brackets?: Brackets;
    /**
     * @default "enable"
     */
    colons?: Colons;
    /**
     * @default "enable"
     */
    commas?: Commas;
    /**
     * @default {"level":"warning"}
     */
    comments?: Comments;
    /**
     * @default {"level":"warning"}
     */
    'comments-indentation'?: CommentsIndentation;
    /**
     * @default "disable"
     */
    'document-end'?: DocumentEnd;
    /**
     * @default {"level":"warning"}
     */
    'document-start'?: DocumentStart;
    /**
     * @default "enable"
     */
    'empty-lines'?: EmptyLines;
    /**
     * @default "disable"
     */
    'empty-values'?: EmptyValues;
    /**
     * @default "disable"
     */
    'float-values'?: FloatValues;
    /**
     * @default "enable"
     */
    hyphens?: Hyphens;
    /**
     * @default "enable"
     */
    indentation?: Indentation;
    /**
     * @default "enable"
     */
    'key-duplicates'?: KeyDuplicates;
    /**
     * @default "disable"
     */
    'key-ordering'?: KeyOrdering;
    /**
     * @default "enable"
     */
    'line-length'?: LineLength;
    /**
     * @default "enable"
     */
    'new-line-at-end-of-file'?: NewLineAtEndOfFile;
    /**
     * @default "enable"
     */
    'new-lines'?: NewLines;
    /**
     * @default "disable"
     */
    'octal-values'?: OctalValues;
    /**
     * @default "disable"
     */
    'quoted-strings'?: QuotedStrings;
    /**
     * @default "enable"
     */
    'trailing-spaces'?: TrailingSpaces;
    /**
     * @default {"level":"warning"}
     */
    truthy?: Truthy;
  };
};
export type Ignorable = (
  | {
      ignore?: never;
    }
  | {
      'ignore-from-file'?: never;
    }
) & {
  ignore?: string | string[];
  'ignore-from-file'?: string | string[];
  [k: string]: unknown | undefined;
};
export type Toggle = 'enable' | 'disable' | boolean;
export type Rule = Ignorable & {
  /**
   * @default "error"
   */
  level?: 'error' | 'warning';
  [k: string]: unknown | undefined;
};
/**
 * Use this rule to control the use of flow mappings or number of spaces inside braces ({ and }).
 */
export type Braces =
  | Toggle
  | (Rule & {
      /**
       * forbid is used to forbid the use of flow mappings which are denoted by surrounding braces ({ and }). Use true to forbid the use of flow mappings completely. Use non-empty to forbid the use of all flow mappings except for empty ones.
       *
       * @default false
       */
      forbid?: Forbid;
      /**
       * Minimum Spaces Inside
       *
       * min-spaces-inside defines the minimal number of spaces required inside braces (use -1 to disable).
       *
       * @default 0
       */
      'min-spaces-inside'?: number;
      /**
       * Maximum Spaces Inside
       *
       * max-spaces-inside defines the maximal number of spaces allowed inside braces (use -1 to disable).
       *
       * @default 0
       */
      'max-spaces-inside'?: number;
      /**
       * Minimum Spaces Inside Empty
       *
       * min-spaces-inside-empty defines the minimal number of spaces required inside empty braces. (use -1 to default to the value for min-spaces-inside)
       *
       * @default -1
       */
      'min-spaces-inside-empty'?: number;
      /**
       * Maximum Spaces Inside Empty
       *
       * max-spaces-inside-empty defines the maximal number of spaces allowed inside empty braces. (use -1 to default to the value for max-spaces-inside)
       *
       * @default -1
       */
      'max-spaces-inside-empty'?: number;
    });
export type Forbid = boolean | 'non-empty';
/**
 * Use this rule to control the use of flow sequences or the number of spaces inside brackets ([ and ]).
 */
export type Brackets =
  | Toggle
  | (Rule & {
      /**
       * forbid is used to forbid the use of flow sequences which are denoted by surrounding brackets ([ and ]). Use true to forbid the use of flow sequences completely. Use non-empty to forbid the use of all flow sequences except for empty ones.
       *
       * @default false
       */
      forbid?: Forbid;
      /**
       * Minimum Spaces Inside
       *
       * min-spaces-inside defines the minimal number of spaces required inside brackets (use -1 to disable).
       *
       * @default 0
       */
      'min-spaces-inside'?: number;
      /**
       * Maximum Spaces Inside
       *
       * max-spaces-inside defines the maximal number of spaces allowed inside brackets (use -1 to disable).
       *
       * @default 0
       */
      'max-spaces-inside'?: number;
      /**
       * Minimum Spaces Inside Empty
       *
       * min-spaces-inside-empty defines the minimal number of spaces required inside empty brackets. (use -1 to default to the value for min-spaces-inside)
       *
       * @default -1
       */
      'min-spaces-inside-empty'?: number;
      /**
       * Maximum Spaces Inside Empty
       *
       * max-spaces-inside-empty defines the maximal number of spaces allowed inside empty brackets. (use -1 to default to the value for max-spaces-inside)
       *
       * @default -1
       */
      'max-spaces-inside-empty'?: number;
    });
/**
 * Use this rule to control the number of spaces before and after colons (:).
 */
export type Colons =
  | Toggle
  | (Rule & {
      /**
       * Maximum Spaces Before
       *
       * max-spaces-before defines the maximal number of spaces allowed before colons (use -1 to disable).
       *
       * @default 0
       */
      'max-spaces-before'?: number;
      /**
       * Maximum Spaces After
       *
       * max-spaces-after defines the maximal number of spaces allowed after colons (use -1 to disable).
       *
       * @default 0
       */
      'max-spaces-after'?: number;
    });
/**
 * Use this rule to control the number of spaces before and after commas (,).
 */
export type Commas =
  | Toggle
  | (Rule & {
      /**
       * Maximum Spaces Before
       *
       * max-spaces-before defines the maximal number of spaces allowed before commas (use -1 to disable).
       *
       * @default 0
       */
      'max-spaces-before'?: number;
      /**
       * Minimum Spaces After
       *
       * min-spaces-after defines the minimal number of spaces required after commas.
       *
       * @default 1
       */
      'min-spaces-after'?: number;
      /**
       * Maximum Spaces After
       *
       * max-spaces-after defines the maximal number of spaces allowed after commas (use -1 to disable).
       *
       * @default 1
       */
      'max-spaces-after'?: number;
    });
/**
 * Use this rule to control the position and formatting of comments.
 */
export type Comments =
  | Toggle
  | (Rule & {
      /**
       * Use require-starting-space to require a space character right after the #. Set to true to enable, false to disable.
       *
       * @default true
       */
      'require-starting-space'?: boolean;
      /**
       * Use ignore-shebangs to ignore a shebang at the beginning of the file when require-starting-space is set.
       *
       * @default true
       */
      'ignore-shebangs'?: boolean;
      /**
       * Minimum Spaces From Content
       *
       * min-spaces-from-content is used to visually separate inline comments from content. It defines the minimal required number of spaces between a comment and its preceding content (use -1 to disable).
       *
       * @default 2
       */
      'min-spaces-from-content'?: number;
    });
/**
 * Use this rule to force comments to be indented like content.
 */
export type CommentsIndentation = Toggle | Rule;
/**
 * Use this rule to require or forbid the use of document end marker (...).
 */
export type DocumentEnd =
  | Toggle
  | (Rule & {
      /**
       * Set present to true when the document end marker is required, or to false when it is forbidden.
       *
       * @default true
       */
      present?: boolean;
    });
/**
 * Use this rule to require or forbid the use of document start marker (---).
 */
export type DocumentStart =
  | Toggle
  | (Rule & {
      /**
       * Set present to true when the document start marker is required, or to false when it is forbidden.
       *
       * @default true
       */
      present?: boolean;
    });
/**
 * Use this rule to set a maximal number of allowed consecutive blank lines.
 */
export type EmptyLines =
  | Toggle
  | (Rule & {
      /**
       * Maximum
       *
       * max defines the maximal number of empty lines allowed in the document.
       *
       * @default 2
       */
      max?: number;
      /**
       * Maximum Start
       *
       * max-start defines the maximal number of empty lines allowed at the beginning of the file. This option takes precedence over max.
       *
       * @default 0
       */
      'max-start'?: number;
      /**
       * Maximum End
       *
       * max-end defines the maximal number of empty lines allowed at the end of the file. This option takes precedence over max.
       *
       * @default 0
       */
      'max-end'?: number;
    });
/**
 * Use this rule to prevent nodes with empty content, that implicitly result in null values.
 */
export type EmptyValues =
  | Toggle
  | (Rule & {
      /**
       * Use forbid-in-block-mappings to prevent empty values in block mappings.
       *
       * @default true
       */
      'forbid-in-block-mappings'?: boolean;
      /**
       * Use forbid-in-flow-mappings to prevent empty values in flow mappings.
       *
       * @default true
       */
      'forbid-in-flow-mappings'?: boolean;
      /**
       * Use forbid-in-block-sequences to prevent empty values in block sequences.
       *
       * @default true
       */
      'forbid-in-block-sequences'?: boolean;
    });
/**
 * Use this rule to limit the permitted values for floating-point numbers. YAML permits three classes of float expressions: approximation to real numbers, positive and negative infinity and "not a number".
 */
export type FloatValues =
  | Toggle
  | (Rule & {
      /**
       * Use require-numeral-before-decimal to require floats to start with a numeral (ex 0.0 instead of .0).
       *
       * @default false
       */
      'require-numeral-before-decimal'?: boolean;
      /**
       * Use forbid-scientific-notation to forbid scientific notation.
       *
       * @default false
       */
      'forbid-scientific-notation'?: boolean;
      /**
       * Use forbid-nan to forbid NaN (not a number) values.
       *
       * @default false
       */
      'forbid-nan'?: boolean;
      /**
       * Use forbid-inf to forbid infinite values.
       *
       * @default false
       */
      'forbid-inf'?: boolean;
    });
/**
 * Use this rule to control the number of spaces after hyphens (-).
 */
export type Hyphens =
  | Toggle
  | (Rule & {
      /**
       * Maximum Spaces After
       *
       * max-spaces-after defines the maximal number of spaces allowed after hyphens.
       *
       * @default 1
       */
      'max-spaces-after'?: number;
    });
/**
 * Use this rule to control the indentation.
 */
export type Indentation =
  | Toggle
  | (Rule & {
      /**
       * @default "consistent"
       */
      spaces?: Spaces;
      /**
       * @default true
       */
      'indent-sequences'?: IndentSequences;
      /**
       * check-multi-line-strings defines whether to lint indentation in multi-line strings. Set to true to enable, false to disable.
       *
       * @default false
       */
      'check-multi-line-strings'?: boolean;
    });
/**
 * spaces defines the indentation width, in spaces. Set either to an integer (e.g. 2 or 4, representing the number of spaces in an indentation level) or to consistent to allow any number, as long as it remains the same within the file.
 */
export type Spaces =
  | number
  /**
   * consistent allows any number of spaces, as long as it remains the same within the file.
   */
  | 'consistent';
/**
 * indent-sequences defines whether block sequences should be indented or not (when in a mapping, this indentation is not mandatory - some people perceive the - as part of the indentation). Possible values: true, false, whatever and consistent.
 */
export type IndentSequences =
  | boolean
  /**
   * consistent requires either all block sequences to be indented, or none to be.
   */
  | 'consistent'
  /**
   * whatever means either indenting or not indenting individual block sequences is OK.
   */
  | 'whatever';
/**
 * Use this rule to prevent multiple entries with the same key in mappings.
 */
export type KeyDuplicates =
  | Toggle
  | (Rule & {
      /**
       * Use forbid-duplicated-merge-keys to forbid the usage of multiple merge keys <<.
       *
       * @default false
       */
      'forbid-duplicated-merge-keys'?: boolean;
    });
/**
 * Use this rule to enforce alphabetical ordering of keys in mappings. The sorting order uses the Unicode code point number as a default. As a result, the ordering is case-sensitive and not accent-friendly (see examples below). This can be changed by setting the global locale option. This allows one to sort case and accents properly.
 */
export type KeyOrdering =
  | Toggle
  | (Rule & {
      /**
       * ignored-keys is a list of PCRE regexes to ignore some keys while checking order, if they match any regex.
       *
       * Items: PCRE regex to ignore some keys while checking order.
       *
       * @default []
       */
      'ignored-keys'?: string[];
    });
/**
 * Use this rule to set a limit to lines length.
 */
export type LineLength =
  | Toggle
  | (Rule & {
      /**
       * Maximum
       *
       * max defines the maximal (inclusive) length of lines.
       *
       * @default 80
       */
      max?: number;
      /**
       * allow-non-breakable-words is used to allow non breakable words (without spaces inside) to overflow the limit. This is useful for long URLs, for instance. Use true to allow, false to forbid.
       *
       * @default true
       */
      'allow-non-breakable-words'?: boolean;
      /**
       * allow-non-breakable-inline-mappings implies allow-non-breakable-words and extends it to also allow non-breakable words in inline mappings.
       *
       * @default false
       */
      'allow-non-breakable-inline-mappings'?: boolean;
    });
/**
 * Use this rule to require a new line character (\n) at the end of files.
 *
 * The POSIX standard requires the last line to end with a new line character. All UNIX tools expect a new line at the end of files. Most text editors use this convention too.
 */
export type NewLineAtEndOfFile = Toggle | Rule;
/**
 * Use this rule to force the type of new line characters.
 */
export type NewLines =
  | Toggle
  | (Rule & {
      /**
       * @default "unix"
       */
      type?: Type;
    });
/**
 * Set type to unix to enforce UNIX-typed new line characters (\n), set type to dos to enforce DOS-typed new line characters (\r\n), or set type to platform to infer the type from the system running yamllint (\n on POSIX / UNIX / Linux / Mac OS systems or \r\n on DOS / Windows systems).
 */
export type Type = 'unix' | 'dos' | 'platform';
/**
 * Use this rule to prevent values with octal numbers. In YAML, numbers that start with 0 are interpreted as octal, but this is not always wanted. For instance 010 is the city code of Beijing, and should not be converted to 8.
 */
export type OctalValues =
  | Toggle
  | (Rule & {
      /**
       * Use forbid-implicit-octal to prevent numbers starting with 0.
       *
       * @default true
       */
      'forbid-implicit-octal'?: boolean;
      /**
       * Use forbid-explicit-octal to prevent numbers starting with 0o.
       *
       * @default false
       */
      'forbid-explicit-octal'?: boolean;
    });
/**
 * Use this rule to forbid any string values that are not quoted, or to prevent quoted strings without needing it. You can also enforce the type of the quote used.
 */
export type QuotedStrings =
  | Toggle
  | (Rule & {
      /**
       * @default "any"
       */
      'quote-type'?: QuoteType;
      /**
       * @default true
       */
      required?: Required;
      /**
       * allow-quoted-quotes allows (true) using disallowed quotes for strings with allowed quotes inside. Default false.
       *
       * @default false
       */
      'allow-quoted-quotes'?: boolean;
      /**
       * check-keys defines whether to apply the rules to keys in mappings. By default, quoted-strings rules apply only to values. Set this option to true to apply the rules to keys as well.
       *
       * @default false
       */
      'check-keys'?: boolean;
    });
/**
 * quote-type defines allowed quotes: single, double, consistent or any (default). consistent requires all quoted strings in a document to use the same quote type as the first one.
 */
export type QuoteType = 'single' | 'double' | 'consistent' | 'any';
/**
 * required defines whether using quotes in string values is required (true, default) or not (false), or only allowed when really needed (only-when-needed).
 */
export type Required = boolean | 'only-when-needed';
/**
 * Use this rule to forbid trailing spaces at the end of lines.
 */
export type TrailingSpaces = Toggle | Rule;
/**
 * Use this rule to forbid non-explicitly typed truthy values other than allowed ones (by default: true and false), for example YES or off.
 *
 * This can be useful to prevent surprises from YAML parsers transforming [yes, FALSE, Off] into [true, false, false] or {y: 1, yes: 2, on: 3, true: 4, True: 5} into {y: 1, true: 5}.
 *
 * Depending on the YAML specification version used by the YAML document, the list of truthy values can differ. In YAML 1.2, only capitalized / uppercased combinations of true and false are considered truthy, whereas in YAML 1.1 combinations of yes, no, on and off are too. To make the YAML specification version explicit in a YAML document, a %YAML 1.2 directive can be used (see example below).
 */
export type Truthy =
  | Toggle
  | (Rule & {
      /**
       * @default ["true","false"]
       */
      'allowed-values'?: AllowedValues;
      /**
       * check-keys disables verification for keys in mappings. By default, truthy rule applies to both keys and values. Set this option to false to prevent this.
       *
       * @default true
       */
      'check-keys'?: boolean;
    });
/**
 * A truthy value which will be ignored (allowed) during linting.
 */
export type AllowedValue =
  | 'TRUE'
  | 'True'
  | 'true'
  | 'FALSE'
  | 'False'
  | 'false'
  | 'YES'
  | 'Yes'
  | 'yes'
  | 'NO'
  | 'No'
  | 'no'
  | 'ON'
  | 'On'
  | 'on'
  | 'OFF'
  | 'Off'
  | 'off';
/**
 * allowed-values defines the list of truthy values which will be ignored during linting.
 */
export type AllowedValues = AllowedValue[];
