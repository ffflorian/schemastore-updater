/* eslint-disable */

/**
 * Pylint options in pyproject.toml.
 * https://pylint.readthedocs.io/en/stable/user_guide/configuration/all-options.html
 */
export type Pylint = Options & {
  [k: string]: unknown | undefined;
} & {
  main?: Main;
  'messages control'?: Messages;
  basic?: Basic;
  classes?: Classes;
  design?: Design;
  exceptions?: Exceptions;
  format?: Format;
  imports?: Imports;
  logging?: Logging;
  method_args?: MethodArgs;
  miscellaneous?: Miscellaneous;
  refactoring?: Refactoring;
  reports?: Boolean | (Reports & ReportFlag);
  similarities?: Similarities;
  spelling?: Spelling;
  string?: String;
  typecheck?: Typecheck;
  variables?: Variables;
  [k: string]: unknown | undefined;
};
export type Options = Main &
  Messages &
  Basic &
  Classes &
  Design &
  Exceptions &
  Format &
  Imports &
  Logging &
  MethodArgs &
  Miscellaneous &
  Refactoring &
  Reports &
  Similarities &
  Spelling &
  String &
  Typecheck &
  Variables;
export type Boolean = boolean | string;
/**
 * An array of strings or a comma-separated string.
 */
export type StringList = string | string[];
export type Integer = number | string;
export type NamingStyle = string;
/**
 * Pairs written as name:replacement strings or as a TOML table within an option group.
 */
export type Pairs =
  | StringList
  | {
      [k: string]: string | undefined;
    };

/**
 * Select files, plugins and the Python version to analyze.
 */
export interface Main {
  'analyse-fallback-blocks'?: Boolean;
  'clear-cache-post-run'?: Boolean;
  /**
   * Modules whose native extensions Pylint may load into the Python interpreter.
   */
  'extension-pkg-allow-list'?: StringList;
  /**
   * Compatibility alias for extension-pkg-allow-list.
   */
  'extension-pkg-whitelist'?: StringList;
  /**
   * Messages or categories that should fail a run regardless of the score.
   */
  'fail-on'?: StringList;
  /**
   * Minimum score for a successful run.
   */
  'fail-under'?: number | string;
  /**
   * Files or directories to lint when none are specified on the command line.
   */
  files?: StringList;
  /**
   * Base names of files and directories to skip.
   */
  ignore?: StringList;
  /**
   * Regular expressions matched against file and directory paths.
   */
  'ignore-paths'?: StringList;
  /**
   * Regular expressions matched against base names.
   */
  'ignore-patterns'?: StringList;
  /**
   * Skip member checks for these modules, for example when attributes are added at runtime.
   */
  'ignored-modules'?: StringList;
  /**
   * Python code executed before analysis.
   */
  'init-hook'?: string;
  /**
   * Number of parallel workers. Use 0 to let Pylint choose based on available CPUs.
   */
  jobs?: Integer;
  'limit-inference-results'?: Integer;
  /**
   * Python modules to import as Pylint plugins.
   */
  'load-plugins'?: StringList;
  /**
   * Save results for comparison with later runs.
   */
  persistent?: Boolean;
  'prefer-stubs'?: Boolean;
  /**
   * Python version targeted by the code. Quote the version to preserve trailing zeros, for example "3.10".
   */
  'py-version'?: string | number | [Integer, ...Integer[]];
  /**
   * Search directories recursively for Python modules.
   */
  recursive?: Boolean;
  /**
   * Directories to use as package roots when resolving modules.
   */
  'source-roots'?: StringList;
  [k: string]: unknown | undefined;
}
/**
 * Choose which diagnostics Pylint emits.
 */
export interface Messages {
  /**
   * Only report messages with the selected confidence levels.
   */
  confidence?: StringList;
  /**
   * Message names, IDs, checkers or categories to suppress.
   */
  disable?: StringList;
  /**
   * Message names, IDs, checkers or categories to enable.
   */
  enable?: StringList;
  [k: string]: unknown | undefined;
}
/**
 * Configure naming conventions and docstring checks.
 */
export interface Basic {
  'argument-naming-style'?: NamingStyle;
  'argument-rgx'?: string;
  'attr-naming-style'?: NamingStyle;
  'attr-rgx'?: string;
  /**
   * Names to flag even when they match the naming style.
   */
  'bad-names'?: StringList;
  /**
   * Patterns for names to reject regardless of the naming style.
   */
  'bad-names-rgxs'?: StringList;
  'class-attribute-naming-style'?: NamingStyle;
  'class-attribute-rgx'?: string;
  'class-const-naming-style'?: NamingStyle;
  'class-const-rgx'?: string;
  'class-naming-style'?: NamingStyle;
  'class-rgx'?: string;
  'const-naming-style'?: NamingStyle;
  'const-rgx'?: string;
  'docstring-min-length'?: Integer;
  'function-naming-style'?: NamingStyle;
  'function-rgx'?: string;
  /**
   * Names allowed regardless of the configured naming style.
   */
  'good-names'?: StringList;
  /**
   * Patterns for names exempt from the naming style.
   */
  'good-names-rgxs'?: StringList;
  'include-naming-hint'?: Boolean;
  'inlinevar-naming-style'?: NamingStyle;
  'inlinevar-rgx'?: string;
  'method-naming-style'?: NamingStyle;
  'method-rgx'?: string;
  'module-naming-style'?: NamingStyle;
  'module-rgx'?: string;
  'name-group'?: StringList;
  'no-docstring-rgx'?: string;
  'paramspec-rgx'?: string;
  'property-classes'?: StringList;
  'typealias-rgx'?: string;
  'typevar-rgx'?: string;
  'typevartuple-rgx'?: string;
  'variable-naming-style'?: NamingStyle;
  'variable-rgx'?: string;
  [k: string]: unknown | undefined;
}
/**
 * Configure checks on methods and attributes.
 */
export interface Classes {
  'check-protected-access-in-special-methods'?: Boolean;
  'defining-attr-methods'?: StringList;
  'exclude-protected'?: StringList;
  'valid-classmethod-first-arg'?: StringList;
  'valid-metaclass-classmethod-first-arg'?: StringList;
  [k: string]: unknown | undefined;
}
/**
 * Set complexity limits for classes and functions.
 */
export interface Design {
  'exclude-too-few-public-methods'?: StringList;
  'ignored-parents'?: StringList;
  /**
   * Maximum number of arguments for a function or method.
   */
  'max-args'?: Integer;
  'max-attributes'?: Integer;
  'max-bool-expr'?: Integer;
  /**
   * Maximum number of branches in a function or method.
   */
  'max-branches'?: Integer;
  /**
   * Maximum number of local variables in a function or method.
   */
  'max-locals'?: Integer;
  'max-parents'?: Integer;
  /**
   * Maximum number of positional arguments for a function or method.
   */
  'max-positional-arguments'?: Integer;
  'max-public-methods'?: Integer;
  'max-returns'?: Integer;
  /**
   * Maximum number of statements in a function or method.
   */
  'max-statements'?: Integer;
  'min-public-methods'?: Integer;
  [k: string]: unknown | undefined;
}
/**
 * Identify exceptions considered too broad to catch.
 */
export interface Exceptions {
  'overgeneral-exceptions'?: StringList;
  [k: string]: unknown | undefined;
}
/**
 * Configure indentation, line lengths and line endings.
 */
export interface Format {
  'expected-line-ending-format'?: string;
  /**
   * Regular expression matching lines exempt from the length limit.
   */
  'ignore-long-lines'?: string;
  /**
   * Regular expression matching text to exclude when measuring line length.
   */
  'ignore-pattern-in-long-lines'?: string;
  /**
   * Number of spaces to indent a continuation line.
   */
  'indent-after-paren'?: Integer;
  /**
   * Characters used for one level of indentation.
   */
  'indent-string'?: string;
  /**
   * Maximum number of characters permitted on a line.
   */
  'max-line-length'?: Integer;
  /**
   * Maximum number of lines per module.
   */
  'max-module-lines'?: Integer;
  'single-line-class-stmt'?: Boolean;
  'single-line-if-stmt'?: Boolean;
  [k: string]: unknown | undefined;
}
/**
 * Classify imports and control dependency checks.
 */
export interface Imports {
  'allow-any-import-level'?: StringList;
  'allow-reexport-from-package'?: Boolean;
  'allow-wildcard-with-all'?: Boolean;
  'deprecated-modules'?: StringList;
  'ext-import-graph'?: string;
  'import-graph'?: string;
  'int-import-graph'?: string;
  'known-first-party'?: StringList;
  'known-standard-library'?: StringList;
  'known-third-party'?: StringList;
  'preferred-modules'?: Pairs;
  [k: string]: unknown | undefined;
}
/**
 * Choose the logging API and its formatting style.
 */
export interface Logging {
  'logging-format-style'?: string;
  'logging-modules'?: StringList;
  [k: string]: unknown | undefined;
}
/**
 * Identify methods that should receive a timeout.
 */
export interface MethodArgs {
  'timeout-methods'?: StringList;
  [k: string]: unknown | undefined;
}
/**
 * Configure checks for notes in comments and docstrings.
 */
export interface Miscellaneous {
  'check-fixme-in-docstring'?: Boolean;
  notes?: StringList;
  'notes-rgx'?: string;
  [k: string]: unknown | undefined;
}
/**
 * Configure suggestions for simplifying control flow and expressions.
 */
export interface Refactoring {
  /**
   * Maximum nesting depth of control flow blocks.
   */
  'max-nested-blocks'?: Integer;
  'never-returning-functions'?: StringList;
  'suggest-join-with-non-empty-separator'?: Boolean;
  [k: string]: unknown | undefined;
}
/**
 * Select report formats, scoring and message templates.
 */
export interface Reports {
  /**
   * Expression used to compute the overall score.
   */
  evaluation?: string;
  /**
   * Format string for individual diagnostics.
   */
  'msg-template'?: string;
  /**
   * Reporter names or fully qualified reporter classes.
   */
  'output-format'?: StringList;
  /**
   * Display the overall score.
   */
  score?: Boolean;
  [k: string]: unknown | undefined;
}
/**
 * Configure duplicate code detection.
 */
export interface Similarities {
  'ignore-comments'?: Boolean;
  'ignore-docstrings'?: Boolean;
  'ignore-imports'?: Boolean;
  'ignore-signatures'?: Boolean;
  /**
   * Minimum number of lines used to detect duplicated code.
   */
  'min-similarity-lines'?: Integer;
  [k: string]: unknown | undefined;
}
/**
 * Select the dictionary and exceptions for spelling checks.
 */
export interface Spelling {
  'max-spelling-suggestions'?: Integer;
  'spelling-dict'?: string;
  'spelling-ignore-comment-directives'?: StringList;
  'spelling-ignore-words'?: StringList;
  'spelling-private-dict-file'?: string;
  'spelling-store-unknown-words'?: Boolean;
  [k: string]: unknown | undefined;
}
/**
 * Configure string literal checks.
 */
export interface String {
  'check-quote-consistency'?: Boolean;
  'check-str-concat-over-line-jumps'?: Boolean;
  [k: string]: unknown | undefined;
}
/**
 * Control type inference and checks on dynamically defined members.
 */
export interface Typecheck {
  'contextmanager-decorators'?: StringList;
  /**
   * Member name patterns supplied dynamically at runtime.
   */
  'generated-members'?: StringList;
  'ignore-mixin-members'?: Boolean;
  'ignore-none'?: Boolean;
  'ignore-on-opaque-inference'?: Boolean;
  'ignored-checks-for-mixins'?: StringList;
  'ignored-classes'?: StringList;
  'known-side-effects-only-functions'?: Pairs;
  'missing-member-hint'?: Boolean;
  'missing-member-hint-distance'?: Integer;
  'missing-member-max-choices'?: Integer;
  'mixin-class-rgx'?: string;
  'signature-mutators'?: StringList;
  [k: string]: unknown | undefined;
}
/**
 * Configure checks on built-in names and unused variables.
 */
export interface Variables {
  'additional-builtins'?: StringList;
  'allow-global-unused-variables'?: Boolean;
  'allowed-redefined-builtins'?: StringList;
  callbacks?: StringList;
  /**
   * Pattern for variable names that may be left unused.
   */
  'dummy-variables-rgx'?: string;
  /**
   * Pattern for argument names that may be left unused.
   */
  'ignored-argument-names'?: string;
  'init-import'?: Boolean;
  'redefining-builtins-modules'?: StringList;
  [k: string]: unknown | undefined;
}
export interface ReportFlag {
  /**
   * Include the full report in addition to individual messages.
   */
  reports?: Boolean;
  [k: string]: unknown | undefined;
}
