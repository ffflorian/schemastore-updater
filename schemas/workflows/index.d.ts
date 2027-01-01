/* eslint-disable */

/**
 * Orchestrate Workflows consisting of Google Cloud APIs, SaaS APIs or private API endpoints.
 */
export type GoogleCloudWorkflows =
  /**
   * The main workflow.
   */
  | {
      main: {
        /**
         * The name of the parameter variable.
         */
        params?: [] | [string];
        /**
         * An array of objects with a single step.
         */
        steps?: StepArray;
      };
      [k: string]:
        | Subworkflow
        | {
            /**
             * The name of the parameter variable.
             */
            params?: [] | [string];
            /**
             * An array of objects with a single step.
             */
            steps?: StepArray;
          }
        | undefined;
    }
  | StepArray;
/**
 * An array of objects with a single step.
 *
 * @maxItems 100000
 */
export type StepArray = [BranchesItem, ...BranchesItem[]];
/**
 * A single workflow step.
 */
export type Step = (
  | {
      args?: never;
    }
  | {
      call: Call;
    }
) &
  (
    | {
        result?: never;
      }
    | {
        call: Call;
      }
  ) &
  (
    | {
        except?: never;
      }
    | {
        try: Try;
      }
  ) &
  (
    | {
        retry?: never;
      }
    | {
        try: Try;
      }
  ) & {
    assign?: Assign;
    call?: Call;
    args?: Args;
    result?: Result;
    next?: Next;
    switch?: Switch;
    for?: For;
    parallel?: Parallel;
    raise?: Raise;
    try?: Try;
    retry?: Retry;
    except?: Except;
    return?: Return;
    steps?: StepArray;
  };
/**
 * Run a function and return a result.
 */
export type Call =
  /**
   * Standard library module for HTTP/S request support.
   */
  | ('http.get' | 'http.post' | 'http.put' | 'http.patch' | 'http.delete' | 'http.request')
  /**
   * Standard library module for common system interface.
   */
  | ('sys.sleep' | 'sys.sleep_until' | 'sys.log')
  /**
   * Standard library module for event support.
   */
  | ('events.await_callback' | 'events.create_callback_endpoint')
  | (string & {});
/**
 * A try/except structure for error handling.
 */
export type Try = Step | StepArray;
/**
 * A list of variable assignment maps.
 *
 * Items: A single variable assignment.
 *
 * @maxItems 50
 */
export type Assign = [
  {
    [k: string]: unknown | undefined;
  },
  ...{
    [k: string]: unknown | undefined;
  }[]
];
/**
 * Specify token scope to limit an application's access to a user's account.
 */
export type Scopes = unknown[] | string;
/**
 * Assign the result from a call to this variable.
 */
export type Result = unknown;
/**
 * Define what step Workflows should execute next.
 */
export type Next =
  | (string & {})
  /**
   * Stop a workflow's execution without returning a value.
   */
  | 'end'
  /**
   * Terminate the current iteration of a for loop and continue with the next iteration.
   */
  | 'continue'
  /**
   * Terminate iteration of a for loop.
   */
  | 'break';
/**
 * A switch block. A selection mechanism that allows the value of an expression to control the flow of a workflow's execution. If a value matches, that condition's statement is executed.
 *
 * @maxItems 50
 */
export type Switch = [Condition, ...Condition[]];
/**
 * Iterates over a sequence of numbers or through a collection of data, such as a list or map.
 */
export type For = {
  /**
   * A loop variable name. Contains the value of the currently iterated element.
   */
  value: string;
  /**
   * An index variable name. Contains the value to the current offset of the iteration.
   */
  index?: string;
  /**
   * An expression that evaluates into a list or a list definition. Required, if not using 'range'.
   */
  in?: unknown[] | string;
  /**
   * A list of two expressions, specifying the beginning and end of the range, both inclusive. Required, if not using 'in'.
   */
  range?: [number, number] | string;
  /**
   * Each iteration the steps will be executed.
   */
  steps: StepArray;
} & (
  | {
      /**
       * An expression that evaluates into a list or a list definition. Required, if not using 'range'.
       */
      in: unknown[] | string;
      range?: never;
    }
  | {
      /**
       * A list of two expressions, specifying the beginning and end of the range, both inclusive. Required, if not using 'in'.
       */
      range: [number, number] | string;
      in?: never;
    }
);
/**
 * Define a part of your workflow where two or more steps can execute concurrently. A 'parallel' step waits until all the steps defined within it have completed or are interrupted by an unhandled exception; execution then continues.
 */
export type Parallel = {
  /**
   * The action for other branches when an exception occurs. Optional. The default policy, 'continueAll', results in no further action, and all other branches will attempt to run.
   */
  exception_policy?: 'continueAll';
  /**
   * A list of writable variables with parent scope that allow assignments within the 'parallel' step.
   */
  shared?: string[];
  /**
   * The maximum number of branches and iterations that can concurrently execute within a single workflow execution before further branches and iterations are queued to wait. This applies to a single 'parallel' step only and does not cascade. Must be a positive integer and can be either a literal value or an expression.
   */
  concurrency_limit?: number;
  /**
   * Branches that can run concurrently. Required, if not using 'for'.
   */
  branches?: Branches;
  /**
   * A loop where iterations can run concurrently. Required, if not using 'branches'.
   */
  for?: For;
} & (
  | {
      /**
       * A loop where iterations can run concurrently. Required, if not using 'branches'.
       */
      for: For;
      branches?: never;
    }
  | {
      /**
       * Branches that can run concurrently. Required, if not using 'for'.
       */
      branches: Branches;
      for?: never;
    }
);
/**
 * Execute parallel branches concurrently and the steps in each branch sequentially.
 */
export type Branches =
  | [BranchesItem, BranchesItem]
  | [BranchesItem, BranchesItem, BranchesItem]
  | [BranchesItem, BranchesItem, BranchesItem, BranchesItem]
  | [BranchesItem, BranchesItem, BranchesItem, BranchesItem, BranchesItem]
  | [BranchesItem, BranchesItem, BranchesItem, BranchesItem, BranchesItem, BranchesItem]
  | [BranchesItem, BranchesItem, BranchesItem, BranchesItem, BranchesItem, BranchesItem, BranchesItem]
  | [BranchesItem, BranchesItem, BranchesItem, BranchesItem, BranchesItem, BranchesItem, BranchesItem, BranchesItem]
  | [
      BranchesItem,
      BranchesItem,
      BranchesItem,
      BranchesItem,
      BranchesItem,
      BranchesItem,
      BranchesItem,
      BranchesItem,
      BranchesItem
    ]
  | [
      BranchesItem,
      BranchesItem,
      BranchesItem,
      BranchesItem,
      BranchesItem,
      BranchesItem,
      BranchesItem,
      BranchesItem,
      BranchesItem,
      BranchesItem
    ];
/**
 * Raise an exception.
 */
export type Raise =
  | string
  /**
   * Error message map.
   */
  | {
      /**
       * Error code.
       */
      code?: number;
      /**
       * Error message string.
       */
      message?: string;
      [k: string]: unknown | undefined;
    };
/**
 * Define a retry policy to retry steps that return a specific error code.
 */
export type Retry =
  /**
   * Retry block. Optional, if using a default retry policy.
   */
  | {
      /**
       * Defines which error codes will be retried. Options include ${http.default_retry_predicate}, ${http.default_retry_predicate_non_idempotent}, or a custom predicate defined as a subworkflow.
       */
      predicate?: string;
      /**
       * Maximum number of times a step will be retried, not counting the initial step execution attempt.
       */
      max_retries?: number;
      /**
       * Block that controls how retries occur.
       */
      backoff?: {
        /**
         * Delay in seconds between the initial failure and the first retry.
         */
        initial_delay?: number;
        /**
         * Maximum delay in seconds between retries.
         */
        max_delay?: number;
        /**
         * Multiplier applied to the previous delay to calculate the delay for the subsequent retry.
         */
        multiplier?: number;
      };
    }
  | string;
/**
 * Stop a workflow's execution and return a value, variable, or expression.
 */
export type Return = unknown;

/**
 * Pass arguments and their values when calling a function that accepts parameters.
 */
export interface Args {
  url?: string;
  /**
   * The type of HTTP request method to use. Required if using call type http.request.
   */
  method?: 'GET' | 'HEAD' | 'POST' | 'PUT' | 'DELETE' | 'CONNECT' | 'OPTIONS' | 'TRACE' | 'PATCH';
  /**
   * Header fields to supply input to the API.
   */
  headers?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Body fields to supply input to the API.
   */
  body?:
    | {
        [k: string]: unknown | undefined;
      }
    | null
    | string;
  /**
   * Query fields to supply input to the API.
   */
  query?:
    | {
        [k: string]: unknown | undefined;
      }
    | string;
  /**
   * Required if the API being called requires authentication.
   */
  auth?: {
    /**
     * The type of authentication.
     */
    type?: 'OIDC' | 'OAuth2';
    /**
     * Specify token scope to limit an application's access to a user's account.
     */
    scope?: unknown[] | string;
    /**
     * Specify token scope to limit an application's access to a user's account.
     */
    scopes?: Scopes;
    /**
     * Specifies the audience for the OIDC token. By default, it's set to the same value as url; however, it should be set to your service's root URL.
     */
    audience?: string;
  };
  /**
   * Time in seconds. How long a request is allowed to run before throwing an exception. Default and maximum values vary by call.
   */
  timeout?: number;
  /**
   * Connector-specific parameters.
   */
  connector_params?: {
    /**
     * Time in seconds. The end-to-end duration the connector call is allowed to run for before throwing a timeout exception.
     *
     * @default 1800
     */
    timeout?: number;
    /**
     * Polling policy.
     */
    polling_policy?: {
      /**
       * Time in seconds. Only applies to long-running operation calls.
       *
       * @default 1
       */
      initial_delay?: number;
      /**
       * Time in seconds. Only applies to long-running operation calls.
       *
       * @default 1.25
       */
      multiplier?: number;
      /**
       * Time in seconds. Only applies to long-running operation calls.
       *
       * @default 60
       */
      max_delay?: number;
      [k: string]: unknown | undefined;
    };
    /**
     * If set to True, the connector invocation call is non-blocking if the initial request to manage or update the resource succeeds
     *
     * @default false
     */
    skip_polling?: boolean;
    /**
     * OAuth2 scopes to pass to the Google API.
     */
    scopes?: Scopes;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
/**
 * Define conditional expressions for a switch block.
 */
export interface Condition {
  /**
   * An expression to switch on.
   */
  condition: string | boolean;
  steps?: StepArray;
  assign?: Assign;
  call?: Call;
  args?: Args;
  result?: Result;
  next?: Next;
  switch?: Switch;
  for?: For;
  parallel?: Parallel;
  raise?: Raise;
  try?: Try;
  retry?: Retry;
  except?: Except;
  return?: Return;
  [k: string]: unknown | undefined;
}
/**
 * A try/except structure for error handling.
 */
export interface Except {
  /**
   * The name of a map variable that contains the error message.
   */
  as?: string;
  /**
   * A list of steps.
   */
  steps?: StepArray;
}
/**
 * A subworkflow.
 */
export interface Subworkflow {
  /**
   * The name of the parameter variable.
   */
  params?:
    | []
    | [unknown]
    | [unknown, unknown]
    | [unknown, unknown, unknown]
    | [unknown, unknown, unknown, unknown]
    | [unknown, unknown, unknown, unknown, unknown]
    | [unknown, unknown, unknown, unknown, unknown, unknown]
    | [unknown, unknown, unknown, unknown, unknown, unknown, unknown]
    | [unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown]
    | [unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown]
    | [unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown];
  /**
   * An array of objects with a single step.
   */
  steps?: StepArray;
}

/**
 * An object with a single step.
 */
export type BranchesItem = {
  /**
   * A single workflow step.
   */
  [k: string]: Step | undefined;
};
