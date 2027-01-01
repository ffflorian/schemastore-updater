/* eslint-disable */

export type BunLockFileWorkspacePackage = BunLockFileBasePackageInfo &
  /**
   * Information specific to workspace packages.
   */
  {
    /**
     * The name of the workspace package.
     */
    name?: string;
    /**
     * The version of the workspace package.
     */
    version?: string;
    [k: string]: unknown | undefined;
  };
/**
 * An array representing a package in the lockfile.
 */
export type BunLockFilePackageArray =
  | [string, string, BunLockFilePackageInfo, string]
  | [string, BunLockFilePackageInfo]
  | [string]
  | [string, BunLockFilePackageInfo, string]
  | [
      string,
      {
        /**
         * Executable binaries provided by the root package.
         */
        bin?:
          | {
              [k: string]: string | undefined;
            }
          | string;
        /**
         * Directory where the root package's binaries are located.
         */
        binDir?: string;
      }
    ];
export type BunLockFilePackageInfo = BunLockFileBasePackageInfo &
  /**
   * Detailed information about a specific package.
   */
  {
    /**
     * Specifies operating systems supported by this package.
     */
    os?: string | string[];
    /**
     * Specifies CPU architectures supported by this package.
     */
    cpu?: string | string[];
    /**
     * Indicates if the package is bundled.
     */
    bundled?: true;
    [k: string]: unknown | undefined;
  };

/**
 * Schema definition for Bun's `bun.lock` file (package manager lockfile). See https://bun.sh/docs/install/lockfile
 */
export interface BunLockFile {
  /**
   * Specifies the version of the lockfile format.
   */
  lockfileVersion: number;
  /**
   * Defines the project workspaces and their corresponding packages.
   */
  workspaces: {
    [k: string]: BunLockFileWorkspacePackage | undefined;
  };
  /**
   * Defines custom dependency resolutions for specific packages.
   */
  overrides?: {
    [k: string]: string | undefined;
  };
  /**
   * Lists dependencies that have been patched to modify their behavior.
   */
  patchedDependencies?: {
    [k: string]: string | undefined;
  };
  /**
   * An array of dependencies explicitly marked as trusted.
   */
  trustedDependencies?: string[];
  /**
   * Contains information about all the packages used in the project.
   */
  packages: {
    [k: string]: BunLockFilePackageArray | undefined;
  };
  [k: string]: unknown | undefined;
}
/**
 * Base information about a package, including dependencies and peer relationships.
 */
export interface BunLockFileBasePackageInfo {
  /**
   * A map of dependencies required by this package.
   */
  dependencies?: {
    [k: string]: string | undefined;
  };
  /**
   * A map of development-only dependencies.
   */
  devDependencies?: {
    [k: string]: string | undefined;
  };
  /**
   * A map of optional dependencies for this package.
   */
  optionalDependencies?: {
    [k: string]: string | undefined;
  };
  /**
   * A map of peer dependencies for this package.
   */
  peerDependencies?: {
    [k: string]: string | undefined;
  };
  /**
   * An array of optional peer dependencies.
   */
  optionalPeers?: string[];
  /**
   * Executable binaries provided by the package.
   */
  bin?:
    | {
        [k: string]: string | undefined;
      }
    | string;
  /**
   * Directory where the package's binaries are located.
   */
  binDir?: string;
  [k: string]: unknown | undefined;
}
