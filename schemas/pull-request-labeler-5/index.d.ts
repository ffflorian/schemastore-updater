/* eslint-disable */

/**
 * A non-negative integer. Numeric strings are accepted by actions/labeler.
 */
export type NonNegativeInteger = number | string;
export type StringOrStringArray = string | string[];
export type All = Match[];
export type Any = Match[];
export type Label = (
  | {
      all: All;
      any?: never;
      'base-branch'?: never;
      'changed-files'?: never;
      'head-branch'?: never;
    }
  | {
      any: Any;
      all?: never;
      'base-branch'?: never;
      'changed-files'?: never;
      'head-branch'?: never;
    }
  | (Match & {
      all?: never;
      any?: never;
    })
)[];

/**
 * A GitHub Action for automatically labelling pull requests.
 */
export interface PullRequestLabeler {
  'changed-files-labels-limit'?: NonNegativeInteger;
  'max-files-changed'?: NonNegativeInteger;
  [k: string]: Label | NonNegativeInteger | undefined;
}
export interface Match {
  'changed-files'?: GlobRule[];
  'base-branch'?: StringOrStringArray;
  'head-branch'?: StringOrStringArray;
}
export interface GlobRule {
  'any-glob-to-any-file'?: StringOrStringArray;
  'any-glob-to-all-files'?: StringOrStringArray;
  'all-globs-to-any-file'?: StringOrStringArray;
  'all-globs-to-all-files'?: StringOrStringArray;
}
