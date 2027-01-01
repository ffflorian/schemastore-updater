/* eslint-disable */

export type RuleIDToAttachToFindings = string;
export type GeneralPatternContent = unknown;
export type ReturnFindingWhereAnyOfTheNestedConditionsAreTrue = (
  | (Patterns & {
      pattern?: never;
      'pattern-either'?: never;
      'pattern-inside'?: never;
      'pattern-regex'?: never;
      'semgrep-internal-pattern-anywhere'?: never;
    })
  | (PatternEither & {
      pattern?: never;
      'pattern-inside'?: never;
      'pattern-regex'?: never;
      patterns?: never;
      'semgrep-internal-pattern-anywhere'?: never;
    })
  | (PatternInside & {
      pattern?: never;
      'pattern-either'?: never;
      'pattern-regex'?: never;
      patterns?: never;
      'semgrep-internal-pattern-anywhere'?: never;
    })
  | (SemgrepInternalPatternAnywhere & {
      pattern?: never;
      'pattern-either'?: never;
      'pattern-inside'?: never;
      'pattern-regex'?: never;
      patterns?: never;
    })
  | (Pattern & {
      'pattern-either'?: never;
      'pattern-inside'?: never;
      'pattern-regex'?: never;
      patterns?: never;
      'semgrep-internal-pattern-anywhere'?: never;
    })
  | (PatternRegex & {
      pattern?: never;
      'pattern-either'?: never;
      'pattern-inside'?: never;
      patterns?: never;
      'semgrep-internal-pattern-anywhere'?: never;
    })
)[];
export type AnalyzerToUse =
  | 'entropy'
  | 'entropy_v2'
  | 'redos'
  | {
      kind: 'entropy';
    }
  | {
      kind: 'entropy_v2';
      mode?: 'lax' | 'strict' | 'default';
    }
  | {
      kind: 'redos';
    };
export type MatchMetavariableValueWithAPatternFormula = (
  | ({
      patterns?: never;
      'pattern-either'?: never;
      'pattern-regex'?: never;
    } & {
      /**
       * Return finding where Semgrep pattern matches exactly
       */
      pattern: string;
    })
  | ({
      pattern?: never;
      'pattern-either'?: never;
      'pattern-regex'?: never;
    } & {
      patterns: ReturnFindingWhereAllOfTheNestedConditionsAreTrue;
    })
  | ({
      pattern?: never;
      patterns?: never;
      'pattern-regex'?: never;
    } & {
      'pattern-either': ReturnFindingWhereAnyOfTheNestedConditionsAreTrue;
    })
  | ({
      pattern?: never;
      patterns?: never;
      'pattern-either'?: never;
    } & {
      /**
       * Return finding where regular expression matches exactly
       */
      'pattern-regex': string;
    })
) & {
  /**
   * Metavariable to match
   */
  metavariable: string;
  language?: string;
  /**
   * Return finding where Semgrep pattern matches exactly
   */
  pattern?: string;
  /**
   * Return finding where regular expression matches exactly
   */
  'pattern-regex'?: string;
  patterns?: ReturnFindingWhereAllOfTheNestedConditionsAreTrue;
  'pattern-either'?: ReturnFindingWhereAnyOfTheNestedConditionsAreTrue;
};
export type FilterForMetavariablesWithACertainType = (
  | {
      /**
       * Type expression
       */
      type: string;
      types?: never;
    }
  | {
      /**
       * Type expressions
       */
      types: string[];
      type?: never;
    }
) & {
  /**
   * Metavariable to match
   */
  metavariable?: string;
  /**
   * Type expression
   */
  type?: string;
  /**
   * Type expressions
   */
  types?: string[];
  language?: string;
};
export type SemgrepInternalMetavariableNameFilterForMetavariablesWithACertainKind = (
  | {
      /**
       * Kind keyword
       */
      kind: string;
    }
  | {
      /**
       * A module name
       */
      module: string;
      modules?: never;
    }
  | {
      /**
       * A list of module names
       */
      modules: string[];
      module?: never;
    }
  | {
      /**
       * A fully qualified name
       */
      fqn: string;
      fqns?: never;
    }
  | {
      /**
       * A list of fully qualified names
       */
      fqns: string[];
      fqn?: never;
    }
) & {
  /**
   * Metavariable to match
   */
  metavariable: string;
  /**
   * Kind keyword
   */
  kind?: string;
  /**
   * A module name
   */
  module?: string;
  /**
   * A list of module names
   */
  modules?: string[];
  /**
   * A fully qualified name
   */
  fqn?: string;
  /**
   * A list of fully qualified names
   */
  fqns?: string[];
};
export type MetavariableNameFilterForMetavariablesWithACertainKind = (
  | {
      /**
       * A module name
       */
      module: string;
      modules?: never;
    }
  | {
      /**
       * A list of module names
       */
      modules: string[];
      module?: never;
    }
) & {
  /**
   * Metavariable to match
   */
  metavariable: string;
  /**
   * A module name
   */
  module?: string;
  /**
   * A list of module names
   */
  modules?: string[];
};
export type ReturnFindingWhereAllOfTheNestedConditionsAreTrue = (
  | Patterns
  | PatternEither
  | FocusMetavariable
  | PatternInside
  | SemgrepInternalPatternAnywhere
  | PatternNotInside
  | PatternNot
  | Pattern
  | PatternRegex
  | PatternNotRegex
  | MetavariableAnalysis
  | MetavariableRegex
  | MetavariablePattern
  | MetavariableType
  | SemgrepInternalMetavariableName
  | MetavariableName
  | MetavariableComparison
  | PatternWherePython
)[];
export type TaintContent = ((
  | ({
      patterns?: never;
      'pattern-either'?: never;
      'pattern-regex'?: never;
    } & {
      /**
       * Return finding where Semgrep pattern matches exactly
       */
      pattern: string;
    })
  | ({
      pattern?: never;
      'pattern-either'?: never;
      'pattern-regex'?: never;
    } & {
      patterns: ReturnFindingWhereAllOfTheNestedConditionsAreTrue;
    })
  | ({
      pattern?: never;
      patterns?: never;
      'pattern-regex'?: never;
    } & {
      'pattern-either': ReturnFindingWhereAnyOfTheNestedConditionsAreTrue;
    })
  | ({
      pattern?: never;
      patterns?: never;
      'pattern-either'?: never;
    } & {
      /**
       * Return finding where regular expression matches exactly
       */
      'pattern-regex': string;
    })
) & {
  /**
   * Return finding where Semgrep pattern matches exactly
   */
  pattern?: string;
  /**
   * Return finding where regular expression matches exactly
   */
  'pattern-regex'?: string;
  patterns?: ReturnFindingWhereAllOfTheNestedConditionsAreTrue;
  'pattern-either'?: ReturnFindingWhereAnyOfTheNestedConditionsAreTrue;
  [k: string]: unknown | undefined;
})[];
export type LanguagesThisPatternShouldRunOn = (
  | (string & {})
  | 'apex'
  | 'bash'
  | 'sh'
  | 'c'
  | 'clojure'
  | 'cpp'
  | 'c++'
  | 'csharp'
  | 'c#'
  | 'dart'
  | 'dockerfile'
  | 'docker'
  | 'ex'
  | 'elixir'
  | 'generic'
  | 'go'
  | 'golang'
  | 'gosu'
  | 'hack'
  | 'html'
  | 'java'
  | 'js'
  | 'javascript'
  | 'json'
  | 'jsonnet'
  | 'julia'
  | 'kt'
  | 'kotlin'
  | 'lisp'
  | 'lua'
  | 'ocaml'
  | 'php'
  | 'python2'
  | 'python3'
  | 'py'
  | 'python'
  | 'r'
  | 'regex'
  | 'none'
  | 'ruby'
  | 'rust'
  | 'scala'
  | 'scheme'
  | 'solidity'
  | 'sol'
  | 'swift'
  | 'tf'
  | 'hcl'
  | 'terraform'
  | 'ts'
  | 'typescript'
  | 'vue'
  | 'yaml'
  | 'xml'
)[];
export type SeverityToReportAlongsideThisFinding =
  'ERROR' | 'WARNING' | 'INFO' | 'INVENTORY' | 'EXPERIMENT' | 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
export type NewSourcePattern = NewPattern &
  (
    | {
        requires?: string;
        label?: string;
        [k: string]: unknown | undefined;
      }
    | string
  );
export type NewPattern =
  | string
  | ((
      | {
          pattern: string;
          all?: never;
          any?: never;
          anywhere?: never;
          inside?: never;
          not?: never;
          regex?: never;
          taint?: never;
        }
      | {
          regex: string;
          all?: never;
          any?: never;
          anywhere?: never;
          inside?: never;
          not?: never;
          pattern?: never;
          taint?: never;
        }
      | {
          all: [NewPattern, ...NewPattern[]];
          any?: never;
          anywhere?: never;
          inside?: never;
          not?: never;
          pattern?: never;
          regex?: never;
          taint?: never;
        }
      | {
          any: [NewPattern, ...NewPattern[]];
          all?: never;
          anywhere?: never;
          inside?: never;
          not?: never;
          pattern?: never;
          regex?: never;
          taint?: never;
        }
      | {
          not: NewPattern;
          all?: never;
          any?: never;
          anywhere?: never;
          inside?: never;
          pattern?: never;
          regex?: never;
          taint?: never;
        }
      | {
          inside: NewPattern;
          all?: never;
          any?: never;
          anywhere?: never;
          not?: never;
          pattern?: never;
          regex?: never;
          taint?: never;
        }
      | {
          anywhere: NewPattern;
          all?: never;
          any?: never;
          inside?: never;
          not?: never;
          pattern?: never;
          regex?: never;
          taint?: never;
        }
      | {
          taint: unknown;
          all?: never;
          any?: never;
          anywhere?: never;
          inside?: never;
          not?: never;
          pattern?: never;
          regex?: never;
          [k: string]: unknown | undefined;
        }
    ) & {
      pattern?: string;
      regex?: string;
      all?: [NewPattern, ...NewPattern[]];
      any?: [NewPattern, ...NewPattern[]];
      not?: NewPattern;
      inside?: NewPattern;
      anywhere?: NewPattern;
      where?: (
        | {
            focus: string | string[];
            [k: string]: unknown | undefined;
          }
        | {
            comparison: string;
            /**
             * Integer base to parse metavariable contents as
             */
            base?: number;
            /**
             * Whether to strip quotes from compared metavariables
             */
            strip?: boolean;
            [k: string]: unknown | undefined;
          }
        | (NewPattern &
            (
              | {
                  metavariable: string;
                  [k: string]: unknown | undefined;
                }
              | string
            ))
        | {
            metavariable: string;
            type: string;
            [k: string]: unknown | undefined;
          }
        | {
            metavariable: string;
            types: string[];
            [k: string]: unknown | undefined;
          }
        | {
            metavariable: string;
            analyzer: AnalyzerToUse;
            [k: string]: unknown | undefined;
          }
      )[];
      [k: string]: unknown | undefined;
    });
export type NewSinkPattern = NewPattern &
  (
    | {
        requires?:
          | string
          | {
              [k: string]: string | undefined;
            }[];
        [k: string]: unknown | undefined;
      }
    | string
  );
export type NewPropagatorPattern = NewPattern &
  (
    | {
        from: string;
        to: string;
        [k: string]: unknown | undefined;
      }
    | string
  );
export type NewSanitizerPattern = NewPattern &
  (
    | {
        'not-conflicting'?: string;
        [k: string]: unknown | undefined;
      }
    | string
  );
export type PathArray = string[];
export type Validator = {
  http?: {
    request: HttpRequestContent;
    response: HttpResponseContent;
    [k: string]: unknown | undefined;
  };
  aws?: {
    request: AwsRequestContent;
    response: HttpResponseContent;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
} & (
  | {
      http: {
        request: HttpRequestContent;
        response: HttpResponseContent;
        [k: string]: unknown | undefined;
      };
      aws?: never;
    }
  | {
      aws: {
        request: AwsRequestContent;
        response: HttpResponseContent;
        [k: string]: unknown | undefined;
      };
      http?: never;
    }
);
export type HttpResponseContent = HttpResponseItem[];
export type OneOrMoreDependenciesThatTheProjectContainsInALockFile = (
  | ({
      'depends-on-either'?: never;
    } & {
      namespace: string;
      package: string;
      version: string;
    })
  | ({
      namespace?: never;
      package?: never;
      version?: never;
    } & {
      'depends-on-either': unknown[];
    })
) & {
  namespace?: string;
  package?: string;
  version?: string;
  'depends-on-either'?: unknown[];
  [k: string]: unknown | undefined;
};
export type MethodToTransformTheExtractedContent = 'no_transform' | 'unquote_string' | 'concat_json_string_array';
export type MethodOfIntrafileMatchReduction = 'concat' | 'separate';

export interface RuleSchemaV1 {
  rules: ((
    | {
        mode?: 'search' | 'taint';
      }
    | {
        mode: 'join';
        'dest-language'?: never;
        extract?: never;
        match?: never;
        pattern?: never;
        'pattern-either'?: never;
        'pattern-propagators'?: never;
        'pattern-sanitizers'?: never;
        'pattern-sinks'?: never;
        'pattern-sources'?: never;
        patterns?: never;
        reduce?: never;
        transform?: never;
        id: RuleIDToAttachToFindings;
        join: JoinOneOrMoreRulesTogetherBasedOnMetavariableContents;
        /**
         * Description to attach to findings
         */
        message: string;
        severity: SeverityToReportAlongsideThisFinding;
      }
    | {
        mode: 'extract';
        join?: never;
        message?: never;
        'pattern-propagators'?: never;
        'pattern-sanitizers'?: never;
        'pattern-sinks'?: never;
        'pattern-sources'?: never;
        severity?: never;
        /**
         * Language to process the extracted result of this rule as
         */
        'dest-language': string;
        /**
         * Metavariable whose content to use as the extracted result for subsequent rules
         */
        extract: string;
        id: RuleIDToAttachToFindings;
        languages: LanguagesThisPatternShouldRunOn;
      }
  ) &
    (
      | {
          'dest-language'?: never;
          extract?: never;
          join?: never;
          match?: never;
          pattern?: never;
          'pattern-either'?: never;
          'pattern-regex'?: never;
          patterns?: never;
          reduce?: never;
          transform?: never;
          taint: ReturnFindingUsingTaintGivenSourcesAndSinks;
          id: RuleIDToAttachToFindings;
          languages: LanguagesThisPatternShouldRunOn;
          /**
           * Description to attach to findings
           */
          message: string;
          severity: SeverityToReportAlongsideThisFinding;
        }
      | {
          taint?: never;
        }
    ) & {
      id?: RuleIDToAttachToFindings;
      /**
       * Earliest Semgrep version supporting this rule
       */
      'min-version'?: string;
      /**
       * Last Semgrep version supporting this rule
       */
      'max-version'?: string;
      /**
       * Version of rule
       */
      version?: string;
      /**
       * Description to attach to findings
       */
      message?: string;
      /**
       * @default "search"
       */
      mode?: 'search' | 'taint' | 'join' | 'extract';
      languages?: LanguagesThisPatternShouldRunOn;
      paths?: PathGlobsThisPatternShouldRunOn;
      severity?: SeverityToReportAlongsideThisFinding;
      'pattern-sinks'?: TaintContent;
      'pattern-sources'?: TaintContent;
      'pattern-sanitizers'?: TaintContent;
      'pattern-propagators'?: TaintContent;
      taint?: ReturnFindingUsingTaintGivenSourcesAndSinks;
      join?: JoinOneOrMoreRulesTogetherBasedOnMetavariableContents;
      validators?: [Validator, ...Validator[]];
      /**
       * Replacement text to fix matched code. Can use matched metavariables.
       */
      fix?: string;
      'fix-regex'?: ReplacementRegexToFixMatchedCode;
      metadata?: ArbitraryStructuredDataForYourOwnReference;
      options?: OptionsObjectToEnableDisableCertainMatchingFeaturesInSemgrepCore;
      /**
       * Return finding where Semgrep pattern matches exactly
       */
      pattern?: string;
      /**
       * Return finding where regular expression matches exactly
       */
      'pattern-regex'?: string;
      patterns?: ReturnFindingWhereAllOfTheNestedConditionsAreTrue;
      'pattern-either'?: ReturnFindingWhereAnyOfTheNestedConditionsAreTrue;
      'r2c-internal-project-depends-on'?: OneOrMoreDependenciesThatTheProjectContainsInALockFile;
      match?: NewPattern;
      /**
       * Metavariable whose content to use as the extracted result for subsequent rules
       */
      extract?: string;
      'dest-rules'?: RulesToIncludeOrExcludeWhenRunningTheDestinationLanguageRulesOnTheExtractedFile;
      /**
       * Language to process the extracted result of this rule as
       */
      'dest-language'?: string;
      /**
       * @default "no_transform"
       */
      transform?: MethodToTransformTheExtractedContent;
      /**
       * @default "separate"
       */
      reduce?: MethodOfIntrafileMatchReduction;
      [k: string]: unknown | undefined;
    })[];
  [k: string]: unknown | undefined;
}
export interface JoinOneOrMoreRulesTogetherBasedOnMetavariableContents {
  refs?: {
    rule?: string;
    renames?: {
      from?: string;
      to?: string;
      [k: string]: unknown | undefined;
    }[];
    as?: string;
  }[];
  rules?: ((
    | {
        pattern: string;
        patterns?: never;
      }
    | {
        patterns: ReturnFindingWhereAllOfTheNestedConditionsAreTrue;
        pattern?: never;
      }
    | {
        'pattern-sources': TaintContent;
        'pattern-sinks': TaintContent;
        pattern?: never;
        patterns?: never;
      }
  ) & {
    id: RuleIDToAttachToFindings;
    languages: LanguagesThisPatternShouldRunOn;
    pattern?: string;
    patterns?: ReturnFindingWhereAllOfTheNestedConditionsAreTrue;
    mode?: 'search' | 'taint';
    'pattern-sources'?: TaintContent;
    'pattern-propagators'?: TaintContent;
    'pattern-sinks'?: TaintContent;
    'pattern-sanitizers'?: TaintContent;
  })[];
  on?: string[];
  additionalProperties?: never;
}
export interface Patterns {
  patterns: ReturnFindingWhereAllOfTheNestedConditionsAreTrue;
}
export interface PatternEither {
  'pattern-either': ReturnFindingWhereAnyOfTheNestedConditionsAreTrue;
}
export interface PatternInside {
  'pattern-inside': GeneralPatternContent;
}
export interface SemgrepInternalPatternAnywhere {
  'semgrep-internal-pattern-anywhere': GeneralPatternContent;
}
export interface Pattern {
  /**
   * Return finding where Semgrep pattern matches exactly
   */
  pattern: string;
}
export interface PatternRegex {
  /**
   * Return finding where regular expression matches
   */
  'pattern-regex': string;
}
export interface FocusMetavariable {
  /**
   * Focus on what a given metavariable is matching
   */
  'focus-metavariable': unknown[];
}
export interface PatternNotInside {
  'pattern-not-inside': GeneralPatternContent;
}
export interface PatternNot {
  'pattern-not': GeneralPatternContent;
}
export interface PatternNotRegex {
  /**
   * Do not return finding where regular expression matches
   */
  'pattern-not-regex': string;
}
export interface MetavariableAnalysis {
  'metavariable-analysis': InspectAMetavariableWithAGivenAnalyzer;
}
export interface InspectAMetavariableWithAGivenAnalyzer {
  analyzer: AnalyzerToUse;
  /**
   * Metavariable to analyze
   */
  metavariable: string;
}
export interface MetavariableRegex {
  'metavariable-regex': SearchMetavariableValueWithRegEx;
}
export interface SearchMetavariableValueWithRegEx {
  /**
   * Metavariable to search
   */
  metavariable: string;
  /**
   * PCRE regular expression
   */
  regex: string;
  'constant-propagation'?: boolean;
}
export interface MetavariablePattern {
  'metavariable-pattern': MatchMetavariableValueWithAPatternFormula;
}
export interface MetavariableType {
  'metavariable-type': FilterForMetavariablesWithACertainType;
}
export interface SemgrepInternalMetavariableName {
  'semgrep-internal-metavariable-name': SemgrepInternalMetavariableNameFilterForMetavariablesWithACertainKind;
}
export interface MetavariableName {
  'metavariable-name': MetavariableNameFilterForMetavariablesWithACertainKind;
}
export interface MetavariableComparison {
  'metavariable-comparison': CompareMetavariablesWithOtherMetavariablesOrLiteralsUsingConstantPropagation;
}
export interface CompareMetavariablesWithOtherMetavariablesOrLiteralsUsingConstantPropagation {
  /**
   * Metavariable to compare
   */
  metavariable?: string;
  /**
   * Comparison expression
   */
  comparison: string;
  strip?: boolean;
  base?: number;
}
export interface PatternWherePython {
  /**
   * Return finding where Python expression returns true
   */
  'pattern-where-python': string;
}
export interface ReturnFindingUsingTaintGivenSourcesAndSinks {
  sources: [NewSourcePattern, ...NewSourcePattern[]];
  sinks: [NewSinkPattern, ...NewSinkPattern[]];
  propagators?: [NewPropagatorPattern, ...NewPropagatorPattern[]];
  sanitizers?: [NewSanitizerPattern, ...NewSanitizerPattern[]];
  [k: string]: unknown | undefined;
}
export interface PathGlobsThisPatternShouldRunOn {
  include?: PathArray;
  exclude?: PathArray;
}
export interface HttpRequestContent {
  url?: string;
  method?: string;
  headers?: {
    [k: string]: unknown | undefined;
  };
  body?: string;
  auth?: {
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface HttpResponseItem {
  match?: HttpResponseMatch;
  result?: {
    validity?: 'valid' | 'invalid';
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface HttpResponseMatch {
  'status-code'?: number;
  headers?: {
    name?: string;
    value?: string;
    [k: string]: unknown | undefined;
  }[];
  content?: {
    language?: string;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface AwsRequestContent {
  access_key_id: string;
  secret_access_key: string;
  region: string;
  session_token?: string;
  [k: string]: unknown | undefined;
}
export interface ReplacementRegexToFixMatchedCode {
  /**
   * Replace up to this many regex matches
   */
  count?: number;
  /**
   * Regular expression to find in matched code
   */
  regex: string;
  /**
   * Code to replace the regular expression match with. Can use capture groups.
   */
  replacement: string;
}
export interface ArbitraryStructuredDataForYourOwnReference {
  [k: string]: unknown | undefined;
}
export interface OptionsObjectToEnableDisableCertainMatchingFeaturesInSemgrepCore {
  [k: string]: unknown | undefined;
}
export interface RulesToIncludeOrExcludeWhenRunningTheDestinationLanguageRulesOnTheExtractedFile {
  include?: PathArray;
  exclude?: PathArray;
  [k: string]: unknown | undefined;
}
