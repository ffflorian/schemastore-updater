/* eslint-disable */

/**
 * An alias of the current directory
 * https://github.com/sebglazebrook/aliases#usage
 */
export interface Alias {
  [k: string]: Alias1 | undefined;
}
/**
 * An alias of the current directory
 * https://github.com/sebglazebrook/aliases#usage
 *
 * This interface was referenced by `Alias`'s JSON-Schema definition
 * via the `patternProperty` "^[^ ]+$".
 */
export interface Alias1 {
  /**
   * A command of the current alias
   * https://github.com/sebglazebrook/aliases#usage
   */
  command: string;
  /**
   * Whether to confirm a command execution of the current alias
   * https://github.com/sebglazebrook/aliases#usage
   *
   * @default false
   */
  confirm?: boolean;
  /**
   * A confirmation message of the current alias
   * https://github.com/sebglazebrook/aliases#usage
   */
  confirmation_message?: string;
  /**
   * A conditional of the current alias
   * https://github.com/sebglazebrook/aliases#usage
   */
  conditional?: string;
  /**
   * A backout of the current alias
   * https://github.com/sebglazebrook/aliases#usage
   */
  backout_seconds?: number;
  /**
   * conditional
   *
   * A unit test of the current alias
   * https://github.com/sebglazebrook/aliases#usage
   */
  unit_test?: string;
  /**
   * Whether to display a command before execution of the current alias
   * https://github.com/sebglazebrook/aliases#usage
   *
   * @default false
   */
  quiet?: boolean;
}
