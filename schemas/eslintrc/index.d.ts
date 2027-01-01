/* eslint-disable */

export type StringOrStringArray = string | string[];
/**
 * ESLint supports the use of third-party plugins. Before using the plugin, you have to install it using npm.
 */
export type Plugins = string[];
/**
 * ESLint comes with a large number of rules. You can modify which rules your project uses either using configuration comments or configuration files.
 */
export type Rules = PossibleErrors &
  BestPractices &
  StrictMode &
  Variables &
  NodeAndCommonJs &
  StylisticIssues &
  EcmaScript6 &
  Legacy &
  PartialEslintPlugins;
export type Rule =
  | number
  /**
   * ESLint rule
   *
   * "off" - turns the rule off
   * "warn" - turn the rule on as a warning (doesn't affect exit code)
   * "error" - turn the rule on as an error (exit code is 1 when triggered)
   *
   */
  | ('off' | 'warn' | 'error')
  | unknown[];
/**
 * ESLint rule
 *
 * 0 - turns the rule off
 * 1 - turn the rule on as a warning (doesn't affect exit code)
 * 2 - turn the rule on as an error (exit code is 1 when triggered)
 *
 */
export type RuleNumber = number;
/**
 * ESLint rule
 *
 * "off" - turns the rule off
 * "warn" - turn the rule on as a warning (doesn't affect exit code)
 * "error" - turn the rule on as an error (exit code is 1 when triggered)
 *
 */
export type RuleString = 'off' | 'warn' | 'error';
/**
 * Allows to override configuration for files and folders, specified by glob patterns
 */
export type Overrides = {
  /**
   * Glob pattern for files to apply 'overrides' configuration, relative to the directory of the config file
   */
  files: string | [string, ...string[]];
  /**
   * If you want to extend a specific configuration file, you can use the extends property and specify the path to the file. The path can be either relative or absolute.
   */
  extends?: StringOrStringArray;
  /**
   * If a file matches any of the 'excludedFiles' glob patterns, the 'overrides' configuration won't apply
   */
  excludedFiles?: StringOrStringArray;
  ecmaFeatures?: EcmaFeatures;
  env?: Env;
  globals?: Globals;
  parser?: string;
  parserOptions?: ParserOptions;
  plugins?: Plugins;
  /**
   * To specify a processor, specify the plugin name and processor name joined by a forward slash
   */
  processor?: string;
  rules?: Rules;
  settings?: Settings;
  overrides?: Overrides;
}[];

export interface JSONSchemaForESLintConfigurationFiles {
  ecmaFeatures?: EcmaFeatures;
  env?: Env;
  /**
   * If you want to extend a specific configuration file, you can use the extends property and specify the path to the file. The path can be either relative or absolute.
   */
  extends?: StringOrStringArray;
  globals?: Globals;
  /**
   * Prevent comments from changing config or rules
   */
  noInlineConfig?: boolean;
  /**
   * Report unused eslint-disable comments
   */
  reportUnusedDisableDirectives?: boolean;
  parser?: string;
  parserOptions?: ParserOptions;
  plugins?: Plugins;
  /**
   * By default, ESLint will look for configuration files in all parent folders up to the root directory. This can be useful if you want all of your projects to follow a certain convention, but can sometimes lead to unexpected results. To limit ESLint to a specific project, set this to `true` in a configuration in the root of your project.
   */
  root?: boolean;
  /**
   * Tell ESLint to ignore specific files and directories. Each value uses the same pattern as the `.eslintignore` file.
   */
  ignorePatterns?: StringOrStringArray;
  rules?: Rules;
  settings?: Settings;
  overrides?: Overrides;
  [k: string]: unknown | undefined;
}
/**
 * By default, ESLint supports only ECMAScript 5 syntax. You can override that setting to enable support for ECMAScript 6 as well as JSX by using configuration settings.
 */
export interface EcmaFeatures {
  arrowFunctions?: boolean;
  binaryLiterals?: boolean;
  blockBindings?: boolean;
  classes?: boolean;
  defaultParams?: boolean;
  destructuring?: boolean;
  /**
   * Enables support for the experimental object rest/spread properties (IMPORTANT: This is an experimental feature that may change significantly in the future. It's recommended that you do not write rules relying on this functionality unless you are willing to incur maintenance cost when it changes.)
   */
  experimentalObjectRestSpread?: boolean;
  forOf?: boolean;
  generators?: boolean;
  /**
   * allow return statements in the global scope
   */
  globalReturn?: boolean;
  /**
   * enable global strict mode (if ecmaVersion is 5 or greater)
   */
  impliedStrict?: boolean;
  /**
   * enable JSX
   */
  jsx?: boolean;
  modules?: boolean;
  objectLiteralComputedProperties?: boolean;
  objectLiteralDuplicateProperties?: boolean;
  objectLiteralShorthandMethods?: boolean;
  objectLiteralShorthandProperties?: boolean;
  octalLiterals?: boolean;
  regexUFlag?: boolean;
  regexYFlag?: boolean;
  restParams?: boolean;
  spread?: boolean;
  superInFunctions?: boolean;
  templateStrings?: boolean;
  unicodeCodePointEscapes?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * An environment defines global variables that are predefined.
 */
export interface Env {
  /**
   * defines require() and define() as global variables as per the amd spec
   */
  amd?: boolean;
  /**
   * AppleScript global variables
   */
  applescript?: boolean;
  /**
   * Atom test helper globals
   */
  atomtest?: boolean;
  /**
   * browser global variables
   */
  browser?: boolean;
  /**
   * CommonJS global variables and CommonJS scoping (use this for browser-only code that uses Browserify/WebPack)
   */
  commonjs?: boolean;
  /**
   * Globals common to both Node and Browser
   */
  'shared-node-browser'?: boolean;
  /**
   * Ember test helper globals
   */
  embertest?: boolean;
  /**
   * enable all ECMAScript 6 features except for modules
   */
  es6?: boolean;
  /**
   * GreaseMonkey globals
   */
  greasemonkey?: boolean;
  /**
   * adds all of the Jasmine testing global variables for version 1.3 and 2.0
   */
  jasmine?: boolean;
  /**
   * Jest global variables
   */
  jest?: boolean;
  /**
   * jQuery global variables
   */
  jquery?: boolean;
  /**
   * Meteor global variables
   */
  meteor?: boolean;
  /**
   * adds all of the Mocha test global variables
   */
  mocha?: boolean;
  /**
   * MongoDB global variables
   */
  mongo?: boolean;
  /**
   * Java 8 Nashorn global variables
   */
  nashorn?: boolean;
  /**
   * Node.js global variables and Node.js scoping
   */
  node?: boolean;
  /**
   * PhantomJS global variables
   */
  phantomjs?: boolean;
  /**
   * Prototype.js global variables
   */
  prototypejs?: boolean;
  /**
   * Protractor global variables
   */
  protractor?: boolean;
  /**
   * QUnit global variables
   */
  qunit?: boolean;
  /**
   * Service Worker global variables
   */
  serviceworker?: boolean;
  /**
   * ShellJS global variables
   */
  shelljs?: boolean;
  /**
   * WebExtensions globals
   */
  webextensions?: boolean;
  /**
   * web workers global variables
   */
  worker?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Set each global variable name equal to true to allow the variable to be overwritten or false to disallow overwriting.
 */
export interface Globals {
  [k: string]: 'readonly' | 'writable' | 'off' | boolean | undefined;
}
/**
 * The JavaScript language options to be supported
 */
export interface ParserOptions {
  ecmaFeatures?: EcmaFeatures;
  /**
   * Set to 3, 5 (default), 6, 7, 8, 9, 10, 11, 12, 13, 14, or 15 to specify the version of ECMAScript syntax you want to use. You can also set it to 2015 (same as 6), 2016 (same as 7), 2017 (same as 8), 2018 (same as 9), 2019 (same as 10), 2020 (same as 11), 2021 (same as 12), 2022 (same as 13), 2023 (same as 14), or 2024 (same as 15) to use the year-based naming. You can also set "latest" to use the most recently supported version.
   *
   * @default 5
   */
  ecmaVersion?:
    | 3
    | 5
    | 6
    | 2015
    | 7
    | 2016
    | 8
    | 2017
    | 9
    | 2018
    | 10
    | 2019
    | 11
    | 2020
    | 12
    | 2021
    | 13
    | 2022
    | 14
    | 2023
    | 15
    | 2024
    | 'latest';
  /**
   * set to "script" (default), "commonjs", or "module" if your code is in ECMAScript modules
   *
   * @default "script"
   */
  sourceType?: 'script' | 'module' | 'commonjs';
  [k: string]: unknown | undefined;
}
export interface PossibleErrors {
  /**
   * Require or disallow trailing commas
   */
  'comma-dangle'?: Rule;
  /**
   * Enforce "for" loop update clause moving the counter in the right direction
   */
  'for-direction'?: Rule;
  /**
   * Enforce return statements in getters
   */
  'getter-return'?: Rule;
  /**
   * Disallow await inside of loops
   */
  'no-await-in-loop'?: Rule;
  /**
   * Disallow comparing against -0
   */
  'no-compare-neg-zero'?: Rule;
  /**
   * Disallow assignment operators in conditional expressions
   */
  'no-cond-assign'?: Rule;
  /**
   * Disallow the use of console
   */
  'no-console'?: Rule;
  /**
   * Disallow constant expressions in conditions
   */
  'no-constant-condition'?: Rule;
  /**
   * Disallow control characters in regular expressions
   */
  'no-control-regex'?: Rule;
  /**
   * Disallow the use of debugger
   */
  'no-debugger'?: Rule;
  /**
   * Disallow duplicate arguments in function definitions
   */
  'no-dupe-args'?: Rule;
  /**
   * Disallow duplicate keys in object literals
   */
  'no-dupe-keys'?: Rule;
  /**
   * Disallow duplicate case labels
   */
  'no-duplicate-case'?: Rule;
  /**
   * Disallow empty block statements
   */
  'no-empty'?: Rule;
  /**
   * Disallow empty character classes in regular expressions
   */
  'no-empty-character-class'?: Rule;
  /**
   * Disallow reassigning exceptions in catch clauses
   */
  'no-ex-assign'?: Rule;
  /**
   * Disallow unnecessary boolean casts
   */
  'no-extra-boolean-cast'?: Rule;
  /**
   * Disallow unnecessary parentheses
   */
  'no-extra-parens'?: Rule;
  /**
   * Disallow unnecessary semicolons
   */
  'no-extra-semi'?: Rule;
  /**
   * Disallow reassigning function declarations
   */
  'no-func-assign'?: Rule;
  /**
   * Disallow function or var declarations in nested blocks
   */
  'no-inner-declarations'?: Rule;
  /**
   * Disallow invalid regular expression strings in RegExp constructors
   */
  'no-invalid-regexp'?: Rule;
  /**
   * Disallow irregular whitespace outside of strings and comments
   */
  'no-irregular-whitespace'?: Rule;
  /**
   * Disallow negating the left operand in in expressions (deprecated)
   */
  'no-negated-in-lhs'?: Rule;
  /**
   * Disallow calling global object properties as functions
   */
  'no-obj-calls'?: Rule;
  /**
   * Disallow calling some Object.prototype methods directly on objects
   */
  'no-prototype-builtins'?: Rule;
  /**
   * Disallow multiple spaces in regular expressions
   */
  'no-regex-spaces'?: Rule;
  /**
   * Disallow sparse arrays
   */
  'no-sparse-arrays'?: Rule;
  /**
   * Disallow template literal placeholder syntax in regular strings
   */
  'no-template-curly-in-string'?: Rule;
  /**
   * Disallow confusing multiline expressions
   */
  'no-unexpected-multiline'?: Rule;
  /**
   * Disallow unreachable code after return, throw, continue, and break statements
   */
  'no-unreachable'?: Rule;
  /**
   * Disallow control flow statements in finally blocks
   */
  'no-unsafe-finally'?: Rule;
  /**
   * Disallow negating the left operand of relational operators
   */
  'no-unsafe-negation'?: Rule;
  /**
   * Require calls to isNaN() when checking for NaN
   */
  'use-isnan'?: Rule;
  /**
   * Enforce valid JSDoc comments
   */
  'valid-jsdoc'?: Rule;
  /**
   * Enforce comparing typeof expressions against valid strings
   */
  'valid-typeof'?: Rule;
  [k: string]: unknown | undefined;
}
export interface BestPractices {
  /**
   * Enforce getter and setter pairs in objects
   */
  'accessor-pairs'?: Rule;
  /**
   * Enforce return statements in callbacks of array methods
   */
  'array-callback-return'?: Rule;
  /**
   * Enforce the use of variables within the scope they are defined
   */
  'block-scoped-var'?: Rule;
  /**
   * Enforce that class methods utilize this
   */
  'class-methods-use-this'?: Rule;
  /**
   * Enforce a maximum cyclomatic complexity allowed in a program
   */
  complexity?: Rule;
  /**
   * Require return statements to either always or never specify values
   */
  'consistent-return'?: Rule;
  /**
   * Enforce consistent brace style for all control statements
   */
  curly?: Rule;
  /**
   * Require default cases in switch statements
   */
  'default-case'?: Rule;
  /**
   * Enforce consistent newlines before and after dots
   */
  'dot-location'?: Rule;
  /**
   * Enforce dot notation whenever possible
   */
  'dot-notation'?: Rule;
  /**
   * Require the use of === and !==
   */
  eqeqeq?: Rule;
  /**
   * Require for-in loops to include an if statement
   */
  'guard-for-in'?: Rule;
  /**
   * Disallow the use of alert, confirm, and prompt
   */
  'no-alert'?: Rule;
  /**
   * Disallow the use of arguments.caller or arguments.callee
   */
  'no-caller'?: Rule;
  /**
   * Disallow lexical declarations in case clauses
   */
  'no-case-declarations'?: Rule;
  /**
   * Disallow division operators explicitly at the beginning of regular expressions
   */
  'no-div-regex'?: Rule;
  /**
   * Disallow else blocks after return statements in if statements
   */
  'no-else-return'?: Rule;
  /**
   * Disallow empty functions
   */
  'no-empty-function'?: Rule;
  /**
   * Disallow empty destructuring patterns
   */
  'no-empty-pattern'?: Rule;
  /**
   * Disallow null comparisons without type-checking operators
   */
  'no-eq-null'?: Rule;
  /**
   * Disallow the use of eval()
   */
  'no-eval'?: Rule;
  /**
   * Disallow extending native types
   */
  'no-extend-native'?: Rule;
  /**
   * Disallow unnecessary calls to .bind()
   */
  'no-extra-bind'?: Rule;
  /**
   * Disallow unnecessary labels
   */
  'no-extra-label'?: Rule;
  /**
   * Disallow fallthrough of case statements
   */
  'no-fallthrough'?: Rule;
  /**
   * Disallow leading or trailing decimal points in numeric literals
   */
  'no-floating-decimal'?: Rule;
  /**
   * Disallow assignments to native objects or read-only global variables
   */
  'no-global-assign'?: Rule;
  /**
   * Disallow shorthand type conversions
   */
  'no-implicit-coercion'?: Rule;
  /**
   * Disallow var and named function declarations in the global scope
   */
  'no-implicit-globals'?: Rule;
  /**
   * Disallow the use of eval()-like methods
   */
  'no-implied-eval'?: Rule;
  /**
   * Disallow this keywords outside of classes or class-like objects
   */
  'no-invalid-this'?: Rule;
  /**
   * Disallow the use of the __iterator__ property
   */
  'no-iterator'?: Rule;
  /**
   * Disallow labeled statements
   */
  'no-labels'?: Rule;
  /**
   * Disallow unnecessary nested blocks
   */
  'no-lone-blocks'?: Rule;
  /**
   * Disallow function declarations and expressions inside loop statements
   */
  'no-loop-func'?: Rule;
  /**
   * Disallow magic numbers
   */
  'no-magic-numbers'?: Rule;
  /**
   * Disallow multiple spaces
   */
  'no-multi-spaces'?: Rule;
  /**
   * Disallow multiline strings
   */
  'no-multi-str'?: Rule;
  'no-native-reassign'?: Rule;
  /**
   * Disallow new operators outside of assignments or comparisons
   */
  'no-new'?: Rule;
  /**
   * Disallow new operators with the Function object
   */
  'no-new-func'?: Rule;
  /**
   * Disallow new operators with the String, Number, and Boolean objects
   */
  'no-new-wrappers'?: Rule;
  /**
   * Disallow octal literals
   */
  'no-octal'?: Rule;
  /**
   * Disallow octal escape sequences in string literals
   */
  'no-octal-escape'?: Rule;
  /**
   * Disallow reassigning function parameters
   */
  'no-param-reassign'?: Rule;
  /**
   * Disallow the use of the __proto__ property
   */
  'no-proto'?: Rule;
  /**
   * Disallow var redeclaration
   */
  'no-redeclare'?: Rule;
  /**
   * Disallow certain properties on certain objects
   */
  'no-restricted-properties'?: Rule;
  /**
   * Disallow assignment operators in return statements
   */
  'no-return-assign'?: Rule;
  /**
   * Disallow unnecessary return await
   */
  'no-return-await'?: Rule;
  /**
   * Disallow javascript: urls
   */
  'no-script-url'?: Rule;
  /**
   * Disallow assignments where both sides are exactly the same
   */
  'no-self-assign'?: Rule;
  /**
   * Disallow comparisons where both sides are exactly the same
   */
  'no-self-compare'?: Rule;
  /**
   * Disallow comma operators
   */
  'no-sequences'?: Rule;
  /**
   * Disallow throwing literals as exceptions
   */
  'no-throw-literal'?: Rule;
  /**
   * Disallow unmodified loop conditions
   */
  'no-unmodified-loop-condition'?: Rule;
  /**
   * Disallow unused expressions
   */
  'no-unused-expressions'?: Rule;
  /**
   * Disallow unused labels
   */
  'no-unused-labels'?: Rule;
  /**
   * Disallow unnecessary calls to .call() and .apply()
   */
  'no-useless-call'?: Rule;
  /**
   * Disallow unnecessary concatenation of literals or template literals
   */
  'no-useless-concat'?: Rule;
  /**
   * Disallow unnecessary escape characters
   */
  'no-useless-escape'?: Rule;
  /**
   * Disallow redundant return statements
   */
  'no-useless-return'?: Rule;
  /**
   * Disallow void operators
   */
  'no-void'?: Rule;
  /**
   * Disallow specified warning terms in comments
   */
  'no-warning-comments'?: Rule;
  /**
   * Disallow with statements
   */
  'no-with'?: Rule;
  /**
   * Require using Error objects as Promise rejection reasons
   */
  'prefer-promise-reject-errors'?: Rule;
  /**
   * Enforce the consistent use of the radix argument when using parseInt()
   */
  radix?: Rule;
  /**
   * Disallow async functions which have no await expression
   */
  'require-await'?: Rule;
  /**
   * Require var declarations be placed at the top of their containing scope
   */
  'vars-on-top'?: Rule;
  /**
   * Require parentheses around immediate function invocations
   */
  'wrap-iife'?: Rule;
  /**
   * Require or Disallow "Yoda" conditions
   */
  yoda?: Rule;
  [k: string]: unknown | undefined;
}
export interface StrictMode {
  /**
   * require or disallow strict mode directives
   */
  strict?: Rule;
  [k: string]: unknown | undefined;
}
export interface Variables {
  /**
   * Require or disallow initialization in var declarations
   */
  'init-declarations'?: Rule;
  /**
   * Disallow catch clause parameters from shadowing variables in the outer scope
   */
  'no-catch-shadow'?: Rule;
  /**
   * Disallow deleting variables
   */
  'no-delete-var'?: Rule;
  /**
   * Disallow labels that share a name with a variable
   */
  'no-label-var'?: Rule;
  /**
   * Disallow specified global variables
   */
  'no-restricted-globals'?: Rule;
  /**
   * Disallow var declarations from shadowing variables in the outer scope
   */
  'no-shadow'?: Rule;
  /**
   * Disallow identifiers from shadowing restricted names
   */
  'no-shadow-restricted-names'?: Rule;
  /**
   * Disallow the use of undeclared variables unless mentioned in /*global * / comments
   */
  'no-undef'?: Rule;
  /**
   * Disallow the use of undefined as an identifier
   */
  'no-undefined'?: Rule;
  /**
   * Disallow initializing variables to undefined
   */
  'no-undef-init'?: Rule;
  /**
   * Disallow unused variables
   */
  'no-unused-vars'?: Rule;
  /**
   * Disallow the use of variables before they are defined
   */
  'no-use-before-define'?: Rule;
  [k: string]: unknown | undefined;
}
export interface NodeAndCommonJs {
  /**
   * Require return statements after callbacks
   */
  'callback-return'?: Rule;
  /**
   * Require require() calls to be placed at top-level module scope
   */
  'global-require'?: Rule;
  /**
   * Require error handling in callbacks
   */
  'handle-callback-err'?: Rule;
  /**
   * Disallow use of the Buffer() constructor
   */
  'no-buffer-constructor'?: Rule;
  /**
   * Disallow require calls to be mixed with regular var declarations
   */
  'no-mixed-requires'?: Rule;
  /**
   * Disallow new operators with calls to require
   */
  'no-new-require'?: Rule;
  /**
   * Disallow string concatenation with __dirname and __filename
   */
  'no-path-concat'?: Rule;
  /**
   * Disallow the use of process.env
   */
  'no-process-env'?: Rule;
  /**
   * Disallow the use of process.exit()
   */
  'no-process-exit'?: Rule;
  /**
   * Disallow specified modules when loaded by require
   */
  'no-restricted-modules'?: Rule;
  /**
   * Disallow synchronous methods
   */
  'no-sync'?: Rule;
  [k: string]: unknown | undefined;
}
export interface StylisticIssues {
  /**
   * Enforce line breaks after opening and before closing array brackets
   */
  'array-bracket-newline'?: Rule;
  /**
   * Enforce consistent spacing inside array brackets
   */
  'array-bracket-spacing'?: Rule;
  /**
   * Enforce line breaks after each array element
   */
  'array-element-newline'?: Rule;
  /**
   * Enforce consistent spacing inside single-line blocks
   */
  'block-spacing'?: Rule;
  /**
   * Enforce consistent brace style for blocks
   */
  'brace-style'?: Rule;
  /**
   * Enforce camelcase naming convention
   */
  camelcase?: Rule;
  /**
   * Enforce or disallow capitalization of the first letter of a comment
   */
  'capitalized-comments'?: Rule;
  /**
   * Require or disallow trailing commas
   */
  'comma-dangle'?: Rule;
  /**
   * Enforce consistent spacing before and after commas
   */
  'comma-spacing'?: Rule;
  /**
   * Enforce consistent comma style
   */
  'comma-style'?: Rule;
  /**
   * Enforce consistent spacing inside computed property brackets
   */
  'computed-property-spacing'?: Rule;
  /**
   * Enforce consistent naming when capturing the current execution context
   */
  'consistent-this'?: Rule;
  /**
   * Enforce at least one newline at the end of files
   */
  'eol-last'?: Rule;
  /**
   * Require or disallow spacing between function identifiers and their invocations
   */
  'func-call-spacing'?: Rule;
  /**
   * Require function names to match the name of the variable or property to which they are assigned
   */
  'func-name-matching'?: Rule;
  /**
   * Require or disallow named function expressions
   */
  'func-names'?: Rule;
  /**
   * Enforce the consistent use of either function declarations or expressions
   */
  'func-style'?: Rule;
  /**
   * Enforce line breaks between arguments of a function call
   */
  'function-call-argument-newline'?: Rule;
  /**
   * Enforce consistent line breaks inside function parentheses
   */
  'function-paren-newline'?: Rule;
  /**
   * Disallow specified identifiers
   */
  'id-blacklist'?: Rule;
  /**
   * Enforce minimum and maximum identifier lengths
   */
  'id-length'?: Rule;
  /**
   * Require identifiers to match a specified regular expression
   */
  'id-match'?: Rule;
  /**
   * Enforce the location of arrow function bodies
   */
  'implicit-arrow-linebreak'?: Rule;
  /**
   * Enforce consistent indentation
   */
  indent?: Rule;
  /**
   * Enforce consistent indentation (legacy, deprecated)
   */
  'indent-legacy'?: Rule;
  /**
   * Enforce the consistent use of either double or single quotes in JSX attributes
   */
  'jsx-quotes'?: Rule;
  /**
   * Enforce consistent spacing between keys and values in object literal properties
   */
  'key-spacing'?: Rule;
  /**
   * Enforce consistent spacing before and after keywords
   */
  'keyword-spacing'?: Rule;
  /**
   * Enforce position of line comments
   */
  'line-comment-position'?: Rule;
  /**
   * Require or disallow an empty line between class members
   */
  'lines-between-class-members'?: Rule;
  /**
   * Enforce consistent linebreak style
   */
  'linebreak-style'?: Rule;
  /**
   * Require empty lines around comments
   */
  'lines-around-comment'?: Rule;
  /**
   * Require or disallow newlines around directives
   */
  'lines-around-directive'?: Rule;
  /**
   * Enforce a maximum depth that blocks can be nested
   */
  'max-depth'?: Rule;
  /**
   * Enforce a maximum line length
   */
  'max-len'?: Rule;
  /**
   * Enforce a maximum number of lines per file
   */
  'max-lines'?: Rule;
  /**
   * Enforce a maximum depth that callbacks can be nested
   */
  'max-nested-callbacks'?: Rule;
  /**
   * Enforce a maximum number of parameters in function definitions
   */
  'max-params'?: Rule;
  /**
   * Enforce a maximum number of statements allowed in function blocks
   */
  'max-statements'?: Rule;
  /**
   * Enforce a maximum number of statements allowed per line
   */
  'max-statements-per-line'?: Rule;
  /**
   * Enforce a particular style for multiline comments
   */
  'multiline-comment-style'?: Rule;
  /**
   * Enforce newlines between operands of ternary expressions
   */
  'multiline-ternary'?: Rule;
  /**
   * Require constructor function names to begin with a capital letter
   */
  'new-cap'?: Rule;
  /**
   * Require or disallow an empty line after var declarations
   */
  'newline-after-var'?: Rule;
  /**
   * Require an empty line before return statements
   */
  'newline-before-return'?: Rule;
  /**
   * Require a newline after each call in a method chain
   */
  'newline-per-chained-call'?: Rule;
  /**
   * Require parentheses when invoking a constructor with no arguments
   */
  'new-parens'?: Rule;
  /**
   * Disallow Array constructors
   */
  'no-array-constructor'?: Rule;
  /**
   * Disallow bitwise operators
   */
  'no-bitwise'?: Rule;
  /**
   * Disallow continue statements
   */
  'no-continue'?: Rule;
  /**
   * Disallow inline comments after code
   */
  'no-inline-comments'?: Rule;
  /**
   * Disallow if statements as the only statement in else blocks
   */
  'no-lonely-if'?: Rule;
  /**
   * Disallow mixed binary operators
   */
  'no-mixed-operators'?: Rule;
  /**
   * Disallow mixed spaces and tabs for indentation
   */
  'no-mixed-spaces-and-tabs'?: Rule;
  /**
   * Disallow use of chained assignment expressions
   */
  'no-multi-assign'?: Rule;
  /**
   * Disallow multiple empty lines
   */
  'no-multiple-empty-lines'?: Rule;
  /**
   * Disallow negated conditions
   */
  'no-negated-condition'?: Rule;
  /**
   * Disallow nested ternary expressions
   */
  'no-nested-ternary'?: Rule;
  /**
   * Disallow Object constructors
   */
  'no-new-object'?: Rule;
  /**
   * Disallow the unary operators ++ and --
   */
  'no-plusplus'?: Rule;
  /**
   * Disallow specified syntax
   */
  'no-restricted-syntax'?: Rule;
  'no-spaced-func'?: Rule;
  /**
   * Disallow tabs in file
   */
  'no-tabs'?: Rule;
  /**
   * Disallow ternary operators
   */
  'no-ternary'?: Rule;
  /**
   * Disallow trailing whitespace at the end of lines
   */
  'no-trailing-spaces'?: Rule;
  /**
   * Disallow dangling underscores in identifiers
   */
  'no-underscore-dangle'?: Rule;
  /**
   * Disallow ternary operators when simpler alternatives exist
   */
  'no-unneeded-ternary'?: Rule;
  /**
   * Disallow whitespace before properties
   */
  'no-whitespace-before-property'?: Rule;
  /**
   * Enforce the location of single-line statements
   */
  'nonblock-statement-body-position'?: Rule;
  /**
   * Enforce consistent line breaks inside braces
   */
  'object-curly-newline'?: Rule;
  /**
   * Enforce consistent spacing inside braces
   */
  'object-curly-spacing'?: Rule;
  /**
   * Enforce placing object properties on separate lines
   */
  'object-property-newline'?: Rule;
  'object-shorthand'?: Rule;
  /**
   * Enforce variables to be declared either together or separately in functions
   */
  'one-var'?: Rule;
  /**
   * Require or disallow newlines around var declarations
   */
  'one-var-declaration-per-line'?: Rule;
  /**
   * Require or disallow assignment operator shorthand where possible
   */
  'operator-assignment'?: Rule;
  /**
   * Enforce consistent linebreak style for operators
   */
  'operator-linebreak'?: Rule;
  /**
   * Require or disallow padding within blocks
   */
  'padded-blocks'?: Rule;
  /**
   * Require or disallow padding lines between statements
   */
  'padding-line-between-statements'?: Rule;
  /**
   * Require quotes around object literal property names
   */
  'quote-props'?: Rule;
  /**
   * Enforce the consistent use of either backticks, double, or single quotes
   */
  quotes?: Rule;
  /**
   * Require JSDoc comments
   */
  'require-jsdoc'?: Rule;
  /**
   * Require or disallow semicolons instead of ASI
   */
  semi?: Rule;
  /**
   * Enforce consistent spacing before and after semicolons
   */
  'semi-spacing'?: Rule;
  /**
   * Enforce location of semicolons
   */
  'semi-style'?: Rule;
  /**
   * Requires object keys to be sorted
   */
  'sort-keys'?: Rule;
  /**
   * Require variables within the same declaration block to be sorted
   */
  'sort-vars'?: Rule;
  /**
   * Enforce consistent spacing before blocks
   */
  'space-before-blocks'?: Rule;
  /**
   * Enforce consistent spacing before function definition opening parenthesis
   */
  'space-before-function-paren'?: Rule;
  /**
   * Enforce consistent spacing after the // or /* in a comment
   */
  'spaced-comment'?: Rule;
  /**
   * Require spacing around operators
   */
  'space-infix-ops'?: Rule;
  /**
   * Enforce consistent spacing inside parentheses
   */
  'space-in-parens'?: Rule;
  /**
   * Enforce consistent spacing before or after unary operators
   */
  'space-unary-ops'?: Rule;
  /**
   * Enforce spacing around colons of switch statements
   */
  'switch-colon-spacing'?: Rule;
  /**
   * Require or disallow spacing between template tags and their literals
   */
  'template-tag-spacing'?: Rule;
  /**
   * Require or disallow Unicode byte order mark (BOM)
   */
  'unicode-bom'?: Rule;
  /**
   * Require parenthesis around regex literals
   */
  'wrap-regex'?: Rule;
  [k: string]: unknown | undefined;
}
export interface EcmaScript6 {
  /**
   * Require braces around arrow function bodies
   */
  'arrow-body-style'?: Rule;
  /**
   * Require parentheses around arrow function arguments
   */
  'arrow-parens'?: Rule;
  /**
   * Enforce consistent spacing before and after the arrow in arrow functions
   */
  'arrow-spacing'?: Rule;
  /**
   * Require super() calls in constructors
   */
  'constructor-super'?: Rule;
  /**
   * Enforce consistent spacing around * operators in generator functions
   */
  'generator-star-spacing'?: Rule;
  /**
   * Disallow reassigning class members
   */
  'no-class-assign'?: Rule;
  /**
   * Disallow arrow functions where they could be confused with comparisons
   */
  'no-confusing-arrow'?: Rule;
  /**
   * Disallow reassigning const variables
   */
  'no-const-assign'?: Rule;
  /**
   * Disallow duplicate class members
   */
  'no-dupe-class-members'?: Rule;
  /**
   * Disallow duplicate module imports
   */
  'no-duplicate-imports'?: Rule;
  /**
   * Disallow new operators with the Symbol object
   */
  'no-new-symbol'?: Rule;
  /**
   * Disallow specified modules when loaded by import
   */
  'no-restricted-imports'?: Rule;
  /**
   * Disallow this/super before calling super() in constructors
   */
  'no-this-before-super'?: Rule;
  /**
   * Disallow unnecessary computed property keys in object literals
   */
  'no-useless-computed-key'?: Rule;
  /**
   * Disallow unnecessary constructors
   */
  'no-useless-constructor'?: Rule;
  /**
   * Disallow renaming import, export, and destructured assignments to the same name
   */
  'no-useless-rename'?: Rule;
  /**
   * Require let or const instead of var
   */
  'no-var'?: Rule;
  /**
   * Require or disallow method and property shorthand syntax for object literals
   */
  'object-shorthand'?: Rule;
  /**
   * Require arrow functions as callbacks
   */
  'prefer-arrow-callback'?: Rule;
  /**
   * Require const declarations for variables that are never reassigned after declared
   */
  'prefer-const'?: Rule;
  /**
   * Require destructuring from arrays and/or objects
   */
  'prefer-destructuring'?: Rule;
  /**
   * Disallow parseInt() in favor of binary, octal, and hexadecimal literals
   */
  'prefer-numeric-literals'?: Rule;
  /**
   * Require Reflect methods where applicable
   */
  'prefer-reflect'?: Rule;
  /**
   * Require rest parameters instead of arguments
   */
  'prefer-rest-params'?: Rule;
  /**
   * Require spread operators instead of .apply()
   */
  'prefer-spread'?: Rule;
  /**
   * Require template literals instead of string concatenation
   */
  'prefer-template'?: Rule;
  /**
   * Require generator functions to contain yield
   */
  'require-yield'?: Rule;
  /**
   * Enforce spacing between rest and spread operators and their expressions
   */
  'rest-spread-spacing'?: Rule;
  /**
   * Enforce sorted import declarations within modules
   */
  'sort-imports'?: Rule;
  /**
   * Require symbol descriptions
   */
  'symbol-description'?: Rule;
  /**
   * Require or disallow spacing around embedded expressions of template strings
   */
  'template-curly-spacing'?: Rule;
  /**
   * Require or disallow spacing around the * in yield* expressions
   */
  'yield-star-spacing'?: Rule;
  [k: string]: unknown | undefined;
}
export interface Legacy {
  'max-depth'?: Rule;
  'max-len'?: Rule;
  'max-params'?: Rule;
  'max-statements'?: Rule;
  'no-bitwise'?: Rule;
  'no-plusplus'?: Rule;
  [k: string]: unknown | undefined;
}
export interface PartialEslintPlugins {
  /**
   * Classes decorated with @Component must have suffix "Component" (or custom) in their name. See more at https://angular.dev/style-guide#style-02-03
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/component-class-suffix.md
   */
  '@angular-eslint/component-class-suffix'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          suffixes?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforces a maximum number of lines in inline template, styles and animations. See more at https://angular.dev/style-guide#style-05-04
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/component-max-inline-declarations.md
   */
  '@angular-eslint/component-max-inline-declarations'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          template?: number;
          styles?: number;
          animations?: number;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Component selectors should follow given naming rules. See more at https://angular.dev/style-guide#style-02-07, https://angular.dev/style-guide#style-05-02
   *       and https://angular.dev/style-guide#style-05-03.
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/component-selector.md
   */
  '@angular-eslint/component-selector'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          type?: string | ('element' | 'attribute')[];
          prefix?: string | unknown[];
          style?: 'camelCase' | 'kebab-case';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Ensures consistent usage of `styles`/`styleUrls`/`styleUrl` within Component metadata
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/consistent-component-styles.md
   */
  '@angular-eslint/consistent-component-styles'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Ensures that classes use contextual decorators in its body
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/contextual-decorator.md
   */
  '@angular-eslint/contextual-decorator'?: unknown;
  /**
   * Ensures that lifecycle methods are used in a correct context
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/contextual-lifecycle.md
   */
  '@angular-eslint/contextual-lifecycle'?: unknown;
  /**
   * Classes decorated with @Directive must have suffix "Directive" (or custom) in their name. See more at https://angular.dev/style-guide#style-02-03
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/directive-class-suffix.md
   */
  '@angular-eslint/directive-class-suffix'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          suffixes?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Directive selectors should follow given naming rules. See more at https://angular.dev/style-guide#style-02-06 and https://angular.dev/style-guide#style-02-08.
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/directive-selector.md
   */
  '@angular-eslint/directive-selector'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          type?: string | ('element' | 'attribute')[];
          prefix?: string | unknown[];
          style?: 'camelCase' | 'kebab-case';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Angular Lifecycle methods should not be async. Angular does not wait for async lifecycle but the code incorrectly suggests it does.
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-async-lifecycle-method.md
   */
  '@angular-eslint/no-async-lifecycle-method'?: unknown;
  /**
   * The @Attribute decorator is used to obtain a single value for an attribute. This is a much less common use-case than getting a stream of values (using @Input), so often the @Attribute decorator is mistakenly used when @Input was what was intended. This rule disallows usage of @Attribute decorator altogether in order to prevent these mistakes.
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-attribute-decorator.md
   */
  '@angular-eslint/no-attribute-decorator'?: unknown;
  /**
   * Ensures that directives not implement conflicting lifecycle interfaces.
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-conflicting-lifecycle.md
   */
  '@angular-eslint/no-conflicting-lifecycle'?: unknown;
  /**
   * Ensures that metadata arrays do not contain duplicate entries.
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-duplicates-in-metadata-arrays.md
   */
  '@angular-eslint/no-duplicates-in-metadata-arrays'?: unknown;
  /**
   * Disallows declaring empty lifecycle methods
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-empty-lifecycle-method.md
   */
  '@angular-eslint/no-empty-lifecycle-method'?: unknown;
  /**
   * Disallows usage of `forwardRef` references for DI
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-forward-ref.md
   */
  '@angular-eslint/no-forward-ref'?: unknown;
  /**
   * Disallows usage of the `host` metadata property. NOTE: This used to be recommended by the Angular Team, but now they recommend the exact opposite: https://github.com/angular/angular/issues/54284
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-host-metadata-property.md
   */
  '@angular-eslint/no-host-metadata-property'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          allowStatic?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Ensures that input bindings, including aliases, are not named or prefixed by the configured disallowed prefixes
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-input-prefix.md
   */
  '@angular-eslint/no-input-prefix'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          prefixes?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Ensures that input bindings are not aliased
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-input-rename.md
   */
  '@angular-eslint/no-input-rename'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * A list with allowed input names
           */
          allowedNames?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallows usage of the `inputs` metadata property. See more at https://angular.dev/style-guide#style-05-12
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-inputs-metadata-property.md
   */
  '@angular-eslint/no-inputs-metadata-property'?: unknown;
  /**
   * Disallows explicit calls to lifecycle methods
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-lifecycle-call.md
   */
  '@angular-eslint/no-lifecycle-call'?: unknown;
  /**
   * Ensures that output bindings, including aliases, are not named as standard DOM events
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-output-native.md
   */
  '@angular-eslint/no-output-native'?: unknown;
  /**
   * Ensures that output bindings, including aliases, are not named "on", nor prefixed with it. See more at https://angular.dev/style-guide#style-05-16
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-output-on-prefix.md
   */
  '@angular-eslint/no-output-on-prefix'?: unknown;
  /**
   * Ensures that output bindings are not aliased
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-output-rename.md
   */
  '@angular-eslint/no-output-rename'?: unknown;
  /**
   * Disallows usage of the `outputs` metadata property. See more at https://angular.dev/style-guide#style-05-12
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-outputs-metadata-property.md
   */
  '@angular-eslint/no-outputs-metadata-property'?: unknown;
  /**
   * Disallows the declaration of impure pipes
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-pipe-impure.md
   */
  '@angular-eslint/no-pipe-impure'?: unknown;
  /**
   * Disallows usage of the `queries` metadata property. See more at https://angular.dev/style-guide#style-05-12.
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-queries-metadata-property.md
   */
  '@angular-eslint/no-queries-metadata-property'?: unknown;
  /**
   * Enforce consistent prefix for pipes.
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/pipe-prefix.md
   */
  '@angular-eslint/pipe-prefix'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          prefixes?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Ensures component's `changeDetection` is set to `ChangeDetectionStrategy.OnPush`
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/prefer-on-push-component-change-detection.md
   */
  '@angular-eslint/prefer-on-push-component-change-detection'?: unknown;
  /**
   * Ensures component, directive and pipe `standalone` property is set to `true` in the component decorator
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/prefer-standalone.md
   */
  '@angular-eslint/prefer-standalone'?: unknown;
  /**
   * Ensures component `standalone` property is set to `true` in the component decorator
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/prefer-standalone-component.md
   */
  '@angular-eslint/prefer-standalone-component'?: unknown;
  /**
   * Prefer to declare `@Output` as `readonly` since they are not supposed to be reassigned
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/prefer-output-readonly.md
   */
  '@angular-eslint/prefer-output-readonly'?: unknown;
  /**
   * The ./ and ../ prefix is standard syntax for relative URLs; don't depend on Angular's current ability to do without that prefix. See more at https://angular.dev/style-guide#style-05-04
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/relative-url-prefix.md
   */
  '@angular-eslint/relative-url-prefix'?: unknown;
  /**
   * Ensures that $localize tagged messages contain helpful metadata to aid with translations.
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/require-localize-metadata.md
   */
  '@angular-eslint/require-localize-metadata'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          requireDescription?: boolean;
          /**
           * @default false
           */
          requireMeaning?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Ensures that lifecycle methods are declared in order of execution
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/sort-lifecycle-methods.md
   */
  '@angular-eslint/sort-lifecycle-methods'?: unknown;
  /**
   * Ensures ASC alphabetical order for `NgModule` metadata arrays for easy visual scanning
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/sort-ngmodule-metadata-arrays.md
   */
  '@angular-eslint/sort-ngmodule-metadata-arrays'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * A string with a BCP 47 language tag.
           *
           * @default "en-US"
           */
          locale?: string;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Component selector must be declared
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/use-component-selector.md
   */
  '@angular-eslint/use-component-selector'?: unknown;
  /**
   * Disallows using `ViewEncapsulation.None`
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/use-component-view-encapsulation.md
   */
  '@angular-eslint/use-component-view-encapsulation'?: unknown;
  /**
   * Using the `providedIn` property makes `Injectables` tree-shakable
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/use-injectable-provided-in.md
   */
  '@angular-eslint/use-injectable-provided-in'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignoreClassNamePattern?: string;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Ensures that classes implement lifecycle interfaces corresponding to the declared lifecycle methods. See more at https://angular.dev/style-guide#style-09-01
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/use-lifecycle-interface.md
   */
  '@angular-eslint/use-lifecycle-interface'?: unknown;
  /**
   * Ensures that `Pipes` implement `PipeTransform` interface
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/use-pipe-transform-interface.md
   */
  '@angular-eslint/use-pipe-transform-interface'?: unknown;
  /**
   * Ensure imports point to a file/module that can be resolved.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-unresolved.md
   */
  'eslint-plugin-import/no-unresolved'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          commonjs?: boolean;
          amd?: boolean;
          esmodule?: boolean;
          ignore?: [string, ...string[]];
          /**
           * @default true
           */
          caseSensitive?: boolean;
          /**
           * @default false
           */
          caseSensitiveStrict?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Ensure named imports correspond to a named export in the remote file.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/named.md
   */
  'eslint-plugin-import/named'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          commonjs?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Ensure a default export is present, given a default import.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/default.md
   */
  'eslint-plugin-import/default'?: unknown;
  /**
   * Ensure imported namespaces contain dereferenced properties as they are dereferenced.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/namespace.md
   */
  'eslint-plugin-import/namespace'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * If `false`, will report computed (and thus, un-lintable) references to namespace members.
           *
           * @default false
           */
          allowComputed?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid namespace (a.k.a. "wildcard" `*`) imports.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-namespace.md
   */
  'eslint-plugin-import/no-namespace'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignore?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid any invalid exports, i.e. re-export of the same name.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/export.md
   */
  'eslint-plugin-import/export'?: unknown;
  /**
   * Forbid the use of mutable exports with `var` or `let`.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-mutable-exports.md
   */
  'eslint-plugin-import/no-mutable-exports'?: unknown;
  /**
   * Ensure consistent use of file extension within the import path.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/extensions.md
   */
  'eslint-plugin-import/extensions'?: unknown;
  /**
   * Enforce which files can be imported in a given folder.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-restricted-paths.md
   */
  'eslint-plugin-import/no-restricted-paths'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          zones?: [
            {
              target?: string | [string, ...string[]];
              from?: string | [string, ...string[]];
              except?: string[];
              message?: string;
            },
            ...{
              target?: string | [string, ...string[]];
              from?: string | [string, ...string[]];
              except?: string[];
              message?: string;
            }[]
          ];
          basePath?: string;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid importing the submodules of other modules.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-internal-modules.md
   */
  'eslint-plugin-import/no-internal-modules'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Prefer named exports to be grouped together in a single export declaration
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/group-exports.md
   */
  'eslint-plugin-import/group-exports'?: unknown;
  /**
   * Forbid importing packages through relative paths.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-relative-packages.md
   */
  'eslint-plugin-import/no-relative-packages'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          commonjs?: boolean;
          amd?: boolean;
          esmodule?: boolean;
          ignore?: [string, ...string[]];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid importing modules from parent directories.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-relative-parent-imports.md
   */
  'eslint-plugin-import/no-relative-parent-imports'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          commonjs?: boolean;
          amd?: boolean;
          esmodule?: boolean;
          ignore?: [string, ...string[]];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce or ban the use of inline type-only markers for named imports.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/consistent-type-specifier-style.md
   */
  'eslint-plugin-import/consistent-type-specifier-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid a module from importing itself.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-self-import.md
   */
  'eslint-plugin-import/no-self-import'?: unknown;
  /**
   * Forbid a module from importing a module with a dependency path back to itself.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-cycle.md
   */
  'eslint-plugin-import/no-cycle'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          commonjs?: boolean;
          amd?: boolean;
          esmodule?: boolean;
          ignore?: [string, ...string[]];
          maxDepth?: number | '∞';
          /**
           * ignore external modules
           *
           * @default false
           */
          ignoreExternal?: boolean;
          /**
           * Allow cyclic dependency if there is at least one dynamic import in the chain
           *
           * @default false
           */
          allowUnsafeDynamicCyclicDependency?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid named default exports.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-named-default.md
   */
  'eslint-plugin-import/no-named-default'?: unknown;
  /**
   * Forbid use of exported name as identifier of default export.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-named-as-default.md
   */
  'eslint-plugin-import/no-named-as-default'?: unknown;
  /**
   * Forbid use of exported name as property of default export.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-named-as-default-member.md
   */
  'eslint-plugin-import/no-named-as-default-member'?: unknown;
  /**
   * Forbid anonymous values as default exports.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-anonymous-default-export.md
   */
  'eslint-plugin-import/no-anonymous-default-export'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * If `false`, will report default export of an array
           */
          allowArray?: boolean;
          /**
           * If `false`, will report default export of an arrow function
           */
          allowArrowFunction?: boolean;
          /**
           * If `false`, will report default export of a function call
           */
          allowCallExpression?: boolean;
          /**
           * If `false`, will report default export of an anonymous class
           */
          allowAnonymousClass?: boolean;
          /**
           * If `false`, will report default export of an anonymous function
           */
          allowAnonymousFunction?: boolean;
          /**
           * If `false`, will report default export of a literal
           */
          allowLiteral?: boolean;
          /**
           * If `false`, will report default export of an object expression
           */
          allowObject?: boolean;
          /**
           * If `false`, will report default export of a class instantiation
           */
          allowNew?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid modules without exports, or exports without matching import in another module.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-unused-modules.md
   */
  'eslint-plugin-import/no-unused-modules'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * files/paths to be analyzed (only for unused exports)
           */
          src?: string[];
          /**
           * files/paths for which unused exports will not be reported (e.g module entry points)
           */
          ignoreExports?: string[];
          /**
           * report modules without any exports
           */
          missingExports?: boolean;
          /**
           * report exports without any usage
           */
          unusedExports?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid CommonJS `require` calls and `module.exports` or `exports.*`.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-commonjs.md
   */
  'eslint-plugin-import/no-commonjs'?: unknown;
  /**
   * Forbid AMD `require` and `define` calls.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-amd.md
   */
  'eslint-plugin-import/no-amd'?: unknown;
  /**
   * Forbid repeated import of the same module in multiple places.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-duplicates.md
   */
  'eslint-plugin-import/no-duplicates'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          considerQueryString?: boolean;
          'prefer-inline'?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Ensure all imports appear before other statements.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/first.md
   */
  'eslint-plugin-import/first'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce the maximum number of dependencies a module can have.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/max-dependencies.md
   */
  'eslint-plugin-import/max-dependencies'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          max?: number;
          ignoreTypeImports?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid the use of extraneous packages.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-extraneous-dependencies.md
   */
  'eslint-plugin-import/no-extraneous-dependencies'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          devDependencies?: boolean | unknown[];
          optionalDependencies?: boolean | unknown[];
          peerDependencies?: boolean | unknown[];
          bundledDependencies?: boolean | unknown[];
          packageDir?: string | unknown[];
          includeInternal?: boolean;
          includeTypes?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid import of modules using absolute paths.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-absolute-path.md
   */
  'eslint-plugin-import/no-absolute-path'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          commonjs?: boolean;
          amd?: boolean;
          esmodule?: boolean;
          ignore?: [string, ...string[]];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid Node.js builtin modules.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-nodejs-modules.md
   */
  'eslint-plugin-import/no-nodejs-modules'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allow?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid webpack loader syntax in imports.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-webpack-loader-syntax.md
   */
  'eslint-plugin-import/no-webpack-loader-syntax'?: unknown;
  /**
   * Enforce a convention in module import order.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/order.md
   */
  'eslint-plugin-import/order'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          groups?: unknown[];
          pathGroupsExcludedImportTypes?: unknown[];
          /**
           * @default true
           */
          distinctGroup?: boolean;
          pathGroups?: {
            pattern: string;
            patternOptions?: {
              [k: string]: unknown | undefined;
            };
            group: 'builtin' | 'external' | 'internal' | 'unknown' | 'parent' | 'sibling' | 'index' | 'object' | 'type';
            position?: 'after' | 'before';
          }[];
          'newlines-between'?: 'ignore' | 'always' | 'always-and-inside-groups' | 'never';
          alphabetize?: {
            /**
             * @default false
             */
            caseInsensitive?: boolean;
            /**
             * @default "ignore"
             */
            order?: 'ignore' | 'asc' | 'desc';
            /**
             * @default "ignore"
             */
            orderImportKind?: 'ignore' | 'asc' | 'desc';
          };
          /**
           * @default false
           */
          warnOnUnassignedImports?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce a newline after import statements.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/newline-after-import.md
   */
  'eslint-plugin-import/newline-after-import'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          count?: number;
          exactCount?: boolean;
          considerComments?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Prefer a default export if module exports a single name or multiple names.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/prefer-default-export.md
   */
  'eslint-plugin-import/prefer-default-export'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default "single"
           */
          target?: 'single' | 'any';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid default exports.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-default-export.md
   */
  'eslint-plugin-import/no-default-export'?: unknown;
  /**
   * Forbid named exports.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-named-export.md
   */
  'eslint-plugin-import/no-named-export'?: unknown;
  /**
   * Forbid `require()` calls with expressions.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-dynamic-require.md
   */
  'eslint-plugin-import/no-dynamic-require'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          esmodule?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid potentially ambiguous parse goal (`script` vs. `module`).
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/unambiguous.md
   */
  'eslint-plugin-import/unambiguous'?: unknown;
  /**
   * Forbid unassigned imports
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-unassigned-import.md
   */
  'eslint-plugin-import/no-unassigned-import'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          devDependencies?: boolean | unknown[];
          optionalDependencies?: boolean | unknown[];
          peerDependencies?: boolean | unknown[];
          allow?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid unnecessary path segments in import and require statements.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-useless-path-segments.md
   */
  'eslint-plugin-import/no-useless-path-segments'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          commonjs?: boolean;
          noUselessIndex?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce a leading comment with the webpackChunkName for dynamic imports.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/dynamic-import-chunkname.md
   */
  'eslint-plugin-import/dynamic-import-chunkname'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          importFunctions?: string[];
          webpackChunknameFormat?: string;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid import statements with CommonJS module.exports.
   *
   */
  'eslint-plugin-import/no-import-module-exports'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          exceptions?: unknown[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid empty named import blocks.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-empty-named-blocks.md
   */
  'eslint-plugin-import/no-empty-named-blocks'?: unknown;
  /**
   * Ensure all exports appear after other statements.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/exports-last.md
   */
  'eslint-plugin-import/exports-last'?: unknown;
  /**
   * Forbid imported names marked with `@deprecated` documentation tag.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-deprecated.md
   */
  'eslint-plugin-import/no-deprecated'?: unknown;
  /**
   * Replaced by `import/first`.
   * https://github.com/import-js/eslint-plugin-import/blob/7b25c1cb95ee18acc1531002fd343e1e6031f9ed/docs/rules/imports-first.md
   */
  'eslint-plugin-import/imports-first'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Improve regexes by making them shorter, consistent, and safer.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/better-regex.md
   */
  'eslint-plugin-unicorn/better-regex'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          sortCharacterClasses?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce a specific parameter name in catch clauses.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/catch-error-name.md
   */
  'eslint-plugin-unicorn/catch-error-name'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          name?: string;
          ignore?: unknown[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Use destructured variables over properties.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/consistent-destructuring.md
   */
  'eslint-plugin-unicorn/consistent-destructuring'?: unknown;
  /**
   * Prefer consistent types when spreading a ternary in an array literal.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/consistent-empty-array-spread.md
   */
  'eslint-plugin-unicorn/consistent-empty-array-spread'?: unknown;
  /**
   * Move function definitions to the highest possible scope.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/consistent-function-scoping.md
   */
  'eslint-plugin-unicorn/consistent-function-scoping'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          checkArrowFunctions?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce correct `Error` subclassing.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/custom-error-definition.md
   */
  'eslint-plugin-unicorn/custom-error-definition'?: unknown;
  /**
   * Enforce no spaces between braces.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/empty-brace-spaces.md
   */
  'eslint-plugin-unicorn/empty-brace-spaces'?: unknown;
  /**
   * Enforce passing a `message` value when creating a built-in error.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/error-message.md
   */
  'eslint-plugin-unicorn/error-message'?: unknown;
  /**
   * Require escape sequences to use uppercase values.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/escape-case.md
   */
  'eslint-plugin-unicorn/escape-case'?: unknown;
  /**
   * Add expiration conditions to TODO comments.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/expiring-todo-comments.md
   */
  'eslint-plugin-unicorn/expiring-todo-comments'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          terms?: string[];
          ignore?: unknown[];
          /**
           * @default true
           */
          ignoreDatesOnPullRequests?: boolean;
          /**
           * @default false
           */
          allowWarningComments?: boolean;
          date?: string;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce explicitly comparing the `length` or `size` property of a value.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/explicit-length-check.md
   */
  'eslint-plugin-unicorn/explicit-length-check'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default "greater-than"
           */
          'non-zero'?: 'greater-than' | 'not-equal';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce a case style for filenames.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/filename-case.md
   */
  'eslint-plugin-unicorn/filename-case'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce specific import styles per module.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/import-style.md
   */
  'eslint-plugin-unicorn/import-style'?: unknown;
  /**
   * Enforce the use of `new` for all builtins, except `String`, `Number`, `Boolean`, `Symbol` and `BigInt`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/new-for-builtins.md
   */
  'eslint-plugin-unicorn/new-for-builtins'?: unknown;
  /**
   * Enforce specifying rules to disable in `eslint-disable` comments.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-abusive-eslint-disable.md
   */
  'eslint-plugin-unicorn/no-abusive-eslint-disable'?: unknown;
  /**
   * Disallow anonymous functions and classes as the default export.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-anonymous-default-export.md
   */
  'eslint-plugin-unicorn/no-anonymous-default-export'?: unknown;
  /**
   * Prevent passing a function reference directly to iterator methods.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-array-callback-reference.md
   */
  'eslint-plugin-unicorn/no-array-callback-reference'?: unknown;
  /**
   * Prefer `for…of` over the `forEach` method.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-array-for-each.md
   */
  'eslint-plugin-unicorn/no-array-for-each'?: unknown;
  /**
   * Disallow using the `this` argument in array methods.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-array-method-this-argument.md
   */
  'eslint-plugin-unicorn/no-array-method-this-argument'?: unknown;
  /**
   * Enforce combining multiple `Array#push()` into one call.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-array-push-push.md
   */
  'eslint-plugin-unicorn/no-array-push-push'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignore?: unknown[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow `Array#reduce()` and `Array#reduceRight()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-array-reduce.md
   */
  'eslint-plugin-unicorn/no-array-reduce'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          allowSimpleOperations?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow member access from await expression.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-await-expression-member.md
   */
  'eslint-plugin-unicorn/no-await-expression-member'?: unknown;
  /**
   * Disallow using `await` in `Promise` method parameters.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-await-in-promise-methods.md
   */
  'eslint-plugin-unicorn/no-await-in-promise-methods'?: unknown;
  /**
   * Do not use leading/trailing space between `console.log` parameters.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-console-spaces.md
   */
  'eslint-plugin-unicorn/no-console-spaces'?: unknown;
  /**
   * Do not use `document.cookie` directly.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-document-cookie.md
   */
  'eslint-plugin-unicorn/no-document-cookie'?: unknown;
  /**
   * Disallow empty files.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-empty-file.md
   */
  'eslint-plugin-unicorn/no-empty-file'?: unknown;
  /**
   * Do not use a `for` loop that can be replaced with a `for-of` loop.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-for-loop.md
   */
  'eslint-plugin-unicorn/no-for-loop'?: unknown;
  /**
   * Enforce the use of Unicode escapes instead of hexadecimal escapes.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-hex-escape.md
   */
  'eslint-plugin-unicorn/no-hex-escape'?: unknown;
  /**
   * Require `Array.isArray()` instead of `instanceof Array`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-instanceof-array.md
   */
  'eslint-plugin-unicorn/no-instanceof-array'?: unknown;
  /**
   * Disallow invalid options in `fetch()` and `new Request()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-invalid-fetch-options.md
   */
  'eslint-plugin-unicorn/no-invalid-fetch-options'?: unknown;
  /**
   * Prevent calling `EventTarget#removeEventListener()` with the result of an expression.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-invalid-remove-event-listener.md
   */
  'eslint-plugin-unicorn/no-invalid-remove-event-listener'?: unknown;
  /**
   * Disallow identifiers starting with `new` or `class`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-keyword-prefix.md
   */
  'eslint-plugin-unicorn/no-keyword-prefix'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          disallowedPrefixes?: [string];
          checkProperties?: boolean;
          onlyCamelCase?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow `if` statements as the only statement in `if` blocks without `else`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-lonely-if.md
   */
  'eslint-plugin-unicorn/no-lonely-if'?: unknown;
  /**
   * Disallow a magic number as the `depth` argument in `Array#flat(…).`
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-magic-array-flat-depth.md
   */
  'eslint-plugin-unicorn/no-magic-array-flat-depth'?: unknown;
  /**
   * Disallow negated conditions.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-negated-condition.md
   */
  'eslint-plugin-unicorn/no-negated-condition'?: unknown;
  /**
   * Disallow negated expression in equality check.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-negation-in-equality-check.md
   */
  'eslint-plugin-unicorn/no-negation-in-equality-check'?: unknown;
  /**
   * Disallow nested ternary expressions.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-nested-ternary.md
   */
  'eslint-plugin-unicorn/no-nested-ternary'?: unknown;
  /**
   * Disallow `new Array()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-new-array.md
   */
  'eslint-plugin-unicorn/no-new-array'?: unknown;
  /**
   * Enforce the use of `Buffer.from()` and `Buffer.alloc()` instead of the deprecated `new Buffer()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-new-buffer.md
   */
  'eslint-plugin-unicorn/no-new-buffer'?: unknown;
  /**
   * Disallow the use of the `null` literal.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-null.md
   */
  'eslint-plugin-unicorn/no-null'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          checkStrictEquality?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow the use of objects as default parameters.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-object-as-default-parameter.md
   */
  'eslint-plugin-unicorn/no-object-as-default-parameter'?: unknown;
  /**
   * Disallow `process.exit()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-process-exit.md
   */
  'eslint-plugin-unicorn/no-process-exit'?: unknown;
  /**
   * Disallow passing single-element arrays to `Promise` methods.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-single-promise-in-promise-methods.md
   */
  'eslint-plugin-unicorn/no-single-promise-in-promise-methods'?: unknown;
  /**
   * Disallow classes that only have static members.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-static-only-class.md
   */
  'eslint-plugin-unicorn/no-static-only-class'?: unknown;
  /**
   * Disallow `then` property.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-thenable.md
   */
  'eslint-plugin-unicorn/no-thenable'?: unknown;
  /**
   * Disallow assigning `this` to a variable.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-this-assignment.md
   */
  'eslint-plugin-unicorn/no-this-assignment'?: unknown;
  /**
   * Disallow comparing `undefined` using `typeof`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-typeof-undefined.md
   */
  'eslint-plugin-unicorn/no-typeof-undefined'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          checkGlobalVariables?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow awaiting non-promise values.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-unnecessary-await.md
   */
  'eslint-plugin-unicorn/no-unnecessary-await'?: unknown;
  /**
   * Enforce the use of built-in methods instead of unnecessary polyfills.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-unnecessary-polyfills.md
   */
  'eslint-plugin-unicorn/no-unnecessary-polyfills'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          targets?:
            | string
            | unknown[]
            | {
                [k: string]: unknown | undefined;
              };
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow unreadable array destructuring.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-unreadable-array-destructuring.md
   */
  'eslint-plugin-unicorn/no-unreadable-array-destructuring'?: unknown;
  /**
   * Disallow unreadable IIFEs.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-unreadable-iife.md
   */
  'eslint-plugin-unicorn/no-unreadable-iife'?: unknown;
  /**
   * Disallow unused object properties.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-unused-properties.md
   */
  'eslint-plugin-unicorn/no-unused-properties'?: unknown;
  /**
   * Disallow useless fallback when spreading in object literals.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-useless-fallback-in-spread.md
   */
  'eslint-plugin-unicorn/no-useless-fallback-in-spread'?: unknown;
  /**
   * Disallow useless array length check.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-useless-length-check.md
   */
  'eslint-plugin-unicorn/no-useless-length-check'?: unknown;
  /**
   * Disallow returning/yielding `Promise.resolve/reject()` in async functions or promise callbacks
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-useless-promise-resolve-reject.md
   */
  'eslint-plugin-unicorn/no-useless-promise-resolve-reject'?: unknown;
  /**
   * Disallow unnecessary spread.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-useless-spread.md
   */
  'eslint-plugin-unicorn/no-useless-spread'?: unknown;
  /**
   * Disallow useless case in switch statements.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-useless-switch-case.md
   */
  'eslint-plugin-unicorn/no-useless-switch-case'?: unknown;
  /**
   * Disallow useless `undefined`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-useless-undefined.md
   */
  'eslint-plugin-unicorn/no-useless-undefined'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          checkArguments?: boolean;
          checkArrowFunctionBody?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow number literals with zero fractions or dangling dots.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-zero-fractions.md
   */
  'eslint-plugin-unicorn/no-zero-fractions'?: unknown;
  /**
   * Enforce proper case for numeric literals.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/number-literal-case.md
   */
  'eslint-plugin-unicorn/number-literal-case'?: unknown;
  /**
   * Enforce the style of numeric separators by correctly grouping digits.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/numeric-separators-style.md
   */
  'eslint-plugin-unicorn/numeric-separators-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          binary?: {
            onlyIfContainsSeparator?: boolean;
            /**
             * @default 0
             */
            minimumDigits?: number;
            /**
             * @default 4
             */
            groupLength?: number;
          };
          octal?: {
            onlyIfContainsSeparator?: boolean;
            /**
             * @default 0
             */
            minimumDigits?: number;
            /**
             * @default 4
             */
            groupLength?: number;
          };
          hexadecimal?: {
            onlyIfContainsSeparator?: boolean;
            /**
             * @default 0
             */
            minimumDigits?: number;
            /**
             * @default 2
             */
            groupLength?: number;
          };
          number?: {
            onlyIfContainsSeparator?: boolean;
            /**
             * @default 5
             */
            minimumDigits?: number;
            /**
             * @default 3
             */
            groupLength?: number;
          };
          /**
           * @default false
           */
          onlyIfContainsSeparator?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Prefer `.addEventListener()` and `.removeEventListener()` over `on`-functions.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-add-event-listener.md
   */
  'eslint-plugin-unicorn/prefer-add-event-listener'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          excludedPackages?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Prefer `.find(…)` and `.findLast(…)` over the first or last element from `.filter(…)`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-array-find.md
   */
  'eslint-plugin-unicorn/prefer-array-find'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          checkFromLast?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Prefer `.flatMap(…)` over `.map(…).flat()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-array-flat-map.md
   */
  'eslint-plugin-unicorn/prefer-array-flat-map'?: unknown;
  /**
   * Prefer `Array#flat()` over legacy techniques to flatten arrays.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-array-flat.md
   */
  'eslint-plugin-unicorn/prefer-array-flat'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          functions?: unknown[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Prefer `Array#{indexOf,lastIndexOf}()` over `Array#{findIndex,findLastIndex}()` when looking for the index of an item.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-array-index-of.md
   */
  'eslint-plugin-unicorn/prefer-array-index-of'?: unknown;
  /**
   * Prefer `.some(…)` over `.filter(…).length` check and `.{find,findLast,findIndex,findLastIndex}(…)`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-array-some.md
   */
  'eslint-plugin-unicorn/prefer-array-some'?: unknown;
  /**
   * Prefer `.at()` method for index access and `String#charAt()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-at.md
   */
  'eslint-plugin-unicorn/prefer-at'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          getLastElementFunctions?: unknown[];
          /**
           * @default false
           */
          checkAllIndexAccess?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Prefer `Blob#arrayBuffer()` over `FileReader#readAsArrayBuffer(…)` and `Blob#text()` over `FileReader#readAsText(…)`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-blob-reading-methods.md
   */
  'eslint-plugin-unicorn/prefer-blob-reading-methods'?: unknown;
  /**
   * Prefer `String#codePointAt(…)` over `String#charCodeAt(…)` and `String.fromCodePoint(…)` over `String.fromCharCode(…)`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-code-point.md
   */
  'eslint-plugin-unicorn/prefer-code-point'?: unknown;
  /**
   * Prefer `Date.now()` to get the number of milliseconds since the Unix Epoch.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-date-now.md
   */
  'eslint-plugin-unicorn/prefer-date-now'?: unknown;
  /**
   * Prefer default parameters over reassignment.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-default-parameters.md
   */
  'eslint-plugin-unicorn/prefer-default-parameters'?: unknown;
  /**
   * Prefer `Node#append()` over `Node#appendChild()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-dom-node-append.md
   */
  'eslint-plugin-unicorn/prefer-dom-node-append'?: unknown;
  /**
   * Prefer using `.dataset` on DOM elements over calling attribute methods.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-dom-node-dataset.md
   */
  'eslint-plugin-unicorn/prefer-dom-node-dataset'?: unknown;
  /**
   * Prefer `childNode.remove()` over `parentNode.removeChild(childNode)`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-dom-node-remove.md
   */
  'eslint-plugin-unicorn/prefer-dom-node-remove'?: unknown;
  /**
   * Prefer `.textContent` over `.innerText`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-dom-node-text-content.md
   */
  'eslint-plugin-unicorn/prefer-dom-node-text-content'?: unknown;
  /**
   * Prefer `EventTarget` over `EventEmitter`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-event-target.md
   */
  'eslint-plugin-unicorn/prefer-event-target'?: unknown;
  /**
   * Prefer `export…from` when re-exporting.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-export-from.md
   */
  'eslint-plugin-unicorn/prefer-export-from'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          ignoreUsedVariables?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Prefer `.includes()` over `.indexOf()`, `.lastIndexOf()`, and `Array#some()` when checking for existence or non-existence.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-includes.md
   */
  'eslint-plugin-unicorn/prefer-includes'?: unknown;
  /**
   * Prefer reading a JSON file as a buffer.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-json-parse-buffer.md
   */
  'eslint-plugin-unicorn/prefer-json-parse-buffer'?: unknown;
  /**
   * Prefer `KeyboardEvent#key` over `KeyboardEvent#keyCode`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-keyboard-event-key.md
   */
  'eslint-plugin-unicorn/prefer-keyboard-event-key'?: unknown;
  /**
   * Prefer using a logical operator over a ternary.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-logical-operator-over-ternary.md
   */
  'eslint-plugin-unicorn/prefer-logical-operator-over-ternary'?: unknown;
  /**
   * Enforce the use of `Math.trunc` instead of bitwise operators.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-math-trunc.md
   */
  'eslint-plugin-unicorn/prefer-math-trunc'?: unknown;
  /**
   * Prefer `.before()` over `.insertBefore()`, `.replaceWith()` over `.replaceChild()`, prefer one of `.before()`, `.after()`, `.append()` or `.prepend()` over `insertAdjacentText()` and `insertAdjacentElement()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-modern-dom-apis.md
   */
  'eslint-plugin-unicorn/prefer-modern-dom-apis'?: unknown;
  /**
   * Prefer modern `Math` APIs over legacy patterns.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-modern-math-apis.md
   */
  'eslint-plugin-unicorn/prefer-modern-math-apis'?: unknown;
  /**
   * Prefer JavaScript modules (ESM) over CommonJS.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-module.md
   */
  'eslint-plugin-unicorn/prefer-module'?: unknown;
  /**
   * Prefer using `String`, `Number`, `BigInt`, `Boolean`, and `Symbol` directly.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-native-coercion-functions.md
   */
  'eslint-plugin-unicorn/prefer-native-coercion-functions'?: unknown;
  /**
   * Prefer negative index over `.length - index` when possible.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-negative-index.md
   */
  'eslint-plugin-unicorn/prefer-negative-index'?: unknown;
  /**
   * Prefer using the `node:` protocol when importing Node.js builtin modules.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-node-protocol.md
   */
  'eslint-plugin-unicorn/prefer-node-protocol'?: unknown;
  /**
   * Prefer `Number` static properties over global ones.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-number-properties.md
   */
  'eslint-plugin-unicorn/prefer-number-properties'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          checkInfinity?: boolean;
          /**
           * @default true
           */
          checkNaN?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Prefer using `Object.fromEntries(…)` to transform a list of key-value pairs into an object.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-object-from-entries.md
   */
  'eslint-plugin-unicorn/prefer-object-from-entries'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          functions?: unknown[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Prefer omitting the `catch` binding parameter.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-optional-catch-binding.md
   */
  'eslint-plugin-unicorn/prefer-optional-catch-binding'?: unknown;
  /**
   * Prefer borrowing methods from the prototype instead of the instance.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-prototype-methods.md
   */
  'eslint-plugin-unicorn/prefer-prototype-methods'?: unknown;
  /**
   * Prefer `.querySelector()` over `.getElementById()`, `.querySelectorAll()` over `.getElementsByClassName()` and `.getElementsByTagName()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-query-selector.md
   */
  'eslint-plugin-unicorn/prefer-query-selector'?: unknown;
  /**
   * Prefer `Reflect.apply()` over `Function#apply()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-reflect-apply.md
   */
  'eslint-plugin-unicorn/prefer-reflect-apply'?: unknown;
  /**
   * Prefer `RegExp#test()` over `String#match()` and `RegExp#exec()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-regexp-test.md
   */
  'eslint-plugin-unicorn/prefer-regexp-test'?: unknown;
  /**
   * Prefer `Set#has()` over `Array#includes()` when checking for existence or non-existence.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-set-has.md
   */
  'eslint-plugin-unicorn/prefer-set-has'?: unknown;
  /**
   * Prefer using `Set#size` instead of `Array#length`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-set-size.md
   */
  'eslint-plugin-unicorn/prefer-set-size'?: unknown;
  /**
   * Prefer the spread operator over `Array.from(…)`, `Array#concat(…)`, `Array#{slice,toSpliced}()` and `String#split('')`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-spread.md
   */
  'eslint-plugin-unicorn/prefer-spread'?: unknown;
  /**
   * Prefer using the `String.raw` tag to avoid escaping `\`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-string-raw.md
   */
  'eslint-plugin-unicorn/prefer-string-raw'?: unknown;
  /**
   * Prefer `String#replaceAll()` over regex searches with the global flag.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-string-replace-all.md
   */
  'eslint-plugin-unicorn/prefer-string-replace-all'?: unknown;
  /**
   * Prefer `String#slice()` over `String#substr()` and `String#substring()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-string-slice.md
   */
  'eslint-plugin-unicorn/prefer-string-slice'?: unknown;
  /**
   * Prefer `String#startsWith()` & `String#endsWith()` over `RegExp#test()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-string-starts-ends-with.md
   */
  'eslint-plugin-unicorn/prefer-string-starts-ends-with'?: unknown;
  /**
   * Prefer `String#trimStart()` / `String#trimEnd()` over `String#trimLeft()` / `String#trimRight()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-string-trim-start-end.md
   */
  'eslint-plugin-unicorn/prefer-string-trim-start-end'?: unknown;
  /**
   * Prefer using `structuredClone` to create a deep clone.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-structured-clone.md
   */
  'eslint-plugin-unicorn/prefer-structured-clone'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          functions?: unknown[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Prefer `switch` over multiple `else-if`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-switch.md
   */
  'eslint-plugin-unicorn/prefer-switch'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default 3
           */
          minimumCases?: number;
          /**
           * @default "no-default-comment"
           */
          emptyDefaultCase?: 'no-default-comment' | 'do-nothing-comment' | 'no-default-case';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Prefer ternary expressions over simple `if-else` statements.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-ternary.md
   */
  'eslint-plugin-unicorn/prefer-ternary'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Prefer top-level await over top-level promises and async function calls.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-top-level-await.md
   */
  'eslint-plugin-unicorn/prefer-top-level-await'?: unknown;
  /**
   * Enforce throwing `TypeError` in type checking conditions.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-type-error.md
   */
  'eslint-plugin-unicorn/prefer-type-error'?: unknown;
  /**
   * Prevent abbreviations.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prevent-abbreviations.md
   */
  'eslint-plugin-unicorn/prevent-abbreviations'?: unknown;
  /**
   * Enforce consistent relative URL style.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/relative-url-style.md
   */
  'eslint-plugin-unicorn/relative-url-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce using the separator argument with `Array#join()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/require-array-join-separator.md
   */
  'eslint-plugin-unicorn/require-array-join-separator'?: unknown;
  /**
   * Enforce using the digits argument with `Number#toFixed()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/require-number-to-fixed-digits-argument.md
   */
  'eslint-plugin-unicorn/require-number-to-fixed-digits-argument'?: unknown;
  /**
   * Enforce using the `targetOrigin` argument with `window.postMessage()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/require-post-message-target-origin.md
   */
  'eslint-plugin-unicorn/require-post-message-target-origin'?: unknown;
  /**
   * Enforce better string content.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/string-content.md
   */
  'eslint-plugin-unicorn/string-content'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          patterns?: {
            [k: string]:
              | string
              | {
                  suggest: string;
                  fix?: boolean;
                  message?: string;
                }
              | undefined;
          };
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent brace style for `case` clauses.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/switch-case-braces.md
   */
  'eslint-plugin-unicorn/switch-case-braces'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Fix whitespace-insensitive template indentation.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/template-indent.md
   */
  'eslint-plugin-unicorn/template-indent'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          indent?: string | number;
          tags?: string[];
          functions?: string[];
          selectors?: string[];
          comments?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent case for text encoding identifiers.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/text-encoding-identifier-case.md
   */
  'eslint-plugin-unicorn/text-encoding-identifier-case'?: unknown;
  /**
   * Require `new` when creating an error.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/throw-new-error.md
   */
  'eslint-plugin-unicorn/throw-new-error'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#import-index
   */
  'eslint-plugin-unicorn/import-index'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#no-array-instanceof
   */
  'eslint-plugin-unicorn/no-array-instanceof'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#no-fn-reference-in-iterator
   */
  'eslint-plugin-unicorn/no-fn-reference-in-iterator'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#no-reduce
   */
  'eslint-plugin-unicorn/no-reduce'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#no-unsafe-regex
   */
  'eslint-plugin-unicorn/no-unsafe-regex'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#prefer-dataset
   */
  'eslint-plugin-unicorn/prefer-dataset'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#prefer-event-key
   */
  'eslint-plugin-unicorn/prefer-event-key'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#prefer-exponentiation-operator
   */
  'eslint-plugin-unicorn/prefer-exponentiation-operator'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#prefer-flat-map
   */
  'eslint-plugin-unicorn/prefer-flat-map'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#prefer-node-append
   */
  'eslint-plugin-unicorn/prefer-node-append'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#prefer-node-remove
   */
  'eslint-plugin-unicorn/prefer-node-remove'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#prefer-object-has-own
   */
  'eslint-plugin-unicorn/prefer-object-has-own'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#prefer-replace-all
   */
  'eslint-plugin-unicorn/prefer-replace-all'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#prefer-starts-ends-with
   */
  'eslint-plugin-unicorn/prefer-starts-ends-with'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#prefer-text-content
   */
  'eslint-plugin-unicorn/prefer-text-content'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#prefer-trim-start-end
   */
  'eslint-plugin-unicorn/prefer-trim-start-end'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#regex-shorthand
   */
  'eslint-plugin-unicorn/regex-shorthand'?: unknown;
  /**
   * Enforce linebreaks after opening and before closing array brackets in `<template>`
   * https://eslint.vuejs.org/rules/array-bracket-newline.html
   */
  'eslint-plugin-vue/array-bracket-newline'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent spacing inside array brackets in `<template>`
   * https://eslint.vuejs.org/rules/array-bracket-spacing.html
   */
  'eslint-plugin-vue/array-bracket-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce line breaks after each array element in `<template>`
   * https://eslint.vuejs.org/rules/array-element-newline.html
   */
  'eslint-plugin-vue/array-element-newline'?: unknown;
  /**
   * Enforce consistent spacing before and after the arrow in arrow functions in `<template>`
   * https://eslint.vuejs.org/rules/arrow-spacing.html
   */
  'eslint-plugin-vue/arrow-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          before?: boolean;
          /**
           * @default true
           */
          after?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce attribute naming style on custom components in template
   * https://eslint.vuejs.org/rules/attribute-hyphenation.html
   */
  'eslint-plugin-vue/attribute-hyphenation'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce order of attributes
   * https://eslint.vuejs.org/rules/attributes-order.html
   */
  'eslint-plugin-vue/attributes-order'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          order?: (
            | 'DEFINITION'
            | 'LIST_RENDERING'
            | 'CONDITIONALS'
            | 'RENDER_MODIFIERS'
            | 'GLOBAL'
            | 'UNIQUE'
            | 'SLOT'
            | 'TWO_WAY_BINDING'
            | 'OTHER_DIRECTIVES'
            | 'OTHER_ATTR'
            | 'ATTR_STATIC'
            | 'ATTR_DYNAMIC'
            | 'ATTR_SHORTHAND_BOOL'
            | 'EVENTS'
            | 'CONTENT'
            | (
                | 'DEFINITION'
                | 'LIST_RENDERING'
                | 'CONDITIONALS'
                | 'RENDER_MODIFIERS'
                | 'GLOBAL'
                | 'UNIQUE'
                | 'SLOT'
                | 'TWO_WAY_BINDING'
                | 'OTHER_DIRECTIVES'
                | 'OTHER_ATTR'
                | 'ATTR_STATIC'
                | 'ATTR_DYNAMIC'
                | 'ATTR_SHORTHAND_BOOL'
                | 'EVENTS'
                | 'CONTENT'
              )[]
          )[];
          alphabetical?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow use other than available `lang`
   * https://eslint.vuejs.org/rules/block-lang.html
   */
  'eslint-plugin-vue/block-lang'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce order of component top-level elements
   * https://eslint.vuejs.org/rules/block-order.html
   */
  'eslint-plugin-vue/block-order'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          order?: (string | string[])[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow or enforce spaces inside of blocks after opening block and before closing block in `<template>`
   * https://eslint.vuejs.org/rules/block-spacing.html
   */
  'eslint-plugin-vue/block-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce line breaks after opening and before closing block-level tags
   * https://eslint.vuejs.org/rules/block-tag-newline.html
   */
  'eslint-plugin-vue/block-tag-newline'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          singleline?: 'always' | 'never' | 'consistent' | 'ignore';
          multiline?: 'always' | 'never' | 'consistent' | 'ignore';
          maxEmptyLines?: number;
          blocks?: {
            /**
             * This interface was referenced by `PartialEslintPlugins`'s JSON-Schema definition
             * via the `patternProperty` "^(?:\S+)$".
             */
            [k: string]:
              | {
                  singleline?: 'always' | 'never' | 'consistent' | 'ignore';
                  multiline?: 'always' | 'never' | 'consistent' | 'ignore';
                  maxEmptyLines?: number;
                }
              | undefined;
          };
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent brace style for blocks in `<template>`
   * https://eslint.vuejs.org/rules/brace-style.html
   */
  'eslint-plugin-vue/brace-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce camelcase naming convention in `<template>`
   * https://eslint.vuejs.org/rules/camelcase.html
   */
  'eslint-plugin-vue/camelcase'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          ignoreDestructuring?: boolean;
          /**
           * @default false
           */
          ignoreImports?: boolean;
          /**
           * @default false
           */
          ignoreGlobals?: boolean;
          properties?: 'always' | 'never';
          allow?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require or disallow trailing commas in `<template>`
   * https://eslint.vuejs.org/rules/comma-dangle.html
   */
  'eslint-plugin-vue/comma-dangle'?: unknown;
  /**
   * Enforce consistent spacing before and after commas in `<template>`
   * https://eslint.vuejs.org/rules/comma-spacing.html
   */
  'eslint-plugin-vue/comma-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          before?: boolean;
          /**
           * @default true
           */
          after?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent comma style in `<template>`
   * https://eslint.vuejs.org/rules/comma-style.html
   */
  'eslint-plugin-vue/comma-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * support comment-directives in `<template>`
   * https://eslint.vuejs.org/rules/comment-directive.html
   */
  'eslint-plugin-vue/comment-directive'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          reportUnusedDisableDirectives?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce component API style
   * https://eslint.vuejs.org/rules/component-api-style.html
   */
  'eslint-plugin-vue/component-api-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce specific casing for component definition name
   * https://eslint.vuejs.org/rules/component-definition-name-casing.html
   */
  'eslint-plugin-vue/component-definition-name-casing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce specific casing for the component naming style in template
   * https://eslint.vuejs.org/rules/component-name-in-template-casing.html
   */
  'eslint-plugin-vue/component-name-in-template-casing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce the casing of component name in `components` options
   * https://eslint.vuejs.org/rules/component-options-name-casing.html
   */
  'eslint-plugin-vue/component-options-name-casing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce order of component top-level elements
   * https://eslint.vuejs.org/rules/component-tags-order.html
   */
  'eslint-plugin-vue/component-tags-order'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          order?: (string | string[])[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce specific casing for custom event name
   * https://eslint.vuejs.org/rules/custom-event-name-casing.html
   */
  'eslint-plugin-vue/custom-event-name-casing'?: unknown;
  /**
   * enforce declaration style of `defineEmits`
   * https://eslint.vuejs.org/rules/define-emits-declaration.html
   */
  'eslint-plugin-vue/define-emits-declaration'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce order of `defineEmits` and `defineProps` compiler macros
   * https://eslint.vuejs.org/rules/define-macros-order.html
   */
  'eslint-plugin-vue/define-macros-order'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          order?: ('defineEmits' | 'defineProps' | 'defineOptions' | 'defineSlots' | 'defineModel')[];
          defineExposeLast?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce declaration style of `defineProps`
   * https://eslint.vuejs.org/rules/define-props-declaration.html
   */
  'eslint-plugin-vue/define-props-declaration'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent newlines before and after dots in `<template>`
   * https://eslint.vuejs.org/rules/dot-location.html
   */
  'eslint-plugin-vue/dot-location'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce dot notation whenever possible in `<template>`
   * https://eslint.vuejs.org/rules/dot-notation.html
   */
  'eslint-plugin-vue/dot-notation'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          allowKeywords?: boolean;
          /**
           * @default ""
           */
          allowPattern?: string;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce or forbid the use of the `scoped` and `module` attributes in SFC top level style tags
   * https://eslint.vuejs.org/rules/enforce-style-attribute.html
   */
  'eslint-plugin-vue/enforce-style-attribute'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allow?: ['plain' | 'scoped' | 'module', ...('plain' | 'scoped' | 'module')[]];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require the use of `===` and `!==` in `<template>`
   * https://eslint.vuejs.org/rules/eqeqeq.html
   */
  'eslint-plugin-vue/eqeqeq'?: unknown;
  /**
   * enforce the location of first attribute
   * https://eslint.vuejs.org/rules/first-attribute-linebreak.html
   */
  'eslint-plugin-vue/first-attribute-linebreak'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          multiline?: 'below' | 'beside' | 'ignore';
          singleline?: 'below' | 'beside' | 'ignore';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require or disallow spacing between function identifiers and their invocations in `<template>`
   * https://eslint.vuejs.org/rules/func-call-spacing.html
   */
  'eslint-plugin-vue/func-call-spacing'?: unknown;
  /**
   * disallow usage of button without an explicit type attribute
   * https://eslint.vuejs.org/rules/html-button-has-type.html
   */
  'eslint-plugin-vue/html-button-has-type'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          button?: boolean;
          /**
           * @default true
           */
          submit?: boolean;
          /**
           * @default true
           */
          reset?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require or disallow a line break before tag's closing brackets
   * https://eslint.vuejs.org/rules/html-closing-bracket-newline.html
   */
  'eslint-plugin-vue/html-closing-bracket-newline'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          singleline?: 'always' | 'never';
          multiline?: 'always' | 'never';
          selfClosingTag?: {
            singleline?: 'always' | 'never';
            multiline?: 'always' | 'never';
          };
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require or disallow a space before tag's closing brackets
   * https://eslint.vuejs.org/rules/html-closing-bracket-spacing.html
   */
  'eslint-plugin-vue/html-closing-bracket-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          startTag?: 'always' | 'never';
          endTag?: 'always' | 'never';
          selfClosingTag?: 'always' | 'never';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce unified line brake in HTML comments
   * https://eslint.vuejs.org/rules/html-comment-content-newline.html
   */
  'eslint-plugin-vue/html-comment-content-newline'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce unified spacing in HTML comments
   * https://eslint.vuejs.org/rules/html-comment-content-spacing.html
   */
  'eslint-plugin-vue/html-comment-content-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce consistent indentation in HTML comments
   * https://eslint.vuejs.org/rules/html-comment-indent.html
   */
  'eslint-plugin-vue/html-comment-indent'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce end tag style
   * https://eslint.vuejs.org/rules/html-end-tags.html
   */
  'eslint-plugin-vue/html-end-tags'?: unknown;
  /**
   * enforce consistent indentation in `<template>`
   * https://eslint.vuejs.org/rules/html-indent.html
   */
  'eslint-plugin-vue/html-indent'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce quotes style of HTML attributes
   * https://eslint.vuejs.org/rules/html-quotes.html
   */
  'eslint-plugin-vue/html-quotes'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce self-closing style
   * https://eslint.vuejs.org/rules/html-self-closing.html
   */
  'eslint-plugin-vue/html-self-closing'?: unknown;
  /**
   * prevent variables used in JSX to be marked as unused
   * https://eslint.vuejs.org/rules/jsx-uses-vars.html
   */
  'eslint-plugin-vue/jsx-uses-vars'?: unknown;
  /**
   * Enforce consistent spacing between keys and values in object literal properties in `<template>`
   * https://eslint.vuejs.org/rules/key-spacing.html
   */
  'eslint-plugin-vue/key-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent spacing before and after keywords in `<template>`
   * https://eslint.vuejs.org/rules/keyword-spacing.html
   */
  'eslint-plugin-vue/keyword-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          before?: boolean;
          /**
           * @default true
           */
          after?: boolean;
          overrides?: {
            abstract?: {
              before?: boolean;
              after?: boolean;
            };
            as?: {
              before?: boolean;
              after?: boolean;
            };
            async?: {
              before?: boolean;
              after?: boolean;
            };
            await?: {
              before?: boolean;
              after?: boolean;
            };
            boolean?: {
              before?: boolean;
              after?: boolean;
            };
            break?: {
              before?: boolean;
              after?: boolean;
            };
            byte?: {
              before?: boolean;
              after?: boolean;
            };
            case?: {
              before?: boolean;
              after?: boolean;
            };
            catch?: {
              before?: boolean;
              after?: boolean;
            };
            char?: {
              before?: boolean;
              after?: boolean;
            };
            class?: {
              before?: boolean;
              after?: boolean;
            };
            const?: {
              before?: boolean;
              after?: boolean;
            };
            continue?: {
              before?: boolean;
              after?: boolean;
            };
            debugger?: {
              before?: boolean;
              after?: boolean;
            };
            default?: {
              before?: boolean;
              after?: boolean;
            };
            delete?: {
              before?: boolean;
              after?: boolean;
            };
            do?: {
              before?: boolean;
              after?: boolean;
            };
            double?: {
              before?: boolean;
              after?: boolean;
            };
            else?: {
              before?: boolean;
              after?: boolean;
            };
            enum?: {
              before?: boolean;
              after?: boolean;
            };
            export?: {
              before?: boolean;
              after?: boolean;
            };
            extends?: {
              before?: boolean;
              after?: boolean;
            };
            false?: {
              before?: boolean;
              after?: boolean;
            };
            final?: {
              before?: boolean;
              after?: boolean;
            };
            finally?: {
              before?: boolean;
              after?: boolean;
            };
            float?: {
              before?: boolean;
              after?: boolean;
            };
            for?: {
              before?: boolean;
              after?: boolean;
            };
            from?: {
              before?: boolean;
              after?: boolean;
            };
            function?: {
              before?: boolean;
              after?: boolean;
            };
            get?: {
              before?: boolean;
              after?: boolean;
            };
            goto?: {
              before?: boolean;
              after?: boolean;
            };
            if?: {
              before?: boolean;
              after?: boolean;
            };
            implements?: {
              before?: boolean;
              after?: boolean;
            };
            import?: {
              before?: boolean;
              after?: boolean;
            };
            in?: {
              before?: boolean;
              after?: boolean;
            };
            instanceof?: {
              before?: boolean;
              after?: boolean;
            };
            int?: {
              before?: boolean;
              after?: boolean;
            };
            interface?: {
              before?: boolean;
              after?: boolean;
            };
            let?: {
              before?: boolean;
              after?: boolean;
            };
            long?: {
              before?: boolean;
              after?: boolean;
            };
            native?: {
              before?: boolean;
              after?: boolean;
            };
            new?: {
              before?: boolean;
              after?: boolean;
            };
            null?: {
              before?: boolean;
              after?: boolean;
            };
            of?: {
              before?: boolean;
              after?: boolean;
            };
            package?: {
              before?: boolean;
              after?: boolean;
            };
            private?: {
              before?: boolean;
              after?: boolean;
            };
            protected?: {
              before?: boolean;
              after?: boolean;
            };
            public?: {
              before?: boolean;
              after?: boolean;
            };
            return?: {
              before?: boolean;
              after?: boolean;
            };
            set?: {
              before?: boolean;
              after?: boolean;
            };
            short?: {
              before?: boolean;
              after?: boolean;
            };
            static?: {
              before?: boolean;
              after?: boolean;
            };
            super?: {
              before?: boolean;
              after?: boolean;
            };
            switch?: {
              before?: boolean;
              after?: boolean;
            };
            synchronized?: {
              before?: boolean;
              after?: boolean;
            };
            this?: {
              before?: boolean;
              after?: boolean;
            };
            throw?: {
              before?: boolean;
              after?: boolean;
            };
            throws?: {
              before?: boolean;
              after?: boolean;
            };
            transient?: {
              before?: boolean;
              after?: boolean;
            };
            true?: {
              before?: boolean;
              after?: boolean;
            };
            try?: {
              before?: boolean;
              after?: boolean;
            };
            typeof?: {
              before?: boolean;
              after?: boolean;
            };
            var?: {
              before?: boolean;
              after?: boolean;
            };
            void?: {
              before?: boolean;
              after?: boolean;
            };
            volatile?: {
              before?: boolean;
              after?: boolean;
            };
            while?: {
              before?: boolean;
              after?: boolean;
            };
            with?: {
              before?: boolean;
              after?: boolean;
            };
            yield?: {
              before?: boolean;
              after?: boolean;
            };
          };
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require component name property to match its file name
   * https://eslint.vuejs.org/rules/match-component-file-name.html
   */
  'eslint-plugin-vue/match-component-file-name'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          extensions?: string[];
          shouldMatchCase?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require the registered component name to match the imported component name
   * https://eslint.vuejs.org/rules/match-component-import-name.html
   */
  'eslint-plugin-vue/match-component-import-name'?: unknown;
  /**
   * enforce the maximum number of attributes per line
   * https://eslint.vuejs.org/rules/max-attributes-per-line.html
   */
  'eslint-plugin-vue/max-attributes-per-line'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          singleline?:
            | number
            | {
                max?: number;
              };
          multiline?:
            | number
            | {
                max?: number;
              };
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce a maximum line length in `.vue` files
   * https://eslint.vuejs.org/rules/max-len.html
   */
  'eslint-plugin-vue/max-len'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce maximum number of lines in Vue SFC blocks
   * https://eslint.vuejs.org/rules/max-lines-per-block.html
   */
  'eslint-plugin-vue/max-lines-per-block'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          style?: number;
          template?: number;
          script?: number;
          skipBlankLines?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require component names to be always multi-word
   * https://eslint.vuejs.org/rules/multi-word-component-names.html
   */
  'eslint-plugin-vue/multi-word-component-names'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignores?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require a line break before and after the contents of a multiline element
   * https://eslint.vuejs.org/rules/multiline-html-element-content-newline.html
   */
  'eslint-plugin-vue/multiline-html-element-content-newline'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignoreWhenEmpty?: boolean;
          ignores?: string[];
          allowEmptyLines?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce newlines between operands of ternary expressions in `<template>`
   * https://eslint.vuejs.org/rules/multiline-ternary.html
   */
  'eslint-plugin-vue/multiline-ternary'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce unified spacing in mustache interpolations
   * https://eslint.vuejs.org/rules/mustache-interpolation-spacing.html
   */
  'eslint-plugin-vue/mustache-interpolation-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce new lines between multi-line properties in Vue components
   * https://eslint.vuejs.org/rules/new-line-between-multi-line-property.html
   */
  'eslint-plugin-vue/new-line-between-multi-line-property'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          minLineOfMultilineProperty?: number;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce Promise or callback style in `nextTick`
   * https://eslint.vuejs.org/rules/next-tick-style.html
   */
  'eslint-plugin-vue/next-tick-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow using arrow functions to define watcher
   * https://eslint.vuejs.org/rules/no-arrow-functions-in-watch.html
   */
  'eslint-plugin-vue/no-arrow-functions-in-watch'?: unknown;
  /**
   * disallow asynchronous actions in computed properties
   * https://eslint.vuejs.org/rules/no-async-in-computed-properties.html
   */
  'eslint-plugin-vue/no-async-in-computed-properties'?: unknown;
  /**
   * disallow the use of bare strings in `<template>`
   * https://eslint.vuejs.org/rules/no-bare-strings-in-template.html
   */
  'eslint-plugin-vue/no-bare-strings-in-template'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowlist?: string[];
          attributes?: {
            /**
             * This interface was referenced by `PartialEslintPlugins`'s JSON-Schema definition
             * via the `patternProperty` "^(?:\S+|/.*\/[a-z]*)$".
             */
            [k: string]: string[] | undefined;
          };
          directives?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow boolean defaults
   * https://eslint.vuejs.org/rules/no-boolean-default.html
   */
  'eslint-plugin-vue/no-boolean-default'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow element's child contents which would be overwritten by a directive like `v-html` or `v-text`
   * https://eslint.vuejs.org/rules/no-child-content.html
   */
  'eslint-plugin-vue/no-child-content'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          additionalDirectives?: [string, ...string[]];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow accessing computed properties in `data`.
   * https://eslint.vuejs.org/rules/no-computed-properties-in-data.html
   */
  'eslint-plugin-vue/no-computed-properties-in-data'?: unknown;
  /**
   * Disallow the use of `console` in `<template>`
   * https://eslint.vuejs.org/rules/no-console.html
   */
  'eslint-plugin-vue/no-console'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allow?: [string, ...string[]];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow constant expressions in conditions in `<template>`
   * https://eslint.vuejs.org/rules/no-constant-condition.html
   */
  'eslint-plugin-vue/no-constant-condition'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          checkLoops?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow custom modifiers on v-model used on the component
   * https://eslint.vuejs.org/rules/no-custom-modifiers-on-v-model.html
   */
  'eslint-plugin-vue/no-custom-modifiers-on-v-model'?: unknown;
  /**
   * disallow using deprecated object declaration on data (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-data-object-declaration.html
   */
  'eslint-plugin-vue/no-deprecated-data-object-declaration'?: unknown;
  /**
   * disallow using deprecated `destroyed` and `beforeDestroy` lifecycle hooks (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-destroyed-lifecycle.html
   */
  'eslint-plugin-vue/no-deprecated-destroyed-lifecycle'?: unknown;
  /**
   * disallow using deprecated `$listeners` (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-dollar-listeners-api.html
   */
  'eslint-plugin-vue/no-deprecated-dollar-listeners-api'?: unknown;
  /**
   * disallow using deprecated `$scopedSlots` (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-dollar-scopedslots-api.html
   */
  'eslint-plugin-vue/no-deprecated-dollar-scopedslots-api'?: unknown;
  /**
   * disallow using deprecated events api (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-events-api.html
   */
  'eslint-plugin-vue/no-deprecated-events-api'?: unknown;
  /**
   * disallow using deprecated filters syntax (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-filter.html
   */
  'eslint-plugin-vue/no-deprecated-filter'?: unknown;
  /**
   * disallow using deprecated the `functional` template (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-functional-template.html
   */
  'eslint-plugin-vue/no-deprecated-functional-template'?: unknown;
  /**
   * disallow using deprecated the `is` attribute on HTML elements (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-html-element-is.html
   */
  'eslint-plugin-vue/no-deprecated-html-element-is'?: unknown;
  /**
   * disallow using deprecated `inline-template` attribute (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-inline-template.html
   */
  'eslint-plugin-vue/no-deprecated-inline-template'?: unknown;
  /**
   * disallow deprecated `model` definition (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-model-definition.html
   */
  'eslint-plugin-vue/no-deprecated-model-definition'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowVue3Compat?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow deprecated `this` access in props default function (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-props-default-this.html
   */
  'eslint-plugin-vue/no-deprecated-props-default-this'?: unknown;
  /**
   * disallow using deprecated `tag` property on `RouterLink` (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-router-link-tag-prop.html
   */
  'eslint-plugin-vue/no-deprecated-router-link-tag-prop'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          components?: [string, ...string[]];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow deprecated `scope` attribute (in Vue.js 2.5.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-scope-attribute.html
   */
  'eslint-plugin-vue/no-deprecated-scope-attribute'?: unknown;
  /**
   * disallow deprecated `slot` attribute (in Vue.js 2.6.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-slot-attribute.html
   */
  'eslint-plugin-vue/no-deprecated-slot-attribute'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignore?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow deprecated `slot-scope` attribute (in Vue.js 2.6.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-slot-scope-attribute.html
   */
  'eslint-plugin-vue/no-deprecated-slot-scope-attribute'?: unknown;
  /**
   * disallow use of deprecated `.sync` modifier on `v-bind` directive (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-v-bind-sync.html
   */
  'eslint-plugin-vue/no-deprecated-v-bind-sync'?: unknown;
  /**
   * disallow deprecated `v-is` directive (in Vue.js 3.1.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-v-is.html
   */
  'eslint-plugin-vue/no-deprecated-v-is'?: unknown;
  /**
   * disallow using deprecated `.native` modifiers (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-v-on-native-modifier.html
   */
  'eslint-plugin-vue/no-deprecated-v-on-native-modifier'?: unknown;
  /**
   * disallow using deprecated number (keycode) modifiers (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-v-on-number-modifiers.html
   */
  'eslint-plugin-vue/no-deprecated-v-on-number-modifiers'?: unknown;
  /**
   * disallow using deprecated `Vue.config.keyCodes` (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-vue-config-keycodes.html
   */
  'eslint-plugin-vue/no-deprecated-vue-config-keycodes'?: unknown;
  /**
   * disallow duplication of field names
   * https://eslint.vuejs.org/rules/no-dupe-keys.html
   */
  'eslint-plugin-vue/no-dupe-keys'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          groups?: unknown[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow duplicate conditions in `v-if` / `v-else-if` chains
   * https://eslint.vuejs.org/rules/no-dupe-v-else-if.html
   */
  'eslint-plugin-vue/no-dupe-v-else-if'?: unknown;
  /**
   * enforce `inheritAttrs` to be set to `false` when using `v-bind="$attrs"`
   * https://eslint.vuejs.org/rules/no-duplicate-attr-inheritance.html
   */
  'eslint-plugin-vue/no-duplicate-attr-inheritance'?: unknown;
  /**
   * disallow duplication of attributes
   * https://eslint.vuejs.org/rules/no-duplicate-attributes.html
   */
  'eslint-plugin-vue/no-duplicate-attributes'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowCoexistClass?: boolean;
          allowCoexistStyle?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow the `<template>` `<script>` `<style>` block to be empty
   * https://eslint.vuejs.org/rules/no-empty-component-block.html
   */
  'eslint-plugin-vue/no-empty-component-block'?: unknown;
  /**
   * Disallow empty destructuring patterns in `<template>`
   * https://eslint.vuejs.org/rules/no-empty-pattern.html
   */
  'eslint-plugin-vue/no-empty-pattern'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          allowObjectPatternsAsParameters?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow `export` in `<script setup>`
   * https://eslint.vuejs.org/rules/no-export-in-script-setup.html
   */
  'eslint-plugin-vue/no-export-in-script-setup'?: unknown;
  /**
   * disallow asynchronously registered `expose`
   * https://eslint.vuejs.org/rules/no-expose-after-await.html
   */
  'eslint-plugin-vue/no-expose-after-await'?: unknown;
  /**
   * Disallow unnecessary parentheses in `<template>`
   * https://eslint.vuejs.org/rules/no-extra-parens.html
   */
  'eslint-plugin-vue/no-extra-parens'?: unknown;
  /**
   * require valid keys in model option
   * https://eslint.vuejs.org/rules/no-invalid-model-keys.html
   */
  'eslint-plugin-vue/no-invalid-model-keys'?: unknown;
  /**
   * disallow irregular whitespace in `.vue` files
   * https://eslint.vuejs.org/rules/no-irregular-whitespace.html
   */
  'eslint-plugin-vue/no-irregular-whitespace'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          skipComments?: boolean;
          /**
           * @default true
           */
          skipStrings?: boolean;
          /**
           * @default false
           */
          skipTemplates?: boolean;
          /**
           * @default false
           */
          skipRegExps?: boolean;
          /**
           * @default false
           */
          skipHTMLAttributeValues?: boolean;
          /**
           * @default false
           */
          skipHTMLTextContents?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow asynchronously registered lifecycle hooks
   * https://eslint.vuejs.org/rules/no-lifecycle-after-await.html
   */
  'eslint-plugin-vue/no-lifecycle-after-await'?: unknown;
  /**
   * disallow unnecessary `<template>`
   * https://eslint.vuejs.org/rules/no-lone-template.html
   */
  'eslint-plugin-vue/no-lone-template'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignoreAccessible?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow literal numbers that lose precision in `<template>`
   * https://eslint.vuejs.org/rules/no-loss-of-precision.html
   */
  'eslint-plugin-vue/no-loss-of-precision'?: unknown;
  /**
   * disallow multiple spaces
   * https://eslint.vuejs.org/rules/no-multi-spaces.html
   */
  'eslint-plugin-vue/no-multi-spaces'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignoreProperties?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow to pass multiple objects into array to class
   * https://eslint.vuejs.org/rules/no-multiple-objects-in-class.html
   */
  'eslint-plugin-vue/no-multiple-objects-in-class'?: unknown;
  /**
   * disallow to pass multiple arguments to scoped slots
   * https://eslint.vuejs.org/rules/no-multiple-slot-args.html
   */
  'eslint-plugin-vue/no-multiple-slot-args'?: unknown;
  /**
   * disallow adding multiple root nodes to the template
   * https://eslint.vuejs.org/rules/no-multiple-template-root.html
   */
  'eslint-plugin-vue/no-multiple-template-root'?: unknown;
  /**
   * disallow mutation of component props
   * https://eslint.vuejs.org/rules/no-mutating-props.html
   */
  'eslint-plugin-vue/no-mutating-props'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          shallowOnly?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow parsing errors in `<template>`
   * https://eslint.vuejs.org/rules/no-parsing-error.html
   */
  'eslint-plugin-vue/no-parsing-error'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          'abrupt-closing-of-empty-comment'?: boolean;
          'absence-of-digits-in-numeric-character-reference'?: boolean;
          'cdata-in-html-content'?: boolean;
          'character-reference-outside-unicode-range'?: boolean;
          'control-character-in-input-stream'?: boolean;
          'control-character-reference'?: boolean;
          'eof-before-tag-name'?: boolean;
          'eof-in-cdata'?: boolean;
          'eof-in-comment'?: boolean;
          'eof-in-tag'?: boolean;
          'incorrectly-closed-comment'?: boolean;
          'incorrectly-opened-comment'?: boolean;
          'invalid-first-character-of-tag-name'?: boolean;
          'missing-attribute-value'?: boolean;
          'missing-end-tag-name'?: boolean;
          'missing-semicolon-after-character-reference'?: boolean;
          'missing-whitespace-between-attributes'?: boolean;
          'nested-comment'?: boolean;
          'noncharacter-character-reference'?: boolean;
          'noncharacter-in-input-stream'?: boolean;
          'null-character-reference'?: boolean;
          'surrogate-character-reference'?: boolean;
          'surrogate-in-input-stream'?: boolean;
          'unexpected-character-in-attribute-name'?: boolean;
          'unexpected-character-in-unquoted-attribute-value'?: boolean;
          'unexpected-equals-sign-before-attribute-name'?: boolean;
          'unexpected-null-character'?: boolean;
          'unexpected-question-mark-instead-of-tag-name'?: boolean;
          'unexpected-solidus-in-tag'?: boolean;
          'unknown-named-character-reference'?: boolean;
          'end-tag-with-attributes'?: boolean;
          'duplicate-attribute'?: boolean;
          'end-tag-with-trailing-solidus'?: boolean;
          'non-void-html-element-start-tag-with-trailing-solidus'?: boolean;
          'x-invalid-end-tag'?: boolean;
          'x-invalid-namespace'?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow a potential typo in your component property
   * https://eslint.vuejs.org/rules/no-potential-component-option-typo.html
   */
  'eslint-plugin-vue/no-potential-component-option-typo'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          presets?: ('all' | 'vue' | 'vue-router' | 'nuxt')[];
          custom?: string[];
          threshold?: number;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow use of value wrapped by `ref()` (Composition API) as an operand
   * https://eslint.vuejs.org/rules/no-ref-as-operand.html
   */
  'eslint-plugin-vue/no-ref-as-operand'?: unknown;
  /**
   * disallow usages of ref objects that can lead to loss of reactivity
   * https://eslint.vuejs.org/rules/no-ref-object-destructure.html
   */
  'eslint-plugin-vue/no-ref-object-destructure'?: unknown;
  /**
   * disallow usages of ref objects that can lead to loss of reactivity
   * https://eslint.vuejs.org/rules/no-ref-object-reactivity-loss.html
   */
  'eslint-plugin-vue/no-ref-object-reactivity-loss'?: unknown;
  /**
   * enforce props with default values to be optional
   * https://eslint.vuejs.org/rules/no-required-prop-with-default.html
   */
  'eslint-plugin-vue/no-required-prop-with-default'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          autofix?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow the use of reserved names in component definitions
   * https://eslint.vuejs.org/rules/no-reserved-component-names.html
   */
  'eslint-plugin-vue/no-reserved-component-names'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          disallowVueBuiltInComponents?: boolean;
          disallowVue3BuiltInComponents?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow overwriting reserved keys
   * https://eslint.vuejs.org/rules/no-reserved-keys.html
   */
  'eslint-plugin-vue/no-reserved-keys'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          reserved?: unknown[];
          groups?: unknown[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow reserved names in props
   * https://eslint.vuejs.org/rules/no-reserved-props.html
   */
  'eslint-plugin-vue/no-reserved-props'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          vueVersion?: 2 | 3;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow specific block
   * https://eslint.vuejs.org/rules/no-restricted-block.html
   */
  'eslint-plugin-vue/no-restricted-block'?: unknown;
  /**
   * disallow asynchronously called restricted methods
   * https://eslint.vuejs.org/rules/no-restricted-call-after-await.html
   */
  'eslint-plugin-vue/no-restricted-call-after-await'?: unknown;
  /**
   * disallow specific classes in Vue components
   * https://eslint.vuejs.org/rules/no-restricted-class.html
   */
  'eslint-plugin-vue/no-restricted-class'?: unknown;
  /**
   * disallow specific component names
   * https://eslint.vuejs.org/rules/no-restricted-component-names.html
   */
  'eslint-plugin-vue/no-restricted-component-names'?: unknown;
  /**
   * disallow specific component option
   * https://eslint.vuejs.org/rules/no-restricted-component-options.html
   */
  'eslint-plugin-vue/no-restricted-component-options'?: unknown;
  /**
   * disallow specific custom event
   * https://eslint.vuejs.org/rules/no-restricted-custom-event.html
   */
  'eslint-plugin-vue/no-restricted-custom-event'?: unknown;
  /**
   * disallow specific HTML elements
   * https://eslint.vuejs.org/rules/no-restricted-html-elements.html
   */
  'eslint-plugin-vue/no-restricted-html-elements'?: unknown;
  /**
   * disallow specific props
   * https://eslint.vuejs.org/rules/no-restricted-props.html
   */
  'eslint-plugin-vue/no-restricted-props'?: unknown;
  /**
   * disallow specific attribute
   * https://eslint.vuejs.org/rules/no-restricted-static-attribute.html
   */
  'eslint-plugin-vue/no-restricted-static-attribute'?: unknown;
  /**
   * Disallow specified syntax in `<template>`
   * https://eslint.vuejs.org/rules/no-restricted-syntax.html
   */
  'eslint-plugin-vue/no-restricted-syntax'?: unknown;
  /**
   * disallow specific argument in `v-bind`
   * https://eslint.vuejs.org/rules/no-restricted-v-bind.html
   */
  'eslint-plugin-vue/no-restricted-v-bind'?: unknown;
  /**
   * disallow specific argument in `v-on`
   * https://eslint.vuejs.org/rules/no-restricted-v-on.html
   */
  'eslint-plugin-vue/no-restricted-v-on'?: unknown;
  /**
   * disallow `v-if` directives on root element
   * https://eslint.vuejs.org/rules/no-root-v-if.html
   */
  'eslint-plugin-vue/no-root-v-if'?: unknown;
  /**
   * disallow usages that lose the reactivity of `props` passed to `setup`
   * https://eslint.vuejs.org/rules/no-setup-props-destructure.html
   */
  'eslint-plugin-vue/no-setup-props-destructure'?: unknown;
  /**
   * disallow usages that lose the reactivity of `props` passed to `setup`
   * https://eslint.vuejs.org/rules/no-setup-props-reactivity-loss.html
   */
  'eslint-plugin-vue/no-setup-props-reactivity-loss'?: unknown;
  /**
   * enforce component's data property to be a function
   * https://eslint.vuejs.org/rules/no-shared-component-data.html
   */
  'eslint-plugin-vue/no-shared-component-data'?: unknown;
  /**
   * disallow side effects in computed properties
   * https://eslint.vuejs.org/rules/no-side-effects-in-computed-properties.html
   */
  'eslint-plugin-vue/no-side-effects-in-computed-properties'?: unknown;
  /**
   * disallow spaces around equal signs in attribute
   * https://eslint.vuejs.org/rules/no-spaces-around-equal-signs-in-attribute.html
   */
  'eslint-plugin-vue/no-spaces-around-equal-signs-in-attribute'?: unknown;
  /**
   * Disallow sparse arrays in `<template>`
   * https://eslint.vuejs.org/rules/no-sparse-arrays.html
   */
  'eslint-plugin-vue/no-sparse-arrays'?: unknown;
  /**
   * disallow static inline `style` attributes
   * https://eslint.vuejs.org/rules/no-static-inline-styles.html
   */
  'eslint-plugin-vue/no-static-inline-styles'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowBinding?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow `key` attribute on `<template>`
   * https://eslint.vuejs.org/rules/no-template-key.html
   */
  'eslint-plugin-vue/no-template-key'?: unknown;
  /**
   * disallow variable declarations from shadowing variables declared in the outer scope
   * https://eslint.vuejs.org/rules/no-template-shadow.html
   */
  'eslint-plugin-vue/no-template-shadow'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allow?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow target="_blank" attribute without rel="noopener noreferrer"
   * https://eslint.vuejs.org/rules/no-template-target-blank.html
   */
  'eslint-plugin-vue/no-template-target-blank'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowReferrer?: boolean;
          enforceDynamicLinks?: 'always' | 'never';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow mustaches in `<textarea>`
   * https://eslint.vuejs.org/rules/no-textarea-mustache.html
   */
  'eslint-plugin-vue/no-textarea-mustache'?: unknown;
  /**
   * disallow `this` usage in a `beforeRouteEnter` method
   * https://eslint.vuejs.org/rules/no-this-in-before-route-enter.html
   */
  'eslint-plugin-vue/no-this-in-before-route-enter'?: unknown;
  /**
   * disallow use of undefined components in `<template>`
   * https://eslint.vuejs.org/rules/no-undef-components.html
   */
  'eslint-plugin-vue/no-undef-components'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignorePatterns?: unknown[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow undefined properties
   * https://eslint.vuejs.org/rules/no-undef-properties.html
   */
  'eslint-plugin-vue/no-undef-properties'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignores?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow unsupported Vue.js syntax on the specified version
   * https://eslint.vuejs.org/rules/no-unsupported-features.html
   */
  'eslint-plugin-vue/no-unsupported-features'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          version?: string;
          ignores?: (
            | 'slot-scope-attribute'
            | 'dynamic-directive-arguments'
            | 'v-slot'
            | 'script-setup'
            | 'style-css-vars-injection'
            | 'v-model-argument'
            | 'v-model-custom-modifiers'
            | 'v-is'
            | 'is-attribute-with-vue-prefix'
            | 'v-memo'
            | 'v-bind-prop-modifier-shorthand'
            | 'v-bind-attr-modifier'
            | 'define-options'
            | 'define-slots'
            | 'define-model'
            | 'v-bind-same-name-shorthand'
          )[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow registering components that are not used inside templates
   * https://eslint.vuejs.org/rules/no-unused-components.html
   */
  'eslint-plugin-vue/no-unused-components'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignoreWhenBindingPresent?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow unused emit declarations
   * https://eslint.vuejs.org/rules/no-unused-emit-declarations.html
   */
  'eslint-plugin-vue/no-unused-emit-declarations'?: unknown;
  /**
   * disallow unused properties
   * https://eslint.vuejs.org/rules/no-unused-properties.html
   */
  'eslint-plugin-vue/no-unused-properties'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          groups?: ('props' | 'data' | 'asyncData' | 'computed' | 'methods' | 'setup')[];
          deepData?: boolean;
          ignorePublicMembers?: boolean;
          unreferencedOptions?: ('unknownMemberAsUnreferenced' | 'returnAsUnreferenced')[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow unused refs
   * https://eslint.vuejs.org/rules/no-unused-refs.html
   */
  'eslint-plugin-vue/no-unused-refs'?: unknown;
  /**
   * disallow unused variable definitions of v-for directives or scope attributes
   * https://eslint.vuejs.org/rules/no-unused-vars.html
   */
  'eslint-plugin-vue/no-unused-vars'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignorePattern?: string;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow use computed property like method
   * https://eslint.vuejs.org/rules/no-use-computed-property-like-method.html
   */
  'eslint-plugin-vue/no-use-computed-property-like-method'?: unknown;
  /**
   * disallow using `v-else-if`/`v-else` on the same element as `v-for`
   * https://eslint.vuejs.org/rules/no-use-v-else-with-v-for.html
   */
  'eslint-plugin-vue/no-use-v-else-with-v-for'?: unknown;
  /**
   * disallow using `v-if` on the same element as `v-for`
   * https://eslint.vuejs.org/rules/no-use-v-if-with-v-for.html
   */
  'eslint-plugin-vue/no-use-v-if-with-v-for'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowUsingIterationVar?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow unnecessary concatenation of literals or template literals in `<template>`
   * https://eslint.vuejs.org/rules/no-useless-concat.html
   */
  'eslint-plugin-vue/no-useless-concat'?: unknown;
  /**
   * disallow unnecessary mustache interpolations
   * https://eslint.vuejs.org/rules/no-useless-mustaches.html
   */
  'eslint-plugin-vue/no-useless-mustaches'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignoreIncludesComment?: boolean;
          ignoreStringEscape?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow useless attribute on `<template>`
   * https://eslint.vuejs.org/rules/no-useless-template-attributes.html
   */
  'eslint-plugin-vue/no-useless-template-attributes'?: unknown;
  /**
   * disallow unnecessary `v-bind` directives
   * https://eslint.vuejs.org/rules/no-useless-v-bind.html
   */
  'eslint-plugin-vue/no-useless-v-bind'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignoreIncludesComment?: boolean;
          ignoreStringEscape?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow key of `<template v-for>` placed on child elements
   * https://eslint.vuejs.org/rules/no-v-for-template-key-on-child.html
   */
  'eslint-plugin-vue/no-v-for-template-key-on-child'?: unknown;
  /**
   * disallow `key` attribute on `<template v-for>`
   * https://eslint.vuejs.org/rules/no-v-for-template-key.html
   */
  'eslint-plugin-vue/no-v-for-template-key'?: unknown;
  /**
   * disallow use of v-html to prevent XSS attack
   * https://eslint.vuejs.org/rules/no-v-html.html
   */
  'eslint-plugin-vue/no-v-html'?: unknown;
  /**
   * disallow adding an argument to `v-model` used in custom component
   * https://eslint.vuejs.org/rules/no-v-model-argument.html
   */
  'eslint-plugin-vue/no-v-model-argument'?: unknown;
  /**
   * disallow v-text / v-html on component
   * https://eslint.vuejs.org/rules/no-v-text-v-html-on-component.html
   */
  'eslint-plugin-vue/no-v-text-v-html-on-component'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allow?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow use of v-text
   * https://eslint.vuejs.org/rules/no-v-text.html
   */
  'eslint-plugin-vue/no-v-text'?: unknown;
  /**
   * disallow asynchronously registered `watch`
   * https://eslint.vuejs.org/rules/no-watch-after-await.html
   */
  'eslint-plugin-vue/no-watch-after-await'?: unknown;
  /**
   * Enforce consistent line breaks after opening and before closing braces in `<template>`
   * https://eslint.vuejs.org/rules/object-curly-newline.html
   */
  'eslint-plugin-vue/object-curly-newline'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent spacing inside braces in `<template>`
   * https://eslint.vuejs.org/rules/object-curly-spacing.html
   */
  'eslint-plugin-vue/object-curly-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce placing object properties on separate lines in `<template>`
   * https://eslint.vuejs.org/rules/object-property-newline.html
   */
  'eslint-plugin-vue/object-property-newline'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          allowAllPropertiesOnSameLine?: boolean;
          /**
           * @default false
           */
          allowMultiplePropertiesPerLine?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require or disallow method and property shorthand syntax for object literals in `<template>`
   * https://eslint.vuejs.org/rules/object-shorthand.html
   */
  'eslint-plugin-vue/object-shorthand'?: unknown;
  /**
   * enforce that each component should be in its own file
   * https://eslint.vuejs.org/rules/one-component-per-file.html
   */
  'eslint-plugin-vue/one-component-per-file'?: unknown;
  /**
   * Enforce consistent linebreak style for operators in `<template>`
   * https://eslint.vuejs.org/rules/operator-linebreak.html
   */
  'eslint-plugin-vue/operator-linebreak'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce order of properties in components
   * https://eslint.vuejs.org/rules/order-in-components.html
   */
  'eslint-plugin-vue/order-in-components'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          order?: unknown[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require or disallow padding lines between blocks
   * https://eslint.vuejs.org/rules/padding-line-between-blocks.html
   */
  'eslint-plugin-vue/padding-line-between-blocks'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require or disallow newlines between sibling tags in template
   * https://eslint.vuejs.org/rules/padding-line-between-tags.html
   */
  'eslint-plugin-vue/padding-line-between-tags'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require or disallow padding lines in component definition
   * https://eslint.vuejs.org/rules/padding-lines-in-component-definition.html
   */
  'eslint-plugin-vue/padding-lines-in-component-definition'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce use of `defineOptions` instead of default export.
   * https://eslint.vuejs.org/rules/prefer-define-options.html
   */
  'eslint-plugin-vue/prefer-define-options'?: unknown;
  /**
   * enforce import from 'vue' instead of import from '@vue/*'
   * https://eslint.vuejs.org/rules/prefer-import-from-vue.html
   */
  'eslint-plugin-vue/prefer-import-from-vue'?: unknown;
  /**
   * enforce `Boolean` comes first in component prop types
   * https://eslint.vuejs.org/rules/prefer-prop-type-boolean-first.html
   */
  'eslint-plugin-vue/prefer-prop-type-boolean-first'?: unknown;
  /**
   * require static class names in template to be in a separate `class` attribute
   * https://eslint.vuejs.org/rules/prefer-separate-static-class.html
   */
  'eslint-plugin-vue/prefer-separate-static-class'?: unknown;
  /**
   * Require template literals instead of string concatenation in `<template>`
   * https://eslint.vuejs.org/rules/prefer-template.html
   */
  'eslint-plugin-vue/prefer-template'?: unknown;
  /**
   * require shorthand form attribute when `v-bind` value is `true`
   * https://eslint.vuejs.org/rules/prefer-true-attribute-shorthand.html
   */
  'eslint-plugin-vue/prefer-true-attribute-shorthand'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce specific casing for the Prop name in Vue components
   * https://eslint.vuejs.org/rules/prop-name-casing.html
   */
  'eslint-plugin-vue/prop-name-casing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require quotes around object literal property names in `<template>`
   * https://eslint.vuejs.org/rules/quote-props.html
   */
  'eslint-plugin-vue/quote-props'?: unknown;
  /**
   * require `v-bind:is` of `<component>` elements
   * https://eslint.vuejs.org/rules/require-component-is.html
   */
  'eslint-plugin-vue/require-component-is'?: unknown;
  /**
   * require default value for props
   * https://eslint.vuejs.org/rules/require-default-prop.html
   */
  'eslint-plugin-vue/require-default-prop'?: unknown;
  /**
   * require the component to be directly exported
   * https://eslint.vuejs.org/rules/require-direct-export.html
   */
  'eslint-plugin-vue/require-direct-export'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          disallowFunctionalComponentFunction?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require type definitions in emits
   * https://eslint.vuejs.org/rules/require-emit-validator.html
   */
  'eslint-plugin-vue/require-emit-validator'?: unknown;
  /**
   * require `emits` option with name triggered by `$emit()`
   * https://eslint.vuejs.org/rules/require-explicit-emits.html
   */
  'eslint-plugin-vue/require-explicit-emits'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowProps?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require slots to be explicitly defined
   * https://eslint.vuejs.org/rules/require-explicit-slots.html
   */
  'eslint-plugin-vue/require-explicit-slots'?: unknown;
  /**
   * require declare public properties using `expose`
   * https://eslint.vuejs.org/rules/require-expose.html
   */
  'eslint-plugin-vue/require-expose'?: unknown;
  /**
   * require a certain macro variable name
   * https://eslint.vuejs.org/rules/require-macro-variable-name.html
   */
  'eslint-plugin-vue/require-macro-variable-name'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default "props"
           */
          defineProps?: string;
          /**
           * @default "emit"
           */
          defineEmits?: string;
          /**
           * @default "slots"
           */
          defineSlots?: string;
          /**
           * @default "slots"
           */
          useSlots?: string;
          /**
           * @default "attrs"
           */
          useAttrs?: string;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require a name property in Vue components
   * https://eslint.vuejs.org/rules/require-name-property.html
   */
  'eslint-plugin-vue/require-name-property'?: unknown;
  /**
   * require props to have a comment
   * https://eslint.vuejs.org/rules/require-prop-comment.html
   */
  'eslint-plugin-vue/require-prop-comment'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          type?: 'JSDoc' | 'line' | 'block' | 'any';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require prop type to be a constructor
   * https://eslint.vuejs.org/rules/require-prop-type-constructor.html
   */
  'eslint-plugin-vue/require-prop-type-constructor'?: unknown;
  /**
   * require type definitions in props
   * https://eslint.vuejs.org/rules/require-prop-types.html
   */
  'eslint-plugin-vue/require-prop-types'?: unknown;
  /**
   * enforce render function to always return value
   * https://eslint.vuejs.org/rules/require-render-return.html
   */
  'eslint-plugin-vue/require-render-return'?: unknown;
  /**
   * enforce properties of `$slots` to be used as a function
   * https://eslint.vuejs.org/rules/require-slots-as-functions.html
   */
  'eslint-plugin-vue/require-slots-as-functions'?: unknown;
  /**
   * require control the display of the content inside `<transition>`
   * https://eslint.vuejs.org/rules/require-toggle-inside-transition.html
   */
  'eslint-plugin-vue/require-toggle-inside-transition'?: unknown;
  /**
   * enforce adding type declarations to object props
   * https://eslint.vuejs.org/rules/require-typed-object-prop.html
   */
  'eslint-plugin-vue/require-typed-object-prop'?: unknown;
  /**
   * require `ref` and `shallowRef` functions to be strongly typed
   * https://eslint.vuejs.org/rules/require-typed-ref.html
   */
  'eslint-plugin-vue/require-typed-ref'?: unknown;
  /**
   * require `v-bind:key` with `v-for` directives
   * https://eslint.vuejs.org/rules/require-v-for-key.html
   */
  'eslint-plugin-vue/require-v-for-key'?: unknown;
  /**
   * enforce props default values to be valid
   * https://eslint.vuejs.org/rules/require-valid-default-prop.html
   */
  'eslint-plugin-vue/require-valid-default-prop'?: unknown;
  /**
   * enforce that a return statement is present in computed property
   * https://eslint.vuejs.org/rules/return-in-computed-property.html
   */
  'eslint-plugin-vue/return-in-computed-property'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          treatUndefinedAsUnspecified?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce that a return statement is present in emits validator
   * https://eslint.vuejs.org/rules/return-in-emits-validator.html
   */
  'eslint-plugin-vue/return-in-emits-validator'?: unknown;
  /**
   * enforce consistent indentation in `<script>`
   * https://eslint.vuejs.org/rules/script-indent.html
   */
  'eslint-plugin-vue/script-indent'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * prevent `<script setup>` variables used in `<template>` to be marked as unused
   * https://eslint.vuejs.org/rules/script-setup-uses-vars.html
   */
  'eslint-plugin-vue/script-setup-uses-vars'?: unknown;
  /**
   * require a line break before and after the contents of a singleline element
   * https://eslint.vuejs.org/rules/singleline-html-element-content-newline.html
   */
  'eslint-plugin-vue/singleline-html-element-content-newline'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignoreWhenNoAttributes?: boolean;
          ignoreWhenEmpty?: boolean;
          ignores?: string[];
          externalIgnores?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce sort-keys in a manner that is compatible with order-in-components
   * https://eslint.vuejs.org/rules/sort-keys.html
   */
  'eslint-plugin-vue/sort-keys'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent spacing inside parentheses in `<template>`
   * https://eslint.vuejs.org/rules/space-in-parens.html
   */
  'eslint-plugin-vue/space-in-parens'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require spacing around infix operators in `<template>`
   * https://eslint.vuejs.org/rules/space-infix-ops.html
   */
  'eslint-plugin-vue/space-infix-ops'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          int32Hint?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent spacing before or after unary operators in `<template>`
   * https://eslint.vuejs.org/rules/space-unary-ops.html
   */
  'eslint-plugin-vue/space-unary-ops'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          words?: boolean;
          /**
           * @default false
           */
          nonwords?: boolean;
          overrides?: {
            [k: string]: boolean | undefined;
          };
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce static class names order
   * https://eslint.vuejs.org/rules/static-class-names-order.html
   */
  'eslint-plugin-vue/static-class-names-order'?: unknown;
  /**
   * Require or disallow spacing around embedded expressions of template strings in `<template>`
   * https://eslint.vuejs.org/rules/template-curly-spacing.html
   */
  'eslint-plugin-vue/template-curly-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow usage of `this` in template
   * https://eslint.vuejs.org/rules/this-in-template.html
   */
  'eslint-plugin-vue/this-in-template'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce usage of `exact` modifier on `v-on`
   * https://eslint.vuejs.org/rules/use-v-on-exact.html
   */
  'eslint-plugin-vue/use-v-on-exact'?: unknown;
  /**
   * enforce `v-bind` directive style
   * https://eslint.vuejs.org/rules/v-bind-style.html
   */
  'eslint-plugin-vue/v-bind-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce `v-for` directive's delimiter style
   * https://eslint.vuejs.org/rules/v-for-delimiter-style.html
   */
  'eslint-plugin-vue/v-for-delimiter-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require key attribute for conditionally rendered repeated components
   * https://eslint.vuejs.org/rules/v-if-else-key.html
   */
  'eslint-plugin-vue/v-if-else-key'?: unknown;
  /**
   * enforce v-on event naming style on custom components in template
   * https://eslint.vuejs.org/rules/v-on-event-hyphenation.html
   */
  'eslint-plugin-vue/v-on-event-hyphenation'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce or forbid parentheses after method calls without arguments in `v-on` directives
   * https://eslint.vuejs.org/rules/v-on-function-call.html
   */
  'eslint-plugin-vue/v-on-function-call'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce writing style for handlers in `v-on` directives
   * https://eslint.vuejs.org/rules/v-on-handler-style.html
   */
  'eslint-plugin-vue/v-on-handler-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce `v-on` directive style
   * https://eslint.vuejs.org/rules/v-on-style.html
   */
  'eslint-plugin-vue/v-on-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce `v-slot` directive style
   * https://eslint.vuejs.org/rules/v-slot-style.html
   */
  'eslint-plugin-vue/v-slot-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require valid attribute names
   * https://eslint.vuejs.org/rules/valid-attribute-name.html
   */
  'eslint-plugin-vue/valid-attribute-name'?: unknown;
  /**
   * enforce valid `defineEmits` compiler macro
   * https://eslint.vuejs.org/rules/valid-define-emits.html
   */
  'eslint-plugin-vue/valid-define-emits'?: unknown;
  /**
   * enforce valid `defineOptions` compiler macro
   * https://eslint.vuejs.org/rules/valid-define-options.html
   */
  'eslint-plugin-vue/valid-define-options'?: unknown;
  /**
   * enforce valid `defineProps` compiler macro
   * https://eslint.vuejs.org/rules/valid-define-props.html
   */
  'eslint-plugin-vue/valid-define-props'?: unknown;
  /**
   * require valid keys in model option
   * https://eslint.vuejs.org/rules/valid-model-definition.html
   */
  'eslint-plugin-vue/valid-model-definition'?: unknown;
  /**
   * enforce valid `nextTick` function calls
   * https://eslint.vuejs.org/rules/valid-next-tick.html
   */
  'eslint-plugin-vue/valid-next-tick'?: unknown;
  /**
   * enforce valid template root
   * https://eslint.vuejs.org/rules/valid-template-root.html
   */
  'eslint-plugin-vue/valid-template-root'?: unknown;
  /**
   * enforce valid `.sync` modifier on `v-bind` directives
   * https://eslint.vuejs.org/rules/valid-v-bind-sync.html
   */
  'eslint-plugin-vue/valid-v-bind-sync'?: unknown;
  /**
   * enforce valid `v-bind` directives
   * https://eslint.vuejs.org/rules/valid-v-bind.html
   */
  'eslint-plugin-vue/valid-v-bind'?: unknown;
  /**
   * enforce valid `v-cloak` directives
   * https://eslint.vuejs.org/rules/valid-v-cloak.html
   */
  'eslint-plugin-vue/valid-v-cloak'?: unknown;
  /**
   * enforce valid `v-else-if` directives
   * https://eslint.vuejs.org/rules/valid-v-else-if.html
   */
  'eslint-plugin-vue/valid-v-else-if'?: unknown;
  /**
   * enforce valid `v-else` directives
   * https://eslint.vuejs.org/rules/valid-v-else.html
   */
  'eslint-plugin-vue/valid-v-else'?: unknown;
  /**
   * enforce valid `v-for` directives
   * https://eslint.vuejs.org/rules/valid-v-for.html
   */
  'eslint-plugin-vue/valid-v-for'?: unknown;
  /**
   * enforce valid `v-html` directives
   * https://eslint.vuejs.org/rules/valid-v-html.html
   */
  'eslint-plugin-vue/valid-v-html'?: unknown;
  /**
   * enforce valid `v-if` directives
   * https://eslint.vuejs.org/rules/valid-v-if.html
   */
  'eslint-plugin-vue/valid-v-if'?: unknown;
  /**
   * enforce valid `v-is` directives
   * https://eslint.vuejs.org/rules/valid-v-is.html
   */
  'eslint-plugin-vue/valid-v-is'?: unknown;
  /**
   * enforce valid `v-memo` directives
   * https://eslint.vuejs.org/rules/valid-v-memo.html
   */
  'eslint-plugin-vue/valid-v-memo'?: unknown;
  /**
   * enforce valid `v-model` directives
   * https://eslint.vuejs.org/rules/valid-v-model.html
   */
  'eslint-plugin-vue/valid-v-model'?: unknown;
  /**
   * enforce valid `v-on` directives
   * https://eslint.vuejs.org/rules/valid-v-on.html
   */
  'eslint-plugin-vue/valid-v-on'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          modifiers?: unknown[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce valid `v-once` directives
   * https://eslint.vuejs.org/rules/valid-v-once.html
   */
  'eslint-plugin-vue/valid-v-once'?: unknown;
  /**
   * enforce valid `v-pre` directives
   * https://eslint.vuejs.org/rules/valid-v-pre.html
   */
  'eslint-plugin-vue/valid-v-pre'?: unknown;
  /**
   * enforce valid `v-show` directives
   * https://eslint.vuejs.org/rules/valid-v-show.html
   */
  'eslint-plugin-vue/valid-v-show'?: unknown;
  /**
   * enforce valid `v-slot` directives
   * https://eslint.vuejs.org/rules/valid-v-slot.html
   */
  'eslint-plugin-vue/valid-v-slot'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowModifiers?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce valid `v-text` directives
   * https://eslint.vuejs.org/rules/valid-v-text.html
   */
  'eslint-plugin-vue/valid-v-text'?: unknown;
  /**
   * Require that function overload signatures be consecutive
   * https://typescript-eslint.io/rules/adjacent-overload-signatures
   */
  '@typescript-eslint/adjacent-overload-signatures'?: unknown;
  /**
   * Require consistently using either `T[]` or `Array<T>` for arrays
   * https://typescript-eslint.io/rules/array-type
   */
  '@typescript-eslint/array-type'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * The array type expected for mutable cases.
           */
          default?: unknown;
          /**
           * The array type expected for readonly cases. If omitted, the value for `default` will be used.
           */
          readonly?: unknown;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow awaiting a value that is not a Thenable
   * https://typescript-eslint.io/rules/await-thenable
   */
  '@typescript-eslint/await-thenable'?: unknown;
  /**
   * Disallow `@ts-<directive>` comments or require descriptions after directives
   * https://typescript-eslint.io/rules/ban-ts-comment
   */
  '@typescript-eslint/ban-ts-comment'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          'ts-expect-error'?: unknown;
          'ts-ignore'?: unknown;
          'ts-nocheck'?: unknown;
          'ts-check'?: unknown;
          /**
           * @default 3
           */
          minimumDescriptionLength?: number;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow `// tslint:<rule-flag>` comments
   * https://typescript-eslint.io/rules/ban-tslint-comment
   */
  '@typescript-eslint/ban-tslint-comment'?: unknown;
  /**
   * Disallow certain types
   * https://typescript-eslint.io/rules/ban-types
   */
  '@typescript-eslint/ban-types'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          types?: {
            [k: string]: unknown | undefined;
          };
          extendDefaults?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow or enforce spaces inside of blocks after opening block and before closing block
   * https://typescript-eslint.io/rules/block-spacing
   */
  '@typescript-eslint/block-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent brace style for blocks
   * https://typescript-eslint.io/rules/brace-style
   */
  '@typescript-eslint/brace-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce that literals on classes are exposed in a consistent style
   * https://typescript-eslint.io/rules/class-literal-property-style
   */
  '@typescript-eslint/class-literal-property-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce that class methods utilize `this`
   * https://typescript-eslint.io/rules/class-methods-use-this
   */
  '@typescript-eslint/class-methods-use-this'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Allows specified method names to be ignored with this rule
           */
          exceptMethods?: string[];
          /**
           * Enforces that functions used as instance field initializers utilize `this`
           *
           * @default true
           */
          enforceForClassFields?: boolean;
          /**
           * Ignore members marked with the `override` modifier
           */
          ignoreOverrideMethods?: boolean;
          /**
           * Ignore classes that specifically implement some interface
           */
          ignoreClassesThatImplementAnInterface?:
            | boolean
            /**
             * Ignore only the public fields of classes that implement an interface
             */
            | 'public-fields';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require or disallow trailing commas
   * https://typescript-eslint.io/rules/comma-dangle
   */
  '@typescript-eslint/comma-dangle'?: unknown;
  /**
   * Enforce consistent spacing before and after commas
   * https://typescript-eslint.io/rules/comma-spacing
   */
  '@typescript-eslint/comma-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          before?: boolean;
          /**
           * @default true
           */
          after?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce specifying generic type arguments on type annotation or constructor name of a constructor call
   * https://typescript-eslint.io/rules/consistent-generic-constructors
   */
  '@typescript-eslint/consistent-generic-constructors'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require or disallow the `Record` type
   * https://typescript-eslint.io/rules/consistent-indexed-object-style
   */
  '@typescript-eslint/consistent-indexed-object-style'?:
    RuleNumber | RuleString | [RuleNumber | RuleString, 'record' | 'index-signature'];
  /**
   * Require `return` statements to either always or never specify values
   * https://typescript-eslint.io/rules/consistent-return
   */
  '@typescript-eslint/consistent-return'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          treatUndefinedAsUnspecified?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent usage of type assertions
   * https://typescript-eslint.io/rules/consistent-type-assertions
   */
  '@typescript-eslint/consistent-type-assertions'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce type definitions to consistently use either `interface` or `type`
   * https://typescript-eslint.io/rules/consistent-type-definitions
   */
  '@typescript-eslint/consistent-type-definitions'?:
    RuleNumber | RuleString | [RuleNumber | RuleString, 'interface' | 'type'];
  /**
   * Enforce consistent usage of type exports
   * https://typescript-eslint.io/rules/consistent-type-exports
   */
  '@typescript-eslint/consistent-type-exports'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          fixMixedExportsWithInlineTypeSpecifier?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent usage of type imports
   * https://typescript-eslint.io/rules/consistent-type-imports
   */
  '@typescript-eslint/consistent-type-imports'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          disallowTypeAnnotations?: boolean;
          fixStyle?: 'separate-type-imports' | 'inline-type-imports';
          prefer?: 'type-imports' | 'no-type-imports';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce default parameters to be last
   * https://typescript-eslint.io/rules/default-param-last
   */
  '@typescript-eslint/default-param-last'?: unknown;
  /**
   * Enforce dot notation whenever possible
   * https://typescript-eslint.io/rules/dot-notation
   */
  '@typescript-eslint/dot-notation'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          allowKeywords?: boolean;
          /**
           * @default ""
           */
          allowPattern?: string;
          /**
           * @default false
           */
          allowPrivateClassPropertyAccess?: boolean;
          /**
           * @default false
           */
          allowProtectedClassPropertyAccess?: boolean;
          /**
           * @default false
           */
          allowIndexSignaturePropertyAccess?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require explicit return types on functions and class methods
   * https://typescript-eslint.io/rules/explicit-function-return-type
   */
  '@typescript-eslint/explicit-function-return-type'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to allow arrow functions that start with the `void` keyword.
           */
          allowConciseArrowFunctionExpressionsStartingWithVoid?: boolean;
          /**
           * Whether to ignore function expressions (functions which are not part of a declaration).
           */
          allowExpressions?: boolean;
          /**
           * Whether to ignore functions immediately returning another function expression.
           */
          allowHigherOrderFunctions?: boolean;
          /**
           * Whether to ignore type annotations on the variable of function expressions.
           */
          allowTypedFunctionExpressions?: boolean;
          /**
           * Whether to ignore arrow functions immediately returning a `as const` value.
           */
          allowDirectConstAssertionInArrowFunctions?: boolean;
          /**
           * Whether to ignore functions that don't have generic type parameters.
           */
          allowFunctionsWithoutTypeParameters?: boolean;
          /**
           * An array of function/method names that will not have their arguments or return values checked.
           */
          allowedNames?: string[];
          /**
           * Whether to ignore immediately invoked function expressions (IIFEs).
           */
          allowIIFEs?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require explicit accessibility modifiers on class properties and methods
   * https://typescript-eslint.io/rules/explicit-member-accessibility
   */
  '@typescript-eslint/explicit-member-accessibility'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          accessibility?: unknown;
          overrides?: {
            accessors?: unknown;
            constructors?: unknown;
            methods?: unknown;
            properties?: unknown;
            parameterProperties?: unknown;
          };
          ignoredMethodNames?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require explicit return and argument types on exported functions' and classes' public class methods
   * https://typescript-eslint.io/rules/explicit-module-boundary-types
   */
  '@typescript-eslint/explicit-module-boundary-types'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to ignore arguments that are explicitly typed as `any`.
           */
          allowArgumentsExplicitlyTypedAsAny?: boolean;
          /**
           * Whether to ignore return type annotations on body-less arrow functions that return an `as const` type assertion.
           * You must still type the parameters of the function.
           */
          allowDirectConstAssertionInArrowFunctions?: boolean;
          /**
           * An array of function/method names that will not have their arguments or return values checked.
           */
          allowedNames?: string[];
          /**
           * Whether to ignore return type annotations on functions immediately returning another function expression.
           * You must still type the parameters of the function.
           */
          allowHigherOrderFunctions?: boolean;
          /**
           * Whether to ignore type annotations on the variable of a function expression.
           */
          allowTypedFunctionExpressions?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require or disallow spacing between function identifiers and their invocations
   * https://typescript-eslint.io/rules/func-call-spacing
   */
  '@typescript-eslint/func-call-spacing'?: unknown;
  /**
   * Enforce consistent indentation
   * https://typescript-eslint.io/rules/indent
   */
  '@typescript-eslint/indent'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require or disallow initialization in variable declarations
   * https://typescript-eslint.io/rules/init-declarations
   */
  '@typescript-eslint/init-declarations'?: unknown;
  /**
   * Enforce consistent spacing between property names and type annotations in types and interfaces
   * https://typescript-eslint.io/rules/key-spacing
   */
  '@typescript-eslint/key-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent spacing before and after keywords
   * https://typescript-eslint.io/rules/keyword-spacing
   */
  '@typescript-eslint/keyword-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          before?: boolean;
          /**
           * @default true
           */
          after?: boolean;
          overrides?: {
            abstract?: {
              before?: boolean;
              after?: boolean;
            };
            as?: {
              before?: boolean;
              after?: boolean;
            };
            async?: {
              before?: boolean;
              after?: boolean;
            };
            await?: {
              before?: boolean;
              after?: boolean;
            };
            boolean?: {
              before?: boolean;
              after?: boolean;
            };
            break?: {
              before?: boolean;
              after?: boolean;
            };
            byte?: {
              before?: boolean;
              after?: boolean;
            };
            case?: {
              before?: boolean;
              after?: boolean;
            };
            catch?: {
              before?: boolean;
              after?: boolean;
            };
            char?: {
              before?: boolean;
              after?: boolean;
            };
            class?: {
              before?: boolean;
              after?: boolean;
            };
            const?: {
              before?: boolean;
              after?: boolean;
            };
            continue?: {
              before?: boolean;
              after?: boolean;
            };
            debugger?: {
              before?: boolean;
              after?: boolean;
            };
            default?: {
              before?: boolean;
              after?: boolean;
            };
            delete?: {
              before?: boolean;
              after?: boolean;
            };
            do?: {
              before?: boolean;
              after?: boolean;
            };
            double?: {
              before?: boolean;
              after?: boolean;
            };
            else?: {
              before?: boolean;
              after?: boolean;
            };
            enum?: {
              before?: boolean;
              after?: boolean;
            };
            export?: {
              before?: boolean;
              after?: boolean;
            };
            extends?: {
              before?: boolean;
              after?: boolean;
            };
            false?: {
              before?: boolean;
              after?: boolean;
            };
            final?: {
              before?: boolean;
              after?: boolean;
            };
            finally?: {
              before?: boolean;
              after?: boolean;
            };
            float?: {
              before?: boolean;
              after?: boolean;
            };
            for?: {
              before?: boolean;
              after?: boolean;
            };
            from?: {
              before?: boolean;
              after?: boolean;
            };
            function?: {
              before?: boolean;
              after?: boolean;
            };
            get?: {
              before?: boolean;
              after?: boolean;
            };
            goto?: {
              before?: boolean;
              after?: boolean;
            };
            if?: {
              before?: boolean;
              after?: boolean;
            };
            implements?: {
              before?: boolean;
              after?: boolean;
            };
            import?: {
              before?: boolean;
              after?: boolean;
            };
            in?: {
              before?: boolean;
              after?: boolean;
            };
            instanceof?: {
              before?: boolean;
              after?: boolean;
            };
            int?: {
              before?: boolean;
              after?: boolean;
            };
            interface?: {
              before?: boolean;
              after?: boolean;
            };
            let?: {
              before?: boolean;
              after?: boolean;
            };
            long?: {
              before?: boolean;
              after?: boolean;
            };
            native?: {
              before?: boolean;
              after?: boolean;
            };
            new?: {
              before?: boolean;
              after?: boolean;
            };
            null?: {
              before?: boolean;
              after?: boolean;
            };
            of?: {
              before?: boolean;
              after?: boolean;
            };
            package?: {
              before?: boolean;
              after?: boolean;
            };
            private?: {
              before?: boolean;
              after?: boolean;
            };
            protected?: {
              before?: boolean;
              after?: boolean;
            };
            public?: {
              before?: boolean;
              after?: boolean;
            };
            return?: {
              before?: boolean;
              after?: boolean;
            };
            set?: {
              before?: boolean;
              after?: boolean;
            };
            short?: {
              before?: boolean;
              after?: boolean;
            };
            static?: {
              before?: boolean;
              after?: boolean;
            };
            super?: {
              before?: boolean;
              after?: boolean;
            };
            switch?: {
              before?: boolean;
              after?: boolean;
            };
            synchronized?: {
              before?: boolean;
              after?: boolean;
            };
            this?: {
              before?: boolean;
              after?: boolean;
            };
            throw?: {
              before?: boolean;
              after?: boolean;
            };
            throws?: {
              before?: boolean;
              after?: boolean;
            };
            transient?: {
              before?: boolean;
              after?: boolean;
            };
            true?: {
              before?: boolean;
              after?: boolean;
            };
            try?: {
              before?: boolean;
              after?: boolean;
            };
            typeof?: {
              before?: boolean;
              after?: boolean;
            };
            var?: {
              before?: boolean;
              after?: boolean;
            };
            void?: {
              before?: boolean;
              after?: boolean;
            };
            volatile?: {
              before?: boolean;
              after?: boolean;
            };
            while?: {
              before?: boolean;
              after?: boolean;
            };
            with?: {
              before?: boolean;
              after?: boolean;
            };
            yield?: {
              before?: boolean;
              after?: boolean;
            };
            type?: {
              before?: boolean;
              after?: boolean;
            };
          };
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require empty lines around comments
   * https://typescript-eslint.io/rules/lines-around-comment
   */
  '@typescript-eslint/lines-around-comment'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          beforeBlockComment?: boolean;
          /**
           * @default false
           */
          afterBlockComment?: boolean;
          /**
           * @default false
           */
          beforeLineComment?: boolean;
          /**
           * @default false
           */
          afterLineComment?: boolean;
          /**
           * @default false
           */
          allowBlockStart?: boolean;
          /**
           * @default false
           */
          allowBlockEnd?: boolean;
          allowClassStart?: boolean;
          allowClassEnd?: boolean;
          allowObjectStart?: boolean;
          allowObjectEnd?: boolean;
          allowArrayStart?: boolean;
          allowArrayEnd?: boolean;
          allowInterfaceStart?: boolean;
          allowInterfaceEnd?: boolean;
          allowTypeStart?: boolean;
          allowTypeEnd?: boolean;
          allowEnumStart?: boolean;
          allowEnumEnd?: boolean;
          allowModuleStart?: boolean;
          allowModuleEnd?: boolean;
          ignorePattern?: string;
          applyDefaultIgnorePatterns?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require or disallow an empty line between class members
   * https://typescript-eslint.io/rules/lines-between-class-members
   */
  '@typescript-eslint/lines-between-class-members'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce a maximum number of parameters in function definitions
   * https://typescript-eslint.io/rules/max-params
   */
  '@typescript-eslint/max-params'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          maximum?: number;
          max?: number;
          countVoidThis?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require a specific member delimiter style for interfaces and type literals
   * https://typescript-eslint.io/rules/member-delimiter-style
   */
  '@typescript-eslint/member-delimiter-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          multiline?: {
            delimiter?: unknown;
            requireLast?: boolean;
          };
          singleline?: {
            delimiter?: unknown;
            requireLast?: boolean;
          };
          overrides?: {
            interface?: unknown;
            typeLiteral?: unknown;
          };
          multilineDetection?: 'brackets' | 'last-member';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require a consistent member declaration order
   * https://typescript-eslint.io/rules/member-ordering
   */
  '@typescript-eslint/member-ordering'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          default?: unknown;
          classes?: unknown;
          classExpressions?: unknown;
          interfaces?: unknown;
          typeLiterals?: unknown;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce using a particular method signature syntax
   * https://typescript-eslint.io/rules/method-signature-style
   */
  '@typescript-eslint/method-signature-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce naming conventions for everything across a codebase
   * https://typescript-eslint.io/rules/naming-convention
   */
  '@typescript-eslint/naming-convention'?: unknown;
  /**
   * Disallow generic `Array` constructors
   * https://typescript-eslint.io/rules/no-array-constructor
   */
  '@typescript-eslint/no-array-constructor'?: unknown;
  /**
   * Disallow using the `delete` operator on array values
   * https://typescript-eslint.io/rules/no-array-delete
   */
  '@typescript-eslint/no-array-delete'?: unknown;
  /**
   * Require `.toString()` to only be called on objects which provide useful information when stringified
   * https://typescript-eslint.io/rules/no-base-to-string
   */
  '@typescript-eslint/no-base-to-string'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignoredTypeNames?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow non-null assertion in locations that may be confusing
   * https://typescript-eslint.io/rules/no-confusing-non-null-assertion
   */
  '@typescript-eslint/no-confusing-non-null-assertion'?: unknown;
  /**
   * Require expressions of type void to appear in statement position
   * https://typescript-eslint.io/rules/no-confusing-void-expression
   */
  '@typescript-eslint/no-confusing-void-expression'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignoreArrowShorthand?: boolean;
          ignoreVoidOperator?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow duplicate class members
   * https://typescript-eslint.io/rules/no-dupe-class-members
   */
  '@typescript-eslint/no-dupe-class-members'?: unknown;
  /**
   * Disallow duplicate enum member values
   * https://typescript-eslint.io/rules/no-duplicate-enum-values
   */
  '@typescript-eslint/no-duplicate-enum-values'?: unknown;
  /**
   * Disallow duplicate constituents of union or intersection types
   * https://typescript-eslint.io/rules/no-duplicate-type-constituents
   */
  '@typescript-eslint/no-duplicate-type-constituents'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignoreIntersections?: boolean;
          ignoreUnions?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow using the `delete` operator on computed key expressions
   * https://typescript-eslint.io/rules/no-dynamic-delete
   */
  '@typescript-eslint/no-dynamic-delete'?: unknown;
  /**
   * Disallow empty functions
   * https://typescript-eslint.io/rules/no-empty-function
   */
  '@typescript-eslint/no-empty-function'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allow?: (
            | 'functions'
            | 'arrowFunctions'
            | 'generatorFunctions'
            | 'methods'
            | 'generatorMethods'
            | 'getters'
            | 'setters'
            | 'constructors'
            | 'private-constructors'
            | 'protected-constructors'
            | 'asyncFunctions'
            | 'asyncMethods'
            | 'decoratedFunctions'
            | 'overrideMethods'
          )[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow the declaration of empty interfaces
   * https://typescript-eslint.io/rules/no-empty-interface
   */
  '@typescript-eslint/no-empty-interface'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowSingleExtends?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow the `any` type
   * https://typescript-eslint.io/rules/no-explicit-any
   */
  '@typescript-eslint/no-explicit-any'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to enable auto-fixing in which the `any` type is converted to the `unknown` type.
           */
          fixToUnknown?: boolean;
          /**
           * Whether to ignore rest parameter arrays.
           */
          ignoreRestArgs?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow extra non-null assertions
   * https://typescript-eslint.io/rules/no-extra-non-null-assertion
   */
  '@typescript-eslint/no-extra-non-null-assertion'?: unknown;
  /**
   * Disallow unnecessary parentheses
   * https://typescript-eslint.io/rules/no-extra-parens
   */
  '@typescript-eslint/no-extra-parens'?: unknown;
  /**
   * Disallow unnecessary semicolons
   * https://typescript-eslint.io/rules/no-extra-semi
   */
  '@typescript-eslint/no-extra-semi'?: unknown;
  /**
   * Disallow classes used as namespaces
   * https://typescript-eslint.io/rules/no-extraneous-class
   */
  '@typescript-eslint/no-extraneous-class'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to allow extraneous classes that contain only a constructor.
           */
          allowConstructorOnly?: boolean;
          /**
           * Whether to allow extraneous classes that have no body (i.e. are empty).
           */
          allowEmpty?: boolean;
          /**
           * Whether to allow extraneous classes that only contain static members.
           */
          allowStaticOnly?: boolean;
          /**
           * Whether to allow extraneous classes that include a decorator.
           */
          allowWithDecorator?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require Promise-like statements to be handled appropriately
   * https://typescript-eslint.io/rules/no-floating-promises
   */
  '@typescript-eslint/no-floating-promises'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to ignore `void` expressions.
           */
          ignoreVoid?: boolean;
          /**
           * Whether to ignore async IIFEs (Immediately Invoked Function Expressions).
           */
          ignoreIIFE?: boolean;
          allowForKnownSafePromises?: (
            | string
            | {
                from: 'file';
                name: string | [string, ...string[]];
                path?: string;
              }
            | {
                from: 'lib';
                name: string | [string, ...string[]];
              }
            | {
                from: 'package';
                name: string | [string, ...string[]];
                package: string;
              }
          )[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow iterating over an array with a for-in loop
   * https://typescript-eslint.io/rules/no-for-in-array
   */
  '@typescript-eslint/no-for-in-array'?: unknown;
  /**
   * Disallow the use of `eval()`-like methods
   * https://typescript-eslint.io/rules/no-implied-eval
   */
  '@typescript-eslint/no-implied-eval'?: unknown;
  /**
   * Enforce the use of top-level import type qualifier when an import only has specifiers with inline type qualifiers
   * https://typescript-eslint.io/rules/no-import-type-side-effects
   */
  '@typescript-eslint/no-import-type-side-effects'?: unknown;
  /**
   * Disallow explicit type declarations for variables or parameters initialized to a number, string, or boolean
   * https://typescript-eslint.io/rules/no-inferrable-types
   */
  '@typescript-eslint/no-inferrable-types'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignoreParameters?: boolean;
          ignoreProperties?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow `this` keywords outside of classes or class-like objects
   * https://typescript-eslint.io/rules/no-invalid-this
   */
  '@typescript-eslint/no-invalid-this'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          capIsConstructor?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow `void` type outside of generic or return types
   * https://typescript-eslint.io/rules/no-invalid-void-type
   */
  '@typescript-eslint/no-invalid-void-type'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowInGenericTypeArguments?: boolean | [string, ...string[]];
          allowAsThisParameter?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow function declarations that contain unsafe references inside loop statements
   * https://typescript-eslint.io/rules/no-loop-func
   */
  '@typescript-eslint/no-loop-func'?: unknown;
  /**
   * Disallow literal numbers that lose precision
   * https://typescript-eslint.io/rules/no-loss-of-precision
   */
  '@typescript-eslint/no-loss-of-precision'?: unknown;
  /**
   * Disallow magic numbers
   * https://typescript-eslint.io/rules/no-magic-numbers
   */
  '@typescript-eslint/no-magic-numbers'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          detectObjects?: boolean;
          /**
           * @default false
           */
          enforceConst?: boolean;
          ignore?: (number | string)[];
          /**
           * @default false
           */
          ignoreArrayIndexes?: boolean;
          /**
           * @default false
           */
          ignoreDefaultValues?: boolean;
          /**
           * @default false
           */
          ignoreClassFieldInitialValues?: boolean;
          ignoreNumericLiteralTypes?: boolean;
          ignoreEnums?: boolean;
          ignoreReadonlyClassProperties?: boolean;
          ignoreTypeIndexes?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow the `void` operator except when used to discard a value
   * https://typescript-eslint.io/rules/no-meaningless-void-operator
   */
  '@typescript-eslint/no-meaningless-void-operator'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          checkNever?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce valid definition of `new` and `constructor`
   * https://typescript-eslint.io/rules/no-misused-new
   */
  '@typescript-eslint/no-misused-new'?: unknown;
  /**
   * Disallow Promises in places not designed to handle them
   * https://typescript-eslint.io/rules/no-misused-promises
   */
  '@typescript-eslint/no-misused-promises'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          checksConditionals?: boolean;
          checksVoidReturn?:
            | boolean
            | {
                arguments?: boolean;
                attributes?: boolean;
                properties?: boolean;
                returns?: boolean;
                variables?: boolean;
              };
          checksSpreads?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow enums from having both number and string members
   * https://typescript-eslint.io/rules/no-mixed-enums
   */
  '@typescript-eslint/no-mixed-enums'?: unknown;
  /**
   * Disallow TypeScript namespaces
   * https://typescript-eslint.io/rules/no-namespace
   */
  '@typescript-eslint/no-namespace'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to allow `declare` with custom TypeScript namespaces.
           */
          allowDeclarations?: boolean;
          /**
           * Whether to allow `declare` with custom TypeScript namespaces inside definition files.
           */
          allowDefinitionFiles?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow non-null assertions in the left operand of a nullish coalescing operator
   * https://typescript-eslint.io/rules/no-non-null-asserted-nullish-coalescing
   */
  '@typescript-eslint/no-non-null-asserted-nullish-coalescing'?: unknown;
  /**
   * Disallow non-null assertions after an optional chain expression
   * https://typescript-eslint.io/rules/no-non-null-asserted-optional-chain
   */
  '@typescript-eslint/no-non-null-asserted-optional-chain'?: unknown;
  /**
   * Disallow non-null assertions using the `!` postfix operator
   * https://typescript-eslint.io/rules/no-non-null-assertion
   */
  '@typescript-eslint/no-non-null-assertion'?: unknown;
  /**
   * Disallow variable redeclaration
   * https://typescript-eslint.io/rules/no-redeclare
   */
  '@typescript-eslint/no-redeclare'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          builtinGlobals?: boolean;
          ignoreDeclarationMerge?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow members of unions and intersections that do nothing or override type information
   * https://typescript-eslint.io/rules/no-redundant-type-constituents
   */
  '@typescript-eslint/no-redundant-type-constituents'?: unknown;
  /**
   * Disallow invocation of `require()`
   * https://typescript-eslint.io/rules/no-require-imports
   */
  '@typescript-eslint/no-require-imports'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Patterns of import paths to allow requiring from.
           */
          allow?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow specified modules when loaded by `import`
   * https://typescript-eslint.io/rules/no-restricted-imports
   */
  '@typescript-eslint/no-restricted-imports'?: unknown;
  /**
   * Disallow variable declarations from shadowing variables declared in the outer scope
   * https://typescript-eslint.io/rules/no-shadow
   */
  '@typescript-eslint/no-shadow'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          builtinGlobals?: boolean;
          hoist?: 'all' | 'functions' | 'never';
          allow?: string[];
          ignoreOnInitialization?: boolean;
          ignoreTypeValueShadow?: boolean;
          ignoreFunctionTypeParameterNameValueShadow?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow aliasing `this`
   * https://typescript-eslint.io/rules/no-this-alias
   */
  '@typescript-eslint/no-this-alias'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to ignore destructurings, such as `const { props, state } = this`.
           */
          allowDestructuring?: boolean;
          /**
           * Names to ignore, such as ["self"] for `const self = this;`.
           */
          allowedNames?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow throwing literals as exceptions
   * https://typescript-eslint.io/rules/no-throw-literal
   */
  '@typescript-eslint/no-throw-literal'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowThrowingAny?: boolean;
          allowThrowingUnknown?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow type aliases
   * https://typescript-eslint.io/rules/no-type-alias
   */
  '@typescript-eslint/no-type-alias'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to allow direct one-to-one type aliases.
           */
          allowAliases?: unknown;
          /**
           * Whether to allow type aliases for callbacks.
           */
          allowCallbacks?: unknown;
          /**
           * Whether to allow type aliases for conditional types.
           */
          allowConditionalTypes?: unknown;
          /**
           * Whether to allow type aliases with constructors.
           */
          allowConstructors?: unknown;
          /**
           * Whether to allow type aliases with object literal types.
           */
          allowLiterals?: unknown;
          /**
           * Whether to allow type aliases with mapped types.
           */
          allowMappedTypes?: unknown;
          /**
           * Whether to allow type aliases with tuple types.
           */
          allowTupleTypes?: unknown;
          /**
           * Whether to allow type aliases with generic types.
           */
          allowGenerics?: unknown;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow unnecessary equality comparisons against boolean literals
   * https://typescript-eslint.io/rules/no-unnecessary-boolean-literal-compare
   */
  '@typescript-eslint/no-unnecessary-boolean-literal-compare'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to allow comparisons between nullable boolean variables and `true`.
           */
          allowComparingNullableBooleansToTrue?: boolean;
          /**
           * Whether to allow comparisons between nullable boolean variables and `false`.
           */
          allowComparingNullableBooleansToFalse?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow conditionals where the type is always truthy or always falsy
   * https://typescript-eslint.io/rules/no-unnecessary-condition
   */
  '@typescript-eslint/no-unnecessary-condition'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to ignore constant loop conditions, such as `while (true)`.
           */
          allowConstantLoopConditions?: boolean;
          /**
           * Whether to not error when running with a tsconfig that has strictNullChecks turned.
           */
          allowRuleToRunWithoutStrictNullChecksIKnowWhatIAmDoing?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow unnecessary namespace qualifiers
   * https://typescript-eslint.io/rules/no-unnecessary-qualifier
   */
  '@typescript-eslint/no-unnecessary-qualifier'?: unknown;
  /**
   * Disallow unnecessary template expressions
   * https://typescript-eslint.io/rules/no-unnecessary-template-expression
   */
  '@typescript-eslint/no-unnecessary-template-expression'?: unknown;
  /**
   * Disallow type arguments that are equal to the default
   * https://typescript-eslint.io/rules/no-unnecessary-type-arguments
   */
  '@typescript-eslint/no-unnecessary-type-arguments'?: unknown;
  /**
   * Disallow type assertions that do not change the type of an expression
   * https://typescript-eslint.io/rules/no-unnecessary-type-assertion
   */
  '@typescript-eslint/no-unnecessary-type-assertion'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * A list of type names to ignore.
           */
          typesToIgnore?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow unnecessary constraints on generic types
   * https://typescript-eslint.io/rules/no-unnecessary-type-constraint
   */
  '@typescript-eslint/no-unnecessary-type-constraint'?: unknown;
  /**
   * Disallow calling a function with a value with type `any`
   * https://typescript-eslint.io/rules/no-unsafe-argument
   */
  '@typescript-eslint/no-unsafe-argument'?: unknown;
  /**
   * Disallow assigning a value with type `any` to variables and properties
   * https://typescript-eslint.io/rules/no-unsafe-assignment
   */
  '@typescript-eslint/no-unsafe-assignment'?: unknown;
  /**
   * Disallow calling a value with type `any`
   * https://typescript-eslint.io/rules/no-unsafe-call
   */
  '@typescript-eslint/no-unsafe-call'?: unknown;
  /**
   * Disallow unsafe declaration merging
   * https://typescript-eslint.io/rules/no-unsafe-declaration-merging
   */
  '@typescript-eslint/no-unsafe-declaration-merging'?: unknown;
  /**
   * Disallow comparing an enum value with a non-enum value
   * https://typescript-eslint.io/rules/no-unsafe-enum-comparison
   */
  '@typescript-eslint/no-unsafe-enum-comparison'?: unknown;
  /**
   * Disallow member access on a value with type `any`
   * https://typescript-eslint.io/rules/no-unsafe-member-access
   */
  '@typescript-eslint/no-unsafe-member-access'?: unknown;
  /**
   * Disallow returning a value with type `any` from a function
   * https://typescript-eslint.io/rules/no-unsafe-return
   */
  '@typescript-eslint/no-unsafe-return'?: unknown;
  /**
   * Require unary negation to take a number
   * https://typescript-eslint.io/rules/no-unsafe-unary-minus
   */
  '@typescript-eslint/no-unsafe-unary-minus'?: unknown;
  /**
   * Disallow unused expressions
   * https://typescript-eslint.io/rules/no-unused-expressions
   */
  '@typescript-eslint/no-unused-expressions'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          allowShortCircuit?: boolean;
          /**
           * @default false
           */
          allowTernary?: boolean;
          /**
           * @default false
           */
          allowTaggedTemplates?: boolean;
          /**
           * @default false
           */
          enforceForJSX?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow unused variables
   * https://typescript-eslint.io/rules/no-unused-vars
   */
  '@typescript-eslint/no-unused-vars'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow the use of variables before they are defined
   * https://typescript-eslint.io/rules/no-use-before-define
   */
  '@typescript-eslint/no-use-before-define'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow unnecessary constructors
   * https://typescript-eslint.io/rules/no-useless-constructor
   */
  '@typescript-eslint/no-useless-constructor'?: unknown;
  /**
   * Disallow empty exports that don't change anything in a module file
   * https://typescript-eslint.io/rules/no-useless-empty-export
   */
  '@typescript-eslint/no-useless-empty-export'?: unknown;
  /**
   * Disallow unnecessary template expressions
   * https://typescript-eslint.io/rules/no-useless-template-literals
   */
  '@typescript-eslint/no-useless-template-literals'?: unknown;
  /**
   * Disallow `require` statements except in import statements
   * https://typescript-eslint.io/rules/no-var-requires
   */
  '@typescript-eslint/no-var-requires'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Patterns of import paths to allow requiring from.
           */
          allow?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce non-null assertions over explicit type casts
   * https://typescript-eslint.io/rules/non-nullable-type-assertion-style
   */
  '@typescript-eslint/non-nullable-type-assertion-style'?: unknown;
  /**
   * Enforce consistent spacing inside braces
   * https://typescript-eslint.io/rules/object-curly-spacing
   */
  '@typescript-eslint/object-curly-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow throwing non-`Error` values as exceptions
   * https://typescript-eslint.io/rules/only-throw-error
   */
  '@typescript-eslint/only-throw-error'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowThrowingAny?: boolean;
          allowThrowingUnknown?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require or disallow padding lines between statements
   * https://typescript-eslint.io/rules/padding-line-between-statements
   */
  '@typescript-eslint/padding-line-between-statements'?: unknown;
  /**
   * Require or disallow parameter properties in class constructors
   * https://typescript-eslint.io/rules/parameter-properties
   */
  '@typescript-eslint/parameter-properties'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allow?: unknown[];
          prefer?: 'class-property' | 'parameter-property';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce the use of `as const` over literal type
   * https://typescript-eslint.io/rules/prefer-as-const
   */
  '@typescript-eslint/prefer-as-const'?: unknown;
  /**
   * Require destructuring from arrays and/or objects
   * https://typescript-eslint.io/rules/prefer-destructuring
   */
  '@typescript-eslint/prefer-destructuring'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require each enum member value to be explicitly initialized
   * https://typescript-eslint.io/rules/prefer-enum-initializers
   */
  '@typescript-eslint/prefer-enum-initializers'?: unknown;
  /**
   * Enforce the use of Array.prototype.find() over Array.prototype.filter() followed by [0] when looking for a single result
   * https://typescript-eslint.io/rules/prefer-find
   */
  '@typescript-eslint/prefer-find'?: unknown;
  /**
   * Enforce the use of `for-of` loop over the standard `for` loop where possible
   * https://typescript-eslint.io/rules/prefer-for-of
   */
  '@typescript-eslint/prefer-for-of'?: unknown;
  /**
   * Enforce using function types instead of interfaces with call signatures
   * https://typescript-eslint.io/rules/prefer-function-type
   */
  '@typescript-eslint/prefer-function-type'?: unknown;
  /**
   * Enforce `includes` method over `indexOf` method
   * https://typescript-eslint.io/rules/prefer-includes
   */
  '@typescript-eslint/prefer-includes'?: unknown;
  /**
   * Require all enum members to be literal values
   * https://typescript-eslint.io/rules/prefer-literal-enum-member
   */
  '@typescript-eslint/prefer-literal-enum-member'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowBitwiseExpressions?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require using `namespace` keyword over `module` keyword to declare custom TypeScript modules
   * https://typescript-eslint.io/rules/prefer-namespace-keyword
   */
  '@typescript-eslint/prefer-namespace-keyword'?: unknown;
  /**
   * Enforce using the nullish coalescing operator instead of logical assignments or chaining
   * https://typescript-eslint.io/rules/prefer-nullish-coalescing
   */
  '@typescript-eslint/prefer-nullish-coalescing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowRuleToRunWithoutStrictNullChecksIKnowWhatIAmDoing?: boolean;
          ignoreConditionalTests?: boolean;
          ignoreMixedLogicalExpressions?: boolean;
          ignorePrimitives?:
            | {
                bigint?: boolean;
                boolean?: boolean;
                number?: boolean;
                string?: boolean;
                [k: string]: unknown | undefined;
              }
            | true;
          ignoreTernaryTests?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce using concise optional chain expressions instead of chained logical ands, negated logical ors, or empty objects
   * https://typescript-eslint.io/rules/prefer-optional-chain
   */
  '@typescript-eslint/prefer-optional-chain'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Check operands that are typed as `any` when inspecting "loose boolean" operands.
           */
          checkAny?: boolean;
          /**
           * Check operands that are typed as `unknown` when inspecting "loose boolean" operands.
           */
          checkUnknown?: boolean;
          /**
           * Check operands that are typed as `string` when inspecting "loose boolean" operands.
           */
          checkString?: boolean;
          /**
           * Check operands that are typed as `number` when inspecting "loose boolean" operands.
           */
          checkNumber?: boolean;
          /**
           * Check operands that are typed as `boolean` when inspecting "loose boolean" operands.
           */
          checkBoolean?: boolean;
          /**
           * Check operands that are typed as `bigint` when inspecting "loose boolean" operands.
           */
          checkBigInt?: boolean;
          /**
           * Skip operands that are not typed with `null` and/or `undefined` when inspecting "loose boolean" operands.
           */
          requireNullish?: boolean;
          /**
           * Allow autofixers that will change the return type of the expression. This option is considered unsafe as it may break the build.
           */
          allowPotentiallyUnsafeFixesThatModifyTheReturnTypeIKnowWhatImDoing?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require using Error objects as Promise rejection reasons
   * https://typescript-eslint.io/rules/prefer-promise-reject-errors
   */
  '@typescript-eslint/prefer-promise-reject-errors'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowEmptyReject?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require private members to be marked as `readonly` if they're never modified outside of the constructor
   * https://typescript-eslint.io/rules/prefer-readonly
   */
  '@typescript-eslint/prefer-readonly'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          onlyInlineLambdas?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require function parameters to be typed as `readonly` to prevent accidental mutation of inputs
   * https://typescript-eslint.io/rules/prefer-readonly-parameter-types
   */
  '@typescript-eslint/prefer-readonly-parameter-types'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allow?: (
            | string
            | {
                from: 'file';
                name: string | [string, ...string[]];
                path?: string;
              }
            | {
                from: 'lib';
                name: string | [string, ...string[]];
              }
            | {
                from: 'package';
                name: string | [string, ...string[]];
                package: string;
              }
          )[];
          checkParameterProperties?: boolean;
          ignoreInferredTypes?: boolean;
          treatMethodsAsReadonly?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce using type parameter when calling `Array#reduce` instead of casting
   * https://typescript-eslint.io/rules/prefer-reduce-type-parameter
   */
  '@typescript-eslint/prefer-reduce-type-parameter'?: unknown;
  /**
   * Enforce `RegExp#exec` over `String#match` if no global flag is provided
   * https://typescript-eslint.io/rules/prefer-regexp-exec
   */
  '@typescript-eslint/prefer-regexp-exec'?: unknown;
  /**
   * Enforce that `this` is used when only `this` type is returned
   * https://typescript-eslint.io/rules/prefer-return-this-type
   */
  '@typescript-eslint/prefer-return-this-type'?: unknown;
  /**
   * Enforce using `String#startsWith` and `String#endsWith` over other equivalent methods of checking substrings
   * https://typescript-eslint.io/rules/prefer-string-starts-ends-with
   */
  '@typescript-eslint/prefer-string-starts-ends-with'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to allow equality checks against the first or last element of a string.
           */
          allowSingleElementEquality?: 'always' | 'never';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce using `@ts-expect-error` over `@ts-ignore`
   * https://typescript-eslint.io/rules/prefer-ts-expect-error
   */
  '@typescript-eslint/prefer-ts-expect-error'?: unknown;
  /**
   * Require any function or method that returns a Promise to be marked async
   * https://typescript-eslint.io/rules/promise-function-async
   */
  '@typescript-eslint/promise-function-async'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to consider `any` and `unknown` to be Promises.
           */
          allowAny?: boolean;
          /**
           * Any extra names of classes or interfaces to be considered Promises.
           */
          allowedPromiseNames?: string[];
          checkArrowFunctions?: boolean;
          checkFunctionDeclarations?: boolean;
          checkFunctionExpressions?: boolean;
          checkMethodDeclarations?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * DEPRECATED. Enforce the consistent use of either backticks, double, or single quotes
   * https://typescript-eslint.io/rules/quotes
   */
  '@typescript-eslint/quotes'?:
    | RuleNumber
    | RuleString
    | [RuleNumber | RuleString, 'double' | 'single' | 'backtick']
    | [
        RuleNumber | RuleString,
        'double' | 'single' | 'backtick',
        {
          /**
           * allows strings to use single-quotes or double-quotes so long as the string contains a quote that would have to be escaped otherwise
           */
          avoidEscape?: boolean;
          /**
           * allows strings to use backticks
           */
          allowTemplateLiterals?: boolean;
          /**
           * Deprecated: The object property avoid-escape is deprecated; please use the object property avoidEscape instead.
           */
          'avoid-escape'?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require `Array#sort` and `Array#toSorted` calls to always provide a `compareFunction`
   * https://typescript-eslint.io/rules/require-array-sort-compare
   */
  '@typescript-eslint/require-array-sort-compare'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to ignore arrays in which all elements are strings.
           */
          ignoreStringArrays?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow async functions which do not return promises and have no `await` expression
   * https://typescript-eslint.io/rules/require-await
   */
  '@typescript-eslint/require-await'?: unknown;
  /**
   * Require both operands of addition to be the same type and be `bigint`, `number`, or `string`
   * https://typescript-eslint.io/rules/restrict-plus-operands
   */
  '@typescript-eslint/restrict-plus-operands'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to allow `any` typed values.
           */
          allowAny?: boolean;
          /**
           * Whether to allow `boolean` typed values.
           */
          allowBoolean?: boolean;
          /**
           * Whether to allow potentially `null` or `undefined` typed values.
           */
          allowNullish?: boolean;
          /**
           * Whether to allow `bigint`/`number` typed values and `string` typed values to be added together.
           */
          allowNumberAndString?: boolean;
          /**
           * Whether to allow `regexp` typed values.
           */
          allowRegExp?: boolean;
          /**
           * Whether to skip compound assignments such as `+=`.
           */
          skipCompoundAssignments?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce template literal expressions to be of `string` type
   * https://typescript-eslint.io/rules/restrict-template-expressions
   */
  '@typescript-eslint/restrict-template-expressions'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to allow `any` typed values in template expressions.
           */
          allowAny?: boolean;
          /**
           * Whether to allow `array` typed values in template expressions.
           */
          allowArray?: boolean;
          /**
           * Whether to allow `boolean` typed values in template expressions.
           */
          allowBoolean?: boolean;
          /**
           * Whether to allow `nullish` typed values in template expressions.
           */
          allowNullish?: boolean;
          /**
           * Whether to allow `number` typed values in template expressions.
           */
          allowNumber?: boolean;
          /**
           * Whether to allow `regexp` typed values in template expressions.
           */
          allowRegExp?: boolean;
          /**
           * Whether to allow `never` typed values in template expressions.
           */
          allowNever?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent awaiting of returned promises
   * https://typescript-eslint.io/rules/return-await
   */
  '@typescript-eslint/return-await'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        /**
         * Disallows awaiting any returned promises.
         * @deprecated
         */
        (
          | 'never'
          /**
           * In error-handling contexts, the rule enforces that returned promises must be awaited. In ordinary contexts, the rule does not enforce any particular behavior around whether returned promises are awaited.
           */
          | 'error-handling-correctness-only'
          /**
           * In error-handling contexts, the rule enforces that returned promises must be awaited. In ordinary contexts, the rule enforces that returned promises must not be awaited.
           */
          | 'in-try-catch'
          /**
           * Requires that all returned promises be awaited.
           */
          | 'always'
        )
      ];
  /**
   * Require or disallow semicolons instead of ASI
   * https://typescript-eslint.io/rules/semi
   */
  '@typescript-eslint/semi'?: unknown;
  /**
   * Enforce constituents of a type union/intersection to be sorted alphabetically
   * https://typescript-eslint.io/rules/sort-type-constituents
   */
  '@typescript-eslint/sort-type-constituents'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to check intersection types.
           */
          checkIntersections?: boolean;
          /**
           * Whether to check union types.
           */
          checkUnions?: boolean;
          /**
           * Whether to sort using case sensitive sorting.
           */
          caseSensitive?: boolean;
          /**
           * Ordering of the groups.
           */
          groupOrder?: (
            | 'conditional'
            | 'function'
            | 'import'
            | 'intersection'
            | 'keyword'
            | 'nullish'
            | 'literal'
            | 'named'
            | 'object'
            | 'operator'
            | 'tuple'
            | 'union'
          )[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent spacing before blocks
   * https://typescript-eslint.io/rules/space-before-blocks
   */
  '@typescript-eslint/space-before-blocks'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent spacing before function parenthesis
   * https://typescript-eslint.io/rules/space-before-function-paren
   */
  '@typescript-eslint/space-before-function-paren'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require spacing around infix operators
   * https://typescript-eslint.io/rules/space-infix-ops
   */
  '@typescript-eslint/space-infix-ops'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          int32Hint?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow certain types in boolean expressions
   * https://typescript-eslint.io/rules/strict-boolean-expressions
   */
  '@typescript-eslint/strict-boolean-expressions'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowString?: boolean;
          allowNumber?: boolean;
          allowNullableObject?: boolean;
          allowNullableBoolean?: boolean;
          allowNullableString?: boolean;
          allowNullableNumber?: boolean;
          allowNullableEnum?: boolean;
          allowAny?: boolean;
          allowRuleToRunWithoutStrictNullChecksIKnowWhatIAmDoing?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require switch-case statements to be exhaustive
   * https://typescript-eslint.io/rules/switch-exhaustiveness-check
   */
  '@typescript-eslint/switch-exhaustiveness-check'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * If 'true', allow 'default' cases on switch statements with exhaustive cases.
           */
          allowDefaultCaseForExhaustiveSwitch?: boolean;
          /**
           * If 'true', require a 'default' clause for switches on non-union types.
           */
          requireDefaultForNonUnion?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow certain triple slash directives in favor of ES6-style import declarations
   * https://typescript-eslint.io/rules/triple-slash-reference
   */
  '@typescript-eslint/triple-slash-reference'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          lib?: 'always' | 'never';
          path?: 'always' | 'never';
          types?: 'always' | 'never' | 'prefer-import';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require consistent spacing around type annotations
   * https://typescript-eslint.io/rules/type-annotation-spacing
   */
  '@typescript-eslint/type-annotation-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          before?: boolean;
          after?: boolean;
          overrides?: {
            colon?: unknown;
            arrow?: unknown;
            variable?: unknown;
            parameter?: unknown;
            property?: unknown;
            returnType?: unknown;
          };
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require type annotations in certain places
   * https://typescript-eslint.io/rules/typedef
   */
  '@typescript-eslint/typedef'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          arrayDestructuring?: boolean;
          arrowParameter?: boolean;
          memberVariableDeclaration?: boolean;
          objectDestructuring?: boolean;
          parameter?: boolean;
          propertyDeclaration?: boolean;
          variableDeclaration?: boolean;
          variableDeclarationIgnoreFunction?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce unbound methods are called with their expected scope
   * https://typescript-eslint.io/rules/unbound-method
   */
  '@typescript-eslint/unbound-method'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to skip checking whether `static` methods are correctly bound.
           */
          ignoreStatic?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow two overloads that could be unified into one with a union or an optional/rest parameter
   * https://typescript-eslint.io/rules/unified-signatures
   */
  '@typescript-eslint/unified-signatures'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether two parameters with different names at the same index should be considered different even if their types are the same.
           */
          ignoreDifferentlyNamedParameters?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce typing arguments in `.catch()` callbacks as `unknown`
   * https://typescript-eslint.io/rules/use-unknown-in-catch-callback-variable
   */
  '@typescript-eslint/use-unknown-in-catch-callback-variable'?: unknown;
  [k: string]: unknown | undefined;
}
/**
 * ESLint supports adding shared settings into configuration file. You can add settings object to ESLint configuration file and it will be supplied to every rule that will be executed. This may be useful if you are adding custom rules and want them to have access to the same information and be easily configurable.
 */
export interface Settings {
  [k: string]: unknown | undefined;
}
