/* eslint-disable */

export type PublishOptions =
  | string
  | string[]
  | {
      /**
       * List of file globbing patterns to be included.
       */
      include?: string | string[];
      /**
       * List of file globbing patterns to be excluded.
       */
      exclude?: string | string[];
      /**
       * List of file paths to be included.
       */
      includeFiles?: string | string[];
      /**
       * List of file paths to be excluded.
       */
      excludeFiles?: string | string[];
      builtIns?:
        | string
        | string[]
        | {
            /**
             * List of file globbing patterns to be included.
             */
            include?: string | string[];
            /**
             * List of file globbing patterns to be included.
             */
            exclude?: string | string[];
            [k: string]: unknown | undefined;
          };
      mappings?: MappingOptions;
      [k: string]: unknown | undefined;
    };
export type LibraryIncludeFlags = LibraryIncludeFlag | LibraryIncludeFlag[];
export type LibraryIncludeFlag =
  'all' | 'runtime' | 'compile' | 'build' | 'contentFiles' | 'native' | 'analyzers' | 'none';
/**
 * A command line script or scripts.
 *
 * Available variables:
 * %project:Directory% - The project directory
 * %project:Name% - The project name
 * %project:Version% - The project version
 */
export type Script = string | string[];

export interface JSONSchemaForNETCoreProjectJsonFiles {
  /**
   * The author of the application.
   */
  authors?: string[];
  packInclude?: PathOptions;
  /**
   * [Deprecated] Glob pattern to specify files to exclude from publish output. (data type: string or array with glob pattern(s)). Example: [ "Folder1/*.ext", "Folder2/*.ext" ]. Use 'publishOptions' instead.
   *
   * @default ["obj/**\/*.*","bin/**\/*.*","**\/.*\/**"]
   */
  publishExclude?: string | string[];
  /**
   * [Deprecated] Glob pattern to specify files to compile. (data type: string or array with glob pattern(s)). Example: [ "Folder1/*.ext", "Folder2/*.ext" ]. Use 'compile' in 'buildOptions' instead.
   *
   * @default "**\/*.cs"
   */
  compile?: string | string[];
  /**
   * [Deprecated] Glob pattern to specify files to exclude from compilation. (data type: string or array with glob pattern(s)). Example: [ "Folder1/*.ext", "Folder2/*.ext" ]. Use 'compile' in 'buildOptions' instead.
   */
  compileExclude?: string | string[];
  /**
   * [Deprecated] Files to include in compilation (overrides 'compileExclude'). (data type: string or array). Example: [ "Folder1/File1.ext", "Folder2/File2.ext" ]. Use 'compile' in 'buildOptions' instead.
   */
  compileFiles?: string | string[];
  /**
   * [Deprecated] Glob pattern to specify files to include as content. (data type: string or array with glob pattern(s)). Example: [ "Folder1/*.ext", "Folder2/*.ext" ]. Use 'publishOptions' to publish or 'copyToOutput' in 'buildOptions' to copy to build output instead.
   *
   * @default "**\/*"
   */
  content?: string | string[];
  /**
   * [Deprecated] Glob pattern to specify files to exclude from the content list. (data type: string or array with glob pattern(s)). Example: [ "Folder1/*.ext", "Folder2/*.ext" ]. Use 'publishOptions' to publish or 'copyToOutput' in 'buildOptions' to copy to build output instead.
   */
  contentExclude?: string | string[];
  /**
   * [Deprecated] Files to include as content (overrides 'contentExclude'). (data type: string or array). Example: [ "Folder1/File1.ext", "Folder2/File2.ext" ]. Use 'publishOptions' to publish or 'copyToOutput' in 'buildOptions' to copy to build output instead.
   */
  contentFiles?: string | string[];
  /**
   * Glob pattern to specify files to use for preprocessing. (data type: string or array with glob pattern(s)). Example: [ "Folder1/*.ext", "Folder2/*.ext" ]
   *
   * @default "compiler/preprocess/**\/*.cs"
   */
  preprocess?: string | string[];
  /**
   * Glob pattern to specify files to exclude from use for preprocessing. (data type: string or array with glob pattern(s)). Example: [ "Folder1/*.ext", "Folder2/*.ext" ]
   */
  preprocessExclude?: string | string[];
  /**
   * Files to include to use for preprocessing (overrides 'preprocessExclude'). (data type: string or array). Example: [ "Folder1/File1.ext", "Folder2/File2.ext" ]
   */
  preprocessFiles?: string | string[];
  /**
   * [Deprecated] Glob pattern to specify files to include as resources. (data type: string or array with glob pattern(s)). Example: [ "Folder1/*.ext", "Folder2/*.ext" ]. Use 'embed' in 'buildOptions' instead.
   *
   * @default ["compiler/resources/**\/*","**\/*.resx"]
   */
  resource?: string | string[];
  /**
   * [Deprecated] Glob pattern to specify files to exclude from the resources list. (data type: string or array with glob pattern(s)). Example: [ "Folder1/*.ext", "Folder2/*.ext" ]. Use 'embed' in 'buildOptions' instead.
   */
  resourceExclude?: string | string[];
  /**
   * [Deprecated] Files to include as resources (overrides 'resourceExclude'). (data type: string or array). Example: [ "Folder1/File1.ext", "Folder2/File2.ext" ]. Use 'embed' in 'buildOptions' instead.
   */
  resourceFiles?: string | string[];
  /**
   * Glob pattern to specify files to share with dependent projects. (data type: string or array with glob pattern(s)). Example: [ "Folder1/*.ext", "Folder2/*.ext" ]
   *
   * @default "compiler/shared/**\/*.cs"
   */
  shared?: string | string[];
  /**
   * Glob pattern to specify files to exclude from sharing with dependent projects. (data type: string or array with glob pattern(s)). Example: [ "Folder1/*.ext", "Folder2/*.ext" ]
   */
  sharedExclude?: string | string[];
  /**
   * Files to include for sharing with dependent projects (overrides 'sharedExclude'). (data type: string or array). Example: [ "Folder1/File1.ext", "Folder2/File2.ext" ]
   */
  sharedFiles?: string | string[];
  /**
   * [Deprecated] Glob pattern to indicate files to exclude from other glob patterns, in addition to the default patterns specified in 'excludeBuiltIn'. (data type: string or array with glob pattern(s)). Example: [ "Folder1/*.ext", "Folder2/*.ext" ]. Use 'exclude' within 'compile' or 'embed' instead.
   */
  exclude?: string | string[];
  /**
   * [Deprecated] Default glob pattern to indicate files to exclude from other glob patterns. (data type: string or array with glob pattern(s)). Example: [ "Folder1/*.ext", "Folder2/*.ext" ]. Use 'exclude' within 'compile' or 'embed' instead.
   *
   * @default ["bin/**","obj/**","**\/*.xproj"]
   */
  excludeBuiltIn?: string | string[];
  /**
   * The name of the test runner to use with this project
   */
  testRunner?: string;
  commands?: CommandOptions;
  compilationOptions?: CompilationOptions;
  buildOptions?: BuildOptions;
  packOptions?: PackOptions;
  runtimeOptions?: RuntimeOptions;
  publishOptions?: PublishOptions;
  configurations?: ConfigurationOptions;
  dependencies?: DependencyOptions;
  /**
   * Copyright details for the package.
   */
  copyright?: string;
  /**
   * [Deprecated] A URL for the image to use as the icon for the package. This should be a 32x32-pixel .png file that has a transparent background. Use this in 'packOptions' instead.
   */
  iconUrl?: string;
  /**
   * [Deprecated] A link to the license for the package. Use this in 'packOptions' instead.
   */
  licenseUrl?: string;
  /**
   * [Deprecated] A Boolean value that specifies whether the client needs to ensure that the package license (described by licenseUrl) is accepted before the package is installed. Use this in 'packOptions' instead.
   *
   * @default false
   */
  requireLicenseAcceptance?: boolean;
  /**
   * [Deprecated] List of owners of the package. Use this in 'packOptions' instead.
   */
  owners?: string[];
  /**
   * A URL for the home page of the package.
   */
  projectUrl?: string;
  /**
   * [Deprecated] A short description of the package. Use this in 'packOptions' instead.
   */
  summary?: string;
  /**
   * [Deprecated] A space-delimited list of tags and keywords that describe the package. Use this in 'packOptions' instead.
   */
  tags?: string[];
  /**
   * The human-friendly title of the package
   */
  title?: string;
  /**
   * [Deprecated] A description of the changes made in each release of the package. Use this in 'packOptions' instead.
   */
  releaseNotes?: string;
  /**
   * The locale ID for the package, such as en-us.
   */
  language?: string;
  /**
   * The description of the project/package.
   */
  description?: string;
  frameworks?: FrameworksFrameworkOptions;
  namedResource?: ResourceOptions;
  /**
   * [Deprecated] Contains information about the repository where the project is stored. Use this in 'packOptions' instead.
   */
  repository?: RepositoryOptions;
  scripts?: ScriptOptions;
  /**
   * The version of the project/package. Examples: 1.2.3, 1.2.3-beta, 1.2.3-*
   */
  version?: string;
  tools?: ToolOptions;
  runtimes?: RuntimesRuntimeOptions;
  /**
   * Specify a unique identifier for the development time user secrets of the project.
   */
  userSecretsId?: string;
  [k: string]: unknown | undefined;
}
/**
 * [Deprecated] Pairs of destination folders and glob patterns specifying additional files to include in the output NuGet package. (data type: JSON map). Example: { "tools/": "tools/** /*.*" }. Use 'files' in 'packOptions' instead.
 */
export interface PathOptions {
  [k: string]: unknown | undefined;
}
export interface CommandOptions {
  [k: string]: string | undefined;
}
/**
 * [Deprecated] Options that are passed to the compiler. Use 'buildOptions' instead.
 */
export interface CompilationOptions {
  define?: string[];
  nowarn?: string[];
  /**
   * @default false
   */
  warningsAsErrors?: boolean;
  /**
   * @default false
   */
  allowUnsafe?: boolean;
  /**
   * @default false
   */
  emitEntryPoint?: boolean;
  /**
   * @default false
   */
  optimize?: boolean;
  platform?: 'anycpu' | 'anycpu32bitpreferred' | 'ARM' | 'x86' | 'x64' | 'Itanium';
  languageVersion?: 'csharp1' | 'csharp2' | 'csharp3' | 'csharp4' | 'csharp5' | 'csharp6' | 'experimental';
  keyFile?: string;
  /**
   * @default false
   */
  delaySign?: boolean;
  /**
   * @default false
   */
  publicSign?: boolean;
  debugType?: 'portable' | 'full';
  /**
   * Set this option to preserve reference assemblies and other context data to allow for runtime compilation
   */
  preserveCompilationContext?: boolean;
  outputName?: string;
  [k: string]: unknown | undefined;
}
/**
 * Options that are passed to the compiler.
 */
export interface BuildOptions {
  define?: string[];
  nowarn?: string[];
  /**
   * @default false
   */
  warningsAsErrors?: boolean;
  /**
   * @default false
   */
  allowUnsafe?: boolean;
  /**
   * @default false
   */
  emitEntryPoint?: boolean;
  /**
   * @default false
   */
  optimize?: boolean;
  platform?: 'anycpu' | 'anycpu32bitpreferred' | 'ARM' | 'x86' | 'x64' | 'Itanium';
  languageVersion?: 'csharp1' | 'csharp2' | 'csharp3' | 'csharp4' | 'csharp5' | 'csharp6' | 'experimental';
  keyFile?: string;
  /**
   * @default false
   */
  delaySign?: boolean;
  /**
   * @default false
   */
  publicSign?: boolean;
  debugType?: 'portable' | 'full' | 'none';
  /**
   * Set this option to preserve reference assemblies and other context data to allow for runtime compilation.
   */
  preserveCompilationContext?: boolean;
  outputName?: string;
  /**
   * @default "csc"
   */
  compilerName?: string;
  /**
   * Defines glob patterns and file path to include for compilation.
   */
  compile?:
    | string
    | string[]
    | {
        /**
         * List of file globbing patterns to be included.
         */
        include?: string | string[];
        /**
         * List of file globbing patterns to be excluded.
         */
        exclude?: string | string[];
        /**
         * List of file paths to be included.
         */
        includeFiles?: string | string[];
        /**
         * List of file paths to be excluded.
         */
        excludeFiles?: string | string[];
        builtIns?:
          | string
          | string[]
          | {
              /**
               * List of file globbing patterns to be included.
               */
              include?: string | string[];
              /**
               * List of file globbing patterns to be included.
               */
              exclude?: string | string[];
              [k: string]: unknown | undefined;
            };
        mappings?: MappingOptions;
        [k: string]: unknown | undefined;
      };
  embed?:
    | string
    | string[]
    | {
        /**
         * List of file globbing patterns to be included.
         */
        include?: string | string[];
        /**
         * List of file globbing patterns to be excluded.
         */
        exclude?: string | string[];
        /**
         * List of file paths to be included.
         */
        includeFiles?: string | string[];
        /**
         * List of file paths to be excluded.
         */
        excludeFiles?: string | string[];
        builtIns?:
          | string
          | string[]
          | {
              /**
               * List of file globbing patterns to be included.
               */
              include?: string | string[];
              /**
               * List of file globbing patterns to be included.
               */
              exclude?: string | string[];
              [k: string]: unknown | undefined;
            };
        mappings?: MappingOptions;
        [k: string]: unknown | undefined;
      };
  copyToOutput?:
    | string
    | string[]
    | {
        /**
         * List of file globbing patterns to be included.
         */
        include?: string | string[];
        /**
         * List of file globbing patterns to be excluded.
         */
        exclude?: string | string[];
        /**
         * List of file paths to be included.
         */
        includeFiles?: string | string[];
        /**
         * List of file paths to be excluded.
         */
        excludeFiles?: string | string[];
        builtIns?:
          | string
          | string[]
          | {
              /**
               * List of file globbing patterns to be included.
               */
              include?: string | string[];
              /**
               * List of file globbing patterns to be included.
               */
              exclude?: string | string[];
              [k: string]: unknown | undefined;
            };
        mappings?: MappingOptions;
        [k: string]: unknown | undefined;
      };
  xmlDoc?: boolean;
  additionalArguments?: string[];
  [k: string]: unknown | undefined;
}
/**
 * Pairs of destination folders and glob patterns specifying additional files to include/exclude.
 */
export interface MappingOptions {
  [k: string]: unknown | undefined;
}
/**
 * Defines options pertaining to the packaging of the project output into a NuGet package.
 */
export interface PackOptions {
  /**
   * A short description of the package.
   */
  summary?: string;
  /**
   * A space-delimited list of tags and keywords that describe the package.
   */
  tags?: string[];
  /**
   * List of owners of the package.
   */
  owners?: string[];
  /**
   * A description of the changes made in each release of the package.
   */
  releaseNotes?: string;
  /**
   * A URL for the image to use as the icon for the package. This should be a 32x32-pixel .png file that has a transparent background.
   */
  iconUrl?: string;
  /**
   * A link to the license for the package.
   */
  licenseUrl?: string;
  /**
   * A Boolean value that specifies whether the client needs to ensure that the package license (described by licenseUrl) is accepted before the package is installed.
   *
   * @default false
   */
  requireLicenseAcceptance?: boolean;
  /**
   * Contains information about the repository where the project is stored.
   */
  repository?: RepositoryOptions;
  files?:
    | string
    | string[]
    | {
        /**
         * List of file globbing patterns to be included.
         */
        include?: string | string[];
        /**
         * List of file globbing patterns to be excluded.
         */
        exclude?: string | string[];
        /**
         * List of file paths to be included.
         */
        includeFiles?: string | string[];
        /**
         * List of file paths to be excluded.
         */
        excludeFiles?: string | string[];
        builtIns?:
          | string
          | string[]
          | {
              /**
               * List of file globbing patterns to be included.
               */
              include?: string | string[];
              /**
               * List of file globbing patterns to be included.
               */
              exclude?: string | string[];
              [k: string]: unknown | undefined;
            };
        mappings?: MappingOptions;
        [k: string]: unknown | undefined;
      };
  [k: string]: unknown | undefined;
}
export interface RepositoryOptions {
  type?: 'git';
  url?: string;
  [k: string]: string | 'git' | undefined;
}
export interface RuntimeOptions {
  configProperties?: ConfigPropertiesConfigOptions;
  framework?: RuntimeOptionsFrameworkOptions;
  /**
   * Determines if the framework version is strictly obeyed by the host.
   */
  applyPatches?: boolean;
  [k: string]: unknown | undefined;
}
export interface ConfigPropertiesConfigOptions {
  /**
   * Enables/disables server garbage collection.
   *
   * @default false
   */
  'System.GC.Server'?: boolean;
  /**
   * Enables/disables concurrent garbage collection.
   *
   * @default true
   */
  'System.GC.Concurrent'?: boolean;
  /**
   * Limits the number of heaps created by the garbage collector.
   */
  'System.GC.HeapCount'?: number;
  /**
   * Specifies the exact processors that garbage collector threads should use.
   */
  'System.GC.HeapAffinitizeMask'?: number;
  /**
   * Specifies the list of processors to use for garbage collector threads.
   */
  'System.GC.GCHeapAffinitizeRanges'?: string;
  /**
   * Specifies whether to affinitize garbage collection threads with processors. To affinitize a GC thread means that it can only run on its specific CPU. A heap is created for each GC thread.
   *
   * @default false
   */
  'System.GC.NoAffinitize'?: boolean;
  /**
   * Specifies the maximum commit size, in bytes, for the GC heap and GC bookkeeping.
   */
  'System.GC.HeapHardLimit'?: string;
  /**
   * Specifies the GC heap usage as a percentage of the total memory.
   */
  'System.GC.HeapHardLimitPercent'?: number;
  /**
   * Configures whether segments that should be deleted are put on a standby list for future use or are released back to the operating system (OS).
   *
   * @default false
   */
  'System.GC.RetainVM'?: boolean;
  /**
   * Specifies the threshold size, in bytes, that causes objects to go on the large object heap (LOH).
   *
   * @default 85000
   */
  'System.GC.LOHThreshold'?: number;
  /**
   * Sets the minimum number of threads for the thread pool.
   */
  'System.Threading.ThreadPool.MinThreads'?: number;
  /**
   * Sets the maximum number of threads for the thread pool.
   */
  'System.Threading.ThreadPool.MaxThreads'?: number;
  [k: string]: unknown | undefined;
}
/**
 * Properties of the shared framework to use when activating the application.
 */
export interface RuntimeOptionsFrameworkOptions {
  name?: string;
  version?: string;
  [k: string]: unknown | undefined;
}
/**
 * Configurations are named groups of compilation settings. There are two defaults built into the runtime: 'Debug' and 'Release'.
 */
export interface ConfigurationOptions {
  [k: string]: AdditionalOptions | undefined;
}
export interface AdditionalOptions {
  compilationOptions?: CompilationOptions;
  buildOptions?: BuildOptions;
  [k: string]: unknown | undefined;
}
/**
 * Each dependency is defined by a name and a version. Dependencies are resolved from NuGet feeds defined by your package sources and projects located in the directories specified by the 'global.json' file.
 */
export interface DependencyOptions {
  [k: string]:
    | string
    | {
        version?: string;
        /**
         * @default "default"
         */
        type?: 'default' | 'build' | 'platform';
        /**
         * Restrict this dependency to matching only a Project or a Package.
         */
        target?: 'project' | 'package';
        include?: LibraryIncludeFlags;
        exclude?: LibraryIncludeFlags;
        suppressParent?: LibraryIncludeFlags;
        [k: string]: unknown | undefined;
      }
    | undefined;
}
/**
 * Target frameworks that will be built, and dependencies that are specific to the build of this project for that framework.
 */
export interface FrameworksFrameworkOptions {
  [k: string]: ConfigOptions | undefined;
}
export interface ConfigOptions {
  dependencies?: DependencyOptions;
  compilationOptions?: CompilationOptions;
  buildOptions?: BuildOptions;
  frameworkAssemblies?: DependencyOptions;
  /**
   * Allow packages supporting these frameworks to be installed in this target, regardless of the compatibility rules.
   */
  imports?: string | string[];
  [k: string]: unknown | undefined;
}
/**
 * Overrides the generated resource names with custom ones.
 */
export interface ResourceOptions {
  [k: string]: string | undefined;
}
/**
 * Scripts to execute during the various stages.
 */
export interface ScriptOptions {
  precompile?: Script;
  postcompile?: Script;
  prepack?: Script;
  postpack?: Script;
  prepublish?: Script;
  postpublish?: Script;
  prerestore?: Script;
  postrestore?: Script;
  prepare?: Script;
  [k: string]: unknown | undefined;
}
/**
 * Project-specific command line tools accessible when in the project.json directory.
 */
export interface ToolOptions {
  [k: string]:
    | string
    | {
        version?: string;
        [k: string]: unknown | undefined;
      }
    | undefined;
}
/**
 * List of runtime identifiers supported by this project (used when building standalone applications).
 */
export interface RuntimesRuntimeOptions {
  [k: string]: unknown | undefined;
}
