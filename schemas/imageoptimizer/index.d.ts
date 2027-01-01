/* eslint-disable */

/**
 * Schema for imageoptimizer.json files
 */
export interface Imageoptimizer {
  /**
   * An array of optimization rules
   */
  optimizations?: [
    {
      /**
       * An array of globbing patterns of files/folders to include in the optimization
       */
      includes: string[];
      /**
       * An array of globbing patterns of files/folders to exclude in the optimization
       *
       * @default ["node_modules","bower_components","jspm_packages"]
       */
      excludes?: string[];
      /**
       * When set to true, images are compressed a lot more but with a slight quality loss that may not be visible to the human eye.
       *
       * @default false
       */
      lossy?: boolean;
      [k: string]: unknown | undefined;
    },
    ...{
      /**
       * An array of globbing patterns of files/folders to include in the optimization
       */
      includes: string[];
      /**
       * An array of globbing patterns of files/folders to exclude in the optimization
       *
       * @default ["node_modules","bower_components","jspm_packages"]
       */
      excludes?: string[];
      /**
       * When set to true, images are compressed a lot more but with a slight quality loss that may not be visible to the human eye.
       *
       * @default false
       */
      lossy?: boolean;
      [k: string]: unknown | undefined;
    }[]
  ];
  [k: string]: unknown | undefined;
}
