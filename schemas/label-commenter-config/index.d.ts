/* eslint-disable */

export type Label = LabelType & {
  name?: string;
  [k: string]: unknown | undefined;
};
export type Locking = 'lock' | 'unlock';
export type Labels = Label[];

/**
 * Configuration for Actions Label Commenter, for posting messages triggered by labels.
 */
export interface LabelCommenterConfig {
  comment?: Comment;
  labels?: Labels;
  [k: string]: unknown | undefined;
}
export interface Comment {
  header?: string;
  footer?: string;
  [k: string]: unknown | undefined;
}
export interface LabelType {
  labeled?: LabelFor;
  unlabeled?: LabelFor;
  [k: string]: unknown | undefined;
}
export interface LabelFor {
  issue?: LabelItem;
  pr?: LabelItem;
  [k: string]: unknown | undefined;
}
export interface LabelItem {
  body?: string;
  action?: string;
  locking?: Locking;
  lock_reason?: string;
  [k: string]: unknown | undefined;
}
