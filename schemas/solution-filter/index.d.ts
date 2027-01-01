/* eslint-disable */

export interface JSONSchemaForMSBuildSolutionFilters {
  /**
   * Solution filter description
   */
  solution: {
    /**
     * Path to filtered solution. Should be relative to current .slnf
     */
    path: string;
    /**
     * Projects included in the filtered solution. Project paths are relative to the solution file.
     */
    projects: string[];
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
