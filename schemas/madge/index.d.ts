/* eslint-disable */

/**
 * Configuration for Madge module dependency analysis.
 * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
 */
export interface MadgeConfiguration {
  /**
   * URI of the JSON Schema used to validate this configuration.
   * https://json-schema.org/understanding-json-schema/reference/schema.html
   */
  $schema?: string;
  /**
   * Base directory to use when resolving paths.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default null
   */
  baseDir?: string | null;
  /**
   * Whether to include shallow npm dependencies in the graph.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default false
   */
  includeNpm?: boolean;
  /**
   * File extensions to analyze, without leading periods.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default ["js"]
   */
  fileExtensions?: string[];
  /**
   * Regular expression strings used to exclude modules, or false to disable exclusions.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default false
   */
  excludeRegExp?: string[] | false;
  /**
   * Path to a RequireJS configuration used to resolve aliased modules.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default null
   */
  requireConfig?: string | null;
  /**
   * Path to a webpack configuration used to resolve aliased modules.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default null
   */
  webpackConfig?: string | null;
  /**
   * Path to a TypeScript configuration or an embedded TypeScript configuration object.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default null
   */
  tsConfig?:
    | string
    | {
        [k: string]: unknown | undefined;
      }
    | null;
  /**
   * Graphviz layout engine used to render the graph. Common values are dot, neato, fdp, sfdp, twopi, and circo.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default "dot"
   */
  layout?: string;
  /**
   * Graph layout direction. Common Graphviz values are TB, BT, LR, and RL.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default "LR"
   */
  rankdir?: string;
  /**
   * Font name used in the graph.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default "Arial"
   */
  fontName?: string;
  /**
   * Font size used in the graph.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default "14px"
   */
  fontSize?: string;
  /**
   * Graph background color in any syntax supported by Graphviz.
   * https://github.com/pahen/madge/blob/v8.0.0/lib/api.js#L9-L30
   *
   * @default "#111111"
   */
  backgroundColor?: string;
  /**
   * Graphviz shape used for nodes.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default "box"
   */
  nodeShape?: string;
  /**
   * Graphviz style used for nodes.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default "rounded"
   */
  nodeStyle?: string;
  /**
   * Default node color in any syntax supported by Graphviz.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default "#c6c5fe"
   */
  nodeColor?: string;
  /**
   * Color used for nodes with no dependencies.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default "#cfffac"
   */
  noDependencyColor?: string;
  /**
   * Color used for nodes involved in circular dependencies.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default "#ff6c60"
   */
  cyclicNodeColor?: string;
  /**
   * Color used for graph edges.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default "#757575"
   */
  edgeColor?: string;
  /**
   * Additional Graphviz graph, edge, and node attributes, or false to use only Madge defaults.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default false
   */
  graphVizOptions?: GraphVizOptions | false;
  /**
   * Directory containing the Graphviz executables, or false or null to use executables from PATH.
   * https://github.com/pahen/madge/blob/v8.0.0/lib/graph.js#L21-L36
   *
   * @default false
   */
  graphVizPath?: string | false | null;
  /**
   * Parser-specific detective options passed to dependency-tree, or false to use parser defaults.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default false
   */
  detectiveOptions?: DetectiveOptions | false;
  /**
   * Disables the programmatic dependency filter. Functions are supported by the JavaScript API but cannot be represented in JSON configuration.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default false
   */
  dependencyFilter?: false;
  [k: string]: unknown | undefined;
}
export interface GraphVizOptions {
  /**
   * Graph-level Graphviz attributes.
   * https://github.com/pahen/madge/blob/v8.0.0/lib/graph.js#L45-L74
   */
  G?: GraphVizAttributes;
  /**
   * Edge-level Graphviz attributes.
   * https://github.com/pahen/madge/blob/v8.0.0/lib/graph.js#L45-L74
   */
  E?: GraphVizAttributes;
  /**
   * Node-level Graphviz attributes.
   * https://github.com/pahen/madge/blob/v8.0.0/lib/graph.js#L45-L74
   */
  N?: GraphVizAttributes;
  [k: string]: unknown | undefined;
}
/**
 * Graphviz attributes forwarded to the renderer.
 * https://github.com/pahen/madge/blob/v8.0.0/lib/graph.js#L45-L74
 */
export interface GraphVizAttributes {
  [k: string]: string | number | boolean | undefined;
}
export interface DetectiveOptions {
  es6?: DetectiveParserOptions;
  ts?: DetectiveParserOptions;
  tsx?: DetectiveParserOptions;
  [k: string]: unknown | undefined;
}
export interface DetectiveParserOptions {
  /**
   * Whether to detect ES module and CommonJS imports in the same file.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#using-mixed-import-syntax-in-the-same-file
   */
  mixedImports?: boolean;
  /**
   * Whether to ignore type-only imports.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#how-to-ignore-import-type-statements-in-es6--flow
   */
  skipTypeImports?: boolean;
  /**
   * Whether to ignore dynamic imports.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#how-to-ignore-dynamic-imports-in-typescript
   */
  skipAsyncImports?: boolean;
  [k: string]: unknown | undefined;
}
