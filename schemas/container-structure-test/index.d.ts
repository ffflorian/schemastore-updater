/* eslint-disable */

/**
 * The Container Structure Tests provide a powerful framework to validate the structure of a container image. These tests can be used to check the output of commands in an image, as well as verify metadata and contents of the filesystem
 */
export interface ContainerStructureTests {
  /**
   * The schema version of Structure Tests.
   */
  schemaVersion: string;
  /**
   * A list of command tests
   */
  commandTests?: {
    /**
     * The name of the test
     */
    name: string;
    /**
     * A list of commands (each with optional flags) to run before the actual command under test.
     */
    setup?: string[][];
    /**
     * A list of commands (each with optional flags) to run after the actual command under test.
     */
    teardown?: string[][];
    envVars?: DefinitionsEnvVar[];
    /**
     * The command to run in the test.
     */
    command: string;
    /**
     * The arguments to pass to the command.
     */
    args?: string[];
    /**
     * List of regexes that should match the stdout from running the command.
     *
     * @minItems 1
     */
    expectedOutput?: [string, ...string[]];
    /**
     * List of regexes that should not match the stdout from running the command..
     *
     * @minItems 1
     */
    excludedOutput?: [string, ...string[]];
    /**
     * List of regexes that should match the stderr from running the command.
     *
     * @minItems 1
     */
    expectedError?: [string, ...string[]];
    /**
     * List of regexes that should not match the stderr from running the command.
     *
     * @minItems 1
     */
    excludedError?: [string, ...string[]];
    /**
     * Exit code that the command should exit with.
     */
    exitCode?: number;
    [k: string]: unknown | undefined;
  }[];
  /**
   * File existence tests check to make sure a specific file (or directory) exist within the file system of the image. No contents of the files or directories are checked. These tests can also be used to ensure a file or directory is not present in the file system.
   */
  fileExistenceTests?: {
    /**
     * The name of the test
     */
    name: string;
    /**
     * Path to the file or directory under test
     */
    path: string;
    /**
     * Whether or not the specified file or directory should exist in the file system
     */
    shouldExist: boolean;
    /**
     * The expected Unix permission string (e.g. drwxrwxrwx) of the files or directory.
     */
    permissions?: string;
    /**
     * The expected Unix user ID of the owner of the file or directory.
     */
    uid?: number;
    /**
     * The expected Unix group ID of the owner of the file or directory.
     */
    gid?: number;
    /**
     * Checks if file is executable by a given user.
     */
    isExecutableBy?: 'owner' | 'group' | 'any' | 'other';
    [k: string]: unknown | undefined;
  }[];
  /**
   * File content tests open a file on the file system and check its contents. These tests assume the specified file is a file, and that it exists
   */
  fileContentTests?: {
    /**
     * The name of the test
     */
    name: string;
    /**
     * Path to the file under test
     */
    path: string;
    /**
     * List of regexes that should match the contents of the file
     *
     * @minItems 1
     */
    expectedContents?: [string, ...string[]];
    /**
     * List of regexes that should not match the contents of the file
     *
     * @minItems 1
     */
    excludedContents?: [string, ...string[]];
    [k: string]: unknown | undefined;
  }[];
  /**
   * License tests check a list of copyright files and makes sure all licenses are allowed at Google. By default it will look at where Debian lists all copyright files, but can also look at an arbitrary list of files.
   */
  licenseTests?: {
    /**
     * if the image is based on Debian, check where Debian lists all licenses.
     */
    debian: boolean;
    /**
     * A list of other files to check.
     *
     * @minItems 1
     */
    files?: [string, ...string[]];
    [k: string]: unknown | undefined;
  }[];
  metadataTest?: {
    /**
     * A list of environment variable key/value pairs that should be set in the container.
     *
     * @minItems 1
     */
    env?: [DefinitionsEnvVar, ...DefinitionsEnvVar[]];
    /**
     * A list of image labels key/value pairs that should be set on the container.
     *
     * @minItems 1
     */
    labels?: [DefinitionsLabel, ...DefinitionsLabel[]];
    /**
     * The entrypoint of the container
     *
     * @minItems 1
     */
    entrypoint?: [string, ...string[]];
    /**
     * The CMD specified in the container
     *
     * @minItems 1
     */
    cmd?: [string, ...string[]];
    /**
     * The ports exposed in the container.
     *
     * @minItems 1
     */
    exposedPorts?: [string, ...string[]];
    /**
     * The ports NOT exposed in the container.
     *
     * @minItems 1
     */
    unexposedPorts?: [string, ...string[]];
    /**
     * The volumes exposed in the container.
     *
     * @minItems 1
     */
    volumes?: [string, ...string[]];
    /**
     * The volumes NOT exposed in the container
     *
     * @minItems 1
     */
    unmountedVolumes?: [string, ...string[]];
    /**
     * The default working directory of the container.
     */
    workdir?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * A list of environment variables can optionally be specified as part of the test setup.
   *
   * @minItems 1
   */
  globalEnvVars?: [DefinitionsEnvVar, ...DefinitionsEnvVar[]];
  /**
   * Options for the container that the tests run in, only supported with the `docker` driver
   * https://github.com/GoogleContainerTools/container-structure-test#additional-options
   */
  containerRunOptions?: {
    /**
     * Set the --user/-u flag
     */
    user?: string;
    /**
     * Set the --privileged flag
     */
    privileged?: boolean;
    /**
     * Set the --tty flag
     */
    allocateTty?: boolean;
    /**
     * Load environment variables from this file and pass them to the container (same as --env-file)
     */
    envFile?: string;
    /**
     * Names of environment variables to read from the environment and pass to the container (same as --env/-e)
     */
    envVars?: string[];
    /**
     * Linux capabilities to add (--cap-add)
     */
    capabilities?: string[];
    /**
     * Volumes to bind mount (--volume/-v)
     */
    bindMounts?: string[];
  };
}
export interface DefinitionsEnvVar {
  /**
   * The name of the environment variables
   */
  key: string;
  /**
   * The value of the environment variable
   */
  value: string;
}
export interface DefinitionsLabel {
  /**
   * The name of the label
   */
  key: string;
  /**
   * The value of the label
   */
  value: string;
  /**
   * Interpreted the value as regex
   */
  isRegex?: boolean;
}
