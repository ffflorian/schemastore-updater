/* eslint-disable */

export type Rule =
  | boolean
  | {
      /**
       * Severity level. Level "error" will cause exit code 2.
       *
       * @default "default"
       */
      severity?: 'default' | 'error' | 'warning' | 'warn' | 'off' | 'none';
      [k: string]: unknown | undefined;
    }
  | [unknown, ...unknown[]];
export type ArrayTypeOptions = ['array' | 'generic' | 'array-simple'];
export type NoConsoleOptions = [string, ...string[]];
export type BanTypesOptions = [BanTypesOptionsItems, ...BanTypesOptionsItems[]];
export type BanTypesOptionsItems = [string] | [string, string];
export type InterfaceNameOptions = ['always-prefix' | 'never-prefix'];
export type MemberAccessOptions =
  | [MemberAccessOptionsItem]
  | [MemberAccessOptionsItem, MemberAccessOptionsItem]
  | [MemberAccessOptionsItem, MemberAccessOptionsItem, MemberAccessOptionsItem]
  | [MemberAccessOptionsItem, MemberAccessOptionsItem, MemberAccessOptionsItem, MemberAccessOptionsItem];
export type NoInferrableTypesOptions =
  | ['ignore-params' | 'ignore-properties']
  | ['ignore-params' | 'ignore-properties', 'ignore-params' | 'ignore-properties'];
export type NoNamespaceOptions = ['allow-declarations'];
export type NoUnboundMethodOptions = ['ignore-static'];
export type NoUnusedVariableOptions =
  | [
      | 'check-parameters'
      | {
          'ignore-pattern'?: string;
        }
    ]
  | [
      (
        | 'check-parameters'
        | {
            'ignore-pattern'?: string;
          }
      ),
      (
        | 'check-parameters'
        | {
            'ignore-pattern'?: string;
          }
      )
    ];
export type PreferReadonlyOptions = 'only-inline-lambdas'[];
export type StrictBooleanExpressionsOptions =
  | [StrictBooleanExpressionsOptionsItem]
  | [StrictBooleanExpressionsOptionsItem, StrictBooleanExpressionsOptionsItem]
  | [StrictBooleanExpressionsOptionsItem, StrictBooleanExpressionsOptionsItem, StrictBooleanExpressionsOptionsItem]
  | [
      StrictBooleanExpressionsOptionsItem,
      StrictBooleanExpressionsOptionsItem,
      StrictBooleanExpressionsOptionsItem,
      StrictBooleanExpressionsOptionsItem
    ]
  | [
      StrictBooleanExpressionsOptionsItem,
      StrictBooleanExpressionsOptionsItem,
      StrictBooleanExpressionsOptionsItem,
      StrictBooleanExpressionsOptionsItem,
      StrictBooleanExpressionsOptionsItem
    ]
  | [
      StrictBooleanExpressionsOptionsItem,
      StrictBooleanExpressionsOptionsItem,
      StrictBooleanExpressionsOptionsItem,
      StrictBooleanExpressionsOptionsItem,
      StrictBooleanExpressionsOptionsItem,
      StrictBooleanExpressionsOptionsItem
    ]
  | [
      StrictBooleanExpressionsOptionsItem,
      StrictBooleanExpressionsOptionsItem,
      StrictBooleanExpressionsOptionsItem,
      StrictBooleanExpressionsOptionsItem,
      StrictBooleanExpressionsOptionsItem,
      StrictBooleanExpressionsOptionsItem,
      StrictBooleanExpressionsOptionsItem
    ]
  | [
      StrictBooleanExpressionsOptionsItem,
      StrictBooleanExpressionsOptionsItem,
      StrictBooleanExpressionsOptionsItem,
      StrictBooleanExpressionsOptionsItem,
      StrictBooleanExpressionsOptionsItem,
      StrictBooleanExpressionsOptionsItem,
      StrictBooleanExpressionsOptionsItem,
      StrictBooleanExpressionsOptionsItem
    ];
export type TypedefOptions =
  | [TypedefOptionsItem]
  | [TypedefOptionsItem, TypedefOptionsItem]
  | [TypedefOptionsItem, TypedefOptionsItem, TypedefOptionsItem]
  | [TypedefOptionsItem, TypedefOptionsItem, TypedefOptionsItem, TypedefOptionsItem]
  | [TypedefOptionsItem, TypedefOptionsItem, TypedefOptionsItem, TypedefOptionsItem, TypedefOptionsItem]
  | [
      TypedefOptionsItem,
      TypedefOptionsItem,
      TypedefOptionsItem,
      TypedefOptionsItem,
      TypedefOptionsItem,
      TypedefOptionsItem
    ]
  | [
      TypedefOptionsItem,
      TypedefOptionsItem,
      TypedefOptionsItem,
      TypedefOptionsItem,
      TypedefOptionsItem,
      TypedefOptionsItem,
      TypedefOptionsItem
    ]
  | [
      TypedefOptionsItem,
      TypedefOptionsItem,
      TypedefOptionsItem,
      TypedefOptionsItem,
      TypedefOptionsItem,
      TypedefOptionsItem,
      TypedefOptionsItem,
      TypedefOptionsItem
    ]
  | [
      TypedefOptionsItem,
      TypedefOptionsItem,
      TypedefOptionsItem,
      TypedefOptionsItem,
      TypedefOptionsItem,
      TypedefOptionsItem,
      TypedefOptionsItem,
      TypedefOptionsItem,
      TypedefOptionsItem
    ];
export type TypedefWhitespaceOptions =
  | [
      {
        'call-signature'?: 'nospace' | 'onespace' | 'space';
        'index-signature'?: 'nospace' | 'onespace' | 'space';
        parameter?: 'nospace' | 'onespace' | 'space';
        'property-declaration'?: 'nospace' | 'onespace' | 'space';
        'variable-declaration'?: 'nospace' | 'onespace' | 'space';
      }
    ]
  | [
      {
        'call-signature'?: 'nospace' | 'onespace' | 'space';
        'index-signature'?: 'nospace' | 'onespace' | 'space';
        parameter?: 'nospace' | 'onespace' | 'space';
        'property-declaration'?: 'nospace' | 'onespace' | 'space';
        'variable-declaration'?: 'nospace' | 'onespace' | 'space';
      },
      {
        'call-signature'?: 'nospace' | 'onespace' | 'space';
        'index-signature'?: 'nospace' | 'onespace' | 'space';
        parameter?: 'nospace' | 'onespace' | 'space';
        'property-declaration'?: 'nospace' | 'onespace' | 'space';
        'variable-declaration'?: 'nospace' | 'onespace' | 'space';
      }
    ];
export type AlignOptions =
  | [AlignOptionsItem]
  | [AlignOptionsItem, AlignOptionsItem]
  | [AlignOptionsItem, AlignOptionsItem, AlignOptionsItem]
  | [AlignOptionsItem, AlignOptionsItem, AlignOptionsItem, AlignOptionsItem]
  | [AlignOptionsItem, AlignOptionsItem, AlignOptionsItem, AlignOptionsItem, AlignOptionsItem];
export type ArrowParensOptions = ['ban-single-arg-parens'];
export type ArrowReturnShorthandOptions = ['multiline'];
export type BanOptions = [
  (
    | string
    | ([string] | [string, string] | [string, string, string])
    | {
        name: string | ([string] | [string, string] | [string, string, string]);
        message?: string;
      }
  ),
  ...(
    | string
    | ([string] | [string, string] | [string, string, string])
    | {
        name: string | ([string] | [string, string] | [string, string, string]);
        message?: string;
      }
  )[]
];
export type CommentFormatOptions =
  | [CommentFormatOptionsItem]
  | [CommentFormatOptionsItem, CommentFormatOptionsItem]
  | [CommentFormatOptionsItem, CommentFormatOptionsItem, CommentFormatOptionsItem]
  | [CommentFormatOptionsItem, CommentFormatOptionsItem, CommentFormatOptionsItem, CommentFormatOptionsItem];
export type CompletedDocsOptions =
  | [CompletedDocsOptionsItem]
  | [CompletedDocsOptionsItem, CompletedDocsOptionsItem]
  | [CompletedDocsOptionsItem, CompletedDocsOptionsItem, CompletedDocsOptionsItem]
  | [CompletedDocsOptionsItem, CompletedDocsOptionsItem, CompletedDocsOptionsItem, CompletedDocsOptionsItem]
  | [
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem
    ]
  | [
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem
    ]
  | [
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem
    ]
  | [
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem
    ]
  | [
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem
    ]
  | [
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem,
      CompletedDocsOptionsItem
    ];
export type CurlyOptions = ('as-needed' | 'ignore-same-line')[];
export type CyclomaticComplexityOptions = [number];
export type FileHeaderOptions = [string] | [string, string];
export type ImportBlacklistOptions = [
  (
    | string
    | {
        [k: string]: [string, ...string[]] | undefined;
      }
    | string[]
  ),
  ...(
    | string
    | {
        [k: string]: [string, ...string[]] | undefined;
      }
    | string[]
  )[]
];
export type IndentOptions = ['tabs' | 'spaces'] | ['tabs' | 'spaces', 2 | 4];
export type JsdocFormatOptions = [] | ['check-multiline-start'];
export type LinebreakStyleOptions = ['LF' | 'CRLF'];
export type MaxClassesPerFileOptions = [number] | [number, 'exclude-class-expressions'];
export type MaxLineLengthOptions = (
  | number
  | {
      limit?: number;
      'ignore-pattern'?: string;
      'check-strings'?: boolean;
      'check-regex'?: boolean;
    }
)[];
export type MemberOrderingOptions = [MemberOrderingOptionsItems];
export type Kinds =
  | [KindsItem]
  | [KindsItem, KindsItem]
  | [KindsItem, KindsItem, KindsItem]
  | [KindsItem, KindsItem, KindsItem, KindsItem]
  | [KindsItem, KindsItem, KindsItem, KindsItem, KindsItem]
  | [KindsItem, KindsItem, KindsItem, KindsItem, KindsItem, KindsItem]
  | [KindsItem, KindsItem, KindsItem, KindsItem, KindsItem, KindsItem, KindsItem]
  | [KindsItem, KindsItem, KindsItem, KindsItem, KindsItem, KindsItem, KindsItem, KindsItem]
  | [KindsItem, KindsItem, KindsItem, KindsItem, KindsItem, KindsItem, KindsItem, KindsItem, KindsItem]
  | [KindsItem, KindsItem, KindsItem, KindsItem, KindsItem, KindsItem, KindsItem, KindsItem, KindsItem, KindsItem]
  | [
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem
    ]
  | [
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem
    ]
  | [
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem
    ]
  | [
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem
    ]
  | [
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem,
      KindsItem
    ];
export type NoDuplicateVariableOptions = ['check-parameters'];
export type NoEmptyOptions = [NoEmptyOptionsItem] | [NoEmptyOptionsItem, NoEmptyOptionsItem];
export type NoImplicitDependenciesOptions =
  [] | ['dev' | 'optional'] | ['dev' | 'optional', unknown[]] | ['dev' | 'optional', unknown[], unknown];
export type NoImportSideEffectOptions = [NoImportSideEffectOptionsItems];
export type NoInvalidThisOptions = ['check-function-in-method'];
export type NoMagicNumbersOptions = [number, ...number[]];
export type NoShadowedVariableOptions = [NoShadowedVariableOptionsItems];
export type NoThisAssignmentOptions = [NoThisAssignmentOptionsItems];
export type NoTrailingWhitespaceOptions =
  | [NoTrailingWhitespaceOptionsItem]
  | [NoTrailingWhitespaceOptionsItem, NoTrailingWhitespaceOptionsItem]
  | [NoTrailingWhitespaceOptionsItem, NoTrailingWhitespaceOptionsItem, NoTrailingWhitespaceOptionsItem]
  | [
      NoTrailingWhitespaceOptionsItem,
      NoTrailingWhitespaceOptionsItem,
      NoTrailingWhitespaceOptionsItem,
      NoTrailingWhitespaceOptionsItem
    ];
export type NoUnnecessaryClassOptions = ('allow-constructor-only' | 'allow-empty-class' | 'allow-static-only')[];
export type NoUnusedExpressionOptions =
  | [NoUnusedExpressionOptionsItem]
  | [NoUnusedExpressionOptionsItem, NoUnusedExpressionOptionsItem]
  | [NoUnusedExpressionOptionsItem, NoUnusedExpressionOptionsItem, NoUnusedExpressionOptionsItem];
export type NoVoidExpressionOptions = ['ignore-arrow-function-shorthand'];
export type ObjectLiteralKeyQuotesOptions = ['always' | 'as-needed' | 'consistent' | 'consistent-as-needed'];
export type ObjectLiteralShorthandOptions = ['always' | 'never'] | ['always' | 'never', 'always' | 'never'];
export type ObjectLiteralSortKeysOptions =
  | [ObjectLiteralSortKeysOptionsItem]
  | [ObjectLiteralSortKeysOptionsItem, ObjectLiteralSortKeysOptionsItem]
  | [ObjectLiteralSortKeysOptionsItem, ObjectLiteralSortKeysOptionsItem, ObjectLiteralSortKeysOptionsItem]
  | [
      ObjectLiteralSortKeysOptionsItem,
      ObjectLiteralSortKeysOptionsItem,
      ObjectLiteralSortKeysOptionsItem,
      ObjectLiteralSortKeysOptionsItem
    ];
export type OneLineOptions =
  | [OneLineOptionsItem]
  | [OneLineOptionsItem, OneLineOptionsItem]
  | [OneLineOptionsItem, OneLineOptionsItem, OneLineOptionsItem]
  | [OneLineOptionsItem, OneLineOptionsItem, OneLineOptionsItem, OneLineOptionsItem]
  | [OneLineOptionsItem, OneLineOptionsItem, OneLineOptionsItem, OneLineOptionsItem, OneLineOptionsItem];
export type OneVariablePerDeclarationOptions = ['ignore-for-loop'];
export type OnlyArrowFunctionsOptions =
  | ['allow-declarations' | 'allow-named-functions']
  | ['allow-declarations' | 'allow-named-functions', 'allow-declarations' | 'allow-named-functions'];
export type OrderedImportsOptions = [OrderedImportsOptionsItems];
export type PreferConditionalExpressionOptions = ['check-else-if'];
export type PreferConstOptions = [PreferConstOptionsItems];
export type PreferFunctionOverMethodOptions =
  ['allow-public' | 'allow-protected'] | ['allow-public' | 'allow-protected', 'allow-public' | 'allow-protected'];
export type PreferSwitchOptions = [PreferSwitchOptionsItems];
export type PreferTemplateOptions = ['allow-single-concat'];
export type QuotemarkOptions =
  | [QuotemarkOptionsItem]
  | [QuotemarkOptionsItem, QuotemarkOptionsItem]
  | [QuotemarkOptionsItem, QuotemarkOptionsItem, QuotemarkOptionsItem]
  | [QuotemarkOptionsItem, QuotemarkOptionsItem, QuotemarkOptionsItem, QuotemarkOptionsItem];
export type SemicolonOptions =
  | ['always' | 'never']
  | ['always' | 'never', 'ignore-interfaces' | 'ignore-bound-class-methods' | 'strict-bound-class-methods']
  | ['always' | 'never', 'ignore-interfaces' | 'ignore-bound-class-methods' | 'strict-bound-class-methods', unknown];
export type SpaceBeforeFunctionParenOptions = [SpaceBeforeFunctionParenOptionsItems];
export type SwitchFinalBreakOptions = ['always'];
export type TrailingCommaOptions = [TrailingCommaOptionsItems];
export type TripleEqualsOptions =
  | [TripleEqualsOptionsItem]
  | [TripleEqualsOptionsItem, TripleEqualsOptionsItem]
  | [TripleEqualsOptionsItem, TripleEqualsOptionsItem, TripleEqualsOptionsItem];
export type VariableNameOptions =
  | [VariableNameOptionsItem]
  | [VariableNameOptionsItem, VariableNameOptionsItem]
  | [VariableNameOptionsItem, VariableNameOptionsItem, VariableNameOptionsItem]
  | [VariableNameOptionsItem, VariableNameOptionsItem, VariableNameOptionsItem, VariableNameOptionsItem]
  | [
      VariableNameOptionsItem,
      VariableNameOptionsItem,
      VariableNameOptionsItem,
      VariableNameOptionsItem,
      VariableNameOptionsItem
    ]
  | [
      VariableNameOptionsItem,
      VariableNameOptionsItem,
      VariableNameOptionsItem,
      VariableNameOptionsItem,
      VariableNameOptionsItem,
      VariableNameOptionsItem
    ]
  | [
      VariableNameOptionsItem,
      VariableNameOptionsItem,
      VariableNameOptionsItem,
      VariableNameOptionsItem,
      VariableNameOptionsItem,
      VariableNameOptionsItem,
      VariableNameOptionsItem
    ];
export type WhitespaceOptions = (
  | 'check-branch'
  | 'check-decl'
  | 'check-operator'
  | 'check-module'
  | 'check-separator'
  | 'check-rest-spread'
  | 'check-type'
  | 'check-typecast'
  | 'check-type-operator'
  | 'check-preblock'
  | 'check-postbrace'
)[];

export interface JSONSchemaForTheTSLintConfigurationFiles {
  /**
   * The name of a built-in configuration preset, or a path or array of paths to other configuration files which are extended by this configuration. These values are handled using node module resolution semantics.
   */
  extends?: string | string[];
  /**
   * A path to a directory or an array of paths to directories of custom rules. These values are handled using node module resolution semantics, if an `index.js` is placed in your rules directory.
   */
  rulesDirectory?: string | string[];
  /**
   * A map of rules that will be used to lint TypeScript files. These rules apply to `.ts` and `.tsx` files.
   */
  rules?: TsRules & Rules;
  /**
   * A map of rules that will be used to lint JavaScript files. These rules apply to `.js` and `.jsx` files.
   */
  jsRules?: Rules;
  /**
   * The severity level used when a rule specifies "default" as its severity level. If undefined, "error" is used.
   *
   * @default "error"
   */
  defaultSeverity?: 'error' | 'warning' | 'warn' | 'off' | 'none';
  /**
   * Additional linter options.
   */
  linterOptions?: {
    /**
     * An array of globs. Any file matching these globs will not be linted. All exclude patterns are relative to the configuration file they were specified in.
     */
    exclude?: string[];
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface TsRules {
  /**
   * Enforces function overloads to be consecutive.
   */
  'adjacent-overload-signatures'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Bans "// @ts-ignore" comments from being used.
   */
  'ban-ts-ignore'?: Rule &
    (
      | ([] | [boolean])
      | boolean
      | {
          [k: string]: unknown | undefined;
        }
    );
  /**
   * Requires using either 'T[]' or 'Array<T>' for arrays.
   */
  'array-type'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: ArrayTypeOptions | 'array' | 'generic' | 'array-simple';
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, 'array' | 'generic' | 'array-simple'])
      | boolean
    );
  /**
   * Warns for an awaited value that is not a Promise.
   */
  'await-promise'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: NoConsoleOptions | string;
          severity?: unknown;
        }
      | ([] | [boolean, ...string[]])
      | boolean
    );
  /**
   * Bans specific types from being used. Does not ban the corresponding runtime objects from being used.
   */
  'ban-types'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: BanTypesOptions | BanTypesOptionsItems;
          severity?: unknown;
        }
      | ([] | [boolean, ...BanTypesOptionsItems[]])
      | boolean
    );
  /**
   * An interface or literal type with just a call signature can be written as a function type.
   */
  'callable-types'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Requires interface names to begin with a capital 'I'
   */
  'interface-name'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: InterfaceNameOptions | 'always-prefix' | 'never-prefix';
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, 'always-prefix' | 'never-prefix'])
      | boolean
    );
  /**
   * Prefer an interface declaration over a type literal (`type T = { ... }`)
   */
  'interface-over-type-literal'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Requires that a default import have the same name as the declaration it imports.
   * Does nothing for anonymous default exports.
   */
  'match-default-export-name'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Requires explicit visibility declarations for class members.
   */
  'member-access'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?:
            MemberAccessOptions | 'no-public' | 'check-accessor' | 'check-constructor' | 'check-parameter-property';
          severity?: unknown;
        }
      | (
          | []
          | [boolean]
          | [boolean, MemberAccessOptionsItem]
          | [boolean, MemberAccessOptionsItem, MemberAccessOptionsItem]
          | [boolean, MemberAccessOptionsItem, MemberAccessOptionsItem, MemberAccessOptionsItem]
        )
      | boolean
    );
  /**
   * Requires the use of `as Type` for type assertions instead of `<Type>`.
   */
  'no-angle-bracket-type-assertion'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows usages of `any` as a type declaration.
   */
  'no-any'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | (
          | []
          | [boolean]
          | [
              boolean,
              {
                'ignore-rest-args'?: boolean;
                [k: string]: unknown | undefined;
              }
            ]
        )
      | boolean
    );
  /**
   * Warns on comparison to a boolean literal, as in `x === true`.
   */
  'no-boolean-literal-compare'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Forbids empty interfaces.
   */
  'no-empty-interface'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Promises returned by functions must be handled appropriately.
   */
  'no-floating-promises'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: NoConsoleOptions | string;
          severity?: unknown;
        }
      | ([] | [boolean, ...string[]])
      | boolean
    );
  /**
   * Disallows explicit type declarations for variables or parameters initialized to a number, string, or boolean.
   */
  'no-inferrable-types'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: NoInferrableTypesOptions | 'ignore-params' | 'ignore-properties';
          severity?: unknown;
        }
      | (
          | []
          | [boolean]
          | [boolean, 'ignore-params' | 'ignore-properties']
          | [boolean, 'ignore-params' | 'ignore-properties', 'ignore-params' | 'ignore-properties']
        )
      | boolean
    );
  /**
   * Disallow type inference of {} (empty object type) at function and constructor call sites
   */
  'no-inferred-empty-object-type'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows internal `module`
   */
  'no-internal-module'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows mergeable namespaces in the same file.
   */
  'no-mergeable-namespace'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Warns on apparent attempts to define constructors for interfaces or `new` for classes.
   */
  'no-misused-new'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows use of internal `module`s and `namespace`s.
   */
  'no-namespace'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: NoNamespaceOptions | 'allow-declarations';
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, 'allow-declarations'])
      | boolean
    );
  /**
   * Disallows non-null assertions.
   */
  'no-non-null-assertion'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Forbids an object literal to appear in a type assertion expression.
   * Casting to `any` is still allowed.
   */
  'no-object-literal-type-assertion'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows parameter properties in class constructors.
   */
  'no-parameter-properties'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Forbids JSDoc which duplicates TypeScript functionality.
   */
  'no-redundant-jsdoc'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Don't `<reference types="foo" />` if you import `foo` anyway.
   */
  'no-reference-import'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Warns when a method is used as outside of a method call.
   */
  'no-unbound-method'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: NoUnboundMethodOptions | 'ignore-static';
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, 'ignore-static'])
      | boolean
    );
  /**
   * Warns when a namespace qualifier (`A.x`) is unnecessary.
   */
  'no-unnecessary-qualifier'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Warns if a type assertion does not change the type of an expression.
   */
  'no-unnecessary-type-assertion'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: NoConsoleOptions | string;
          severity?: unknown;
        }
      | ([] | [boolean, ...string[]])
      | boolean
    );
  /**
   * Warns when using an expression of type 'any' in a dynamic way.
   * Uses are only allowed if they would work for `{} | null | undefined`.
   * Type casts and tests are allowed.
   * Expressions that work on all values (such as `"" + x`) are allowed.
   */
  'no-unsafe-any'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows unused imports, variables, functions and private class members. Similar to tsc's --noUnusedParameters and --noUnusedLocals options, but does not interrupt code compilation.
   */
  'no-unused-variable'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?:
            | NoUnusedVariableOptions
            | 'check-parameters'
            | {
                'ignore-pattern'?: string;
              };
          severity?: unknown;
        }
      | (
          | []
          | [boolean]
          | [
              boolean,
              (
                | 'check-parameters'
                | {
                    'ignore-pattern'?: string;
                  }
              )
            ]
          | [
              boolean,
              (
                | 'check-parameters'
                | {
                    'ignore-pattern'?: string;
                  }
              ),
              (
                | 'check-parameters'
                | {
                    'ignore-pattern'?: string;
                  }
              )
            ]
        )
      | boolean
    );
  /**
   * Disallows the use of require statements except in import statements.
   */
  'no-var-requires'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Requires that private variables are marked as `readonly` if they're never modified outside of the constructor.
   */
  'prefer-readonly'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: PreferReadonlyOptions | 'only-inline-lambdas';
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, 'only-inline-lambdas'])
      | boolean
    );
  /**
   * Restricts the types allowed in boolean expressions. By default only booleans are allowed.
   *
   * The following nodes are checked:
   * * Arguments to the `!`, `&&`, and `||` operators
   * * The condition in a conditional expression (`cond ? x : y`)
   * * Conditions for `if`, `for`, `while`, and `do-while` statements.
   */
  'strict-boolean-expressions'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?:
            | StrictBooleanExpressionsOptions
            | 'allow-null-union'
            | 'allow-undefined-union'
            | 'allow-string'
            | 'allow-enum'
            | 'allow-number'
            | 'allow-mix'
            | 'allow-boolean-or-undefined'
            | 'ignore-rhs';
          severity?: unknown;
        }
      | (
          | []
          | [boolean]
          | [boolean, StrictBooleanExpressionsOptionsItem]
          | [boolean, StrictBooleanExpressionsOptionsItem, StrictBooleanExpressionsOptionsItem]
          | [
              boolean,
              StrictBooleanExpressionsOptionsItem,
              StrictBooleanExpressionsOptionsItem,
              StrictBooleanExpressionsOptionsItem
            ]
          | [
              boolean,
              StrictBooleanExpressionsOptionsItem,
              StrictBooleanExpressionsOptionsItem,
              StrictBooleanExpressionsOptionsItem,
              StrictBooleanExpressionsOptionsItem
            ]
          | [
              boolean,
              StrictBooleanExpressionsOptionsItem,
              StrictBooleanExpressionsOptionsItem,
              StrictBooleanExpressionsOptionsItem,
              StrictBooleanExpressionsOptionsItem,
              StrictBooleanExpressionsOptionsItem
            ]
        )
      | boolean
    );
  /**
   * Warns for type predicates that are always true or always false.
   * Works for 'typeof' comparisons to constants (e.g. 'typeof foo === "string"'), and equality comparison to 'null'/'undefined'.
   * (TypeScript won't let you compare '1 === 2', but it has an exception for '1 === undefined'.)
   * Does not yet work for 'instanceof'.
   * Does *not* warn for 'if (x.y)' where 'x.y' is always truthy. For that, see strict-boolean-expressions.
   *
   * This rule requires `strictNullChecks` to work properly.
   */
  'strict-type-predicates'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Requires type definitions to exist.
   */
  typedef?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?:
            | TypedefOptions
            | 'call-signature'
            | 'arrow-call-signature'
            | 'parameter'
            | 'arrow-parameter'
            | 'property-declaration'
            | 'variable-declaration'
            | 'member-variable-declaration'
            | 'object-destructuring'
            | 'array-destructuring';
          severity?: unknown;
        }
      | (
          | []
          | [boolean]
          | [boolean, TypedefOptionsItem]
          | [boolean, TypedefOptionsItem, TypedefOptionsItem]
          | [boolean, TypedefOptionsItem, TypedefOptionsItem, TypedefOptionsItem]
          | [boolean, TypedefOptionsItem, TypedefOptionsItem, TypedefOptionsItem, TypedefOptionsItem]
          | [
              boolean,
              TypedefOptionsItem,
              TypedefOptionsItem,
              TypedefOptionsItem,
              TypedefOptionsItem,
              TypedefOptionsItem
            ]
          | [
              boolean,
              TypedefOptionsItem,
              TypedefOptionsItem,
              TypedefOptionsItem,
              TypedefOptionsItem,
              TypedefOptionsItem,
              TypedefOptionsItem
            ]
          | [
              boolean,
              TypedefOptionsItem,
              TypedefOptionsItem,
              TypedefOptionsItem,
              TypedefOptionsItem,
              TypedefOptionsItem,
              TypedefOptionsItem,
              TypedefOptionsItem
            ]
          | [
              boolean,
              TypedefOptionsItem,
              TypedefOptionsItem,
              TypedefOptionsItem,
              TypedefOptionsItem,
              TypedefOptionsItem,
              TypedefOptionsItem,
              TypedefOptionsItem,
              TypedefOptionsItem
            ]
          | [
              boolean,
              TypedefOptionsItem,
              TypedefOptionsItem,
              TypedefOptionsItem,
              TypedefOptionsItem,
              TypedefOptionsItem,
              TypedefOptionsItem,
              TypedefOptionsItem,
              TypedefOptionsItem,
              TypedefOptionsItem
            ]
        )
      | boolean
    );
  /**
   * Requires or disallows whitespace for type definitions.
   */
  'typedef-whitespace'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?:
            | TypedefWhitespaceOptions
            | {
                'call-signature'?: 'nospace' | 'onespace' | 'space';
                'index-signature'?: 'nospace' | 'onespace' | 'space';
                parameter?: 'nospace' | 'onespace' | 'space';
                'property-declaration'?: 'nospace' | 'onespace' | 'space';
                'variable-declaration'?: 'nospace' | 'onespace' | 'space';
              };
          severity?: unknown;
        }
      | (
          | []
          | [boolean]
          | [
              boolean,
              {
                'call-signature'?: 'nospace' | 'onespace' | 'space';
                'index-signature'?: 'nospace' | 'onespace' | 'space';
                parameter?: 'nospace' | 'onespace' | 'space';
                'property-declaration'?: 'nospace' | 'onespace' | 'space';
                'variable-declaration'?: 'nospace' | 'onespace' | 'space';
              }
            ]
          | [
              boolean,
              {
                'call-signature'?: 'nospace' | 'onespace' | 'space';
                'index-signature'?: 'nospace' | 'onespace' | 'space';
                parameter?: 'nospace' | 'onespace' | 'space';
                'property-declaration'?: 'nospace' | 'onespace' | 'space';
                'variable-declaration'?: 'nospace' | 'onespace' | 'space';
              },
              {
                'call-signature'?: 'nospace' | 'onespace' | 'space';
                'index-signature'?: 'nospace' | 'onespace' | 'space';
                parameter?: 'nospace' | 'onespace' | 'space';
                'property-declaration'?: 'nospace' | 'onespace' | 'space';
                'variable-declaration'?: 'nospace' | 'onespace' | 'space';
              }
            ]
        )
      | boolean
    );
  /**
   * Checks that type literal members are separated by semicolons.
   * Enforces a trailing semicolon for multiline type literals.
   */
  'type-literal-delimiter'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | (
          | []
          | [boolean]
          | [
              boolean,
              {
                singleLine?: 'always' | 'never';
                [k: string]: unknown | undefined;
              }
            ]
        )
      | boolean
    );
  /**
   * Warns for any two overloads that could be unified into one by using a union or an optional/rest parameter.
   */
  'unified-signatures'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Warns if an explicitly specified type argument is the default for that type parameter.
   */
  'use-default-type-parameter'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Prevents using the built-in Function constructor.
   */
  'function-constructor'?: Rule &
    (
      | ([] | [boolean])
      | boolean
      | {
          [k: string]: unknown | undefined;
        }
    );
  [k: string]: unknown | undefined;
}
export interface Rules {
  /**
   * Enforces vertical alignment.
   */
  align?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: AlignOptions | 'arguments' | 'elements' | 'members' | 'parameters' | 'statements';
          severity?: unknown;
        }
      | (
          | []
          | [boolean]
          | [boolean, AlignOptionsItem]
          | [boolean, AlignOptionsItem, AlignOptionsItem]
          | [boolean, AlignOptionsItem, AlignOptionsItem, AlignOptionsItem]
          | [boolean, AlignOptionsItem, AlignOptionsItem, AlignOptionsItem, AlignOptionsItem]
          | [boolean, AlignOptionsItem, AlignOptionsItem, AlignOptionsItem, AlignOptionsItem, AlignOptionsItem]
        )
      | boolean
    );
  /**
   * Requires parentheses around the parameters of arrow function definitions.
   */
  'arrow-parens'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: ArrowParensOptions | 'ban-single-arg-parens';
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, 'ban-single-arg-parens'])
      | boolean
    );
  /**
   * Suggests to convert `() => { return x; }` to `() => x`.
   */
  'arrow-return-shorthand'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: ArrowReturnShorthandOptions | 'multiline';
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, 'multiline'])
      | boolean
    );
  /**
   * Bans the use of specific functions or global methods.
   */
  ban?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?:
            | BanOptions
            | string
            | ([string] | [string, string] | [string, string, string])
            | {
                name: string | ([string] | [string, string] | [string, string, string]);
                message?: string;
              };
          severity?: unknown;
        }
      | (
          | []
          | [
              boolean,
              ...(
                | string
                | ([string] | [string, string] | [string, string, string])
                | {
                    name: string | ([string] | [string, string] | [string, string, string]);
                    message?: string;
                  }
              )[]
            ]
        )
      | boolean
    );
  /**
   * Bans the comma operator.
   */
  'ban-comma-operator'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * In a binary expression, a literal should always be on the right-hand side if possible.
   * For example, prefer 'x + 1' over '1 + x'.
   */
  'binary-expression-operand-order'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Enforces PascalCased class and interface names.
   */
  'class-name'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Enforces formatting rules for single-line comments.
   */
  'comment-format'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?:
            | CommentFormatOptions
            | 'check-space'
            | 'check-lowercase'
            | 'check-uppercase'
            | {
                'ignore-words'?: string[];
                'ignore-pattern'?: string;
                [k: string]: unknown | undefined;
              };
          severity?: unknown;
        }
      | (
          | []
          | [boolean]
          | [boolean, CommentFormatOptionsItem]
          | [boolean, CommentFormatOptionsItem, CommentFormatOptionsItem]
          | [boolean, CommentFormatOptionsItem, CommentFormatOptionsItem, CommentFormatOptionsItem]
          | [
              boolean,
              CommentFormatOptionsItem,
              CommentFormatOptionsItem,
              CommentFormatOptionsItem,
              CommentFormatOptionsItem
            ]
        )
      | boolean
    );
  /**
   * Enforces documentation for important items be filled out.
   */
  'completed-docs'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?:
            | CompletedDocsOptions
            | 'classes'
            | 'enums'
            | 'enum-members'
            | 'functions'
            | 'interfaces'
            | 'methods'
            | 'namespaces'
            | 'properties'
            | 'types'
            | 'variables'
            | {
                classes?: {
                  visibilities?: 'all' | 'exported' | 'internal';
                };
                enums?: {
                  visibilities?: 'all' | 'exported' | 'internal';
                };
                'enum-members'?: {
                  visibilities?: 'all' | 'exported' | 'internal';
                };
                functions?: {
                  visibilities?: 'all' | 'exported' | 'internal';
                };
                interfaces?: {
                  visibilities?: 'all' | 'exported' | 'internal';
                };
                methods?: {
                  locations?: 'all' | 'instance' | 'static';
                  privacies?: 'all' | 'private' | 'protected' | 'public';
                };
                namespaces?: {
                  visibilities?: 'all' | 'exported' | 'internal';
                };
                properties?: {
                  locations?: 'all' | 'instance' | 'static';
                  privacies?: 'all' | 'private' | 'protected' | 'public';
                };
                types?: {
                  visibilities?: 'all' | 'exported' | 'internal';
                };
                variables?: {
                  visibilities?: 'all' | 'exported' | 'internal';
                };
                [k: string]: unknown | undefined;
              };
          severity?: unknown;
        }
      | (
          | []
          | [boolean]
          | [boolean, CompletedDocsOptionsItem]
          | [boolean, CompletedDocsOptionsItem, CompletedDocsOptionsItem]
          | [boolean, CompletedDocsOptionsItem, CompletedDocsOptionsItem, CompletedDocsOptionsItem]
          | [
              boolean,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem
            ]
          | [
              boolean,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem
            ]
          | [
              boolean,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem
            ]
          | [
              boolean,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem
            ]
          | [
              boolean,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem
            ]
          | [
              boolean,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem
            ]
          | [
              boolean,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem,
              CompletedDocsOptionsItem
            ]
        )
      | boolean
    );
  /**
   * Enforces braces for `if`/`for`/`do`/`while` statements.
   */
  curly?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: CurlyOptions | 'as-needed' | 'ignore-same-line';
          severity?: unknown;
        }
      | ([] | [boolean, ...('as-needed' | 'ignore-same-line')[]])
      | boolean
    );
  /**
   * Enforces a threshold of cyclomatic complexity.
   */
  'cyclomatic-complexity'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: CyclomaticComplexityOptions | number;
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, number])
      | boolean
    );
  /**
   * Warns when deprecated APIs are used.
   */
  deprecation?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Enforces UTF-8 file encoding.
   */
  encoding?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Ensures the file ends with a newline.
   */
  eofline?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Enforces a certain header comment for all files, matched by a regular expression.
   */
  'file-header'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: FileHeaderOptions | string;
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, string] | [boolean, string, string])
      | boolean
    );
  /**
   * Enforces a consistent file naming convention.
   */
  'file-name-casing'?: [
    boolean,
    (
      | 'camel-case'
      | 'pascal-case'
      | 'kebab-case'
      | 'snake-case'
      | {
          [k: string]: 'camel-case' | 'pascal-case' | 'kebab-case' | 'snake-case' | undefined;
        }
    ),
    ...unknown[]
  ];
  /**
   * Requires a `for ... in` statement to be filtered with an `if` statement.
   */
  forin?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows importing the specified modules directly via `import` and `require`.
   * Instead only sub modules may be imported from that module.
   */
  'import-blacklist'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?:
            | ImportBlacklistOptions
            | string
            | {
                [k: string]: [string, ...string[]] | undefined;
              }
            | string[];
          severity?: unknown;
        }
      | (
          | []
          | [
              boolean,
              ...(
                | string
                | {
                    [k: string]: [string, ...string[]] | undefined;
                  }
                | string[]
              )[]
            ]
        )
      | boolean
    );
  /**
   * Ensures proper spacing between import statement keywords
   */
  'import-spacing'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Enforces indentation with tabs or spaces.
   */
  indent?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: IndentOptions | 'tabs' | 'spaces';
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, 'tabs' | 'spaces'] | [boolean, 'tabs' | 'spaces', 2 | 4])
      | boolean
    );
  /**
   * Enforces basic format rules for JSDoc comments.
   */
  'jsdoc-format'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: JsdocFormatOptions | 'check-multiline-start';
          severity?: unknown;
        }
      | ([] | [boolean, ...'check-multiline-start'[]])
      | boolean
    );
  /**
   * Only allows labels in sensible locations.
   */
  'label-position'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Enforces a consistent linebreak style.
   */
  'linebreak-style'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: LinebreakStyleOptions | 'LF' | 'CRLF';
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, 'LF' | 'CRLF'])
      | boolean
    );
  /**
   * A file may not contain more than the specified number of classes
   */
  'max-classes-per-file'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: MaxClassesPerFileOptions | number;
          severity?: unknown;
        }
      | ([boolean, number] | [boolean, number, 'exclude-class-expressions'])
      | boolean
    );
  /**
   * Requires files to remain under a certain number of lines
   */
  'max-file-line-count'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: CyclomaticComplexityOptions | number;
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, number])
      | boolean
    );
  /**
   * Requires lines to be under a certain max length.
   */
  'max-line-length'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?:
            | MaxLineLengthOptions
            | number
            | {
                limit?: number;
                'ignore-pattern'?: string;
                'check-strings'?: boolean;
                'check-regex'?: boolean;
              };
          severity?: unknown;
        }
      | (
          | []
          | [boolean]
          | [
              boolean,
              (
                | number
                | {
                    limit?: number;
                    'ignore-pattern'?: string;
                    'check-strings'?: boolean;
                    'check-regex'?: boolean;
                  }
              )
            ]
        )
      | boolean
    );
  /**
   * Enforces member ordering.
   */
  'member-ordering'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: MemberOrderingOptions | MemberOrderingOptionsItems;
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, MemberOrderingOptionsItems])
      | boolean
    );
  /**
   * Enforces blank line before return when not the only line in the block.
   */
  'newline-before-return'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Requires that chained method calls be broken apart onto separate lines.
   */
  'newline-per-chained-call'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Requires parentheses when invoking a constructor via the `new` keyword.
   */
  'new-parens'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows use of `arguments.callee`.
   */
  'no-arg'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows bitwise operators.
   */
  'no-bitwise'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows any type of assignment in conditionals.
   */
  'no-conditional-assignment'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows one or more blank lines in a row.
   */
  'no-consecutive-blank-lines'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: CyclomaticComplexityOptions | number;
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, number])
      | boolean
    );
  /**
   * Bans the use of specified `console` methods.
   */
  'no-console'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: NoConsoleOptions | string;
          severity?: unknown;
        }
      | ([] | [boolean, ...string[]])
      | boolean
    );
  /**
   * Disallows access to the constructors of `String`, `Number`, and `Boolean`.
   */
  'no-construct'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows `debugger` statements.
   */
  'no-debugger'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows default exports in ES6-style modules.
   */
  'no-default-export'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows multiple import statements from the same module.
   */
  'no-duplicate-imports'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: NoDuplicateImportsOptions;
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, NoDuplicateImportsOptions])
      | boolean
    );
  /**
   * Warns if 'super()' appears twice in a constructor.
   */
  'no-duplicate-super'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Prevents duplicate cases in switch statements.
   */
  'no-duplicate-switch-case'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows duplicate variable declarations in the same block scope.
   */
  'no-duplicate-variable'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: NoDuplicateVariableOptions | 'check-parameters';
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, 'check-parameters'])
      | boolean
    );
  /**
   * Bans usage of the delete operator with computed key expressions.
   */
  'no-dynamic-delete'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows empty blocks.
   */
  'no-empty'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: NoEmptyOptions | 'allow-empty-catch' | 'allow-empty-functions';
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, NoEmptyOptionsItem] | [boolean, NoEmptyOptionsItem, NoEmptyOptionsItem])
      | boolean
    );
  /**
   * Disallows `eval` function invocations.
   */
  'no-eval'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Forbid for…in statements
   * https://palantir.github.io/tslint/rules/no-for-in/
   */
  'no-for-in'?: Rule &
    (
      | ([] | [boolean])
      | boolean
      | {
          [k: string]: unknown | undefined;
        }
    );
  /**
   * Disallows iterating over an array with a for-in loop.
   */
  'no-for-in-array'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows importing modules that are not listed as dependency in the project's package.json.
   */
  'no-implicit-dependencies'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: NoImplicitDependenciesOptions | 'dev' | 'optional' | unknown[];
          severity?: unknown;
        }
      | (
          | []
          | [boolean]
          | [boolean, ('dev' | 'optional') & unknown[]]
          | [boolean, ('dev' | 'optional') & unknown[], ('dev' | 'optional') & unknown[]]
        )
      | boolean
    );
  /**
   * Avoid import statements with side-effect.
   */
  'no-import-side-effect'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: NoImportSideEffectOptions | NoImportSideEffectOptionsItems;
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, NoImportSideEffectOptionsItems])
      | boolean
    );
  /**
   * Warns on use of `${` in non-template strings.
   */
  'no-invalid-template-strings'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows using the `this` keyword outside of classes.
   */
  'no-invalid-this'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: NoInvalidThisOptions | 'check-function-in-method';
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, 'check-function-in-method'])
      | boolean
    );
  /**
   * Disallow irregular whitespace outside of strings and comments
   */
  'no-irregular-whitespace'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows the use constant number values outside of variable assignments.
   * When no list of allowed values is specified, -1, 0 and 1 are allowed by default.
   */
  'no-magic-numbers'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: NoMagicNumbersOptions | number;
          severity?: unknown;
        }
      | ([] | [boolean, ...number[]])
      | boolean
    );
  /**
   * Forbid explicitly declared or implicitly returned union types with both null and undefined as members
   * https://palantir.github.io/tslint/rules/no-null-undefined-union/
   */
  'no-null-undefined-union'?: Rule &
    (
      | ([] | [boolean])
      | boolean
      | {
          [k: string]: unknown | undefined;
        }
    );
  /**
   * Disallows use of the `null` keyword literal.
   */
  'no-null-keyword'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows reassigning parameters.
   */
  'no-parameter-reassignment'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows `/// <reference path=>` imports (use ES6-style imports instead).
   */
  'no-reference'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows unnecessary `return await`.
   */
  'no-return-await'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows invocation of `require()`.
   */
  'no-require-imports'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows shadowing variable declarations.
   */
  'no-shadowed-variable'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: NoShadowedVariableOptions | NoShadowedVariableOptionsItems;
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, NoShadowedVariableOptionsItems])
      | boolean
    );
  /**
   * Forbids array literals to contain missing elements.
   */
  'no-sparse-arrays'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Forbids unnecessary string literal property access.
   * Allows `obj["prop-erty"]` (can't be a regular property access).
   * Disallows `obj["property"]` (should be `obj.property`).
   */
  'no-string-literal'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Flags throwing plain strings or concatenations of strings because only Errors produce proper stack traces.
   */
  'no-string-throw'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows importing any submodule.
   */
  'no-submodule-imports'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: NoConsoleOptions | string;
          severity?: unknown;
        }
      | ([] | [boolean, ...string[]])
      | boolean
    );
  /**
   * Disallows falling through case statements.
   */
  'no-switch-case-fall-through'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows unnecessary references to `this`.
   */
  'no-this-assignment'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: NoThisAssignmentOptions | NoThisAssignmentOptionsItems;
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, NoThisAssignmentOptionsItems])
      | boolean
    );
  /**
   * Disallows trailing whitespace at the end of a line.
   */
  'no-trailing-whitespace'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?:
            | NoTrailingWhitespaceOptions
            | 'ignore-comments'
            | 'ignore-jsdoc'
            | 'ignore-template-strings'
            | 'ignore-blank-lines';
          severity?: unknown;
        }
      | (
          | []
          | [boolean]
          | [boolean, NoTrailingWhitespaceOptionsItem]
          | [boolean, NoTrailingWhitespaceOptionsItem, NoTrailingWhitespaceOptionsItem]
          | [boolean, NoTrailingWhitespaceOptionsItem, NoTrailingWhitespaceOptionsItem, NoTrailingWhitespaceOptionsItem]
          | [
              boolean,
              NoTrailingWhitespaceOptionsItem,
              NoTrailingWhitespaceOptionsItem,
              NoTrailingWhitespaceOptionsItem,
              NoTrailingWhitespaceOptionsItem
            ]
        )
      | boolean
    );
  /**
   * Replaces `x => f(x)` with just `f`.
   * To catch more cases, enable `only-arrow-functions` and `arrow-return-shorthand` too.
   */
  'no-unnecessary-callback-wrapper'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows classes that are not strictly necessary.
   */
  'no-unnecessary-class'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: NoUnnecessaryClassOptions | 'allow-constructor-only' | 'allow-empty-class' | 'allow-static-only';
          severity?: unknown;
        }
      | (
          | []
          | [boolean]
          | [boolean, 'allow-constructor-only' | 'allow-empty-class' | 'allow-static-only']
          | [
              boolean,
              'allow-constructor-only' | 'allow-empty-class' | 'allow-static-only',
              'allow-constructor-only' | 'allow-empty-class' | 'allow-static-only'
            ]
          | [
              boolean,
              'allow-constructor-only' | 'allow-empty-class' | 'allow-static-only',
              'allow-constructor-only' | 'allow-empty-class' | 'allow-static-only',
              'allow-constructor-only' | 'allow-empty-class' | 'allow-static-only'
            ]
        )
      | boolean
    );
  /**
   * Forbids a 'var'/'let' statement or destructuring initializer to be initialized to 'undefined'.
   */
  'no-unnecessary-initializer'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows control flow statements, such as `return`, `continue` `break` and `throws` in finally blocks.
   */
  'no-unsafe-finally'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows unused expression statements.
   */
  'no-unused-expression'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: NoUnusedExpressionOptions | 'allow-fast-null-checks' | 'allow-new' | 'allow-tagged-template';
          severity?: unknown;
        }
      | (
          | []
          | [boolean]
          | [boolean, NoUnusedExpressionOptionsItem]
          | [boolean, NoUnusedExpressionOptionsItem, NoUnusedExpressionOptionsItem]
          | [boolean, NoUnusedExpressionOptionsItem, NoUnusedExpressionOptionsItem, NoUnusedExpressionOptionsItem]
        )
      | boolean
    );
  /**
   * Disallows usage of variables before their declaration.
   */
  'no-use-before-declare'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Disallows usage of the `var` keyword.
   */
  'no-var-keyword'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Requires expressions of type `void` to appear in statement position.
   */
  'no-void-expression'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: NoVoidExpressionOptions | 'ignore-arrow-function-shorthand';
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, 'ignore-arrow-function-shorthand'])
      | boolean
    );
  /**
   * Checks that decimal literals should begin with '0.' instead of just '.', and should not end with a trailing '0'.
   */
  'number-literal-format'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Enforces consistent object literal property quote style.
   */
  'object-literal-key-quotes'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: ObjectLiteralKeyQuotesOptions | 'always' | 'as-needed' | 'consistent' | 'consistent-as-needed';
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, 'always' | 'as-needed' | 'consistent' | 'consistent-as-needed'])
      | boolean
    );
  /**
   * Enforces use of ES6 object literal shorthand when possible.
   */
  'object-literal-shorthand'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: ObjectLiteralShorthandOptions | 'always' | 'never';
          severity?: unknown;
        }
      | ([] | [boolean, ...('always' | 'never')[]])
      | boolean
    );
  /**
   * Checks ordering of keys in object literals.
   */
  'object-literal-sort-keys'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?:
            | ObjectLiteralSortKeysOptions
            | 'ignore-case'
            | 'locale-compare'
            | 'match-declaration-order'
            | 'shorthand-first';
          severity?: unknown;
        }
      | (
          | []
          | [boolean]
          | [boolean, ObjectLiteralSortKeysOptionsItem]
          | [boolean, ObjectLiteralSortKeysOptionsItem, ObjectLiteralSortKeysOptionsItem]
          | [
              boolean,
              ObjectLiteralSortKeysOptionsItem,
              ObjectLiteralSortKeysOptionsItem,
              ObjectLiteralSortKeysOptionsItem
            ]
          | [
              boolean,
              ObjectLiteralSortKeysOptionsItem,
              ObjectLiteralSortKeysOptionsItem,
              ObjectLiteralSortKeysOptionsItem,
              ObjectLiteralSortKeysOptionsItem
            ]
        )
      | boolean
    );
  /**
   * Requires the specified tokens to be on the same line as the expression preceding them.
   */
  'one-line'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?:
            OneLineOptions | 'check-catch' | 'check-finally' | 'check-else' | 'check-open-brace' | 'check-whitespace';
          severity?: unknown;
        }
      | (
          | []
          | [boolean]
          | [boolean, OneLineOptionsItem]
          | [boolean, OneLineOptionsItem, OneLineOptionsItem]
          | [boolean, OneLineOptionsItem, OneLineOptionsItem, OneLineOptionsItem]
          | [boolean, OneLineOptionsItem, OneLineOptionsItem, OneLineOptionsItem, OneLineOptionsItem]
          | [
              boolean,
              OneLineOptionsItem,
              OneLineOptionsItem,
              OneLineOptionsItem,
              OneLineOptionsItem,
              OneLineOptionsItem
            ]
        )
      | boolean
    );
  /**
   * Disallows multiple variable definitions in the same declaration statement.
   */
  'one-variable-per-declaration'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: OneVariablePerDeclarationOptions | 'ignore-for-loop';
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, 'ignore-for-loop'])
      | boolean
    );
  /**
   * Disallows traditional (non-arrow) function expressions.
   */
  'only-arrow-functions'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: OnlyArrowFunctionsOptions | 'allow-declarations' | 'allow-named-functions';
          severity?: unknown;
        }
      | (
          | []
          | [boolean]
          | [boolean, 'allow-declarations' | 'allow-named-functions']
          | [boolean, 'allow-declarations' | 'allow-named-functions', 'allow-declarations' | 'allow-named-functions']
        )
      | boolean
    );
  /**
   * Requires that import statements be alphabetized.
   */
  'ordered-imports'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: OrderedImportsOptions | OrderedImportsOptionsItems;
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, OrderedImportsOptionsItems])
      | boolean
    );
  /**
   * Recommends to use a conditional expression instead of assigning to the same thing in each branch of an if statement.
   */
  'prefer-conditional-expression'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: PreferConditionalExpressionOptions | 'check-else-if';
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, 'check-else-if'])
      | boolean
    );
  /**
   * Requires that variable declarations use `const` instead of `let` and `var` if possible.
   */
  'prefer-const'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: PreferConstOptions | PreferConstOptionsItems;
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, PreferConstOptionsItems])
      | boolean
    );
  /**
   * Recommends a 'for-of' loop over a standard 'for' loop if the index is only used to access the array being iterated.
   */
  'prefer-for-of'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Warns for class methods that do not use 'this'.
   */
  'prefer-function-over-method'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: PreferFunctionOverMethodOptions | 'allow-public' | 'allow-protected';
          severity?: unknown;
        }
      | (
          | []
          | [boolean]
          | [boolean, 'allow-public' | 'allow-protected']
          | [boolean, 'allow-public' | 'allow-protected', 'allow-public' | 'allow-protected']
        )
      | boolean
    );
  /**
   * Prefer `foo(): void` over `foo: () => void` in interfaces and types.
   */
  'prefer-method-signature'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Enforces the use of the ES2015 object spread operator over `Object.assign()` where appropriate.
   */
  'prefer-object-spread'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Prefer a `switch` statement to an `if` statement with simple `===` comparisons.
   */
  'prefer-switch'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: PreferSwitchOptions | PreferSwitchOptionsItems;
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, PreferSwitchOptionsItems])
      | boolean
    );
  /**
   * Prefer a template expression over string literal concatenation.
   */
  'prefer-template'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: PreferTemplateOptions | 'allow-single-concat';
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, 'allow-single-concat'])
      | boolean
    );
  /**
   * Prefer while loops instead of for loops without an initializer and incrementor.
   */
  'prefer-while'?: Rule &
    (
      | ([] | [boolean])
      | boolean
      | {
          [k: string]: unknown | undefined;
        }
    );
  /**
   * Force functions marked async contain an await or return statement
   * https://palantir.github.io/tslint/rules/no-async-without-await/
   */
  'no-async-without-await'?: Rule &
    (
      | ([] | [boolean])
      | boolean
      | {
          [k: string]: unknown | undefined;
        }
    );
  /**
   * Requires any function or method that returns a promise to be marked async.
   */
  'promise-function-async'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Requires single or double quotes for string literals.
   */
  quotemark?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?:
            QuotemarkOptions | 'single' | 'double' | 'jsx-single' | 'jsx-double' | 'avoid-escape' | 'avoid-template';
          severity?: unknown;
        }
      | (
          | []
          | [boolean]
          | [boolean, QuotemarkOptionsItem]
          | [boolean, QuotemarkOptionsItem, QuotemarkOptionsItem]
          | [boolean, QuotemarkOptionsItem, QuotemarkOptionsItem, QuotemarkOptionsItem]
          | [boolean, QuotemarkOptionsItem, QuotemarkOptionsItem, QuotemarkOptionsItem, QuotemarkOptionsItem]
        )
      | boolean
    );
  /**
   * Requires the radix parameter to be specified when calling `parseInt`.
   */
  radix?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * When adding two variables, operands must both be of type number or of type string.
   */
  'restrict-plus-operands'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Prefer `return;` in void functions and `return undefined;` in value-returning functions.
   */
  'return-undefined'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Enforces consistent semicolon usage at the end of every statement.
   */
  semicolon?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: SemicolonOptions | 'always' | 'never';
          severity?: unknown;
        }
      | (
          | []
          | [boolean]
          | [boolean, 'always' | 'never']
          | [
              boolean,
              'always' | 'never',
              'ignore-interfaces' | 'ignore-bound-class-methods' | 'strict-bound-class-methods'
            ]
        )
      | boolean
    );
  /**
   * Require or disallow a space before function parenthesis
   */
  'space-before-function-paren'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: SpaceBeforeFunctionParenOptions | SpaceBeforeFunctionParenOptionsItems;
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, SpaceBeforeFunctionParenOptionsItems])
      | boolean
    );
  /**
   * Enforces spaces within parentheses or disallow them.
   */
  'space-within-parens'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: CyclomaticComplexityOptions | number;
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, number])
      | boolean
    );
  /**
   * Require a `default` case in all `switch` statements.
   */
  'switch-default'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Checks whether the final clause of a switch statement ends in `break;`.
   */
  'switch-final-break'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: SwitchFinalBreakOptions | 'always';
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, 'always'])
      | boolean
    );
  /**
   * Requires or disallows trailing commas in array and object literals, destructuring assignments, function typings, named imports and exports and function parameters.
   */
  'trailing-comma'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: TrailingCommaOptions | TrailingCommaOptionsItems;
          severity?: unknown;
        }
      | ([] | [boolean] | [boolean, TrailingCommaOptionsItems])
      | boolean
    );
  /**
   * Requires `===` and `!==` in place of `==` and `!=`.
   */
  'triple-equals'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?: TripleEqualsOptions | 'allow-null-check' | 'allow-undefined-check';
          severity?: unknown;
        }
      | (
          | []
          | [boolean]
          | [boolean, TripleEqualsOptionsItem]
          | [boolean, TripleEqualsOptionsItem, TripleEqualsOptionsItem]
        )
      | boolean
    );
  /**
   * Makes sure result of `typeof` is compared to correct string values
   */
  'typeof-compare'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Enforces use of the `isNaN()` function to check for NaN references instead of a comparison to the `NaN` constant.
   */
  'use-isnan'?: Rule &
    (
      | {
          severity?: unknown;
        }
      | ([] | [boolean])
      | boolean
    );
  /**
   * Checks variable names for various errors.
   */
  'variable-name'?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?:
            | VariableNameOptions
            | 'check-format'
            | 'require-const-for-all-caps'
            | 'allow-leading-underscore'
            | 'allow-trailing-underscore'
            | 'allow-pascal-case'
            | 'allow-snake-case'
            | 'ban-keywords';
          severity?: unknown;
        }
      | (
          | []
          | [boolean]
          | [boolean, VariableNameOptionsItem]
          | [boolean, VariableNameOptionsItem, VariableNameOptionsItem]
          | [boolean, VariableNameOptionsItem, VariableNameOptionsItem, VariableNameOptionsItem]
          | [
              boolean,
              VariableNameOptionsItem,
              VariableNameOptionsItem,
              VariableNameOptionsItem,
              VariableNameOptionsItem
            ]
          | [
              boolean,
              VariableNameOptionsItem,
              VariableNameOptionsItem,
              VariableNameOptionsItem,
              VariableNameOptionsItem,
              VariableNameOptionsItem
            ]
          | [
              boolean,
              VariableNameOptionsItem,
              VariableNameOptionsItem,
              VariableNameOptionsItem,
              VariableNameOptionsItem,
              VariableNameOptionsItem,
              VariableNameOptionsItem
            ]
        )
      | boolean
    );
  /**
   * Enforces whitespace style conventions.
   */
  whitespace?: Rule &
    (
      | {
          /**
           * An option value or an array of multiple option values.
           */
          options?:
            | WhitespaceOptions
            | 'check-branch'
            | 'check-decl'
            | 'check-operator'
            | 'check-module'
            | 'check-separator'
            | 'check-rest-spread'
            | 'check-type'
            | 'check-typecast'
            | 'check-type-operator'
            | 'check-preblock'
            | 'check-postbrace';
          severity?: unknown;
        }
      | (
          | []
          | [
              boolean,
              ...(
                | 'check-branch'
                | 'check-decl'
                | 'check-operator'
                | 'check-module'
                | 'check-separator'
                | 'check-rest-spread'
                | 'check-type'
                | 'check-typecast'
                | 'check-type-operator'
                | 'check-preblock'
                | 'check-postbrace'
              )[]
            ]
        )
      | boolean
    );
  [k: string]: unknown | undefined;
}
export interface MemberOrderingOptionsItems {
  order?:
    | 'fields-first'
    | 'instance-sandwich'
    | 'statics-first'
    | (
        | [MemberOrderingOptionsItemsOrderItem]
        | [MemberOrderingOptionsItemsOrderItem, MemberOrderingOptionsItemsOrderItem]
        | [
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem
          ]
        | [
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem
          ]
        | [
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem
          ]
        | [
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem
          ]
        | [
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem
          ]
        | [
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem
          ]
        | [
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem
          ]
        | [
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem
          ]
        | [
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem
          ]
        | [
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem
          ]
        | [
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem
          ]
        | [
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem
          ]
        | [
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem,
            MemberOrderingOptionsItemsOrderItem
          ]
      );
  alphabetize?: boolean;
}
export interface NoDuplicateImportsOptions {
  'allow-namespace-imports'?: boolean;
}
export interface NoImportSideEffectOptionsItems {
  'ignore-module'?: string;
}
export interface NoShadowedVariableOptionsItems {
  class?: boolean;
  enum?: boolean;
  function?: boolean;
  import?: boolean;
  interface?: boolean;
  namespace?: boolean;
  typeAlias?: boolean;
  typeParameter?: boolean;
}
export interface NoThisAssignmentOptionsItems {
  'allow-destructuring'?: boolean;
  'allowed-names'?: [string, ...string[]];
}
export interface OrderedImportsOptionsItems {
  'grouped-imports'?: boolean;
  groups?: (
    | string
    | {
        name?: string;
        match: string;
        order: number;
        [k: string]: unknown | undefined;
      }
  )[];
  'import-sources-order'?:
    'case-insensitive' | 'case-insensitive-legacy' | 'lowercase-first' | 'lowercase-last' | 'any';
  'named-imports-order'?: 'case-insensitive' | 'case-insensitive-legacy' | 'lowercase-first' | 'lowercase-last' | 'any';
  'module-source-path'?: 'full' | 'basename';
}
export interface PreferConstOptionsItems {
  destructuring?: 'all' | 'any';
}
export interface PreferSwitchOptionsItems {
  'min-cases'?: number;
}
export interface SpaceBeforeFunctionParenOptionsItems {
  anonymous?: 'always' | 'never';
  asyncArrow?: 'always' | 'never';
  constructor?: 'always' | 'never';
  method?: 'always' | 'never';
  named?: 'always' | 'never';
}
export interface TrailingCommaOptionsItems {
  multiline?:
    | 'always'
    | 'never'
    | {
        arrays?: 'always' | 'never' | 'ignore';
        exports?: 'always' | 'never' | 'ignore';
        functions?: 'always' | 'never' | 'ignore';
        imports?: 'always' | 'never' | 'ignore';
        objects?: 'always' | 'never' | 'ignore';
        typeLiterals?: 'always' | 'never' | 'ignore';
      };
  singleline?:
    | 'always'
    | 'never'
    | {
        arrays?: 'always' | 'never' | 'ignore';
        exports?: 'always' | 'never' | 'ignore';
        functions?: 'always' | 'never' | 'ignore';
        imports?: 'always' | 'never' | 'ignore';
        objects?: 'always' | 'never' | 'ignore';
        typeLiterals?: 'always' | 'never' | 'ignore';
      };
  /**
   * Option to forbid trailing comma after rest
   */
  esSpecCompliant?: boolean;
}

export type AlignOptionsItem = 'arguments' | 'elements' | 'members' | 'parameters' | 'statements';
export type CommentFormatOptionsItem =
  | 'check-space'
  | 'check-lowercase'
  | 'check-uppercase'
  | {
      'ignore-words'?: string[];
      'ignore-pattern'?: string;
      [k: string]: unknown | undefined;
    };
export type CompletedDocsOptionsItem =
  | 'classes'
  | 'enums'
  | 'enum-members'
  | 'functions'
  | 'interfaces'
  | 'methods'
  | 'namespaces'
  | 'properties'
  | 'types'
  | 'variables'
  | {
      classes?: {
        visibilities?: 'all' | 'exported' | 'internal';
      };
      enums?: {
        visibilities?: 'all' | 'exported' | 'internal';
      };
      'enum-members'?: {
        visibilities?: 'all' | 'exported' | 'internal';
      };
      functions?: {
        visibilities?: 'all' | 'exported' | 'internal';
      };
      interfaces?: {
        visibilities?: 'all' | 'exported' | 'internal';
      };
      methods?: {
        locations?: 'all' | 'instance' | 'static';
        privacies?: 'all' | 'private' | 'protected' | 'public';
      };
      namespaces?: {
        visibilities?: 'all' | 'exported' | 'internal';
      };
      properties?: {
        locations?: 'all' | 'instance' | 'static';
        privacies?: 'all' | 'private' | 'protected' | 'public';
      };
      types?: {
        visibilities?: 'all' | 'exported' | 'internal';
      };
      variables?: {
        visibilities?: 'all' | 'exported' | 'internal';
      };
      [k: string]: unknown | undefined;
    };
export type KindsItem =
  | 'static-field'
  | 'instance-field'
  | 'static-method'
  | 'instance-method'
  | 'constructor'
  | 'public-static-field'
  | 'public-static-method'
  | 'protected-static-field'
  | 'protected-static-method'
  | 'private-static-field'
  | 'private-static-method'
  | 'public-instance-field'
  | 'protected-instance-field'
  | 'private-instance-field'
  | 'public-constructor'
  | 'protected-constructor'
  | 'private-constructor'
  | 'public-instance-method'
  | 'protected-instance-method'
  | 'private-instance-method'
  | 'public-static-accessor'
  | 'protected-static-accessor'
  | 'private-static-accessor'
  | 'public-instance-accessor'
  | 'protected-instance-accessor'
  | 'private-instance-accessor';
export type MemberAccessOptionsItem = 'no-public' | 'check-accessor' | 'check-constructor' | 'check-parameter-property';
export type NoEmptyOptionsItem = 'allow-empty-catch' | 'allow-empty-functions';
export type NoTrailingWhitespaceOptionsItem =
  'ignore-comments' | 'ignore-jsdoc' | 'ignore-template-strings' | 'ignore-blank-lines';
export type NoUnusedExpressionOptionsItem = 'allow-fast-null-checks' | 'allow-new' | 'allow-tagged-template';
export type ObjectLiteralSortKeysOptionsItem =
  'ignore-case' | 'locale-compare' | 'match-declaration-order' | 'shorthand-first';
export type OneLineOptionsItem =
  'check-catch' | 'check-finally' | 'check-else' | 'check-open-brace' | 'check-whitespace';
export type QuotemarkOptionsItem =
  'single' | 'double' | 'jsx-single' | 'jsx-double' | 'avoid-escape' | 'avoid-template';
export type StrictBooleanExpressionsOptionsItem =
  | 'allow-null-union'
  | 'allow-undefined-union'
  | 'allow-string'
  | 'allow-enum'
  | 'allow-number'
  | 'allow-mix'
  | 'allow-boolean-or-undefined'
  | 'ignore-rhs';
export type TripleEqualsOptionsItem = 'allow-null-check' | 'allow-undefined-check';
export type TypedefOptionsItem =
  | 'call-signature'
  | 'arrow-call-signature'
  | 'parameter'
  | 'arrow-parameter'
  | 'property-declaration'
  | 'variable-declaration'
  | 'member-variable-declaration'
  | 'object-destructuring'
  | 'array-destructuring';
export type VariableNameOptionsItem =
  | 'check-format'
  | 'require-const-for-all-caps'
  | 'allow-leading-underscore'
  | 'allow-trailing-underscore'
  | 'allow-pascal-case'
  | 'allow-snake-case'
  | 'ban-keywords';
export type MemberOrderingOptionsItemsOrderItem =
  | 'static-field'
  | 'instance-field'
  | 'static-method'
  | 'instance-method'
  | 'constructor'
  | 'public-static-field'
  | 'public-static-method'
  | 'protected-static-field'
  | 'protected-static-method'
  | 'private-static-field'
  | 'private-static-method'
  | 'public-instance-field'
  | 'protected-instance-field'
  | 'private-instance-field'
  | 'public-constructor'
  | 'protected-constructor'
  | 'private-constructor'
  | 'public-instance-method'
  | 'protected-instance-method'
  | 'private-instance-method'
  | 'public-static-accessor'
  | 'protected-static-accessor'
  | 'private-static-accessor'
  | 'public-instance-accessor'
  | 'protected-instance-accessor'
  | 'private-instance-accessor'
  | {
      name?: string;
      kinds?: Kinds;
    };
