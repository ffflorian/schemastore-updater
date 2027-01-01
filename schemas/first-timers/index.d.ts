/* eslint-disable */

/**
 * A bot that helps onboarding new open-source contributors.
 */
export interface FirstTimersBot {
  /**
   * Sets the labels if "first-timers-only" is not what you are looking for.
   *
   * Items: Label
   */
  labels?: string[];
  /**
   * The path to your template, relative from the repository root.
   */
  template?: string;
  /**
   * Specify a different repository than where the problem is. The bot must be installed on the configured repository.
   */
  repository?: string;
}
