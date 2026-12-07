/* eslint-disable */

export interface ABCPlanRESTAPIReplaceSupplyPlanContentsResponse {
  /**
   * The address of the JSON Schema this response follows.
   */
  schemaRef: string;
  /**
   * The Supply Plan whose contents were replaced.
   */
  planID: string;
  /**
   * The Supply Plan schema version the stored contents now follow.
   */
  planSchema: string;
}
