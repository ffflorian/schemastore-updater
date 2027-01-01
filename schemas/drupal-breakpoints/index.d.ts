/* eslint-disable */

export interface JSONSchemaForDrupalBreakpointsFile {
  [k: string]:
    | {
        /**
         * A human readable label for the breakpoint
         */
        label?: string;
        /**
         * Media query text proper
         */
        mediaQuery?: string;
        /**
         * Positional weight (order) for the breakpoint
         */
        weight?: number;
        /**
         * Supported pixel resolution multipliers
         */
        multipliers?: string[];
        /**
         * Breakpoint group
         */
        group?: string;
      }
    | undefined;
}
