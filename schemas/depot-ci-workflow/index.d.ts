/* eslint-disable */

/**
 * The scopes of the token available to jobs.
 * https://depot.dev/docs/ci/compatibility
 */
export type Permissions =
  | string
  | {
      [k: string]: string | undefined;
    };
/**
 * Environment variables.
 * https://depot.dev/docs/ci/compatibility
 */
export type Env =
  | null
  | {
      [k: string]: string | number | boolean | null | undefined;
    }
  | Expression;
export type Expression = string;
/**
 * Limits how many runs or jobs in the same group run at once.
 * https://depot.dev/docs/ci/compatibility
 */
export type Concurrency =
  | string
  | {
      /**
       * The concurrency group.
       * https://depot.dev/docs/ci/compatibility
       */
      group: string;
      /**
       * Whether to cancel a run or job already in progress in the group.
       * https://depot.dev/docs/ci/compatibility
       */
      'cancel-in-progress'?: boolean | Expression;
      [k: string]: unknown | undefined;
    };
export type Job = (
  | {
      steps: unknown;
      [k: string]: unknown | undefined;
    }
  | {
      uses: unknown;
      [k: string]: unknown | undefined;
    }
) & {
  /**
   * The display name of the job.
   * https://depot.dev/docs/ci/compatibility
   */
  name?: string;
  /**
   * The jobs that must finish before this job runs.
   * https://depot.dev/docs/ci/compatibility
   */
  needs?: string | string[];
  /**
   * Runs the job only if the condition is met.
   * https://depot.dev/docs/ci/compatibility
   */
  if?: string | number | boolean;
  'runs-on'?: RunsOn;
  permissions?: Permissions;
  /**
   * The deployment environment, matched by name.
   * https://depot.dev/docs/ci/compatibility#environment-attributes
   */
  environment?:
    | string
    | {
        /**
         * The name of the environment.
         * https://depot.dev/docs/ci/compatibility#environment-attributes
         */
        name?: string;
        [k: string]: unknown | undefined;
      };
  concurrency?: Concurrency;
  /**
   * Values that other jobs can read through `needs`.
   * https://depot.dev/docs/ci/compatibility
   */
  outputs?: {
    [k: string]: unknown | undefined;
  };
  env?: Env;
  defaults?: Defaults;
  /**
   * The maximum number of minutes the job can run.
   * https://depot.dev/docs/ci/compatibility
   */
  'timeout-minutes'?: number | Expression;
  /**
   * Runs the job once for each combination in a matrix.
   * https://depot.dev/docs/ci/compatibility
   */
  strategy?: {
    /**
     * The variables to combine.
     * https://depot.dev/docs/ci/compatibility
     */
    matrix?:
      | {
          [k: string]: unknown | undefined;
        }
      | Expression;
    /**
     * Whether to cancel the other matrix jobs when one fails.
     * https://depot.dev/docs/ci/compatibility
     */
    'fail-fast'?: boolean | Expression;
    /**
     * The maximum number of matrix jobs to run at once.
     * https://depot.dev/docs/ci/compatibility
     */
    'max-parallel'?: number | Expression;
    [k: string]: unknown | undefined;
  };
  /**
   * Whether the workflow can pass when this job fails.
   * https://depot.dev/docs/ci/compatibility
   */
  'continue-on-error'?: boolean | Expression;
  /**
   * The container to run the job's steps in.
   * https://depot.dev/docs/ci/compatibility
   */
  container?:
    | string
    | {
        [k: string]: unknown | undefined;
      };
  /**
   * Service containers that run alongside the job.
   * https://depot.dev/docs/ci/compatibility
   */
  services?:
    | {
        [k: string]: unknown | undefined;
      }
    | Expression;
  /**
   * The reusable workflow to call.
   * https://depot.dev/docs/ci/compatibility
   */
  uses?: string;
  /**
   * Inputs for the reusable workflow.
   * https://depot.dev/docs/ci/compatibility
   */
  with?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Secrets for the reusable workflow. Use `inherit` to pass all of them.
   * https://depot.dev/docs/ci/compatibility
   */
  secrets?:
    | string
    | {
        [k: string]: unknown | undefined;
      };
  /**
   * The steps to run, in order.
   * https://depot.dev/docs/ci/compatibility
   */
  steps?: [Step, ...Step[]];
  [k: string]: unknown | undefined;
};
/**
 * The sandbox to run the job in: a Depot runner label, or a size with a custom image. Labels that aren't Depot labels are treated as `depot-ubuntu-latest`.
 * https://depot.dev/docs/ci/overview#depot-ci-sandboxes
 */
export type RunsOn = string | string[] | CustomImage;
export type Step = StepKeys &
  (
    | {
        uses: unknown;
        [k: string]: unknown | undefined;
      }
    | {
        run: unknown;
        [k: string]: unknown | undefined;
      }
    | {
        parallel: unknown;
        [k: string]: unknown | undefined;
      }
  ) & {
    /**
     * Runs steps, or sequences of steps, at the same time. Can't be nested.
     * https://depot.dev/docs/ci/how-to-guides/parallel-steps
     */
    parallel?: [ParallelItem, ...ParallelItem[]];
    /**
     * Whether to cancel the rest of the `parallel` group when one of its steps fails.
     * https://depot.dev/docs/ci/how-to-guides/parallel-steps#handling-failures
     *
     * @default true
     */
    'fail-fast'?: boolean | Expression;
    [k: string]: unknown | undefined;
  };
export type StepKeys = (
  | {
      retry?: never;
    }
  | {
      /**
       * The shell command to run.
       * https://depot.dev/docs/ci/compatibility
       */
      run: string;
    }
) & {
  /**
   * The identifier of the step. Must be unique in the job, including inside `parallel` groups.
   * https://depot.dev/docs/ci/compatibility
   */
  id?: string;
  /**
   * The display name of the step.
   * https://depot.dev/docs/ci/compatibility
   */
  name?: string;
  /**
   * Runs the step only if the condition is met.
   * https://depot.dev/docs/ci/compatibility
   */
  if?: string | number | boolean;
  /**
   * The action to run.
   * https://depot.dev/docs/ci/compatibility
   */
  uses?: string;
  /**
   * The shell command to run.
   * https://depot.dev/docs/ci/compatibility
   */
  run?: string;
  /**
   * The shell that runs the command.
   * https://depot.dev/docs/ci/compatibility
   */
  shell?: string;
  /**
   * Inputs for the action.
   * https://depot.dev/docs/ci/compatibility
   */
  with?:
    | null
    | {
        [k: string]: unknown | undefined;
      }
    | Expression;
  env?: Env;
  /**
   * The directory to run the command in.
   * https://depot.dev/docs/ci/compatibility
   */
  'working-directory'?: string;
  /**
   * Whether the job can go on when this step fails.
   * https://depot.dev/docs/ci/compatibility
   */
  'continue-on-error'?: boolean | Expression;
  /**
   * The maximum number of minutes the step can run. Applies to each attempt when `retry` is set.
   * https://depot.dev/docs/ci/compatibility
   */
  'timeout-minutes'?: number | Expression;
  /**
   * Runs a failed `run` step again. A number is the number of additional attempts.
   * https://depot.dev/docs/ci/how-to-guides/retry-steps
   */
  retry?:
    | Retries
    | {
        retries: Retries;
        /**
         * Whether the delay stays the same or doubles after each attempt.
         * https://depot.dev/docs/ci/how-to-guides/retry-steps
         *
         * @default "constant"
         */
        backoff?: 'constant' | 'exponential';
        /**
         * The delay before the first retry, in seconds.
         * https://depot.dev/docs/ci/how-to-guides/retry-steps
         *
         * @default 5
         */
        'delay-seconds'?: number;
        /**
         * The longest delay between attempts, in seconds.
         * https://depot.dev/docs/ci/how-to-guides/retry-steps
         *
         * @default 60
         */
        'max-delay-seconds'?: number;
        [k: string]: unknown | undefined;
      };
  [k: string]: unknown | undefined;
};
/**
 * The number of additional attempts after the first run.
 * https://depot.dev/docs/ci/how-to-guides/retry-steps
 */
export type Retries = number;
export type ParallelItem = StepKeys &
  (
    | {
        uses: unknown;
        [k: string]: unknown | undefined;
      }
    | {
        run: unknown;
        [k: string]: unknown | undefined;
      }
    | {
        sequential: unknown;
        [k: string]: unknown | undefined;
      }
  ) & {
    /**
     * Steps that run in order inside a `parallel` group.
     * https://depot.dev/docs/ci/how-to-guides/parallel-steps
     */
    sequential?: [
      StepKeys &
        (
          | {
              uses: unknown;
              [k: string]: unknown | undefined;
            }
          | {
              run: unknown;
              [k: string]: unknown | undefined;
            }
        ),
      ...(StepKeys &
        (
          | {
              uses: unknown;
              [k: string]: unknown | undefined;
            }
          | {
              run: unknown;
              [k: string]: unknown | undefined;
            }
        ))[]
    ];
    [k: string]: unknown | undefined;
  };

/**
 * Depot CI runs GitHub Actions workflow syntax from `.depot/workflows`, plus keys of its own.
 * https://depot.dev/docs/ci/compatibility
 */
export interface DepotCiWorkflow {
  /**
   * The name of the workflow.
   * https://depot.dev/docs/ci/compatibility
   */
  name?: string;
  /**
   * The title of each run. Can use expressions.
   * https://depot.dev/docs/ci/compatibility
   */
  'run-name'?: string;
  /**
   * The events that trigger the workflow.
   * https://depot.dev/docs/ci/compatibility#triggers-on
   */
  on:
    | string
    | [string, ...string[]]
    | {
        /**
         * Runs the workflow when commits or tags are pushed.
         * https://depot.dev/docs/ci/compatibility
         */
        push?: null | EventFilters;
        /**
         * Runs the workflow on pull request activity.
         * https://depot.dev/docs/ci/compatibility
         */
        pull_request?: null | EventFilters;
        /**
         * Runs the workflow on pull request activity, in the context of the base branch.
         * https://depot.dev/docs/ci/compatibility
         */
        pull_request_target?: null | EventFilters;
        /**
         * Runs the workflow when a pull request review is submitted, edited, or dismissed.
         * https://depot.dev/docs/ci/compatibility
         */
        pull_request_review?: null | EventFilters;
        /**
         * Runs the workflow when a comment on a pull request's diff is created, edited, or deleted.
         * https://depot.dev/docs/ci/compatibility
         */
        pull_request_review_comment?: null | EventFilters;
        /**
         * Another name for `pull_request`.
         * https://depot.dev/docs/ci/compatibility
         */
        merge_request?: null | EventFilters;
        /**
         * Another name for `pull_request_target`.
         * https://depot.dev/docs/ci/compatibility
         */
        merge_request_target?: null | EventFilters;
        /**
         * Another name for `pull_request_review`.
         * https://depot.dev/docs/ci/compatibility
         */
        merge_request_review?: null | EventFilters;
        /**
         * Another name for `pull_request_review_comment`.
         * https://depot.dev/docs/ci/compatibility
         */
        merge_request_review_comment?: null | EventFilters;
        /**
         * Runs the workflow for commits created by GitHub's merge queue.
         * https://depot.dev/docs/ci/compatibility
         */
        merge_group?: null | EventFilters;
        /**
         * Runs the workflow on comments on issues and pull requests.
         * https://depot.dev/docs/ci/compatibility
         */
        issue_comment?: null | EventFilters;
        /**
         * Runs the workflow on discussion activity.
         * https://depot.dev/docs/ci/compatibility
         */
        discussion?: null | EventFilters;
        /**
         * Runs the workflow when a branch or tag is deleted.
         * https://depot.dev/docs/ci/compatibility
         */
        delete?: null | EventFilters;
        /**
         * Runs the workflow when a deployment status changes.
         * https://depot.dev/docs/ci/compatibility
         */
        deployment_status?: null | EventFilters;
        /**
         * Runs the workflow on custom events sent through the GitHub API.
         * https://depot.dev/docs/ci/compatibility
         */
        repository_dispatch?: null | EventFilters;
        /**
         * Runs the workflow from another workflow's events. `workflows` accepts the triggering workflow's `name`, filename, or repository path.
         * https://depot.dev/docs/ci/compatibility#workflow-run-events
         */
        workflow_run?: null | EventFilters;
        /**
         * Runs the workflow on a cron schedule, evaluated in UTC. The workflow file must be on the default branch.
         * https://depot.dev/docs/ci/compatibility#scheduled-workflows
         */
        schedule?: {
          /**
           * Cron expression, evaluated in UTC.
           * https://depot.dev/docs/ci/compatibility#scheduled-workflows
           */
          cron: string;
          [k: string]: unknown | undefined;
        }[];
        /**
         * Lets you run the workflow manually.
         * https://depot.dev/docs/ci/compatibility
         */
        workflow_dispatch?: null | {
          /**
           * Inputs for a manual run.
           * https://depot.dev/docs/ci/compatibility
           */
          inputs?: null | {
            [k: string]: unknown | undefined;
          };
          [k: string]: unknown | undefined;
        };
        /**
         * Lets other workflows call this workflow.
         * https://depot.dev/docs/ci/compatibility
         */
        workflow_call?: null | {
          /**
           * Inputs that a calling workflow can pass.
           * https://depot.dev/docs/ci/compatibility
           */
          inputs?: null | {
            [k: string]: unknown | undefined;
          };
          /**
           * Outputs that a calling workflow can read.
           * https://depot.dev/docs/ci/compatibility
           */
          outputs?: null | {
            [k: string]: unknown | undefined;
          };
          /**
           * Secrets that a calling workflow can pass.
           * https://depot.dev/docs/ci/compatibility
           */
          secrets?: null | {
            [k: string]: unknown | undefined;
          };
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      };
  permissions?: Permissions;
  env?: Env;
  defaults?: Defaults;
  concurrency?: Concurrency;
  /**
   * The jobs that make up the workflow. Jobs run in parallel unless they use `needs`.
   * https://depot.dev/docs/ci/compatibility
   */
  jobs: {
    [k: string]: Job | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface EventFilters {
  /**
   * The activity types that trigger the workflow.
   * https://depot.dev/docs/ci/compatibility
   */
  types?: string | string[];
  /**
   * Branch names or patterns to include.
   * https://depot.dev/docs/ci/compatibility
   */
  branches?: string | string[];
  /**
   * Tag names or patterns to include.
   * https://depot.dev/docs/ci/compatibility
   */
  tags?: string | string[];
  /**
   * File path patterns to include.
   * https://depot.dev/docs/ci/compatibility
   */
  paths?: string | string[];
  /**
   * The workflows to listen to, for `workflow_run`.
   * https://depot.dev/docs/ci/compatibility
   */
  workflows?: string | string[];
  [k: string]: unknown | undefined;
}
/**
 * Default settings for `run` steps.
 * https://depot.dev/docs/ci/compatibility
 */
export interface Defaults {
  /**
   * Default shell and working directory for `run` steps.
   * https://depot.dev/docs/ci/compatibility
   */
  run?: {
    /**
     * The default shell.
     * https://depot.dev/docs/ci/compatibility
     */
    shell?: string;
    /**
     * The default working directory.
     * https://depot.dev/docs/ci/compatibility
     */
    'working-directory'?: string;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface CustomImage {
  /**
   * The CPUs and memory (GB) of the sandbox.
   * https://depot.dev/docs/ci/how-to-guides/custom-images
   */
  size: '2x8' | '4x16' | '8x32' | '16x64' | '32x128' | '64x256' | (string & {});
  /**
   * The custom image in the Depot registry, by tag or digest.
   * https://depot.dev/docs/ci/how-to-guides/custom-images
   */
  image: string;
  [k: string]: unknown | undefined;
}
