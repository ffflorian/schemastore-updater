/* eslint-disable */

export type TheSchema = {
  /**
   * The Steps Schema
   *
   * Items: The Items Schema
   *
   * @default null
   */
  steps?: string[];
  /**
   * The Steps_linux Schema
   *
   * steps_windows and steps_linux can be used to run different steps on the respective platforms.
   *
   * Items: The Items Schema
   *
   * @default null
   */
  steps_linux?: string[];
  /**
   * The Steps_windows Schema
   *
   * steps_windows and steps_linux can be used to run different steps on the respective platforms.
   *
   * Items: The Items Schema
   *
   * @default null
   */
  steps_windows?: string[];
  /**
   * The Show_output Schema
   *
   * All output is hidden by default. Setting show_output will display the command being executed and its output.
   *
   * @default false
   */
  show_output?: boolean;
  /**
   * The Foreach Schema
   *
   * Scripts can be ran for each addons. Inside prebuild the script will be ran for each addon that HEMTT will build, including addons that will be skipped if they are already built. Inside postbuild and releasebuild only addons that were successfully built with be used, excluding addons that were skipped for being up to date.
   *
   * @default false
   */
  foreach?: boolean;
  /**
   * The Parallel Schema
   *
   * Requires foreach to be true. If a script is thread safe parallel can be used to process multiple addons at a time.
   *
   * @default false
   */
  parallel?: boolean;
  [k: string]: unknown | undefined;
};

/**
 * The hemtt.json or hemtt.toml file is used to configure your HEMTT Project. All examples are done using JSON, but both files support every feature of HEMTT. hemtt.toml will be used if both files are present.
 */
export interface TheRootSchema {
  /**
   * The Name Schema
   *
   * Long name of your project.
   *
   * @default ""
   */
  name: string;
  /**
   * The Prefix Schema
   *
   * Prefix used for CBA macros and the release directory name.
   *
   * @default ""
   */
  prefix: string;
  /**
   * The Author Schema
   *
   * Author of the project.
   *
   * @default ""
   */
  author: string;
  /**
   * The Version Schema
   *
   * HEMTT will look for ```addons/main/script_version.hpp``` and use it for the version number. If you are not using the CBA project structure or do not have that file you can add a version number in the HEMTT project file.
   *
   * @default ""
   */
  version?: string;
  /**
   * The Files Schema
   *
   * HEMTT will copy the files to the release directory after a successful release build. Supports glob patterns.
   *
   * Items: The Items Schema
   *
   * @default null
   */
  files?: string[];
  /**
   * The Include Schema
   *
   * HEMTT will include matching relative or absolute paths when building.
   *
   * Items: The Items Schema
   *
   * @default null
   */
  include?: string[];
  /**
   * The Exclude Schema
   *
   * HEMTT will exclude matching files when building.
   *
   * Items: The Items Schema
   *
   * @default null
   */
  exclude?: string[];
  /**
   * The Optionals Schema
   *
   * HEMTT will build the specified addons from the ./optionals folder.
   *
   * Items: The Items Schema
   *
   * @default null
   */
  optionals?: string[];
  /**
   * The Folder_optionals Schema
   *
   * HEMTT will by default build optionals into their own mod folders, which can be directly launched by the user. This can be turned off to build optional PBOs directly into optionals folder.
   *
   * @default false
   */
  folder_optionals?: boolean;
  /**
   * The Skip Schema
   *
   * HEMTT will skip building the specified addons.
   *
   * Items: The Items Schema
   *
   * @default null
   */
  skip?: string[];
  /**
   * The Headerexts Schema
   *
   * HEMTT will apply specified header extensions to each PBO. Supports templating.
   *
   * Items: The Items Schema
   *
   * @default null
   */
  headerexts?: string[];
  /**
   * The Modname Schema
   *
   * HEMTT will use the specified mod name (without @) to form @mod folder. Supports templating.
   *
   * @default ""
   */
  modname?: string;
  /**
   * The Keyname Schema
   *
   * HEMTT will use the specified key name for .bikey and .biprivatekey names. Supports templating.
   *
   * @default ""
   */
  keyname?: string;
  /**
   * The Signame Schema
   *
   * HEMTT will use the specified signature name as part of the full signature (.bisign) name. Supports templating.
   *
   * @default ""
   */
  signame?: string;
  /**
   * The Sigversion Schema
   *
   * HEMTT will use the specified signature version. Currently Supported: V2, V3 (Experimental).
   *
   * @default 2
   */
  sigversion?: number;
  /**
   * The Reuse_private_key Schema
   *
   * If set to true, HEMTT will use (and reuse) releases/keys/{keyname}.biprivatekey. It will be generated if it doesn't exist. The default behaviour is to generate a new private key each time and discard it immediately. HEMTT strongly recommends that you only reuse the key if you are making a client-side mod where it will not matter if clients are running different versions of the mod.
   *
   * @default false
   */
  reuse_private_key?: boolean;
  /**
   * The Postbuild Schema
   *
   * Items: The Items Schema
   *
   * @default null
   */
  postbuild?: string[];
  /**
   * The Prebuild Schema
   *
   * Items: The Items Schema
   *
   * @default null
   */
  prebuild?: string[];
  /**
   * The Releasebuild Schema
   *
   * Items: The Items Schema
   *
   * @default null
   */
  releasebuild?: string[];
  /**
   * @default null
   */
  scripts?: TheScriptsSchema;
  [k: string]: unknown | undefined;
}
export interface TheScriptsSchema {
  [k: string]: TheSchema | undefined;
}
