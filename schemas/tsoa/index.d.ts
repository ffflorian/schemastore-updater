/* eslint-disable */

/**
 * JSON Schema for the tsoa configuration file
 */
export type Tsoa = CompilerOptionsDefinition & {
  /**
   * An array of path globs that point to your route controllers that you would like to have tsoa include.
   */
  controllerPathGlobs?: string[];
  /**
   * The entry point to your API
   */
  entryFile?: string;
  /**
   * Directories to ignore during TypeScript metadata scan
   */
  ignore?: string[];
  /**
   * Modes that allow you to prevent input data from entering into your API. This will document your decision in the swagger.yaml and it will turn on excess-property validation (at runtime) in your routes.
   */
  noImplicitAdditionalProperties?: 'ignore' | 'silently-remove-extras' | 'throw-on-extras';
  /**
   * Route generation configuration object
   */
  routes?: RoutesConfig;
  /**
   * Swagger generation configuration object
   */
  spec?: SpecConfig;
  [k: string]: unknown | undefined;
};

export interface CompilerOptionsDefinition {
  /**
   * Options for the TypeScript compiler.
   */
  compilerOptions?: {
    /**
     * Enable importing files with any extension, provided a declaration file is present.
     *
     * @default false
     */
    allowArbitraryExtensions?: boolean | null;
    /**
     * Allow imports to include TypeScript file extensions. Requires '--moduleResolution bundler' and either '--noEmit' or '--emitDeclarationOnly' to be set.
     *
     * @default false
     */
    allowImportingTsExtensions?: boolean | null;
    /**
     * The text encoding used to read source files in early TypeScript versions.
     * @deprecated
     */
    charset?: string | null;
    /**
     * Enable constraints that allow a TypeScript project to be used with project references.
     *
     * @default false
     */
    composite?: boolean | null;
    /**
     * Conditions to set in addition to the resolver-specific defaults when resolving imports.
     */
    customConditions?: string[] | null;
    /**
     * Generate .d.ts files from TypeScript and JavaScript files in your project.
     *
     * Default: `false`, unless `composite` is set
     */
    declaration?: boolean | null;
    /**
     * Specify the output directory for generated declaration files.
     */
    declarationDir?: string | null;
    /**
     * Output compiler performance information after building.
     *
     * @default false
     */
    diagnostics?: boolean | null;
    /**
     * Reduce the number of projects loaded automatically by TypeScript.
     *
     * @default false
     */
    disableReferencedProjectLoad?: boolean | null;
    /**
     * Enforces using indexed accessors for keys declared using an indexed type.
     *
     * @default false
     */
    noPropertyAccessFromIndexSignature?: boolean | null;
    /**
     * Emit a UTF-8 Byte Order Mark (BOM) in the beginning of output files.
     *
     * @default false
     */
    emitBOM?: boolean | null;
    /**
     * Only output d.ts files and not JavaScript files.
     *
     * @default false
     */
    emitDeclarationOnly?: boolean | null;
    /**
     * Do not allow runtime constructs that are not part of ECMAScript.
     *
     * @default false
     */
    erasableSyntaxOnly?: boolean | null;
    /**
     * Interpret optional property types as written, rather than adding 'undefined'.
     *
     * @default false
     */
    exactOptionalPropertyTypes?: boolean | null;
    /**
     * Save .tsbuildinfo files to allow for incremental compilation of projects.
     *
     * Default: `false`, unless `composite` is set
     */
    incremental?: boolean | null;
    /**
     * Specify the path to .tsbuildinfo incremental compilation file.
     *
     * @default ".tsbuildinfo"
     */
    tsBuildInfoFile?: string | null;
    ignoreDeprecations?: '5.0' | '6.0' | (string & {}) | null;
    /**
     * Include sourcemap files inside the emitted JavaScript.
     *
     * @default false
     */
    inlineSourceMap?: boolean | null;
    /**
     * Include source code in the sourcemaps inside the emitted JavaScript.
     *
     * @default false
     */
    inlineSources?: boolean | null;
    /**
     * Specify what JSX code is generated.
     */
    jsx?: ('preserve' | 'react-native' | 'react-jsx' | 'react-jsxdev' | 'react' | (string & {})) | null;
    /**
     * Specify the object invoked for 'createElement'. This only applies when targeting 'react' JSX emit.
     *
     * @default "React"
     */
    reactNamespace?: string | null;
    /**
     * Specify the JSX factory function used when targeting React JSX emit, e.g. 'React.createElement' or 'h'.
     *
     * @default "React.createElement"
     */
    jsxFactory?: string | null;
    /**
     * Specify the JSX Fragment reference used for fragments when targeting React JSX emit e.g. 'React.Fragment' or 'Fragment'.
     *
     * @default "React.Fragment"
     */
    jsxFragmentFactory?: string | null;
    /**
     * Specify module specifier used to import the JSX factory functions when using 'jsx: react-jsx*'.
     *
     * @default "react"
     */
    jsxImportSource?: 'react' | 'preact' | 'vue' | (string & {}) | null;
    /**
     * Print all of the files read during the compilation.
     *
     * @default false
     */
    listFiles?: boolean | null;
    /**
     * Specify the location where debugger should locate map files instead of generated locations.
     */
    mapRoot?: string | null;
    /**
     * Specify what module code is generated.
     */
    module?:
      | (
          | 'commonjs'
          | 'amd'
          | 'system'
          | 'umd'
          | 'es6'
          | 'es2015'
          | 'es2020'
          | 'es2022'
          | 'esnext'
          | 'node16'
          | 'node18'
          | 'node20'
          | 'nodenext'
          | 'preserve'
          | 'none'
          | (string & {})
        )
      | null;
    /**
     * Specify how TypeScript looks up a file from a given module specifier.
     *
     * Default: `nodenext` if `module` is `nodenext`; `node16` if `module` is `node16` or `node18`; otherwise, `bundler`.
     */
    moduleResolution?: ('node16' | 'nodenext' | 'bundler' | 'classic' | 'node' | 'node10' | (string & {})) | null;
    /**
     * List of file name suffixes to search when resolving a module.
     */
    moduleSuffixes?: string[] | null;
    /**
     * Set the newline character for emitting files.
     *
     * @default "lf"
     */
    newLine?: ('crlf' | 'lf' | (string & {})) | null;
    /**
     * Disable emitting files from a compilation.
     *
     * @default false
     */
    noEmit?: boolean | null;
    /**
     * Disable generating custom helper functions like '__extends' in compiled output.
     *
     * @default false
     */
    noEmitHelpers?: boolean | null;
    /**
     * Disable emitting files if any type checking errors are reported.
     *
     * @default false
     */
    noEmitOnError?: boolean | null;
    /**
     * Enable error reporting for expressions and declarations with an implied 'any' type.
     *
     * Default: `true`, unless `strict` is `false`
     */
    noImplicitAny?: boolean | null;
    /**
     * Enable error reporting when 'this' is given the type 'any'.
     *
     * Default: `true`, unless `strict` is `false`
     */
    noImplicitThis?: boolean | null;
    /**
     * Enable error reporting when local variables aren't read.
     *
     * @default false
     */
    noUnusedLocals?: boolean | null;
    /**
     * Raise an error when a function parameter isn't read.
     *
     * @default false
     */
    noUnusedParameters?: boolean | null;
    /**
     * Disable including any library files, including the default lib.d.ts.
     *
     * @default false
     */
    noLib?: boolean | null;
    /**
     * Disallow 'import's, 'require's or '<reference>'s from expanding the number of files TypeScript should add to a project.
     *
     * @default false
     */
    noResolve?: boolean | null;
    /**
     * Disable strict checking of generic signatures in function types.
     * @deprecated
     */
    noStrictGenericChecks?: boolean | null;
    /**
     * The legacy predecessor of outFile, which combined emitted JavaScript into a single file.
     * @deprecated
     */
    out?: string | null;
    /**
     * Skip type checking .d.ts files that are included with TypeScript.
     *
     * @default false
     */
    skipDefaultLibCheck?: boolean | null;
    /**
     * Skip type checking all .d.ts files.
     *
     * @default false
     */
    skipLibCheck?: boolean | null;
    /**
     * Specify a file that bundles all outputs into one JavaScript file. If 'declaration' is true, also designates a file that bundles all .d.ts output.
     * @deprecated
     */
    outFile?: string | null;
    /**
     * Specify an output folder for all emitted files.
     */
    outDir?: string | null;
    /**
     * Disable erasing 'const enum' declarations in generated code.
     *
     * @default false
     */
    preserveConstEnums?: boolean | null;
    /**
     * Disable resolving symlinks to their realpath. This correlates to the same flag in node.
     *
     * @default false
     */
    preserveSymlinks?: boolean | null;
    /**
     * Preserve unused imported values in JavaScript output. Superseded by verbatimModuleSyntax.
     * @deprecated
     */
    preserveValueImports?: boolean | null;
    /**
     * Disable wiping the console in watch mode.
     *
     * @default false
     */
    preserveWatchOutput?: boolean | null;
    /**
     * Enable color and formatting in TypeScript's output to make compiler errors easier to read.
     *
     * @default true
     */
    pretty?: boolean | null;
    /**
     * Disable emitting comments.
     *
     * @default false
     */
    removeComments?: boolean | null;
    /**
     * Rewrite '.ts', '.tsx', '.mts', and '.cts' file extensions in relative import paths to their JavaScript equivalent in output files.
     *
     * @default false
     */
    rewriteRelativeImportExtensions?: boolean | null;
    /**
     * Specify the root folder within your source files.
     *
     * Default: Computed from the list of input files
     */
    rootDir?: string | null;
    /**
     * Ensure that each file can be safely transpiled without relying on other imports.
     *
     * @default false
     */
    isolatedModules?: boolean | null;
    /**
     * Create source map files for emitted JavaScript files.
     *
     * @default false
     */
    sourceMap?: boolean | null;
    /**
     * Specify the root path for debuggers to find the reference source code.
     */
    sourceRoot?: string | null;
    /**
     * Disable excess property errors when creating object literals.
     * @deprecated
     */
    suppressExcessPropertyErrors?: boolean | null;
    /**
     * Suppress noImplicitAny errors when indexing objects that lack index signatures.
     * @deprecated
     */
    suppressImplicitAnyIndexErrors?: boolean | null;
    /**
     * Disable emitting declarations that have '@internal' in their JSDoc comments.
     *
     * @default false
     */
    stripInternal?: boolean | null;
    /**
     * Set the JavaScript language version for emitted JavaScript and include compatible library declarations.
     *
     * @default "es2026"
     */
    target?:
      | (
          | 'es5'
          | 'es6'
          | 'es2015'
          | 'es2016'
          | 'es2017'
          | 'es2018'
          | 'es2019'
          | 'es2020'
          | 'es2021'
          | 'es2022'
          | 'es2023'
          | 'es2024'
          | 'es2025'
          | 'es2026'
          | 'esnext'
          | 'es3'
          | (string & {})
        )
      | null;
    /**
     * Default catch clause variables as 'unknown' instead of 'any'.
     *
     * Default: `true`, unless `strict` is `false`
     */
    useUnknownInCatchVariables?: boolean | null;
    /**
     * Watch input files.
     */
    watch?: boolean | null;
    /**
     * Specify the polling strategy to use when the system runs out of or doesn't support native file watchers. Requires TypeScript version 3.8 or later.
     */
    fallbackPolling?:
      | 'fixedPollingInterval'
      | 'priorityPollingInterval'
      | 'dynamicPriorityPolling'
      | 'fixedInterval'
      | 'priorityInterval'
      | 'dynamicPriority'
      | 'fixedChunkSize';
    /**
     * Specify the strategy for watching directories under systems that lack recursive file-watching functionality. Requires TypeScript version 3.8 or later.
     *
     * @default "useFsEvents"
     */
    watchDirectory?: 'useFsEvents' | 'fixedPollingInterval' | 'dynamicPriorityPolling' | 'fixedChunkSizePolling';
    /**
     * Specify the strategy for watching individual files. Requires TypeScript version 3.8 or later.
     *
     * @default "useFsEvents"
     */
    watchFile?:
      | 'fixedPollingInterval'
      | 'priorityPollingInterval'
      | 'dynamicPriorityPolling'
      | 'useFsEvents'
      | 'useFsEventsOnParentDirectory'
      | 'fixedChunkSizePolling';
    /**
     * Enable experimental support for legacy experimental decorators.
     *
     * @default false
     */
    experimentalDecorators?: boolean | null;
    /**
     * Emit design-type metadata for decorated declarations in source files.
     *
     * @default false
     */
    emitDecoratorMetadata?: boolean | null;
    /**
     * Disable error reporting for unused labels.
     */
    allowUnusedLabels?: boolean | null;
    /**
     * Enable error reporting for codepaths that do not explicitly return in a function.
     *
     * @default false
     */
    noImplicitReturns?: boolean | null;
    /**
     * Add 'undefined' to a type when accessed using an index.
     *
     * @default false
     */
    noUncheckedIndexedAccess?: boolean | null;
    /**
     * Enable error reporting for fallthrough cases in switch statements.
     *
     * @default false
     */
    noFallthroughCasesInSwitch?: boolean | null;
    /**
     * Ensure overriding members in derived classes are marked with an override modifier.
     *
     * @default false
     */
    noImplicitOverride?: boolean | null;
    /**
     * Disable error reporting for unreachable code.
     */
    allowUnreachableCode?: boolean | null;
    /**
     * Ensure that casing is correct in imports.
     *
     * @default true
     */
    forceConsistentCasingInFileNames?: boolean | null;
    /**
     * Emit a v8 CPU profile of the compiler run for debugging.
     *
     * @default "profile.cpuprofile"
     */
    generateCpuProfile?: string | null;
    /**
     * Specify the base directory to resolve non-relative module names.
     * @deprecated
     */
    baseUrl?: string | null;
    /**
     * Specify a set of entries that re-map imports to additional lookup locations.
     */
    paths?: {
      [k: string]: [string, ...string[]] | undefined;
    } | null;
    /**
     * Specify a list of language service plugins to include.
     */
    plugins?:
      | {
          name?: string;
          [k: string]: unknown | undefined;
        }[]
      | null;
    /**
     * Allow multiple folders to be treated as one when resolving modules.
     *
     * Default: Computed from the list of input files
     */
    rootDirs?: string[] | null;
    /**
     * Specify multiple folders that act like './node_modules/@types'.
     */
    typeRoots?: string[] | null;
    /**
     * Specify type package names to be included without being referenced in a source file.
     */
    types?: string[] | null;
    /**
     * Log paths used during the 'moduleResolution' process.
     *
     * @default false
     */
    traceResolution?: boolean | null;
    /**
     * Allow JavaScript files to be a part of your program. Use the 'checkJs' option to get errors from these files.
     *
     * Default: `false`, unless `checkJs` is set
     */
    allowJs?: boolean | null;
    /**
     * Disable truncating types in error messages.
     *
     * @default false
     */
    noErrorTruncation?: boolean | null;
    /**
     * Allow 'import x from y' when a module doesn't have a default export.
     * @deprecated
     * @default true
     */
    allowSyntheticDefaultImports?: boolean | null;
    /**
     * Disable adding 'use strict' directives to emitted JavaScript.
     * @deprecated
     */
    noImplicitUseStrict?: boolean | null;
    /**
     * Print the names of emitted files after a compilation.
     *
     * @default false
     */
    listEmittedFiles?: boolean | null;
    /**
     * Remove the 20mb cap on total source code size for JavaScript files in the TypeScript language server.
     *
     * @default false
     */
    disableSizeLimit?: boolean | null;
    /**
     * Specify a set of bundled library declaration files that describe the target runtime environment.
     */
    lib?:
      | (
          | 'es5'
          | 'es6'
          | 'es2015'
          | 'es7'
          | 'es2016'
          | 'es2017'
          | 'es2018'
          | 'es2019'
          | 'es2020'
          | 'es2021'
          | 'es2022'
          | 'es2023'
          | 'es2024'
          | 'es2025'
          | 'es2026'
          | 'esnext'
          | 'dom'
          | 'dom.iterable'
          | 'dom.asynciterable'
          | 'webworker'
          | 'webworker.importscripts'
          | 'webworker.iterable'
          | 'webworker.asynciterable'
          | 'scripthost'
          | 'es2015.core'
          | 'es2015.collection'
          | 'es2015.generator'
          | 'es2015.iterable'
          | 'es2015.promise'
          | 'es2015.proxy'
          | 'es2015.reflect'
          | 'es2015.symbol'
          | 'es2015.symbol.wellknown'
          | 'es2016.array.include'
          | 'es2016.intl'
          | 'es2017.arraybuffer'
          | 'es2017.date'
          | 'es2017.object'
          | 'es2017.sharedmemory'
          | 'es2017.string'
          | 'es2017.intl'
          | 'es2017.typedarrays'
          | 'es2018.asyncgenerator'
          | 'es2018.asynciterable'
          | 'es2018.intl'
          | 'es2018.promise'
          | 'es2018.regexp'
          | 'es2019.array'
          | 'es2019.object'
          | 'es2019.string'
          | 'es2019.symbol'
          | 'es2019.intl'
          | 'es2020.bigint'
          | 'es2020.date'
          | 'es2020.promise'
          | 'es2020.sharedmemory'
          | 'es2020.string'
          | 'es2020.symbol.wellknown'
          | 'es2020.intl'
          | 'es2020.number'
          | 'es2021.promise'
          | 'es2021.string'
          | 'es2021.weakref'
          | 'es2021.intl'
          | 'es2022.array'
          | 'es2022.error'
          | 'es2022.intl'
          | 'es2022.object'
          | 'es2022.string'
          | 'es2022.regexp'
          | 'es2023.array'
          | 'es2023.collection'
          | 'es2023.intl'
          | 'es2024.arraybuffer'
          | 'es2024.collection'
          | 'es2024.object'
          | 'es2024.promise'
          | 'es2024.regexp'
          | 'es2024.sharedmemory'
          | 'es2024.string'
          | 'es2025.collection'
          | 'es2025.float16'
          | 'es2025.intl'
          | 'es2025.iterator'
          | 'es2025.promise'
          | 'es2025.regexp'
          | 'es2026.array'
          | 'es2026.collection'
          | 'es2026.error'
          | 'es2026.iterator'
          | 'es2026.json'
          | 'es2026.math'
          | 'es2026.typedarrays'
          | 'esnext.asynciterable'
          | 'esnext.symbol'
          | 'esnext.bigint'
          | 'esnext.weakref'
          | 'esnext.object'
          | 'esnext.regexp'
          | 'esnext.string'
          | 'esnext.float16'
          | 'esnext.array'
          | 'esnext.collection'
          | 'esnext.error'
          | 'esnext.typedarrays'
          | 'esnext.iterator'
          | 'esnext.promise'
          | 'esnext.date'
          | 'esnext.decorators'
          | 'esnext.disposable'
          | 'esnext.intl'
          | 'esnext.modulesource'
          | 'esnext.sharedmemory'
          | 'esnext.temporal'
          | 'decorators'
          | 'decorators.legacy'
          | 'es2022.sharedmemory'
          | (string & {})
        )[]
      | null;
    /**
     * Enable lib replacement.
     *
     * @default false
     */
    libReplacement?: boolean | null;
    /**
     * Control what method is used to detect module-format JS files.
     *
     * Default: "auto": Treat files with imports, exports, import.meta, jsx (with jsx: react-jsx), or esm format (with module: node16+) as modules.
     */
    moduleDetection?: ('auto' | 'legacy' | 'force' | (string & {})) | null;
    /**
     * When type checking, take into account 'null' and 'undefined'.
     *
     * Default: `true`, unless `strict` is `false`
     */
    strictNullChecks?: boolean | null;
    /**
     * Specify the maximum folder depth used for checking JavaScript files from 'node_modules'. Only applicable with 'allowJs'.
     *
     * @default 0
     */
    maxNodeModuleJsDepth?: number | null;
    /**
     * Allow importing helper functions from tslib once per project, instead of including them per-file.
     *
     * @default false
     */
    importHelpers?: boolean | null;
    /**
     * Control emit and checking for imports used only as types. Superseded by verbatimModuleSyntax.
     * @deprecated
     */
    importsNotUsedAsValues?: ('remove' | 'preserve' | 'error' | (string & {})) | null;
    /**
     * Ensure 'use strict' is always emitted.
     * @deprecated
     * @default true
     */
    alwaysStrict?: boolean | null;
    /**
     * Enable all strict type-checking options.
     *
     * @default true
     */
    strict?: boolean | null;
    /**
     * Check that the arguments for 'bind', 'call', and 'apply' methods match the original function.
     *
     * Default: `true`, unless `strict` is `false`
     */
    strictBindCallApply?: boolean | null;
    /**
     * Emit more compliant, but verbose and less performant JavaScript for iteration.
     * @deprecated
     * @default false
     */
    downlevelIteration?: boolean | null;
    /**
     * Enable error reporting in type-checked JavaScript files.
     *
     * @default false
     */
    checkJs?: boolean | null;
    /**
     * When assigning functions, check to ensure parameters and the return values are subtype-compatible.
     *
     * Default: `true`, unless `strict` is `false`
     */
    strictFunctionTypes?: boolean | null;
    /**
     * Check for class properties that are declared but not set in the constructor.
     *
     * Default: `true`, unless `strict` is `false`
     */
    strictPropertyInitialization?: boolean | null;
    /**
     * Emit additional JavaScript to ease support for importing CommonJS modules. This enables 'allowSyntheticDefaultImports' for type compatibility.
     * @deprecated
     * @default true
     */
    esModuleInterop?: boolean | null;
    /**
     * Allow accessing UMD globals from modules.
     *
     * @default false
     */
    allowUmdGlobalAccess?: boolean | null;
    /**
     * Make keyof return only strings instead of strings, numbers, or symbols.
     * @deprecated
     */
    keyofStringsOnly?: boolean | null;
    /**
     * Emit ECMAScript-standard-compliant class fields.
     *
     * Default: `true` for ES2022 and above, including ESNext.
     */
    useDefineForClassFields?: boolean | null;
    /**
     * Create sourcemaps for d.ts files.
     *
     * @default false
     */
    declarationMap?: boolean | null;
    /**
     * Enable importing .json files.
     *
     * @default false
     */
    resolveJsonModule?: boolean | null;
    /**
     * Use the package.json 'exports' field when resolving package imports.
     *
     * Default: `true` when 'moduleResolution' is 'node16', 'nodenext', or 'bundler'; otherwise `false`.
     */
    resolvePackageJsonExports?: boolean | null;
    /**
     * Use the package.json 'imports' field when resolving imports.
     *
     * Default: `true` when 'moduleResolution' is 'node16', 'nodenext', or 'bundler'; otherwise `false`.
     */
    resolvePackageJsonImports?: boolean | null;
    /**
     * Have recompiles in projects that use 'incremental' and 'watch' mode assume that changes within a file will only affect files directly depending on it.
     *
     * @default false
     */
    assumeChangesOnlyAffectDirectDependencies?: boolean | null;
    /**
     * Output more detailed compiler performance information after building.
     *
     * @default false
     */
    extendedDiagnostics?: boolean | null;
    /**
     * Print files read during the compilation including why it was included.
     *
     * @default false
     */
    explainFiles?: boolean | null;
    /**
     * Generates an event trace and a list of types.
     */
    generateTrace?: string | null;
    /**
     * Print names of files that are part of the compilation and then stop processing.
     */
    listFilesOnly?: boolean | null;
    /**
     * Disable preferring source files instead of declaration files when referencing composite projects.
     *
     * @default false
     */
    disableSourceOfProjectReferenceRedirect?: boolean | null;
    /**
     * Opt a project out of multi-project reference checking when editing.
     *
     * @default false
     */
    disableSolutionSearching?: boolean | null;
    /**
     * Do not transform or elide any imports or exports not marked as type-only, ensuring they are written in the output file's format based on the 'module' setting.
     *
     * @default false
     */
    verbatimModuleSyntax?: boolean | null;
    /**
     * Disable full type checking (only critical parse and emit errors will be reported).
     *
     * @default false
     */
    noCheck?: boolean | null;
    /**
     * Require sufficient annotation on exports so other tools can trivially generate declaration files.
     *
     * @default false
     */
    isolatedDeclarations?: boolean | null;
    /**
     * Check side effect imports.
     *
     * @default true
     */
    noUncheckedSideEffectImports?: boolean | null;
    /**
     * Built-in iterators are instantiated with a 'TReturn' type of 'undefined' instead of 'any'.
     *
     * Default: `true`, unless `strict` is `false`
     */
    strictBuiltinIteratorReturn?: boolean | null;
    /**
     * Ensure types are ordered stably and deterministically across compilations.
     *
     * @default true
     */
    stableTypeOrdering?: boolean | null;
    /**
     * Deduplicate packages with the same name and version.
     *
     * @default true
     */
    deduplicatePackages?: boolean | null;
    /**
     * UNDOCUMENTED. Set the number of checkers per project. Defaults to 4, unless `singleThreaded` is set. Requires TypeScript 7 or later.
     */
    checkers?: number | null;
    /**
     * UNDOCUMENTED. Run in single threaded mode. Requires TypeScript 7 or later.
     *
     * @default false
     */
    singleThreaded?: boolean | null;
    /**
     * Disable runtime rewriting of file extensions in non-literal 'import()' and 'require()' calls when 'rewriteRelativeImportExtensions' is enabled.
     *
     * @default false
     */
    disableDynamicImportExtensionRewriting?: boolean | null;
    [k: string]: unknown | undefined;
  } | null;
  [k: string]: unknown | undefined;
}
export interface RoutesConfig {
  /**
   * Authentication Module for express, hapi, koa and fastify
   */
  authenticationModule?: string;
  /**
   * Base API path; e.g. the '/v1' in https://myapi.com/v1
   */
  basePath?: string;
  /**
   * IOC module; e.g. './inversify/ioc' where IOC container named `iocContainer` is defined (https://github.com/inversify/InversifyJS)
   */
  iocModule?: string;
  /**
   * Middleware provider. 'fastify' needs tsoa 7.
   */
  middleware?: 'express' | 'fastify' | 'hapi' | 'koa';
  /**
   * Override the Middleware template
   */
  middlewareTemplate?: string;
  /**
   * Routes directory; generated routes.ts (which contains the generated code wiring up routes using middleware of choice) will be dropped here
   */
  routesDir?: string;
  /**
   * Routes filename; the filename of the generated route file ('routes.ts' by default)
   */
  routesFileName?: string;
  [k: string]: unknown | undefined;
}
export interface SpecConfig {
  /**
   * Base API path; e.g. the 'v1' in https://myapi.com/v1
   */
  basePath?: string;
  /**
   * Contact Information
   */
  contact?: {
    /**
     * The email address of the contact person/organization.
     *
     * @default "npm package author email"
     */
    email?: string;
    /**
     * The identifying name of the contact person/organization.
     *
     * @default "npm package author"
     */
    name?: string;
    /**
     * API Info url
     * The URL pointing to the contact information.
     *
     * @default "npm package author url"
     */
    url?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * API description; defaults to npm package description
   */
  description?: string;
  /**
   * API host, expressTemplate.g. localhost:3000 or myapi.com
   */
  host?: string;
  /**
   * API license; defaults to npm package license
   */
  license?: string;
  /**
   * API name; defaults to npm package name
   */
  name?: string;
  /**
   * Generated SwaggerConfig.json will output here
   */
  outputDirectory?: string;
  schemes?: ('http' | 'https' | 'ws' | 'wss')[];
  /**
   * Security Definitions Object
   * A declaration of the security schemes available to be used in the
   * specification. This does not enforce the security schemes on the operations
   * and only serves to provide the relevant details for each scheme.
   */
  securityDefinitions?: {
    [k: string]:
      | SwaggerBearerSecurity3
      | SwaggerBasicSecurity3
      | SwaggerBasicSecurity
      | SwaggerApiKeySecurity
      | SwaggerOpenIDSecurity
      | SwaggerOAuth2Security3
      | SwaggerOAuth2ImplicitSecurity
      | SwaggerOAuth2PasswordSecurity
      | SwaggerOAuth2ApplicationSecurity
      | SwaggerOAuth2AccessCodeSecurity
      | undefined;
  };
  /**
   * Extend generated swagger spec with this object
   * Note that generated properties will always take precedence over what get specified here
   */
  spec?: unknown;
  /**
   * Alter how the spec is merged to generated swagger spec.
   * Possible values:
   *   - 'immediate' is overriding top level elements only thus you can not append a new path or alter an existing value without erasing same level elements.
   *   - 'recursive' proceed to a deep merge and will concat every branches or override or create new values if needed. @see https://www.npmjs.com/package/merge
   *   - 'deepmerge' uses `deepmerge` to merge, which will concat object branches and concat arrays as well @see https://www.npmjs.com/package/deepmerge
   * The default is set to immediate so it is not breaking previous versions.
   *
   * @default "immediate"
   */
  specMerging?: 'deepmerge' | 'immediate' | 'recursive';
  /**
   * Major OpenAPI version to generate; defaults to version 3.1 when not specified (version 2 before tsoa 7)
   * Possible values:
   *   - 2: generates OpenAPI version 2.
   *   - 3: generates OpenAPI version 3.
   *   - 3.1: generates OpenAPI version 3.1 (needs tsoa 7).
   */
  specVersion?: 2 | 3 | 3.1;
  /**
   * Swagger Tags Information for your API
   */
  tags?: SwaggerTag[];
  /**
   * API version number; defaults to npm package version
   */
  version?: string;
  yaml?: boolean;
  [k: string]: unknown | undefined;
}
export interface SwaggerBearerSecurity3 {
  bearerFormat?: string;
  description?: string;
  scheme?: 'bearer';
  type?: 'http';
  [k: string]: unknown | undefined;
}
export interface SwaggerBasicSecurity3 {
  description?: string;
  scheme?: 'basic';
  type?: 'http';
  [k: string]: unknown | undefined;
}
export interface SwaggerBasicSecurity {
  description?: string;
  type?: 'basic';
  [k: string]: unknown | undefined;
}
export interface SwaggerApiKeySecurity {
  description?: string;
  in?: 'cookie' | 'header' | 'query';
  name?: string;
  type?: 'apiKey';
  [k: string]: unknown | undefined;
}
export interface SwaggerOpenIDSecurity {
  description?: string;
  openIdConnectUrl?: string;
  type?: 'openIdConnect';
  [k: string]: unknown | undefined;
}
export interface SwaggerOAuth2Security3 {
  description?: string;
  flows?: SwaggerOAuthFlow;
  type?: 'oauth2';
  [k: string]: unknown | undefined;
}
export interface SwaggerOAuthFlow {
  authorizationCode?: SwaggerOAuth2SecurityFlow3;
  clientCredentials?: SwaggerOAuth2SecurityFlow3;
  implicit?: SwaggerOAuth2SecurityFlow3;
  password?: SwaggerOAuth2SecurityFlow3;
  [k: string]: unknown | undefined;
}
export interface SwaggerOAuth2SecurityFlow3 {
  authorizationUrl?: string;
  description?: string;
  scopes?: SwaggerOAuthScope;
  tokenUrl?: string;
  [k: string]: unknown | undefined;
}
export interface SwaggerOAuthScope {
  [k: string]: string | undefined;
}
export interface SwaggerOAuth2ImplicitSecurity {
  authorizationUrl?: string;
  description?: string;
  flow?: 'implicit';
  scopes?: SwaggerOAuthScope;
  type?: 'oauth2';
  [k: string]: unknown | undefined;
}
export interface SwaggerOAuth2PasswordSecurity {
  description?: string;
  flow?: 'password';
  scopes?: SwaggerOAuthScope;
  tokenUrl?: string;
  type?: 'oauth2';
  [k: string]: unknown | undefined;
}
export interface SwaggerOAuth2ApplicationSecurity {
  description?: string;
  flow?: 'application';
  scopes?: SwaggerOAuthScope;
  tokenUrl?: string;
  type?: 'oauth2';
  [k: string]: unknown | undefined;
}
export interface SwaggerOAuth2AccessCodeSecurity {
  authorizationUrl?: string;
  description?: string;
  flow?: 'accessCode';
  scopes?: SwaggerOAuthScope;
  tokenUrl?: string;
  type?: 'oauth2';
  [k: string]: unknown | undefined;
}
export interface SwaggerTag {
  description?: string;
  externalDocs?: SwaggerExternalDocs;
  name?: string;
  [k: string]: unknown | undefined;
}
export interface SwaggerExternalDocs {
  description?: string;
  url?: string;
  [k: string]: unknown | undefined;
}
