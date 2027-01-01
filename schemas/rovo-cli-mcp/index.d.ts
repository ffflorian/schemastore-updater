/* eslint-disable */

/**
 * Model Context Protocol server configuration for Atlassian Rovo CLI.
 * https://community.atlassian.com/forums/discussion/3315222/introducing-rovo-cli-beta
 */
export interface RovoCliMcp {
  /**
   * MCP servers keyed by server name.
   */
  mcpServers?: {
    [k: string]:
      | {
          /**
           * Transport used to communicate with the server.
           */
          transport?: string;
          /**
           * Command to launch the stdio server.
           */
          command?: string;
          /**
           * Arguments passed to the server command.
           */
          args?: string[];
          /**
           * Environment variables passed to the server process.
           */
          env?: {
            [k: string]: string | undefined;
          };
          /**
           * Endpoint for an HTTP or SSE server.
           */
          url?: string;
          /**
           * Request headers sent to the remote server.
           */
          headers?: {
            [k: string]: string | undefined;
          };
          /**
           * Include the server's instructions in the agent's system prompt.
           *
           * @default true
           */
          enable_instructions?: boolean;
          [k: string]: unknown | undefined;
        }
      | undefined;
  };
  [k: string]: unknown | undefined;
}
