/* eslint-disable */

/**
 * Strategy for pruning or summarizing Tailwind CSS / className strings to optimize token consumption.
 */
export type TailwindCSSPruningMode = 'remove' | 'remove_aggr' | 'summarize' | 'preserve';

/**
 * Configuration schema for urai-ecma: AST commentary, pruning, and LLM context packaging engine for ECMAScript codebases (உரை - explanation & distillation).
 */
export interface UraiEcmaConfig {
  /**
   * Path or URL to the JSON schema definition for IDE validation and autocompletion.
   */
  $schema?: string;
  /**
   * Input Project Path
   *
   * Path to the project directory or single source file to be processed.
   */
  input_project: string;
  /**
   * Output File Path
   *
   * Target output file path for the generated Markdown documentation.
   *
   * @default "./output.md"
   */
  output_file: string;
  /**
   * Ollama Endpoint URL
   *
   * Local or remote Ollama server API base URL.
   *
   * @default "http://localhost:11434"
   */
  ollama_endpoint?: string;
  /**
   * Ollama model identifier to use for analysis and summarization tasks.
   *
   * @default "gemma4"
   */
  ollama_modelname?: string;
  /**
   * @default "remove"
   */
  tailwind_mode?: TailwindCSSPruningMode;
  /**
   * Tailwind Character Threshold
   *
   * Character length threshold to trigger Tailwind pruning.
   *
   * @default 96
   */
  tailwind_threshold?: number;
  /**
   * Summarize function block bodies using local Ollama or fallback to JSDoc comments.
   *
   * @default true
   */
  summarize_functions?: boolean;
  /**
   * Function Summarization Line Threshold
   *
   * Line count threshold to trigger function summarization.
   *
   * @default 5
   */
  summarize_functions_threshold?: number;
  /**
   * Extract and generate an API Route Table from Express, Fastify, Next.js, and NestJS source files.
   *
   * @default true
   */
  generate_route_table?: boolean;
  /**
   * Analyze React and React Native components and output detailed explanations.
   *
   * @default true
   */
  analyze_react_components?: boolean;
  /**
   * Generate ASCII File Structure and Module Dependency Graph.
   *
   * @default true
   */
  generate_file_graph?: boolean;
}
