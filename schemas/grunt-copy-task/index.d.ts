/* eslint-disable */

export interface JSONSchemaForTheGruntCopyTask {
  options?: Options;
  [k: string]:
    | ((FileFormat | Dynamic) & {
        options?: Options;
        [k: string]: unknown | undefined;
      })
    | Options
    | undefined;
}
/**
 * Set the options for grunt-contrib-copy
 */
export interface Options {
  /**
   * Skip processing files that match a glob or list of globs. Set to true to skip processing all files.
   * https://gruntjs.com/api/grunt.file#grunt.file.copy
   */
  noProcess?: boolean | string | string[];
  /**
   * The file encoding to copy files with.
   */
  encoding?: string;
  /**
   * Set to true to preserve the source permissions, or specify a numeric mode or an octal string such as '0644'.
   * https://github.com/gruntjs/grunt-contrib-copy#mode
   *
   * @default false
   */
  mode?: boolean | number | string;
  /**
   * Preserve timestamps when copying files without changing their names or contents.
   * https://github.com/gruntjs/grunt-contrib-copy#timestamp
   *
   * @default false
   */
  timestamp?: boolean;
  [k: string]: unknown | undefined;
}
export interface FileFormat {
  files?:
    | {
        [k: string]: [string, ...string[]] | string | undefined;
      }
    | Dynamic[];
  [k: string]: unknown | undefined;
}
export interface Dynamic {
  /**
   * Must be set to true to use properties other than 'src' and 'dest'
   *
   * @default false
   */
  expand?: boolean;
  /**
   * All 'src' matches are relative to (but don't include) this path
   */
  cwd?: string;
  /**
   * Destination path prefix.
   */
  dest?: string;
  /**
   * Replace any existing extension with this value in generated 'dest' paths.
   */
  ext?: string;
  /**
   * Used to indicate where the period indicating the extension is located.
   *
   * @default "first"
   */
  extDot?: 'first' | 'last';
  /**
   * The 'filter' property can help you target files with a greater level of detail
   */
  filter?: 'isFile' | 'isDirectory' | 'isBlockDevice' | 'isCharacterDevice' | 'isSymbolicLink' | 'isFIFO' | 'isSocket';
  /**
   * Remove all path parts from generated 'dest' paths
   *
   * @default false
   */
  flatten?: boolean;
  /**
   * If set, patterns without slashes will be matched against the basename of the path if it contains slashes. For example, 'a?b' would match the path '/xyz/123/acb', but not '/xyz/acb/123'.
   *
   * @default false
   */
  matchBase?: boolean;
  /**
   * If set to 'true' then the operation will include non-matching patterns. Combined with grunt's '--verbose' flag, this option can help debug file path issues.
   *
   * @default false
   */
  nonull?: boolean;
  /**
   * This function is called for each matched 'src' file, (after extension renaming and flattening).
   */
  rename?: string;
  /**
   * Pattern(s) to match, relative to the 'cwd'.
   */
  src: [string, ...string[]];
  [k: string]: unknown | undefined;
}
