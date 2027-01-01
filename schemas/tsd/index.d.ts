/* eslint-disable */

export interface JSONSchemaForDefinitelyTypedTypeScriptDefinitionsManagerTSD {
  /**
   * Path to a '.d.ts' bundle file (see below). Change this if you want the bundle to be closer to the actual source files. TSD will create the appropriate relative paths.
   *
   * @default "typings/tsd.d.ts"
   */
  bundle?: string;
  /**
   * A list of installed typings.
   */
  installed?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Path to the typings directory, the definitions will be installed in the appropriate sub-folders. Change this to have typings in your main code directory, but this is not recommended as the mixed styles used in the definitions it will confuse your inspections and lint-tools.
   *
   * @default "typings"
   */
  path: string;
  /**
   * Branch name or other git reference of the repository. Change this to use legacy branches.
   *
   * @default "master"
   */
  ref: string;
  /**
   * GitHub user and repo name of the typings repository. Change this if you want to use TSD from a DefinitelyTyped fork.
   *
   * @default "borisyankov/DefinitelyTyped"
   */
  repo: string;
  /**
   * Set to 'false' to disable the stats tracking. Keep in mind the stats are anonymous, help us improve TSD & DT and motivate us to spend our time on development.
   *
   * @default true
   */
  stats?: boolean;
  /**
   * Tracks config version for future changes (don't change this).
   *
   * @default "v4"
   */
  version: string;
  [k: string]: unknown | undefined;
}
