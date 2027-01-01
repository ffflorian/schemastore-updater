/* eslint-disable */

export type String = string | number | boolean | null;
export type Inputs = Null | InputsMapping;
export type Null = null | string;
export type InputsMapping =
  | {
      [k: string]: Input | undefined;
    }
  | string;
export type Input = Null | InputMapping;
export type InputMapping =
  | {
      default?: InputDefaultContext;
      deprecationMessage?: unknown;
      description?: unknown;
      required?: unknown;
      [k: string]: unknown | undefined;
    }
  | string;
export type InputDefaultContext = string | number | boolean | null;
export type Outputs =
  | {
      [k: string]: OutputDefinition | undefined;
    }
  | string;
export type OutputDefinition =
  | {
      description?: String;
      value?: OutputValue;
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
export type OutputValue = string | number | boolean | null;
export type Runs = ContainerRuns | NodeRuns | PluginRuns | CompositeRuns;
export type ContainerRuns =
  | {
      args?: ContainerRunsArgs;
      entrypoint?: NonEmptyString;
      env?: ContainerRunsEnv;
      image?: NonEmptyString;
      'post-entrypoint'?: NonEmptyString;
      'post-if'?: NonEmptyString;
      'pre-entrypoint'?: NonEmptyString;
      'pre-if'?: NonEmptyString;
      using: 'docker';
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
export type ContainerRunsArgs = ContainerRunsContext[] | string;
export type ContainerRunsContext = string | number | boolean | null;
export type NonEmptyString = string | number | boolean | null;
export type ContainerRunsEnv =
  | {
      [k: string]: String | undefined;
    }
  | string;
export type NodeRuns =
  | {
      main?: NonEmptyString;
      post?: NonEmptyString;
      'post-if'?: NonEmptyString;
      pre?: NonEmptyString;
      'pre-if'?: NonEmptyString;
      using: 'node24' | 'node20' | 'node16' | 'node12' | 'go' | 'sh';
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
export type PluginRuns =
  | {
      plugin?: NonEmptyString;
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
export type CompositeRuns =
  | {
      steps?: CompositeSteps;
      using: 'composite';
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
export type CompositeSteps = CompositeStep[] | string;
export type CompositeStep = RunStep | UsesStep;
export type RunStep =
  | {
      'continue-on-error'?: BooleanStepsContext;
      env?: StepEnv;
      id?: NonEmptyString;
      if?: StepIf;
      name?: StringStepsContext;
      run: StringStepsContext;
      shell: StringStepsContext;
      'working-directory'?: StringStepsContext;
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
export type BooleanStepsContext = boolean | string;
export type StepEnv =
  | {
      [k: string]: String | undefined;
    }
  | string;
export type StepIf = string | number | boolean | null;
export type StringStepsContext = string | number | boolean | null;
export type UsesStep =
  | {
      'continue-on-error'?: BooleanStepsContext;
      env?: StepEnv;
      id?: NonEmptyString;
      if?: StepIf;
      name?: StringStepsContext;
      uses: NonEmptyString;
      with?: StepWith;
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
export type StepWith =
  | {
      [k: string]: String | undefined;
    }
  | string;

export interface ForgejoAction {
  author?: string | number | boolean | null;
  description?: String;
  inputs?: Inputs;
  name?: String;
  outputs?: Outputs;
  runs: Runs;
  [k: string]: unknown | undefined;
}
