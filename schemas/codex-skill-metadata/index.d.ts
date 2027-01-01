/* eslint-disable */

/**
 * External tools the skill depends on.
 * https://developers.openai.com/codex/skills#optional-metadata
 */
export type Tools = ToolDependency[];

/**
 * Metadata for OpenAI Codex skills.
 * https://developers.openai.com/codex/skills#optional-metadata
 */
export interface CodexSkillMetadata {
  /**
   * schema reference
   *
   * JSON Schema reference for editor autocomplete and validation.
   * https://developers.openai.com/codex/skills#optional-metadata
   */
  $schema?: string;
  dependencies?: Dependencies;
  interface?: Interface;
  policy?: Policy;
  [k: string]: unknown | undefined;
}
/**
 * Tool dependencies used by the skill.
 * https://developers.openai.com/codex/skills#optional-metadata
 */
export interface Dependencies {
  tools?: Tools;
  [k: string]: unknown | undefined;
}
/**
 * External tool dependency declaration.
 * https://developers.openai.com/codex/skills#optional-metadata
 */
export interface ToolDependency {
  /**
   * Human-readable explanation of the dependency.
   * https://developers.openai.com/codex/skills#optional-metadata
   */
  description?: string;
  /**
   * Connection type for the dependency. The currently documented MCP transport is streamable_http.
   * https://developers.openai.com/codex/skills#optional-metadata
   */
  transport?: string;
  /**
   * Dependency category. The currently documented value is mcp.
   * https://developers.openai.com/codex/skills#optional-metadata
   */
  type: string;
  /**
   * Dependency server URL.
   * https://developers.openai.com/codex/skills#optional-metadata
   */
  url?: string;
  /**
   * Identifier of the tool or dependency.
   * https://developers.openai.com/codex/skills#optional-metadata
   */
  value: string;
  [k: string]: unknown | undefined;
}
/**
 * UI metadata shown by Codex clients.
 * https://developers.openai.com/codex/skills#optional-metadata
 */
export interface Interface {
  /**
   * Hex color used for UI accents, such as badges.
   * https://developers.openai.com/codex/skills#optional-metadata
   */
  brand_color?: string;
  /**
   * Default prompt snippet inserted when invoking the skill.
   * https://developers.openai.com/codex/skills#optional-metadata
   */
  default_prompt?: string;
  /**
   * Human-facing skill name shown in UI skill lists and chips.
   * https://developers.openai.com/codex/skills#optional-metadata
   */
  display_name?: string;
  /**
   * large icon
   *
   * Path to a large icon asset, relative to the skill directory.
   * https://developers.openai.com/codex/skills#optional-metadata
   */
  icon_large?: string;
  /**
   * small icon
   *
   * Path to a small icon asset, relative to the skill directory.
   * https://developers.openai.com/codex/skills#optional-metadata
   */
  icon_small?: string;
  /**
   * Human-facing short description for quick scanning.
   * https://developers.openai.com/codex/skills#optional-metadata
   */
  short_description?: string;
  [k: string]: unknown | undefined;
}
/**
 * Skill invocation policy.
 * https://developers.openai.com/codex/skills#optional-metadata
 */
export interface Policy {
  /**
   * When false, Codex will not implicitly invoke the skill based on the user prompt. Explicit $skill invocation still works.
   * https://developers.openai.com/codex/skills#optional-metadata
   */
  allow_implicit_invocation?: boolean;
  [k: string]: unknown | undefined;
}
