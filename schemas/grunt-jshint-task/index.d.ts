/* eslint-disable */

/**
 * Set the options for JSHint
 */
export type Options =
  | {
      /**
       * Either a boolean value or a string containing the file name of the jshintrc file.
       */
      jshintrc?: true | string;
    }
  | JSONSchemaForJSHintConfigurationFiles;

export interface JSONSchemaForTheGruntJSHintTask {
  options?: Options;
  [k: string]:
    | FileFormat
    | Dynamic
    | {
        options?: Options;
        [k: string]: unknown | undefined;
      }
    | Options
    | undefined;
}
export interface JSONSchemaForJSHintConfigurationFiles {
  /**
   * Prohibit the use of bitwise operators (&, |, ^, etc.)
   *
   * @default false
   */
  bitwise?: boolean;
  /**
   * Requires you to always put curly braces around blocks in loops and conditionals
   *
   * @default false
   */
  curly?: boolean;
  /**
   * Prohibits the use of `==` and `!=` in favor of `===` and `!==`
   *
   * @default false
   */
  eqeqeq?: boolean;
  /**
   * The ECMAScript version to which the code must adhere
   *
   * @default 5
   */
  esversion?: 3 | 5 | 6 | 7 | 8 | 9 | 10 | 11;
  /**
   * Requires all `for in` loops to filter object's items with obj.hasOwnProperty()
   *
   * @default false
   */
  forin?: boolean;
  /**
   * Prohibits overwriting prototypes of native objects such as Array, Date and so on
   *
   * @default false
   */
  freeze?: boolean;
  /**
   * Suppresses warnings about declaring variables inside of control structures while accessing them later from the outside
   *
   * @default false
   */
  funcscope?: boolean;
  /**
   * Enables warnings about the use of identifiers which are defined in future versions of JavaScript
   *
   * @default false
   */
  futurehostile?: boolean;
  /**
   * Suppresses warnings about the __iterator__ property.
   *
   * @default false
   */
  iterator?: boolean;
  /**
   * Prohibits the use of a variable before it was defined
   *
   * @default false
   */
  latedef?: true | false | 'nofunc';
  /**
   * Prohibits unnecessary clauses within `switch` statements
   *
   * @default false
   */
  leanswitch?: boolean;
  /**
   * Max cyclomatic complexity per function
   *
   * @default false
   */
  maxcomplexity?: boolean | number;
  /**
   * Max depth of nested blocks
   *
   * @default false
   */
  maxdepth?: boolean | number;
  /**
   * Maximum amount of warnings JSHint will produce before giving up
   *
   * @default 50
   */
  maxerr?: number;
  /**
   * Max number of formal parameters allowed per function
   */
  maxparams?: boolean | number;
  /**
   * Max number statements per function
   *
   * @default false
   */
  maxstatements?: boolean | number;
  /**
   * Prohibits the use of `arguments.caller` and `arguments.callee`
   *
   * @default false
   */
  noarg?: boolean;
  /**
   * Prohibits the use of the comma operator
   *
   * @default false
   */
  nocomma?: boolean;
  /**
   * Warns about `non-breaking whitespace` characters
   *
   * @default false
   */
  nonbsp?: boolean;
  /**
   * Prohibits the use of constructors for side-effects (without assignment)
   *
   * @default false
   */
  nonew?: boolean;
  /**
   * Suppresses warnings about invalid `typeof`operator values
   *
   * @default false
   */
  notypeof?: boolean;
  /**
   * Async functions resolve on their return value. In most cases, this makes returning the result of an AwaitExpression (which is itself a Promise instance) unnecessary
   *
   * @default false
   */
  noreturnawait?: boolean;
  /**
   * Enables warnings for regular expressions which do not include the 'u' flag
   *
   * @default false
   */
  regexpu?: boolean;
  /**
   * Suppresses warnings about variable shadowing. i.e. declaring a variable that had been already declared somewhere in the outer scope
   *
   * @default false
   */
  shadow?: boolean | 'inner' | 'outer';
  /**
   * Prohibits the use of the grouping operator when it is not strictly required.
   *
   * @default false
   */
  singleGroups?: boolean;
  /**
   * Requires all code to run in ES5 strict mode
   *
   * @default false
   */
  strict?: boolean | 'implied' | 'global' | 'func';
  /**
   * Warns when a comma is not placed after the last element in an array or object literal
   *
   * @default false
   */
  trailingcomma?: boolean;
  /**
   * Prohibits the use of explicitly undeclared variables
   *
   * @default false
   */
  undef?: boolean;
  /**
   * Warns when you define and never use your variables
   *
   * @default false
   */
  unused?: boolean | 'vars' | 'strict';
  /**
   * Forbids the use of VariableStatements (`var`) in favor of `let` and `const`
   *
   * @default false
   */
  varstmt?: boolean;
  /**
   * Suppresses warnings about missing semicolons
   *
   * @default false
   */
  asi?: boolean;
  /**
   * Suppresses warnings about the use of assignments in cases where comparisons are expected
   *
   * @default false
   */
  boss?: boolean;
  /**
   * Suppresses warnings about the `debugger` statements in your code
   *
   * @default false
   */
  debug?: boolean;
  /**
   * Tells JSHint that your code uses ES3 array elision elements, or empty elements
   *
   * @default false
   */
  elision?: boolean;
  /**
   * Suppresses warnings about `== null` comparisons
   *
   * @default false
   */
  eqnull?: boolean;
  /**
   * Suppresses warnings about the use of `eval`
   *
   * @default false
   */
  evil?: boolean;
  /**
   * Suppresses warnings about the use of expressions where normally you would expect to see assignments or function calls
   *
   * @default false
   */
  expr?: boolean;
  /**
   * Suppresses warnings about missing semicolons, but only when the semicolon is omitted for the last statement in a one-line block
   *
   * @default false
   */
  lastsemic?: boolean;
  /**
   * Suppresses warnings about functions inside of loops
   *
   * @default false
   */
  loopfunc?: boolean;
  /**
   * Tells JSHint that your code uses Mozilla JavaScript extensions
   *
   * @default false
   */
  moz?: boolean;
  /**
   * Suppresses warnings about generator functions with no `yield` statement in them
   *
   * @default false
   */
  noyield?: boolean;
  /**
   * Prohibits the use of `++` and `--`
   *
   * @default false
   */
  plusplus?: boolean;
  /**
   * Suppresses warnings about the `__proto__` property
   *
   * @default false
   */
  proto?: boolean;
  /**
   * Suppresses warnings about the use of script-targeted URLs
   *
   * @default false
   */
  scripturl?: boolean;
  /**
   * Suppresses warnings about constructions like `new function () { ... };` and `new Object;`
   *
   * @default false
   */
  supernew?: boolean;
  /**
   * Suppresses warnings about possible strict violations when the code is running in strict mode and you use `this` in a non-constructor function
   *
   * @default false
   */
  validthis?: boolean;
  /**
   * Suppresses warnings about the use of the `with` statement
   *
   * @default false
   */
  withstmt?: boolean;
  /**
   * [Environment] Web Browser (window, document, etc)
   *
   * @default false
   */
  browser?: boolean;
  /**
   * [Environment] Browserify
   *
   * @default false
   */
  browserify?: boolean;
  /**
   * [Environment] CouchDB
   *
   * @default false
   */
  couch?: boolean;
  /**
   * [Environment] Development/debugging (alert, confirm, etc)
   *
   * @default false
   */
  devel?: boolean;
  /**
   * [Environment] Dojo Toolkit
   *
   * @default false
   */
  dojo?: boolean;
  /**
   * [Environment] Jasmine unit testing framework
   *
   * @default false
   */
  jasmine?: boolean;
  /**
   * [Environment] jQuery
   *
   * @default false
   */
  jquery?: boolean;
  /**
   * [Environment] Mocha unit testing framework
   *
   * @default false
   */
  mocha?: boolean;
  /**
   * [Environment] ES6 module
   *
   * @default false
   */
  module?: boolean;
  /**
   * [Environment] MooTools
   *
   * @default false
   */
  mootools?: boolean;
  /**
   * [Environment] Node.js
   *
   * @default false
   */
  node?: boolean;
  /**
   * [Environment] Widely adopted globals (escape, unescape, etc)
   *
   * @default false
   */
  nonstandard?: boolean;
  /**
   * [Environment] PhantomJS runtime environment
   *
   * @default false
   */
  phantom?: boolean;
  /**
   * [Environment] Prototype JavaScript framework
   *
   * @default false
   */
  prototypejs?: boolean;
  /**
   * [Environment] Rhino
   *
   * @default false
   */
  rhino?: boolean;
  /**
   * [Environment] Defines globals exposed by the ShellJS library
   *
   * @default false
   */
  shelljs?: boolean;
  /**
   * [Environment] Defines globals for typed array constructors
   *
   * @default false
   */
  typed?: boolean;
  /**
   * [Environment] Web Workers
   *
   * @default false
   */
  worker?: boolean;
  /**
   * [Environment] Windows Scripting Host
   *
   * @default false
   */
  wsh?: boolean;
  /**
   * [Environment] Yahoo User Interface
   *
   * @default false
   */
  yui?: boolean;
  /**
   * Skip template code between the specified start and end delimiters.
   */
  ignoreDelimiters?: DelimiterPair | DelimiterPair[];
  /**
   * Declare predefined globals. Prefix a name with a hyphen to remove it from the predefined names.
   */
  predef?:
    | string[]
    /**
     * UNDOCUMENTED. A map of global names to booleans indicating whether each name is writable.
     */
    | {
        [k: string]: boolean | undefined;
      };
  /**
   * Specify a white list of global variables that are not formally defined in the source code
   */
  globals?: {
    /**
     * Name of the global. Set to `true` for read/write, `false` for read-only.
     */
    [k: string]: boolean | undefined;
  };
  /**
   * Specify the path to another configuration file to use as a base, relative to the current file
   */
  extends?: string;
  /**
   * Specify the options that should only be applied to files matching a given path pattern
   */
  overrides?: {
    /**
     * The path pattern to apply the given options to
     */
    [k: string]:
      | {
          [k: string]: unknown | undefined;
        }
      | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface DelimiterPair {
  start: string;
  end: string;
  [k: string]: unknown | undefined;
}
export interface FileFormat {
  files?:
    | {
        [k: string]: [string, ...string[]] | string | undefined;
      }
    | Dynamic[];
  [k: string]: unknown | undefined;
}
export interface Dynamic {
  /**
   * Must be set to true to use properties other than 'src' and 'dest'
   *
   * @default false
   */
  expand?: boolean;
  /**
   * All 'src' matches are relative to (but don't include) this path
   */
  cwd?: string;
  /**
   * Destination path prefix.
   */
  dest?: string;
  /**
   * Replace any existing extension with this value in generated 'dest' paths.
   */
  ext?: string;
  /**
   * Used to indicate where the period indicating the extension is located.
   *
   * @default "first"
   */
  extDot?: 'first' | 'last';
  /**
   * The 'filter' property can help you target files with a greater level of detail
   */
  filter?: 'isFile' | 'isDirectory' | 'isBlockDevice' | 'isCharacterDevice' | 'isSymbolicLink' | 'isFIFO' | 'isSocket';
  /**
   * Remove all path parts from generated 'dest' paths
   *
   * @default false
   */
  flatten?: boolean;
  /**
   * If set, patterns without slashes will be matched against the basename of the path if it contains slashes. For example, 'a?b' would match the path '/xyz/123/acb', but not '/xyz/acb/123'.
   *
   * @default false
   */
  matchBase?: boolean;
  /**
   * If set to 'true' then the operation will include non-matching patterns. Combined with grunt's '--verbose' flag, this option can help debug file path issues.
   *
   * @default false
   */
  nonull?: boolean;
  /**
   * This function is called for each matched 'src' file, (after extension renaming and flattening).
   */
  rename?: string;
  /**
   * Pattern(s) to match, relative to the 'cwd'.
   */
  src: [string, ...string[]];
  [k: string]: unknown | undefined;
}
