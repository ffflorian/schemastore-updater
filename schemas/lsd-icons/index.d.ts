/* eslint-disable */

/**
 * Icon theme configuration for lsd.
 */
export interface LsdIconsYaml {
  /**
   * Icon overrides keyed by file or directory name.
   */
  name?: IconMap;
  /**
   * Icon overrides keyed by file extension.
   */
  extension?: IconMap;
  /**
   * Icon overrides keyed by filesystem entry type.
   */
  filetype?: {
    dir?: string;
    file?: string;
    pipe?: string;
    socket?: string;
    executable?: string;
    'device-char'?: string;
    'device-block'?: string;
    special?: string;
    'symlink-dir'?: string;
    'symlink-file'?: string;
  };
}
export interface IconMap {
  [k: string]: string | undefined;
}
