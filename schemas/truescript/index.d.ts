/* eslint-disable */

/**
 * TrueScript version info. Format: "major.minor.patch"
 */
export type TrueScriptVersion = string;
/**
 * Unique ID (UUID4)
 */
export type UUID4 = string;
/**
 * TrueScript environment
 */
export type Environment = 'production' | 'staging' | 'development';
/**
 * Any monday.com ID
 */
export type MondayId = number;
/**
 * The result of the execution of the TrueScript
 */
export type Result = 'success' | 'error';

/**
 * The Ultimate Script Language for monday.com - © 2024 MakeITSimple
 */
export interface TrueScriptForTscriptFiles {
  /**
   * The minimal version to run this TrueScript. Format: "major.minor.patch"
   */
  truescript_version: TrueScriptVersion;
  /**
   * Unique ID of the TrueScript (UUID4)
   */
  id: UUID4;
  /**
   * Short description of the TrueScript
   */
  name: string;
  /**
   * A more detailed description of the TrueScript
   */
  description?: string;
  /**
   * Intended environment to run the TrueScript
   */
  environment: Environment;
  /**
   * The item's ID to execute the TrueScript upon
   */
  item_id: MondayId;
  /**
   * Parameters that will be passed to the TrueScript
   */
  params?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Free tags for any classification
   */
  tags?: string[];
  /**
   * The expected result when running this TrueScript
   */
  result?: {
    /**
     * The result of the execution of the TrueScript
     */
    result: Result;
    /**
     * The error info (when 'result=error')
     */
    error?: {
      additionalProperties?: unknown;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * The TrueScript itself
   */
  script: string | string[];
}
