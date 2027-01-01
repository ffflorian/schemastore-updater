/* eslint-disable */

export type RelativePath = string;
export type HttpsUrl = string;
/**
 * Starter prompt shown by Codex clients.
 */
export type DefaultPrompt = string | ([string] | [string, string] | [string, string, string]);
/**
 * Package-relative asset path.
 */
export type AssetPath = string;

/**
 * Manifest for an OpenAI Codex plugin.
 */
export interface CodexPluginManifest {
  /**
   * Optional plugin identifier.
   */
  id?: string;
  /**
   * Plugin identifier.
   */
  name: string;
  /**
   * Strict semantic version.
   */
  version: string;
  /**
   * Brief plugin description.
   */
  description: string;
  /**
   * Relative path, or a list of relative paths, to skill directories or files.
   */
  skills?: RelativePath | RelativePath[];
  /**
   * Relative path to a hooks file, inline hooks, or a list of either.
   */
  hooks?:
    | RelativePath
    | {
        [k: string]: unknown | undefined;
      }
    | RelativePath[]
    | {
        [k: string]: unknown | undefined;
      }[];
  /**
   * Relative path to the app manifest.
   */
  apps?: RelativePath;
  /**
   * Relative path to an MCP manifest or inline MCP server configuration.
   */
  mcpServers?:
    | RelativePath
    | {
        [k: string]: unknown | undefined;
      };
  interface: PluginInterface;
  author: {
    name: string;
    email?: string;
    url?: HttpsUrl;
  };
  /**
   * Plugin documentation URL.
   */
  homepage?: HttpsUrl;
  /**
   * Plugin source repository URL.
   */
  repository?: HttpsUrl;
  license?: string;
  keywords?: string[];
  /**
   * Settings grouped by namespace. OpenAI's own settings, such as onboardingSkill, review and publication, go under com.openai.
   */
  extensions?: {
    [k: string]: unknown | undefined;
  };
}
export interface PluginInterface {
  displayName: string;
  shortDescription: string;
  longDescription: string;
  developerName: string;
  category: string;
  capabilities: string[];
  websiteURL?: HttpsUrl;
  supportURL?: HttpsUrl;
  privacyPolicyURL?: HttpsUrl;
  termsOfServiceURL?: HttpsUrl;
  defaultPrompt?: DefaultPrompt;
  default_prompt?: DefaultPrompt;
  brandColor?: string;
  /**
   * Optional brand color used in dark mode.
   */
  brandColorDark?: string;
  composerIcon?: AssetPath;
  /**
   * Optional package-relative composer icon used in dark mode.
   */
  composerIconDark?: AssetPath;
  logo?: AssetPath;
  /**
   * Optional package-relative logo asset used in dark mode.
   */
  logoDark?: AssetPath;
  screenshots?: AssetPath[];
}
