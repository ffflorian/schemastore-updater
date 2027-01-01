/* eslint-disable */

export interface OneChangelogSchema01 {
  /**
   * Short description of change
   *
   * @default "Short description of change"
   */
  name: string;
  /**
   * Jira issue key
   *
   * @default "UNITYONE-000"
   */
  jira?: string;
  tag: 'PATCH' | 'MINOR' | 'MAJOR';
  /**
   * Indicates changes in front (app) apis
   *
   * @default false
   */
  apiChange?: boolean;
  /**
   * Indicates changes in integration apis
   *
   * @default false
   */
  integrationApiChange?: boolean;
  /**
   * Detailed description of change
   *
   * @default "Detailed description of change. (optional). Can be multiline."
   */
  description?: string;
  [k: string]: unknown | undefined;
}
