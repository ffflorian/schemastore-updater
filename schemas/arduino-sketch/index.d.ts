/* eslint-disable */

export type Library =
  | LibraryReference
  | {
      /**
       * Library from the Arduino Libraries Index that is only required by other libraries, followed by the version in parentheses.
       * https://docs.arduino.cc/arduino-cli/sketch-project-file/#build-profiles
       */
      dependency: LibraryReference;
      [k: string]: unknown | undefined;
    }
  | {
      /**
       * Path to a library in the filesystem, absolute or relative to the sketch folder.
       * https://docs.arduino.cc/arduino-cli/sketch-project-file/#build-profiles
       */
      dir: string;
      [k: string]: unknown | undefined;
    };
export type LibraryReference = string;

/**
 * Build profiles and default Arduino CLI flags for an Arduino sketch.
 * https://docs.arduino.cc/arduino-cli/sketch-project-file/
 */
export interface ArduinoSketchProjectFile {
  /**
   * Build profiles by name.
   * https://docs.arduino.cc/arduino-cli/sketch-project-file/#build-profiles
   */
  profiles?: {
    [k: string]: Profile | undefined;
  } | null;
  /**
   * Default value of the `--profile` flag.
   * https://docs.arduino.cc/arduino-cli/sketch-project-file/#default-flags-for-arduino-cli-usage
   */
  default_profile?: string;
  /**
   * Default value of the `--fqbn` flag.
   * https://docs.arduino.cc/arduino-cli/sketch-project-file/#default-flags-for-arduino-cli-usage
   */
  default_fqbn?: string;
  /**
   * Default value of the `--programmer` flag.
   * https://docs.arduino.cc/arduino-cli/sketch-project-file/#default-flags-for-arduino-cli-usage
   */
  default_programmer?: string;
  /**
   * Default value of the `--port` flag.
   * https://docs.arduino.cc/arduino-cli/sketch-project-file/#default-flags-for-arduino-cli-usage
   */
  default_port?: string;
  /**
   * Default values of the `--config` flag of the `monitor` command.
   * https://docs.arduino.cc/arduino-cli/sketch-project-file/#default-flags-for-arduino-cli-usage
   */
  default_port_config?: PortConfig;
  /**
   * Default value of the `--protocol` flag.
   * https://docs.arduino.cc/arduino-cli/sketch-project-file/#default-flags-for-arduino-cli-usage
   */
  default_protocol?: string;
  [k: string]: unknown | undefined;
}
export interface Profile {
  /**
   * Free text comments about the profile.
   * https://docs.arduino.cc/arduino-cli/sketch-project-file/#build-profiles
   */
  notes?: string;
  /**
   * Fully qualified board name to build for.
   * https://docs.arduino.cc/arduino-cli/sketch-project-file/#build-profiles
   */
  fqbn?: string | null;
  /**
   * Programmer to use.
   * https://docs.arduino.cc/arduino-cli/sketch-project-file/#build-profiles
   */
  programmer?: string;
  /**
   * Target platform, followed by the platforms it depends on. Either all of them have a version or none.
   * https://docs.arduino.cc/arduino-cli/sketch-project-file/#build-profiles
   */
  platforms?: Platform[];
  /**
   * Libraries required to build the sketch.
   * https://docs.arduino.cc/arduino-cli/sketch-project-file/#build-profiles
   */
  libraries?: Library[] | null;
  /**
   * Port used to upload to and monitor the board.
   * https://docs.arduino.cc/arduino-cli/sketch-project-file/#build-profiles
   */
  port?: string;
  /**
   * Port settings used by the `monitor` command.
   * https://docs.arduino.cc/arduino-cli/sketch-project-file/#build-profiles
   */
  port_config?: PortConfig;
  /**
   * Protocol of the port used to upload to and monitor the board.
   * https://docs.arduino.cc/arduino-cli/sketch-project-file/#build-profiles
   */
  protocol?: string;
  [k: string]: unknown | undefined;
}
export interface Platform {
  /**
   * Platform identifier, followed by the version in parentheses. Without a version, the platform installed on the system is used.
   * https://docs.arduino.cc/arduino-cli/sketch-project-file/#build-profiles
   */
  platform: string;
  /**
   * Index URL to download the platform from. Not needed for the official `arduino` platforms.
   * https://docs.arduino.cc/arduino-cli/sketch-project-file/#build-profiles
   */
  platform_index_url?: string;
  [k: string]: unknown | undefined;
}
export interface PortConfig {
  [k: string]: string | number | boolean | undefined;
}
