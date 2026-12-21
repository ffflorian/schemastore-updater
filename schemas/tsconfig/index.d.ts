/* eslint-disable */

export type TypeScriptConfiguration = CompilerOptionsDefinition &
  CompileOnSaveDefinition &
  TypeAcquisitionDefinition &
  ExtendsDefinition &
  WatchOptionsDefinition &
  BuildOptionsDefinition &
  ContentMappersDefinition &
  TsNodeDefinition &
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
     */
    allowArbitraryExtensions?: boolean | null;
    /**
     * Allow imports to include TypeScript file extensions. Requires '--moduleResolution bundler' and either '--noEmit' or '--emitDeclarationOnly' to be set.
     */
    allowImportingTsExtensions?: boolean | null;
    /**
     * @deprecated
     * The text encoding used to read source files in early TypeScript versions.
     */
    charset?: string | null;
    /**
     * Enable constraints that allow a TypeScript project to be used with project references.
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
     */
    diagnostics?: boolean | null;
    /**
     * Reduce the number of projects loaded automatically by TypeScript.
     */
    disableReferencedProjectLoad?: boolean | null;
    /**
     * Enforces using indexed accessors for keys declared using an indexed type.
     */
    noPropertyAccessFromIndexSignature?: boolean | null;
    /**
     * Emit a UTF-8 Byte Order Mark (BOM) in the beginning of output files.
     */
    emitBOM?: boolean | null;
    /**
     * Only output d.ts files and not JavaScript files.
     */
    emitDeclarationOnly?: boolean | null;
    /**
     * Do not allow runtime constructs that are not part of ECMAScript.
     */
    erasableSyntaxOnly?: boolean | null;
    /**
     * Interpret optional property types as written, rather than adding 'undefined'.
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
     */
    tsBuildInfoFile?: string | null;
    ignoreDeprecations?: ('5.0' | '6.0') | string | null;
    /**
     * Include sourcemap files inside the emitted JavaScript.
     */
    inlineSourceMap?: boolean | null;
    /**
     * Include source code in the sourcemaps inside the emitted JavaScript.
     */
    inlineSources?: boolean | null;
    /**
     * Specify what JSX code is generated.
     */
    jsx?:
      | ((
          | ('preserve' | 'react-native' | 'react-jsx' | 'react-jsxdev' | 'react')
          | {
              [k: string]: unknown | undefined;
            }
        ) &
          string)
      | null;
    /**
     * Specify the object invoked for 'createElement'. This only applies when targeting 'react' JSX emit.
     */
    reactNamespace?: string | null;
    /**
     * Specify the JSX factory function used when targeting React JSX emit, e.g. 'React.createElement' or 'h'.
     */
    jsxFactory?: string | null;
    /**
     * Specify the JSX Fragment reference used for fragments when targeting React JSX emit e.g. 'React.Fragment' or 'Fragment'.
     */
    jsxFragmentFactory?: string | null;
    /**
     * Specify module specifier used to import the JSX factory functions when using 'jsx: react-jsx*'.
     */
    jsxImportSource?: ('react' | 'preact' | 'vue') | string | null;
    /**
     * Print all of the files read during the compilation.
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
      | ((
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
            )
          | {
              [k: string]: unknown | undefined;
            }
        ) &
          string)
      | null;
    /**
     * Specify how TypeScript looks up a file from a given module specifier.
     *
     * Default: `nodenext` if `module` is `nodenext`; `node16` if `module` is `node16` or `node18`; otherwise, `bundler`.
     */
    moduleResolution?:
      | ((
          | ('node16' | 'nodenext' | 'bundler' | 'classic' | 'node' | 'node10')
          | {
              [k: string]: unknown | undefined;
            }
        ) &
          string)
      | null;
    /**
     * List of file name suffixes to search when resolving a module.
     */
    moduleSuffixes?: string[] | null;
    /**
     * Set the newline character for emitting files.
     */
    newLine?:
      | ((
          | ('crlf' | 'lf')
          | {
              [k: string]: unknown | undefined;
            }
        ) &
          string)
      | null;
    /**
     * Disable emitting files from a compilation.
     */
    noEmit?: boolean | null;
    /**
     * Disable generating custom helper functions like '__extends' in compiled output.
     */
    noEmitHelpers?: boolean | null;
    /**
     * Disable emitting files if any type checking errors are reported.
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
     */
    noUnusedLocals?: boolean | null;
    /**
     * Raise an error when a function parameter isn't read.
     */
    noUnusedParameters?: boolean | null;
    /**
     * Disable including any library files, including the default lib.d.ts.
     */
    noLib?: boolean | null;
    /**
     * Disallow 'import's, 'require's or '<reference>'s from expanding the number of files TypeScript should add to a project.
     */
    noResolve?: boolean | null;
    /**
     * @deprecated
     * Disable strict checking of generic signatures in function types.
     */
    noStrictGenericChecks?: boolean | null;
    /**
     * @deprecated
     * The legacy predecessor of outFile, which combined emitted JavaScript into a single file.
     */
    out?: string | null;
    /**
     * Skip type checking .d.ts files that are included with TypeScript.
     */
    skipDefaultLibCheck?: boolean | null;
    /**
     * Skip type checking all .d.ts files.
     */
    skipLibCheck?: boolean | null;
    /**
     * @deprecated
     * Specify a file that bundles all outputs into one JavaScript file. If 'declaration' is true, also designates a file that bundles all .d.ts output.
     */
    outFile?: string | null;
    /**
     * Specify an output folder for all emitted files.
     */
    outDir?: string | null;
    /**
     * Disable erasing 'const enum' declarations in generated code.
     */
    preserveConstEnums?: boolean | null;
    /**
     * Disable resolving symlinks to their realpath. This correlates to the same flag in node.
     */
    preserveSymlinks?: boolean | null;
    /**
     * @deprecated
     * Preserve unused imported values in JavaScript output. Superseded by verbatimModuleSyntax.
     */
    preserveValueImports?: boolean | null;
    /**
     * Disable wiping the console in watch mode.
     */
    preserveWatchOutput?: boolean | null;
    /**
     * Enable color and formatting in TypeScript's output to make compiler errors easier to read.
     */
    pretty?: boolean | null;
    /**
     * Disable emitting comments.
     */
    removeComments?: boolean | null;
    /**
     * Rewrite '.ts', '.tsx', '.mts', and '.cts' file extensions in relative import paths to their JavaScript equivalent in output files.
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
     */
    isolatedModules?: boolean | null;
    /**
     * Create source map files for emitted JavaScript files.
     */
    sourceMap?: boolean | null;
    /**
     * Specify the root path for debuggers to find the reference source code.
     */
    sourceRoot?: string | null;
    /**
     * @deprecated
     * Disable excess property errors when creating object literals.
     */
    suppressExcessPropertyErrors?: boolean | null;
    /**
     * @deprecated
     * Suppress noImplicitAny errors when indexing objects that lack index signatures.
     */
    suppressImplicitAnyIndexErrors?: boolean | null;
    /**
     * Disable emitting declarations that have '@internal' in their JSDoc comments.
     */
    stripInternal?: boolean | null;
    /**
     * Set the JavaScript language version for emitted JavaScript and include compatible library declarations.
     */
    target?:
      | ((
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
            )
          | {
              [k: string]: unknown | undefined;
            }
        ) &
          string)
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
     */
    watchDirectory?: 'useFsEvents' | 'fixedPollingInterval' | 'dynamicPriorityPolling' | 'fixedChunkSizePolling';
    /**
     * Specify the strategy for watching individual files. Requires TypeScript version 3.8 or later.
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
     */
    experimentalDecorators?: boolean | null;
    /**
     * Emit design-type metadata for decorated declarations in source files.
     */
    emitDecoratorMetadata?: boolean | null;
    /**
     * Disable error reporting for unused labels.
     */
    allowUnusedLabels?: boolean | null;
    /**
     * Enable error reporting for codepaths that do not explicitly return in a function.
     */
    noImplicitReturns?: boolean | null;
    /**
     * Add 'undefined' to a type when accessed using an index.
     */
    noUncheckedIndexedAccess?: boolean | null;
    /**
     * Enable error reporting for fallthrough cases in switch statements.
     */
    noFallthroughCasesInSwitch?: boolean | null;
    /**
     * Ensure overriding members in derived classes are marked with an override modifier.
     */
    noImplicitOverride?: boolean | null;
    /**
     * Disable error reporting for unreachable code.
     */
    allowUnreachableCode?: boolean | null;
    /**
     * Ensure that casing is correct in imports.
     */
    forceConsistentCasingInFileNames?: boolean | null;
    /**
     * Emit a v8 CPU profile of the compiler run for debugging.
     */
    generateCpuProfile?: string | null;
    /**
     * @deprecated
     * Specify the base directory to resolve non-relative module names.
     */
    baseUrl?: string | null;
    /**
     * Specify a set of entries that re-map imports to additional lookup locations.
     */
    paths?: {
      [k: string]: string[] | undefined;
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
     */
    noErrorTruncation?: boolean | null;
    /**
     * @deprecated
     * Allow 'import x from y' when a module doesn't have a default export.
     */
    allowSyntheticDefaultImports?: boolean | null;
    /**
     * @deprecated
     * Disable adding 'use strict' directives to emitted JavaScript.
     */
    noImplicitUseStrict?: boolean | null;
    /**
     * Print the names of emitted files after a compilation.
     */
    listEmittedFiles?: boolean | null;
    /**
     * Remove the 20mb cap on total source code size for JavaScript files in the TypeScript language server.
     */
    disableSizeLimit?: boolean | null;
    /**
     * Specify a set of bundled library declaration files that describe the target runtime environment.
     */
    lib?:
      | ((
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
            )
          | {
              [k: string]: unknown | undefined;
            }
        ) &
          string)[]
      | null;
    /**
     * Enable lib replacement.
     */
    libReplacement?: boolean | null;
    /**
     * Control what method is used to detect module-format JS files.
     *
     * Default: "auto": Treat files with imports, exports, import.meta, jsx (with jsx: react-jsx), or esm format (with module: node16+) as modules.
     */
    moduleDetection?:
      | ((
          | ('auto' | 'legacy' | 'force')
          | {
              [k: string]: unknown | undefined;
            }
        ) &
          string)
      | null;
    /**
     * When type checking, take into account 'null' and 'undefined'.
     *
     * Default: `true`, unless `strict` is `false`
     */
    strictNullChecks?: boolean | null;
    /**
     * Specify the maximum folder depth used for checking JavaScript files from 'node_modules'. Only applicable with 'allowJs'.
     */
    maxNodeModuleJsDepth?: number | null;
    /**
     * Allow importing helper functions from tslib once per project, instead of including them per-file.
     */
    importHelpers?: boolean | null;
    /**
     * @deprecated
     * Control emit and checking for imports used only as types. Superseded by verbatimModuleSyntax.
     */
    importsNotUsedAsValues?:
      | ((
          | ('remove' | 'preserve' | 'error')
          | {
              [k: string]: unknown | undefined;
            }
        ) &
          string)
      | null;
    /**
     * @deprecated
     * Ensure 'use strict' is always emitted.
     */
    alwaysStrict?: boolean | null;
    /**
     * Enable all strict type-checking options.
     */
    strict?: boolean | null;
    /**
     * Check that the arguments for 'bind', 'call', and 'apply' methods match the original function.
     *
     * Default: `true`, unless `strict` is `false`
     */
    strictBindCallApply?: boolean | null;
    /**
     * @deprecated
     * Emit more compliant, but verbose and less performant JavaScript for iteration.
     */
    downlevelIteration?: boolean | null;
    /**
     * Enable error reporting in type-checked JavaScript files.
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
     * @deprecated
     * Emit additional JavaScript to ease support for importing CommonJS modules. This enables 'allowSyntheticDefaultImports' for type compatibility.
     */
    esModuleInterop?: boolean | null;
    /**
     * Allow accessing UMD globals from modules.
     */
    allowUmdGlobalAccess?: boolean | null;
    /**
     * @deprecated
     * Make keyof return only strings instead of strings, numbers, or symbols.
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
     */
    declarationMap?: boolean | null;
    /**
     * Enable importing .json files.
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
     */
    assumeChangesOnlyAffectDirectDependencies?: boolean | null;
    /**
     * Output more detailed compiler performance information after building.
     */
    extendedDiagnostics?: boolean | null;
    /**
     * Print files read during the compilation including why it was included.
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
     */
    disableSourceOfProjectReferenceRedirect?: boolean | null;
    /**
     * Opt a project out of multi-project reference checking when editing.
     */
    disableSolutionSearching?: boolean | null;
    /**
     * Do not transform or elide any imports or exports not marked as type-only, ensuring they are written in the output file's format based on the 'module' setting.
     */
    verbatimModuleSyntax?: boolean | null;
    /**
     * Disable full type checking (only critical parse and emit errors will be reported).
     */
    noCheck?: boolean | null;
    /**
     * Require sufficient annotation on exports so other tools can trivially generate declaration files.
     */
    isolatedDeclarations?: boolean | null;
    /**
     * Check side effect imports.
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
     */
    stableTypeOrdering?: boolean | null;
    /**
     * Deduplicate packages with the same name and version.
     */
    deduplicatePackages?: boolean | null;
    /**
     * UNDOCUMENTED. Set the number of checkers per project. Defaults to 4, unless `singleThreaded` is set. Requires TypeScript 7 or later.
     */
    checkers?: number | null;
    /**
     * UNDOCUMENTED. Run in single threaded mode. Requires TypeScript 7 or later.
     */
    singleThreaded?: boolean | null;
    /**
     * Disable runtime rewriting of file extensions in non-literal 'import()' and 'require()' calls when 'rewriteRelativeImportExtensions' is enabled.
     */
    disableDynamicImportExtensionRewriting?: boolean | null;
    [k: string]: unknown | undefined;
  } | null;
  [k: string]: unknown | undefined;
}
export interface CompileOnSaveDefinition {
  /**
   * Compile this project when a file is saved in a supporting editor.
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
     * The strategy for how individual files are watched.
     *
     * - `fixedPollingInterval`: Check every file for changes several times a second at a fixed interval.
     * - `priorityPollingInterval`: Check every file for changes several times a second, but use heuristics to check certain types of files less frequently than others.
     * - `dynamicPriorityPolling`: Use a dynamic queue where less-frequently modified files will be checked less often.
     * - `useFsEvents` (the default): Attempt to use the operating system/file system's native events for file changes.
     * - `useFsEventsOnParentDirectory`: Attempt to use the operating system/file system's native events to listen for changes on a file's parent directory
     */
    watchFile?: string | null;
    /**
     * The strategy for how entire directory trees are watched under systems that lack recursive file-watching functionality.
     *
     * - `fixedPollingInterval`: Check every directory for changes several times a second at a fixed interval.
     * - `dynamicPriorityPolling`: Use a dynamic queue where less-frequently modified directories will be checked less often.
     * - `useFsEvents` (the default): Attempt to use the operating system/file system's native events for directory changes.
     */
    watchDirectory?: string | null;
    /**
     * When using file system events, this option specifies the polling strategy that gets used when the system runs out of native file watchers and/or doesn't support native file watchers.
     *
     * - `fixedPollingInterval`: Check every file for changes several times a second at a fixed interval.
     * - `priorityPollingInterval`: Check every file for changes several times a second, but use heuristics to check certain types of files less frequently than others.
     * - `dynamicPriorityPolling`: Use a dynamic queue where less-frequently modified files will be checked less often.
     * - `synchronousWatchDirectory`: Disable deferred watching on directories. Deferred watching is useful when lots of file changes might occur at once (e.g. a change in `node_modules` from running `npm install`), but you might want to disable it with this flag for some less-common setups.
     */
    fallbackPolling?: string | null;
    /**
     * Synchronously call callbacks and update the state of directory watchers on platforms that don`t support recursive watching natively. Instead of giving a small timeout to allow for potentially multiple edits to occur on a file.
     *
     * ```json tsconfig
     * {
     *   "watchOptions": {
     *     "synchronousWatchDirectory": true
     *   }
     * }
     * ```
     */
    synchronousWatchDirectory?: boolean | null;
    /**
     * You can use `excludeFiles` to remove a set of specific files from the files which are watched.
     *
     * ```json tsconfig
     * {
     *   "watchOptions": {
     *     "excludeFiles": ["temp/file.ts"]
     *   }
     * }
     * ```
     */
    excludeFiles?: string[] | null;
    /**
     * You can use [`excludeFiles`](https://typescriptlang.org/tsconfig/#excludeFiles) to drastically reduce the number of files which are watched during `--watch`. This can be a useful way to reduce the number of open file which TypeScript tracks on Linux.
     *
     * ```json tsconfig
     * {
     *   "watchOptions": {
     *     "excludeDirectories": ["** /node_modules", "_build", "temp/*"]
     *   }
     * }
     * ```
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
     */
    dry?: boolean | null;
    /**
     * Build all projects, including those that appear to be up to date
     */
    force?: boolean | null;
    /**
     * Enable verbose logging
     */
    verbose?: boolean | null;
    /**
     * Tells TypeScript to save information about the project graph from the last compilation to files stored on disk. This
     * creates a series of `.tsbuildinfo` files in the same folder as your compilation output. They are not used by your
     * JavaScript at runtime and can be safely deleted. You can read more about the flag in the [3.4 release notes](https://typescriptlang.org/docs/handbook/release-notes/typescript-3-4.html#faster-subsequent-builds-with-the---incremental-flag).
     *
     * To control which folders you want to the files to be built to, use the config option [`tsBuildInfoFile`](https://typescriptlang.org/tsconfig/#tsBuildInfoFile).
     */
    incremental?: boolean | null;
    /**
     * When this option is enabled, TypeScript will avoid rechecking/rebuilding all truly possibly-affected files, and only recheck/rebuild files that have changed as well as files that directly import them.
     *
     * This can be considered a 'fast & loose' implementation of the watching algorithm, which can drastically reduce incremental rebuild times at the expense of having to run the full build occasionally to get all compiler error messages.
     */
    assumeChangesOnlyAffectDirectDependencies?: boolean | null;
    /**
     * When you are trying to debug why a module isn't being included.
     * You can set `traceResolution` to `true` to have TypeScript print information about its resolution process for each processed file.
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
export interface TsNodeDefinition {
  /**
   * ts-node options.  See also: https://typestrong.org/ts-node/docs/configuration
   *
   * ts-node offers TypeScript execution and REPL for node.js, with source map support.
   */
  'ts-node'?: {
    /**
     * Specify a custom TypeScript compiler.
     */
    compiler?: string | null;
    /**
     * Use TypeScript's compiler host API instead of the language service API.
     */
    compilerHost?: boolean | null;
    /**
     * JSON object to merge with TypeScript `compilerOptions`.
     */
    compilerOptions?: {
      [k: string]: unknown | undefined;
    } | null;
    /**
     * Emit output files into `.ts-node` directory.
     */
    emit?: boolean | null;
    /**
     * Enable native ESM support.
     *
     * For details, see https://typestrong.org/ts-node/docs/imports#native-ecmascript-modules
     */
    esm?: boolean | null;
    /**
     * Allows the usage of top level await in REPL.
     *
     * Uses node's implementation which accomplishes this with an AST syntax transformation.
     *
     * Enabled by default when tsconfig target is es2018 or above. Set to false to disable.
     *
     * **Note**: setting to `true` when tsconfig target is too low will throw an Error.  Leave as `undefined`
     * to get default, automatic behavior.
     */
    experimentalReplAwait?: boolean | null;
    /**
     * Enable experimental features that re-map imports and require calls to support:
     * `baseUrl`, `paths`, `rootDirs`, `.js` to `.ts` file extension mappings,
     * `outDir` to `rootDir` mappings for composite projects and monorepos.
     *
     * For details, see https://github.com/TypeStrong/ts-node/issues/1514
     */
    experimentalResolver?: boolean | null;
    /**
     * Like node's `--experimental-specifier-resolution`, , but can also be set in your `tsconfig.json` for convenience.
     *
     * For details, see https://nodejs.org/dist/latest-v18.x/docs/api/esm.html#customizing-esm-specifier-resolution-algorithm
     */
    experimentalSpecifierResolution?: ('explicit' | 'node') | null;
    /**
     * Load "files" and "include" from `tsconfig.json` on startup.
     *
     * Default is to override `tsconfig.json` "files" and "include" to only include the entrypoint script.
     */
    files?: boolean | null;
    /**
     * Paths which should not be compiled.
     *
     * Each string in the array is converted to a regular expression via `new RegExp()` and tested against source paths prior to compilation.
     *
     * Source paths are normalized to posix-style separators, relative to the directory containing `tsconfig.json` or to cwd if no `tsconfig.json` is loaded.
     *
     * Default is to ignore all node_modules subdirectories.
     */
    ignore?: string[] | null;
    /**
     * Ignore TypeScript warnings by diagnostic code.
     */
    ignoreDiagnostics?: (string | number)[] | null;
    /**
     * Logs TypeScript errors to stderr instead of throwing exceptions.
     */
    logError?: boolean | null;
    /**
     * Override certain paths to be compiled and executed as CommonJS or ECMAScript modules.
     * When overridden, the tsconfig "module" and package.json "type" fields are overridden.
     * This is useful because TypeScript files cannot use the .cjs nor .mjs file extensions;
     * it achieves the same effect.
     *
     * Each key is a glob pattern following the same rules as tsconfig's "include" array.
     * When multiple patterns match the same file, the last pattern takes precedence.
     *
     * `cjs` overrides matches files to compile and execute as CommonJS.
     * `esm` overrides matches files to compile and execute as native ECMAScript modules.
     * `package` overrides either of the above to default behavior, which obeys package.json "type" and
     * tsconfig.json "module" options.
     */
    moduleTypes?: {
      [k: string]: unknown | undefined;
    } | null;
    /**
     * Re-order file extensions so that TypeScript imports are preferred.
     *
     * For example, when both `index.js` and `index.ts` exist, enabling this option causes `require('./index')` to resolve to `index.ts` instead of `index.js`
     */
    preferTsExts?: boolean | null;
    /**
     * Use pretty diagnostic formatter.
     */
    pretty?: boolean | null;
    /**
     * Modules to require, like node's `--require` flag.
     *
     * If specified in `tsconfig.json`, the modules will be resolved relative to the `tsconfig.json` file.
     *
     * If specified programmatically, each input string should be pre-resolved to an absolute path for
     * best results.
     */
    require?: string[] | null;
    /**
     * Scope compiler to files within `scopeDir`.
     */
    scope?: boolean | null;
    scopeDir?: string | null;
    /**
     * Skip ignore check, so that compilation will be attempted for all files with matching extensions.
     */
    skipIgnore?: boolean | null;
    /**
     * Transpile with swc instead of the TypeScript compiler, and skip typechecking.
     *
     * Equivalent to setting both `transpileOnly: true` and `transpiler: 'ts-node/transpilers/swc'`
     *
     * For complete instructions: https://typestrong.org/ts-node/docs/transpilers
     */
    swc?: boolean | null;
    /**
     * Use TypeScript's faster `transpileModule`.
     */
    transpileOnly?: boolean | null;
    /**
     * Specify a custom transpiler for use with transpileOnly
     */
    transpiler?:
      | (
          | [
              string | null,
              {
                [k: string]: unknown | undefined;
              } | null
            ]
          | null
        )
      | (string | null);
    /**
     * **DEPRECATED** Specify type-check is enabled (e.g. `transpileOnly == false`).
     */
    typeCheck?: boolean | null;
    [k: string]: unknown | undefined;
  } | null;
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
