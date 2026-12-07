/* eslint-disable */

export type Rule =
  | [0 | 1 | 2]
  | [0 | 1 | 2, 'always' | 'never']
  | [
      0 | 1 | 2,
      'always' | 'never',
      {
        [k: string]: unknown | undefined;
      }
    ];

export interface HttpsJsonSchemastoreOrgCommitlintrcJson {
  $schema?: string;
  /**
   * Resolvable ids to commitlint configurations to extend
   */
  extends?: string[] | string;
  /**
   * Resolvable id to conventional-changelog parser preset to import and use
   */
  parserPreset?:
    | string
    | {
        name?: string;
        path?: string;
        parserOpts?: unknown;
        parser?: unknown;
        presetConfig?: unknown;
      };
  /**
   * Custom URL to show upon failure
   */
  helpUrl?: string;
  /**
   * Resolvable id to package, from node_modules, which formats the output
   */
  formatter?: string;
  /**
   * Rules to check against
   */
  rules?: {
    [k: string]: Rule | undefined;
  };
  /**
   * Resolvable ids or inline plugin objects for commitlint plugins
   */
  plugins?: (
    | string
    | {
        rules: {
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      }
  )[];
  /**
   * Additional commits to ignore, defined by ignore matchers
   */
  ignores?: unknown[];
  /**
   * Whether commitlint uses the default ignore rules
   */
  defaultIgnores?: boolean;
  /**
   * Interactive prompt configuration used by @commitlint/prompt and @commitlint/cz-commitlint
   */
  prompt?: {
    settings?: {
      scopeEnumSeparator?: string;
      enableMultipleScopes?: boolean;
      useExclamationMark?: boolean;
      [k: string]: unknown | undefined;
    };
    messages?: {
      [k: string]: string | undefined;
    };
    questions?: {
      [k: string]:
        | {
            description?: string;
            messages?: {
              [k: string]: string | undefined;
            };
            enum?: {
              [k: string]:
                | {
                    description?: string;
                    title?: string;
                    emoji?: string;
                    [k: string]: unknown | undefined;
                  }
                | undefined;
            };
            emojiInHeader?: boolean;
            [k: string]: unknown | undefined;
          }
        | undefined;
    };
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
