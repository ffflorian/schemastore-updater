/* eslint-disable */

export interface AIHarnessConfig {
  schemaVersion: 1;
  contextDir: string;
  /**
   * @default []
   */
  targets?: string[];
  posture?: 'vibe' | 'team' | 'enterprise';
  adopt?: {
    /**
     * @default []
     */
    acknowledged?: string[];
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
