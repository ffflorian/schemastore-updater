/* eslint-disable */

export interface DotnetTools {
  /**
   * .NET Tools Manifest Version
   *
   * Specifies the version of the local tool manifest file format.
   */
  version: number;
  /**
   * Root/Top-Most Manifest File Indicator
   *
   * Indicates whether this is the root manifest file. If true, dotnet will not continue to search parent directories for additional dotnet-tools.json files.
   */
  isRoot: boolean;
  tools: LocalTools;
  [k: string]: unknown | undefined;
}
/**
 * Mappings of .NET CLI tools that are available locally for the project. Each entry specifies a tool accessible by its NuGet package ID.
 */
export interface LocalTools {
  [k: string]: ToolConfiguration | undefined;
}
/**
 * Represents a single .NET CLI tool with its specific settings and commands.
 */
export interface ToolConfiguration {
  /**
   * Tool NuGet Version
   *
   * The NuGet package version of the local tool.
   */
  version: string;
  /**
   * Available Tool Commands
   *
   * Commands provided by the local tool.
   *
   * Items: Tool Command
   *
   * Invoke a command named dotnet-<name> as dotnet <name>. Other commands can be invoked by their command name.
   */
  commands: [string, ...string[]];
  /**
   * Allow roll-forward
   *
   * Allow tool to use a newer version of the .NET runtime if the runtime it targets isn't installed.
   */
  rollForward?: boolean;
  [k: string]: unknown | undefined;
}
