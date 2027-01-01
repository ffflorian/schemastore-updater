/* eslint-disable */

export type NullableString = string | null;
export type Url = string | null;
/**
 * Shells where the current workflow is valid
 * https://github.com/warpdotdev/warp-workflows/blob/main/FORMAT.md#shells
 *
 * Items: A shell where the current workflow is valid
 * https://github.com/warpdotdev/warp-workflows/blob/main/FORMAT.md#shells
 */
export type Shells = ('Zsh' | 'zsh' | 'Bash' | 'bash' | 'Fish' | 'fish')[];
/**
 * Arguments of the current workflow
 * https://github.com/warpdotdev/warp-workflows/blob/main/FORMAT.md#arguments
 *
 * Items: An argument of the current workflow
 * https://github.com/warpdotdev/warp-workflows/blob/main/FORMAT.md#arguments
 */
export type Arguments = {
  /**
   * A name of the current argument
   * https://github.com/warpdotdev/warp-workflows/blob/main/FORMAT.md#argumentsname
   */
  name: string;
  /**
   * A description of the current argument
   * https://github.com/warpdotdev/warp-workflows/blob/main/FORMAT.md#argumentsdescription
   */
  description?: NullableString;
  /**
   * A default value of the current argument
   * https://github.com/warpdotdev/warp-workflows/blob/main/FORMAT.md#argumentsdefault_value
   */
  default_value?: boolean | number | string | null;
}[];

/**
 * A workflow
 */
export interface Workflow {
  /**
   * A name of the current workflow
   * https://github.com/warpdotdev/warp-workflows/blob/main/FORMAT.md#name
   */
  name: string;
  /**
   * A command of the current workflow
   * https://github.com/warpdotdev/warp-workflows/blob/main/FORMAT.md#command
   */
  command: string;
  /**
   * Tags of the current workflow
   * https://github.com/warpdotdev/warp-workflows/blob/main/FORMAT.md#tags
   *
   * Items: A tag of the current workflow
   * https://github.com/warpdotdev/warp-workflows/blob/main/FORMAT.md#tags
   */
  tags?: string[];
  /**
   * A description of the current workflow
   * https://github.com/warpdotdev/warp-workflows/blob/main/FORMAT.md#description
   */
  description?: NullableString;
  /**
   * A source url of the current workflow
   * https://github.com/warpdotdev/warp-workflows/blob/main/FORMAT.md#source_url
   */
  source_url?: Url;
  /**
   * An author of the current workflow
   * https://github.com/warpdotdev/warp-workflows/blob/main/FORMAT.md#author
   */
  author?: NullableString;
  /**
   * An author url of the current workflow
   * https://github.com/warpdotdev/warp-workflows/blob/main/FORMAT.md#author_url
   */
  author_url?: Url;
  shells?: Shells;
  arguments?: Arguments;
}
