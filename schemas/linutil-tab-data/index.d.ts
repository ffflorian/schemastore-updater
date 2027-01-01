/* eslint-disable */

export type StringProperty = string;
/**
 * The data of a tab
 */
export type DataData = [DataEntry, ...DataEntry[]];
/**
 * Preconditions of a tab entry
 */
export type Preconditions = [PreconditionEntry, ...PreconditionEntry[]];
/**
 * The entries of a tab entry
 */
export type Entries = [Entry, ...Entry[]];

/**
 * Tab data
 */
export interface TabData {
  /**
   * The name of a tab
   */
  name: StringProperty;
  /**
   * Whether the tab entries should be able to multi select
   */
  multi_selectable?: boolean;
  data: DataData;
}
/**
 * The data entry of a tab
 */
export interface DataEntry {
  /**
   * The name of a tab entry
   */
  name?: StringProperty;
  /**
   * The script run of a tab entry
   */
  script?: StringProperty;
  /**
   * Description of the tab entry
   */
  description?: StringProperty;
  /**
   * The task list of a tab entry
   */
  task_list?: StringProperty;
  preconditions?: Preconditions;
  entries?: Entries;
}
/**
 * The precondition entry of a tab entry
 */
export interface PreconditionEntry {
  /**
   * Whether to require the condition to match or not for a precondition entry
   */
  matches?: boolean;
  data?: PreconditionEntryData;
  /**
   * The values of a tab precondition entry
   *
   * Items: entry
   *
   * The entry of values
   */
  values?: [string, ...string[]];
}
/**
 * The data of a tab precondition entry
 */
export interface PreconditionEntryData {
  /**
   * The environment variable of a data
   */
  environment?: StringProperty;
  /**
   * The command pre-condition of a data
   */
  command_exists?: null;
  /**
   * The file pre-condition of a data
   */
  file?: StringProperty;
}
/**
 * The entry
 */
export interface Entry {
  /**
   * The name of a tab entry
   */
  name?: StringProperty;
  /**
   * The script run of a tab entry
   */
  script?: StringProperty;
  /**
   * Whether to require the condition to match or not for an entry
   */
  matches?: boolean;
  /**
   * Description of the tab entry
   */
  description?: StringProperty;
  /**
   * The task list of a tab entry
   */
  task_list?: StringProperty;
}
