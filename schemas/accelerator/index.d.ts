/* eslint-disable */

/**
 * The dependency that controls this options visibility
 */
export type ExposeDependsOn = DependsOn;
/**
 * The list of fragment options to make available as accelerator options
 */
export type Expose = Expose1[];
/**
 * The list of fragment types to make available as accelerator types
 */
export type ExposeTypes = ExposeTypes1[];
/**
 * The list of fragment to import
 */
export type Imports = Imports1[];
export type AcceleratorOptions1 = AcceleratorOption;
export type AcceleratorOption = (
  | {
      dataType?: 'string';
      defaultValue?: string;
      [k: string]: unknown | undefined;
    }
  | {
      dataType?: 'string'[];
      defaultValue?: string[];
      [k: string]: unknown | undefined;
    }
  | {
      dataType?: 'number';
      defaultValue?: number;
      [k: string]: unknown | undefined;
    }
  | {
      dataType?: 'number'[];
      defaultValue?: number[];
      [k: string]: unknown | undefined;
    }
  | {
      dataType?: 'boolean';
      defaultValue?: boolean;
      [k: string]: unknown | undefined;
    }
  | {
      dataType?: 'boolean'[];
      defaultValue?: boolean[];
      [k: string]: unknown | undefined;
    }
  | {
      dataType?: string;
      defaultValue?: {
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    }
  | {
      dataType?: string[];
      defaultValue?: {
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }
) & {
  choices?: Choices;
  dataType?: DataType;
  /**
   * The value used to pre-populate the option
   */
  defaultValue?: unknown;
  dependsOn?: AcceleratorOptionDependsOn;
  /**
   * A tooltip to accompany the input
   */
  description?: string;
  inputType?: InputType;
  /**
   * A human-readable version of the name identifying the option
   */
  label?: string;
  /**
   * A unique, camelCase name
   */
  name?: string;
  /**
   * Whether the user is required to enter a value in the UI
   */
  required?: boolean;
  validationRegex?: ValidationRegex;
  [k: string]: unknown | undefined;
};
/**
 * A list of predefined choices
 */
export type Choices = Choices1[];
/**
 * The option data type
 */
export type DataType =
  'string' | 'number' | 'boolean' | (string & {}) | ['string'] | ['number'] | ['boolean'] | [string] | null;
/**
 * The dependency that controls this options visibility
 */
export type AcceleratorOptionDependsOn = DependsOn;
/**
 * The HTML input type used to display the option
 */
export type InputType = 'text' | 'textarea' | 'checkbox' | 'select' | 'radio';
/**
 * A regex that validates the string representation of the option value when set
 */
export type ValidationRegex = Pattern;
export type Pattern = string;
/**
 * The list of options passed to the UI to create input text boxes
 */
export type AcceleratorOptions = AcceleratorOptions1[];
/**
 * A sequence of option definitions
 */
export type Struct = [Struct1, ...Struct1[]];
export type Struct1 = AcceleratorOption;
/**
 * The definitions of custom types
 */
export type Types = Types1[];
export type Chain2 = Chain1 & {
  type: 'Chain';
  [k: string]: unknown | undefined;
};
/**
 * The SpEL expression that determines if this Transform should execute
 */
export type Condition = Expression;
export type Expression = string;
export type Combo2 = Combo1 & {
  type?: 'Combo';
  [k: string]: unknown | undefined;
};
export type Exclude2 = Exclude1 & {
  type: 'Exclude';
  [k: string]: unknown | undefined;
};
export type Include2 = Include1 & {
  type: 'Include';
  [k: string]: unknown | undefined;
};
export type InvokeFragment2 = InvokeFragment1 & {
  type: 'InvokeFragment';
  [k: string]: unknown | undefined;
};
export type InvokeFragment1Let1 = DerivedSymbol;
/**
 * The SpEL expression to evaluate to compute the symbol value
 */
export type DerivedSymbolExpression = Expression;
export type InvokeFragment1Let = InvokeFragment1Let1[];
export type Let2 = Let1 & {
  type: 'Let';
  [k: string]: unknown | undefined;
};
export type Loop2 = Loop1 & {
  type: 'Loop';
  [k: string]: unknown | undefined;
};
export type Merge2 = Merge1 & {
  type: 'Merge';
  [k: string]: unknown | undefined;
};
export type OpenRewriteRecipe2 = OpenRewriteRecipe1 & {
  type: 'OpenRewriteRecipe';
  [k: string]: unknown | undefined;
};
export type Provenance2 = Provenance1 & {
  type: 'Provenance';
  [k: string]: unknown | undefined;
};
export type ReplaceText2 = ReplaceText1 & {
  type: 'ReplaceText';
  [k: string]: unknown | undefined;
};
/**
 * The regular expression that determines text that will be replaced
 */
export type RegexPattern = Pattern;
/**
 * The SpEL expression that evaluates to the text that will replace the previous string
 */
export type With = Expression;
/**
 * The replacement rules using literal text tokens
 */
export type Substitutions = Substitutions1[];
export type RewritePath2 = RewritePath1 & {
  type: 'RewritePath';
  [k: string]: unknown | undefined;
};
/**
 * The regular expression used to match each input files path
 */
export type RewritePath1Regex = Pattern;
/**
 * The SpEL expression of the location that the file will be rewritten to
 */
export type RewriteTo = Expression;
export type UniquePath2 = UniquePath1 & {
  type: 'UniquePath';
  [k: string]: unknown | undefined;
};
/**
 * How conflict is handled when an operation produces multiple files at the same path
 */
export type Strategy = ConflictResolution;
export type ConflictResolution = 'Fail' | 'UseFirst' | 'UseLast' | 'Append' | 'FavorOwn' | 'FavorForeign' | 'NWayDiff';
export type UseEncoding2 = UseEncoding1 & {
  type: 'UseEncoding';
  [k: string]: unknown | undefined;
};
export type YTT2 = YTT1 & {
  type: 'YTT';
  [k: string]: unknown | undefined;
};
export type AllowList1 = Pattern;
/**
 * A list of variable names that are allowed to be passed to YTT
 */
export type AllowList = AllowList1[];
export type DenyList1 = Pattern;
/**
 * A list of variable names that are denied from being passed to YTT
 */
export type DenyList = DenyList1[];
export type ExtraArgs1 = Expression;
/**
 * A list of SpEL expressions whose results are additional command line arguments
 */
export type ExtraArgs = ExtraArgs1[];
/**
 * A list of child Transforms to be executed in parallel
 */
export type Sources = (
  | Chain2
  | Combo2
  | Exclude2
  | Include2
  | InvokeFragment2
  | Let2
  | Loop2
  | Merge2
  | OpenRewriteRecipe2
  | Provenance2
  | ReplaceText2
  | RewritePath2
  | UniquePath2
  | UseEncoding2
  | YTT2
)[];
/**
 * A SpEL expression that evaluates a list that contains the elements to be iterated over
 */
export type On = Expression;
export type Symbols1 = DerivedSymbol;
/**
 * A list of additional variables and their values
 */
export type Symbols = Symbols1[];
/**
 * A list of child Transforms to apply sequentially
 */
export type Chain = (
  | Chain2
  | Combo2
  | Exclude2
  | Include2
  | InvokeFragment2
  | Let2
  | Loop2
  | Merge2
  | OpenRewriteRecipe2
  | Provenance2
  | ReplaceText2
  | RewritePath2
  | UniquePath2
  | UseEncoding2
  | YTT2
)[];
export type Combo1Let1 = DerivedSymbol;
/**
 * A list of additional variables and their values
 */
export type Combo1Let = Combo1Let1[];
/**
 * A list of child Transforms to be executed in parallel
 */
export type Merge = (
  | Chain2
  | Combo2
  | Exclude2
  | Include2
  | InvokeFragment2
  | Let2
  | Loop2
  | Merge2
  | OpenRewriteRecipe2
  | Provenance2
  | ReplaceText2
  | RewritePath2
  | UniquePath2
  | UseEncoding2
  | YTT2
)[];
/**
 * How conflict is handled when an operation produces multiple files at the same path
 */
export type OnConflict = ConflictResolution;
/**
 * A list of child Transforms to apply sequentially
 */
export type Transformations = (
  | Chain2
  | Combo2
  | Exclude2
  | Include2
  | InvokeFragment2
  | Let2
  | Loop2
  | Merge2
  | OpenRewriteRecipe2
  | Provenance2
  | ReplaceText2
  | RewritePath2
  | UniquePath2
  | UseEncoding2
  | YTT2
)[];

export interface Accelerator {
  accelerator?: AcceleratorAccelerator;
  engine?:
    | Chain2
    | Combo2
    | Exclude2
    | Include2
    | InvokeFragment2
    | Let2
    | Loop2
    | Merge2
    | OpenRewriteRecipe2
    | Provenance2
    | ReplaceText2
    | RewritePath2
    | UniquePath2
    | UseEncoding2
    | YTT2;
  [k: string]: unknown | undefined;
}
/**
 * The metadata (non-behavioral) part of an App Accelerator's accelerator.yaml file
 */
export interface AcceleratorAccelerator {
  /**
   * A more detailed description
   */
  description?: string;
  /**
   * A human-readable name
   */
  displayName?: string;
  /**
   * A URL pointing to an icon image
   */
  iconUrl?: string;
  imports?: Imports;
  options?: AcceleratorOptions;
  /**
   * A list of tags used to filter accelerators
   *
   * Items: tags
   */
  tags?: string[];
  types?: Types;
  [k: string]: unknown | undefined;
}
export interface Imports1 {
  expose?: Expose;
  exposeTypes?: ExposeTypes;
  /**
   * The name of the fragment to import
   */
  name?: string;
  [k: string]: unknown | undefined;
}
export interface Expose1 {
  /**
   * The alias to use as the name of the option
   */
  as?: string;
  dependsOn?: ExposeDependsOn;
  /**
   * The original name of the option
   */
  name?: string;
  [k: string]: unknown | undefined;
}
export interface DependsOn {
  /**
   * The options name
   */
  name?: string;
  /**
   * The desired options value to compare against
   */
  value?: unknown;
  [k: string]: unknown | undefined;
}
export interface ExposeTypes1 {
  /**
   * The alias to use as the name of the type
   */
  as?: string;
  /**
   * The original name of the type
   */
  name?: string;
  [k: string]: unknown | undefined;
}
export interface Choices1 {
  /**
   * The displayed text
   */
  text?: string;
  /**
   * The value that the form returns for this choice
   */
  value?: unknown;
  [k: string]: unknown | undefined;
}
export interface Types1 {
  /**
   * The capitalized name of this custom type
   */
  name?: string;
  struct?: Struct;
  [k: string]: unknown | undefined;
}
export interface Chain1 {
  /**
   * The path patterns used to filter which files to apply the Transforms to
   *
   * Items: applyTo
   */
  applyTo?: [string, ...string[]];
  condition?: Condition;
  /**
   * The transform name
   */
  name?: string;
  transformations?: Transformations;
  [k: string]: unknown | undefined;
}
export interface Combo1 {
  /**
   * The path patterns used to filter which files to apply the Transforms to
   *
   * Items: applyTo
   */
  applyTo?: [string, ...string[]];
  chain?: Chain;
  condition?: Condition;
  /**
   * The path patterns used to filter which files to exclude
   *
   * Items: exclude
   */
  exclude?: string[];
  /**
   * The path patterns used to filter which files to include
   *
   * Items: include
   */
  include?: string[];
  let?: Combo1Let;
  merge?: Merge;
  /**
   * The transform name
   */
  name?: string;
  onConflict?: OnConflict;
  [k: string]: unknown | undefined;
}
export interface Exclude1 {
  condition?: Condition;
  /**
   * The transform name
   */
  name?: string;
  /**
   * The path patterns used to filter which files to exclude
   *
   * Items: patterns
   */
  patterns?: string[];
  [k: string]: unknown | undefined;
}
export interface Include1 {
  condition?: Condition;
  /**
   * The transform name
   */
  name?: string;
  /**
   * The path patterns used to filter which files to include
   *
   * Items: patterns
   */
  patterns?: string[];
  [k: string]: unknown | undefined;
}
export interface InvokeFragment1 {
  anchor?: string;
  condition?: Condition;
  let?: InvokeFragment1Let;
  /**
   * The transform name
   */
  name?: string;
  reference?: string;
  [k: string]: unknown | undefined;
}
export interface DerivedSymbol {
  expression?: DerivedSymbolExpression;
  /**
   * The name under which the new symbol will be added
   */
  name?: string;
  [k: string]: unknown | undefined;
}
export interface Let1 {
  condition?: Condition;
  in?:
    | Chain2
    | Combo2
    | Exclude2
    | Include2
    | InvokeFragment2
    | Let2
    | Loop2
    | Merge2
    | OpenRewriteRecipe2
    | Provenance2
    | ReplaceText2
    | RewritePath2
    | UniquePath2
    | UseEncoding2
    | YTT2;
  /**
   * The transform name
   */
  name?: string;
  /**
   * Whether shadowing should be turned off
   */
  noShadow?: boolean;
  symbols?: Symbols;
  [k: string]: unknown | undefined;
}
export interface Loop1 {
  condition?: Condition;
  doAsChain?:
    | Chain2
    | Combo2
    | Exclude2
    | Include2
    | InvokeFragment2
    | Let2
    | Loop2
    | Merge2
    | OpenRewriteRecipe2
    | Provenance2
    | ReplaceText2
    | RewritePath2
    | UniquePath2
    | UseEncoding2
    | YTT2;
  doAsMerge?:
    | Chain2
    | Combo2
    | Exclude2
    | Include2
    | InvokeFragment2
    | Let2
    | Loop2
    | Merge2
    | OpenRewriteRecipe2
    | Provenance2
    | ReplaceText2
    | RewritePath2
    | UniquePath2
    | UseEncoding2
    | YTT2;
  /**
   * The variable's name to be assigned to the index of the current element on each iteration
   */
  index?: string;
  /**
   * The transform name
   */
  name?: string;
  on?: On;
  /**
   * The name of the variable to be assigned to the current element on each iteration
   */
  var?: string;
  [k: string]: unknown | undefined;
}
export interface Merge1 {
  condition?: Condition;
  /**
   * The transform name
   */
  name?: string;
  sources?: Sources;
  [k: string]: unknown | undefined;
}
export interface OpenRewriteRecipe1 {
  condition?: Condition;
  /**
   * The transform name
   */
  name?: string;
  options?: OpenRewriteRecipe1Options;
  parseOrFail?: boolean;
  /**
   * Full qualified classname of the recipe
   */
  recipe?: string;
  [k: string]: unknown | undefined;
}
/**
 * Keys and values that depend on the class of the recipe
 */
export interface OpenRewriteRecipe1Options {
  [k: string]: unknown | undefined;
}
export interface Provenance1 {
  condition?: Condition;
  /**
   * The transform name
   */
  name?: string;
  [k: string]: unknown | undefined;
}
export interface ReplaceText1 {
  condition?: Condition;
  /**
   * The transform name
   */
  name?: string;
  regex?: ReplaceText1Regex;
  substitutions?: Substitutions;
  [k: string]: unknown | undefined;
}
/**
 * The replacement rule using a single regular expression
 */
export interface ReplaceText1Regex {
  pattern?: RegexPattern;
  with?: With;
  [k: string]: unknown | undefined;
}
export interface Substitutions1 {
  /**
   * The text that will be replaced
   */
  text?: string;
  with?: With;
  [k: string]: unknown | undefined;
}
export interface RewritePath1 {
  condition?: Condition;
  /**
   * Whether an error should occur if the regex doesn't match
   */
  matchOrFail?: boolean;
  /**
   * The transform name
   */
  name?: string;
  regex?: RewritePath1Regex;
  rewriteTo?: RewriteTo;
  [k: string]: unknown | undefined;
}
export interface UniquePath1 {
  condition?: Condition;
  /**
   * The transform name
   */
  name?: string;
  strategy?: Strategy;
  [k: string]: unknown | undefined;
}
export interface UseEncoding1 {
  condition?: Condition;
  encoding?: Encoding;
  /**
   * The transform name
   */
  name?: string;
  [k: string]: unknown | undefined;
}
/**
 * The encuding to use, as recognized by the java java.nio.charset.Charset class
 */
export interface Encoding {
  [k: string]: unknown | undefined;
}
export interface YTT1 {
  allowList?: AllowList;
  condition?: Condition;
  denyList?: DenyList;
  extraArgs?: ExtraArgs;
  /**
   * The transform name
   */
  name?: string;
  [k: string]: unknown | undefined;
}
