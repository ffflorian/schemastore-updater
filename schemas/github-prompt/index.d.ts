/* eslint-disable */

/**
 * YAML prompt files used with GitHub Models (.prompt.yml / .prompt.yaml)
 */
export type GitHubModelsPromptFile = (
  | {
      responseFormat?: 'text' | 'json_object';
    }
  | {
      responseFormat: 'json_schema';
      /**
       * JSON schema for the response, written as a JSON string (for example with a YAML block scalar). Used when responseFormat is json_schema.
       */
      jsonSchema: string;
    }
) & {
  /**
   * Human-readable name of the prompt
   */
  name?: string;
  /**
   * Short description of what the prompt does
   */
  description?: string;
  /**
   * Model identifier (for example openai/gpt-4o-mini)
   */
  model?: string;
  /**
   * Model parameters such as temperature
   */
  modelParameters?: {
    /**
     * Sampling temperature
     */
    temperature?: number;
    /**
     * Nucleus sampling probability
     */
    topP?: number;
    /**
     * Maximum number of tokens to generate
     */
    maxTokens?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * Format of the model response. json_schema requires jsonSchema.
   */
  responseFormat?: 'text' | 'json_object' | 'json_schema';
  /**
   * JSON schema for the response, written as a JSON string (for example with a YAML block scalar). Used when responseFormat is json_schema.
   */
  jsonSchema?: string;
  /**
   * Prompt templates with simple {{variable}} placeholders
   */
  messages: [
    {
      /**
       * Message role (commonly system, user, or assistant)
       */
      role: string;
      content: string;
      [k: string]: unknown | undefined;
    },
    ...{
      /**
       * Message role (commonly system, user, or assistant)
       */
      role: string;
      content: string;
      [k: string]: unknown | undefined;
    }[]
  ];
  /**
   * Sample inputs and expected outputs for evaluation
   */
  testData?: {
    input?: unknown;
    expected?: unknown;
    [k: string]: unknown | undefined;
  }[];
  /**
   * Evaluator definitions for prompt tests
   */
  evaluators?: {
    name: string;
    string?: {
      startsWith?: string;
      endsWith?: string;
      contains?: string;
      equals?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * Evaluator that asks a model to grade the response
     */
    llm?: {
      /**
       * Model that grades the response
       */
      modelId: string;
      /**
       * Grading prompt; can use {{input}}, {{expected}} and {{completion}}
       */
      prompt: string;
      /**
       * Possible grades and their scores
       */
      choices: {
        choice: string;
        score: number;
        [k: string]: unknown | undefined;
      }[];
      /**
       * System prompt for the grading model
       */
      systemPrompt?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * Built-in evaluator to use
     */
    uses?: string;
    [k: string]: unknown | undefined;
  }[];
  [k: string]: unknown | undefined;
};
