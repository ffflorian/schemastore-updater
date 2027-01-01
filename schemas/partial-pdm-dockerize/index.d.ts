/* eslint-disable */

export type Selector = FnmatchFilter | FnmatchFilter[];
/**
 * A Unix filename pattern filter
 */
export type FnmatchFilter = string;

export interface PartialPdmDockerize {
  /**
   * fnmatch filter patterns for included PDM scripts
   */
  include?: Selector;
  /**
   * fnmatch filter patterns for excluded PDM scripts
   */
  exclude?: Selector;
  /**
   * fnmatch filter patterns for included binaries
   */
  include_bins?: Selector;
  /**
   * fnmatch filter patterns for excluded binaries
   */
  exclude_bins?: Selector;
  /**
   * Path to a file with environment variables
   */
  env_file?: string;
  /**
   * Environment variables applied when running the script
   */
  env?: {
    [k: string]: string | undefined;
  };
}
