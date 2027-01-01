/* eslint-disable */

/**
 * A GitHub app that closes abandoned issues and pull requests
 */
export type Stale = Configuration & {
  /**
   * Specify configuration settings that are specific to pull requests.
   */
  pulls?: Configuration;
  /**
   * Specify configuration settings that are specific to issues.
   */
  issues?: Configuration;
  [k: string]: unknown | undefined;
};
/**
 * Limit to only issues or pulls requests.
 */
export type Only = 'issues' | 'pulls';

export interface Configuration {
  /**
   * Number of days of inactivity before an Issue or Pull Request becomes stale.
   *
   * @default 60
   */
  daysUntilStale?: number;
  /**
   * Number of days of inactivity before an Issue or Pull Request with the stale label is closed.
   *
   * @default 7
   */
  daysUntilClose?: number | boolean;
  /**
   * Only issues or pull requests with all of these labels are check if stale.
   *
   * Items: Label
   *
   * @default []
   */
  onlyLabels?: string[];
  /**
   * Issues or Pull Requests with these labels will never be considered stale.
   *
   * Items: Label
   *
   * @default []
   */
  exemptLabels?: string[];
  /**
   * Set to true to ignore issues in a milestone.
   *
   * @default false
   */
  exemptProjects?: boolean;
  /**
   * Set to true to ignore issues with an assignee.
   *
   * @default false
   */
  exemptAssignees?: boolean;
  /**
   * Label to use when marking as stale.
   *
   * @default "wontfix"
   */
  staleLabel?: string;
  /**
   * Comment to post when marking as stale.
   */
  markComment?: string | boolean;
  /**
   * Comment to post when removing the stale label.
   */
  unmarkComment?: string | boolean;
  /**
   * Closed Comment
   *
   * Comment to post when closing a stale issue or pull request.
   */
  closeComment?: string | boolean;
  /**
   * Limit the number of actions per hour.
   *
   * @default 30
   */
  limitPerRun?: number;
  only?: Only;
  [k: string]: unknown | undefined;
}
