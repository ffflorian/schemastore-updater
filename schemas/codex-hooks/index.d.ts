/* eslint-disable */

/**
 * Matcher groups for one Codex hook event.
 */
export type MatcherGroups = [MatcherGroup, ...MatcherGroup[]];
export type HookHandler = CommandHandler | SkippedHandler | McpToolHandler;

/**
 * Configuration for OpenAI Codex lifecycle hooks.
 * https://developers.openai.com/codex/hooks
 */
export interface CodexHooksConfiguration {
  /**
   * Hook event registrations grouped by Codex lifecycle event.
   */
  hooks: {
    /**
     * Runs when a Codex session starts. The matcher filters the start source, such as startup, resume, or clear.
     */
    SessionStart?: MatcherGroups;
    /**
     * Runs before supported tool calls. The matcher filters tool names and aliases.
     */
    PreToolUse?: MatcherGroups;
    /**
     * Runs before Codex asks for approval. The matcher filters tool names and aliases.
     */
    PermissionRequest?: MatcherGroups;
    /**
     * Runs after supported tool calls. The matcher filters tool names and aliases.
     */
    PostToolUse?: MatcherGroups;
    /**
     * Runs before conversation compaction. The matcher filters the compaction trigger, such as manual or auto.
     */
    PreCompact?: MatcherGroups;
    /**
     * Runs after conversation compaction. The matcher filters the compaction trigger, such as manual or auto.
     */
    PostCompact?: MatcherGroups;
    /**
     * Runs before a user prompt is submitted. Codex currently ignores matcher for this event.
     */
    UserPromptSubmit?: MatcherGroups;
    /**
     * Runs when a subagent starts. The matcher filters the subagent type.
     */
    SubagentStart?: MatcherGroups;
    /**
     * Runs when a subagent stops. The matcher filters the subagent type.
     */
    SubagentStop?: MatcherGroups;
    /**
     * Runs when a turn stops. Codex currently ignores matcher for this event.
     */
    Stop?: MatcherGroups;
    /**
     * Runs when the main thread ends. MCP tool hooks are not supported.
     */
    SessionEnd?: MatcherGroups &
      {
        hooks?: unknown[];
        [k: string]: unknown | undefined;
      }[];
    [k: string]:
      | MatcherGroups
      | (MatcherGroups &
          {
            hooks?: unknown[];
            [k: string]: unknown | undefined;
          }[])
      | undefined;
  };
}
/**
 * Matcher group that decides when one or more hook handlers run.
 */
export interface MatcherGroup {
  /**
   * Regex string that filters when hooks fire. Use *, an empty string, or omit matcher to match every supported occurrence.
   */
  matcher?: string;
  /**
   * Handlers to run when this matcher group matches.
   */
  hooks: [HookHandler, ...HookHandler[]];
  [k: string]: unknown | undefined;
}
/**
 * Command hook handler. Commands run with the session cwd as their working directory.
 */
export interface CommandHandler {
  /**
   * Run a command hook.
   */
  type: 'command';
  /**
   * Command to execute.
   */
  command: string;
  /**
   * Optional Windows-only command override.
   */
  commandWindows?: string;
  /**
   * Timeout in seconds. Codex uses 600 seconds when omitted.
   */
  timeout?: number;
  /**
   * Optional status text shown while the hook runs.
   */
  statusMessage?: string;
  /**
   * Parsed by Codex, but async command hooks are not supported yet and async handlers are skipped.
   */
  async?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Prompt and agent handlers are parsed by Codex but skipped in the current runtime.
 */
export interface SkippedHandler {
  type: 'prompt' | 'agent';
  [k: string]: unknown | undefined;
}
/**
 * Call a tool on an already-connected MCP server.
 */
export interface McpToolHandler {
  type: 'mcp_tool';
  /**
   * Name of an already-connected MCP server.
   */
  server: string;
  /**
   * Tool exposed by the selected MCP server.
   */
  tool: string;
  /**
   * Argument templates passed to the tool. Defaults to an empty object.
   */
  input?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Active execution timeout in seconds.
   */
  timeout?: number;
  /**
   * Optional status text shown while the hook runs.
   */
  statusMessage?: string;
  [k: string]: unknown | undefined;
}
