/* eslint-disable */

export type Queries = QueriesQuery[] | null;
/**
 * Specify how TypeScript files should be extracted.
 */
export type TypeScript = 'none' | 'basic' | 'full';
/**
 * Specify how XML files should be extracted.
 */
export type XMLMode = 'all' | 'default' | 'disabled';

/**
 * Configuration file for lgtm, for continuous security analysis.
 */
export interface Lgtm {
  path_classifiers?: PathClassifiers;
  queries?: Queries;
  extraction?: Extraction;
  [k: string]: unknown | undefined;
}
/**
 * Defines the tag that you want to modify. Usually this is a built-in tag, but you can define your own tags.
 */
export interface PathClassifiers {
  /**
   * Classify files on this path with the parent tag.
   */
  [k: string]:
    | (
        | string
        | {
            /**
             * Do not classify files on this path with the parent tag.
             */
            exclude?: string;
            [k: string]: unknown | undefined;
          }
      )[]
    | undefined;
}
export interface QueriesQuery {
  /**
   * Hide the results for queries with the specified properties.
   */
  exclude?: Query;
  /**
   * Show the results for queries with the specified properties.
   */
  include?: Query;
  [k: string]: unknown | undefined;
}
export interface Query {
  /**
   * Use to identify a specific query whose results you want to include or exclude from display on LGTM.
   */
  id?: string;
  /**
   * Use to specify a single level of severity (error, warning or recommendation) for queries whose results you want to include or exclude from display.
   */
  severity?: string;
  /**
   * Use to specify one or more tags for queries whose results you want to include or exclude from display.
   *
   * Items: Tag
   */
  tags?: string[];
  [k: string]: unknown | undefined;
}
export interface Extraction {
  [k: string]:
    | {
        prepare?: Prepare;
        /**
         * Customizable step used by all languages.
         */
        after_prepare?: string[];
        /**
         * Customizable step used by all languages.
         */
        before_index?: string[];
        index?: Index;
        configure?: Configure;
        python_setup?: PythonSetup;
        [k: string]: unknown | undefined;
      }
    | undefined;
}
/**
 * Customizable step used by all languages.
 */
export interface Prepare {
  /**
   * One or more packages to install.
   *
   * Items: Package
   */
  packages?: string[];
  [k: string]: unknown | undefined;
}
/**
 * Customizable step used by all languages.
 */
export interface Index {
  /**
   * Specify that all project or solution files should be used for extraction.
   *
   * @default false
   */
  all_solutions?: boolean;
  build_command?: string[] | string;
  /**
   * Specify whether or not to extract the codebase without building the code.
   *
   * @default false
   */
  buildless?: boolean;
  dotnet?: NET;
  /**
   * Specify a list of files and folders to exclude from extraction. Each path is specified by defining paths relative to LGTM_SRC.
   */
  exclude?: string[];
  filetypes?: Filetypes;
  gradle?: Gradle;
  /**
   * Specify a list of files and folders to scan for files to extract.
   */
  include?: string[];
  /**
   * Specify the Java version required to build the project.
   */
  java_version?: string | number;
  maven?: Maven;
  msbuild?: MSBuild;
  /**
   * Specify whether or not to perform a NuGet restore for extraction.
   *
   * @default true
   */
  nuget_restore?: boolean;
  /**
   * Specify whether .properties files are extracted.
   *
   * @default false
   */
  properties_files?: boolean;
  /**
   * Specify a list of one or more project or solution files for extraction.
   */
  solution?: string[];
  /**
   * @default "full"
   */
  typescript?: TypeScript;
  xml_mode?: XMLMode;
  [k: string]: unknown | undefined;
}
export interface NET {
  /**
   * Specify a list of additional arguments to dotnet build.
   *
   * Items: Argument
   *
   * @default []
   */
  arguments?: string[];
  /**
   * Specify the version of the .NET Core SDK to use.
   */
  version?: string;
  [k: string]: unknown | undefined;
}
/**
 * Specify additional file types to extract.
 */
export interface Filetypes {
  [k: string]: string | undefined;
}
export interface Gradle {
  version?: string | number;
  [k: string]: unknown | undefined;
}
/**
 * Specify Maven settings to use by specifying one or more of the maven subproperties detailed below.
 */
export interface Maven {
  /**
   * Specify the path (absolute or relative) of a Maven settings file to use.
   */
  settings_file?: string;
  /**
   * Specify the path of a Maven toolchains file to use.
   */
  toolchains_file?: string;
  /**
   * Specify the required Maven version.
   */
  version?: string | number;
  [k: string]: unknown | undefined;
}
export interface MSBuild {
  /**
   * Specify a list of additional arguments to MSBuild.
   *
   * Items: Argument
   */
  arguments?: string[];
  /**
   * Specify the MSBuild configuration to use, for example, debug or release.
   */
  configuration?: string;
  /**
   * Specify the platform to target, for example: x86, x64, or Any CPU.
   */
  platform?: string;
  /**
   * Specify the MSBuild target.
   *
   * @default "rebuild"
   */
  target?: string;
  [k: string]: unknown | undefined;
}
/**
 * Customizable step used only by C/C++ extraction.
 */
export interface Configure {
  /**
   * Override the default process by specifying a list of commands to run to generate the build configuration.
   */
  command?: string[] | null;
  [k: string]: unknown | undefined;
}
/**
 * This step is used only by Python blocks. It sets up the Python interpreter and virtual environment, ready for the index step to extract the codebase.
 */
export interface PythonSetup {
  /**
   * Specify packages to exclude from extraction/analysis.
   *
   * Items: Package
   */
  exclude_requirements?: string[];
  /**
   * Specify a list of pip packages to install. If any of these packages cannot be installed, the extraction will fail.
   *
   * Items: Package
   */
  requirements?: string[];
  /**
   * Requirement Files
   *
   * Specify a list of requirements text files to use to set up the environment, or false for none.
   */
  requirements_files?: string[] | boolean;
  /**
   * Setup Python
   *
   * Specify a setup.py file to use to set up the environment, or false for none.
   */
  setup_py?: string;
  /**
   * Override the version of the Python interpreter used for setup and extraction.
   *
   * @default 3
   */
  version?: string | number;
  [k: string]: unknown | undefined;
}
