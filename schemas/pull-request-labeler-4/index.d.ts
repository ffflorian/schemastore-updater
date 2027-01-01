/* eslint-disable */

export type Label =
  | string
  | (
      | string
      | {
          any?: string[];
          all?: string[];
          [k: string]: unknown | undefined;
        }
    )[];

/**
 * A GitHub Action for automatically labelling pull requests.
 */
export interface PullRequestLabeler {
  [k: string]: Label | undefined;
}
