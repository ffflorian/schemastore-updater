/* eslint-disable */

/**
 * Extends the standard tsconfig schema with the tsbuild property.
 */
export type TsbuildTsconfigSchemaExtension = JavaScriptConfiguration & {
  tsbuild?: Options;
  [k: string]: unknown | undefined;
};
export type JavaScriptConfiguration = CompilerOptionsDefinition &
  CompileOnSaveDefinition &
  TypeAcquisitionDefinition &
  ExtendsDefinition &
  WatchOptionsDefinition &
  BuildOptionsDefinition &
  ContentMappersDefinition &
  FilesDefinition &
  ExcludeDefinition &
  IncludeDefinition &
  ReferencesDefinition & {
    /**
     * The JSON schema used to validate this configuration.
     */
    $schema?: string;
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
     * Do not allow runtime constructs that are not part of ECMAScript.
     *
     * @default false
     */
    erasableSyntaxOnly?: boolean | null;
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
     * @default true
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
     * @default true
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
     * @default true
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
     * When type checking, take into account 'null' and 'undefined'.
     *
     * Default: `true`, unless `strict` is `false`
     */
    strictNullChecks?: boolean | null;
    /**
     * Specify the maximum folder depth used for checking JavaScript files from 'node_modules'. Only applicable with 'allowJs'.
     *
     * @default 2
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
     * Control what method is used to detect module-format JS files.
     *
     * Default: "auto": Treat files with imports, exports, import.meta, jsx (with jsx: react-jsx), or esm format (with module: node16+) as modules.
     */
    moduleDetection?: ('auto' | 'legacy' | 'force' | (string & {})) | null;
    /**
     * Disable runtime rewriting of file extensions in non-literal 'import()' and 'require()' calls when 'rewriteRelativeImportExtensions' is enabled.
     *
     * @default false
     */
    disableDynamicImportExtensionRewriting?: boolean | null;
    /**
     * Generates an event trace and a list of types.
     */
    generateTrace?: string | null;
    /**
     * Print files read during the compilation including why it was included.
     *
     * @default false
     */
    explainFiles?: boolean | null;
    [k: string]: unknown | undefined;
  } | null;
  [k: string]: unknown | undefined;
}
export interface CompileOnSaveDefinition {
  /**
   * Compile this project when a file is saved in a supporting editor.
   *
   * @default false
   */
  compileOnSave?: boolean | null;
  [k: string]: unknown | undefined;
}
export interface TypeAcquisitionDefinition {
  /**
   * Options for automatic type acquisition in JavaScript projects.
   */
  typeAcquisition?: {
    /**
     * Enable automatic type acquisition for JavaScript projects.
     *
     * @default true
     */
    enable?: boolean | null;
    /**
     * Packages to include in automatic type acquisition.
     */
    include?: string[] | null;
    /**
     * Packages to exclude from automatic type acquisition.
     */
    exclude?: string[] | null;
    /**
     * Disable inferring type acquisition packages from file names.
     *
     * @default false
     */
    disableFilenameBasedTypeAcquisition?: boolean | null;
    [k: string]: unknown | undefined;
  } | null;
  [k: string]: unknown | undefined;
}
export interface ExtendsDefinition {
  /**
   * Configuration file or files to inherit from. Later entries take precedence. Relative paths are resolved relative to the configuration file in which they occur.
   */
  extends?: string | string[];
  [k: string]: unknown | undefined;
}
export interface WatchOptionsDefinition {
  /**
   * Settings for the watch mode in TypeScript.
   */
  watchOptions?: {
    /**
     * ~
     */
    force?: string | null;
    /**
     * Specify how the TypeScript watch mode works.
     */
    watchFile?: string | null;
    /**
     * Specify how directories are watched on systems that lack recursive file-watching functionality.
     */
    watchDirectory?: string | null;
    /**
     * Specify what approach the watcher should use if the system runs out of native file watchers.
     */
    fallbackPolling?: string | null;
    /**
     * Synchronously call callbacks and update the state of directory watchers on platforms that don`t support recursive watching natively.
     */
    synchronousWatchDirectory?: boolean | null;
    /**
     * Remove a list of files from the watch mode's processing.
     */
    excludeFiles?: string[] | null;
    /**
     * Remove a list of directories from the watch process.
     */
    excludeDirectories?: string[] | null;
    [k: string]: unknown | undefined;
  } | null;
  [k: string]: unknown | undefined;
}
export interface BuildOptionsDefinition {
  buildOptions?: {
    /**
     * ~
     *
     * @default false
     */
    dry?: boolean | null;
    /**
     * Build all projects, including those that appear to be up to date
     *
     * @default false
     */
    force?: boolean | null;
    /**
     * Enable verbose logging
     *
     * @default false
     */
    verbose?: boolean | null;
    /**
     * Save .tsbuildinfo files to allow for incremental compilation of projects.
     *
     * @default false
     */
    incremental?: boolean | null;
    /**
     * Have recompiles in projects that use `incremental` and `watch` mode assume that changes within a file will only affect files directly depending on it.
     *
     * @default false
     */
    assumeChangesOnlyAffectDirectDependencies?: boolean | null;
    /**
     * Log paths used during the `moduleResolution` process.
     *
     * @default false
     */
    traceResolution?: boolean | null;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface ContentMappersDefinition {
  /**
   * External content mapper packages and the file extensions they handle. Execution must be enabled separately with --runExternalCode.
   */
  contentMappers?:
    | {
        package: string;
        /**
         * File extensions handled by this mapper. Defaults to the value of 'typescript.contentMapper.extensions' in the package manifest.
         */
        extensions?: string[];
        /**
         * Patterns relative to this config file that narrow which files the mapper handles.
         */
        include?: string[];
        /**
         * Maps source file extensions to output extensions for declaration filenames and rewritten imports.
         */
        outputExtensions?: {
          [k: string]: string | undefined;
        } | null;
        options?: {
          [k: string]: unknown | undefined;
        };
      }[]
    | null;
  [k: string]: unknown | undefined;
}
export interface FilesDefinition {
  /**
   * Files to include in the project, in addition to files matched by include.
   */
  files?: string[] | null;
  [k: string]: unknown | undefined;
}
export interface ExcludeDefinition {
  /**
   * File names or glob patterns excluded from include. Does not exclude files brought in by imports, references, types, or files.
   */
  exclude?: string[] | null;
  [k: string]: unknown | undefined;
}
export interface IncludeDefinition {
  /**
   * File names or glob patterns to include. Defaults to all supported files when neither files nor include is specified.
   */
  include?: string[] | null;
  [k: string]: unknown | undefined;
}
export interface ReferencesDefinition {
  /**
   * Referenced projects. Each path identifies a configuration file or a directory containing one.
   */
  references?:
    | {
        path: string;
        circular?: boolean;
        [k: string]: unknown | undefined;
      }[]
    | null;
  [k: string]: unknown | undefined;
}
export interface Options {
  entryPoints?:
    | string[]
    | {
        [k: string]: string | undefined;
      };
  /**
   * Target platform. Auto-detected from tsconfig lib (DOM = browser, no DOM = node). Override if needed.
   */
  platform?: 'node' | 'browser' | 'neutral';
  /**
   * Whether to bundle source files together. When false, each file is output separately.
   *
   * @default true
   */
  bundle?: boolean;
  /**
   * Remove all files from the output directory before building. Defaults to true.
   *
   * @default true
   */
  clean?: boolean;
  /**
   * Layout for the build report. Defaults to 'summary'. The --outputStyle CLI flag overrides this setting.
   *
   * @default "summary"
   */
  outputStyle?: /**
   * Show a compact dashboard with phase timings.
   */
  (
    | 'dashboard'
    /**
     * Show the build phases in a numbered list.
     */
    | 'pipeline'
    /**
     * List generated files before the build timings.
     */
    | 'artifacts'
    /**
     * Show a brief summary and list generated files.
     */
    | 'summary'
    /**
     * Show detailed build phases and a nested list of generated files.
     */
    | 'detailed'
  ) &
    string;
  /**
   * Default behavior for node_modules dependencies. 'bundle' includes them in output, 'external' keeps them as imports. When omitted, tsbuild auto-selects based on platform and noExternal.
   */
  packages?: 'bundle' | 'external';
  /**
   * Specific dependencies to externalize (don't bundle). In tsconfig.json this must be strings (RegExp patterns are only supported via the programmatic API).
   */
  external?: string[];
  /**
   * Specific dependencies to bundle (overrides packages setting). In tsconfig.json this must be strings (RegExp patterns are only supported via the programmatic API).
   */
  noExternal?: string[];
  dts?: {
    /**
     * Names of the project's entryPoints to be used to generate the DTS files
     */
    entryPoints?: string[];
    /**
     * Bundle external types from node_modules into declaration files. When false, external imports remain as import statements. Defaults to false for 'node' platform, true for 'browser' and 'neutral' platforms.
     */
    resolve?: boolean;
  };
  /**
   * Environment variables to define (accessible via import.meta.env)
   */
  env?: {
    [k: string]: string | undefined;
  };
  /**
   * DEPRECATED. Retained for tsbuild versions before 4. Remove this setting and use the --minify CLI flag in tsbuild 4 or later.
   * https://github.com/D1g1talEntr0py/tsbuild/tree/v4.0.3#cli-commands
   */
  minify?: boolean;
  /**
   * Generate source maps. Options: true/false, 'inline', 'external', or 'both'. Overrides tsconfig.json compilerOptions.sourceMap.
   */
  sourceMap?: boolean | 'inline' | 'external' | 'both';
  /**
   * Enable code splitting for better caching and parallel loading
   */
  splitting?: boolean;
  /**
   * Insert content at the beginning of generated files (e.g., shebang for CLI tools)
   */
  banner?: {
    /**
     * Banner text for JavaScript files
     */
    js?: string;
    /**
     * Banner text for CSS files
     */
    css?: string;
  };
  /**
   * Insert content at the end of generated files (e.g., copyright notices)
   */
  footer?: {
    /**
     * Footer text for JavaScript files
     */
    js?: string;
    /**
     * Footer text for CSS files
     */
    css?: string;
  };
  plugins?: (
    | string
    | [
        string,
        {
          [k: string]: unknown | undefined;
        }
      ]
  )[];
  iife?:
    | boolean
    | {
        /**
         * Global variable name for the IIFE bundle (e.g., 'MyLib' becomes globalThis.MyLib)
         */
        globalName?: string;
      };
}
