/* eslint-disable */

export type TheOperatingSystemOfTheRemoteServer = 'Windows' | 'Linux';

export interface JSONSchemaForDrushSiteAliases {
  [k: string]:
    | {
        /**
         * The Drupal root for this site
         *
         * @default "/path/to/drupal/root"
         */
        root?: string;
        /**
         * The fully-qualified domain name of the remote system hosting the Drupal instance
         *
         * @default "my-server.com"
         */
        host?: string;
        /**
         * Site URI
         *
         * The value of uri should always be the same as when the site is being accessed from a web browser
         *
         * @default "https://example.com"
         */
        uri?: string;
        /**
         * The username to log in as when using ssh or rsync
         */
        user?: string;
        os?: TheOperatingSystemOfTheRemoteServer;
        ssh?: ContainsSettingsUsedToControlHowSshCommandsAreGeneratedWhenRunningRemoteCommands;
        paths?: AliasesForCommonRsyncTargets;
        command?: ContainsOptionsForSpecificCommands;
        docker?: {
          /**
           * The name of the container to run on
           */
          service?: string;
          exec?: {
            /**
             * Options for exec command
             */
            options?: string;
            [k: string]: unknown | undefined;
          };
          [k: string]: unknown | undefined;
        };
        /**
         * Vagrant transport
         */
        vagrant?: null;
        [k: string]: unknown | undefined;
      }
    | undefined;
}
export interface ContainsSettingsUsedToControlHowSshCommandsAreGeneratedWhenRunningRemoteCommands {
  /**
   * Additional commandline options for the ssh command itself
   */
  options?: string;
  /**
   * A flag to force Drush to always or never create a tty
   */
  tty?: boolean;
  [k: string]: unknown | undefined;
}
export interface AliasesForCommonRsyncTargets {
  /**
   * Path to the remote Drush command
   *
   * @default "/path/to/drush"
   */
  'drush-script'?: string;
  /**
   * A list of paths where Drush will search for alias files
   */
  'alias-path'?: string[];
  /**
   * Path to 'files' directory
   */
  files?: string;
  [k: string]: string | string[] | undefined;
}
export interface ContainsOptionsForSpecificCommands {
  [k: string]:
    | {
        [k: string]: unknown | undefined;
      }
    | undefined;
}
