/* eslint-disable */

/**
 * Concurrency ensures that only a single job or workflow using the same concurrency group will run at a time. A concurrency group can be any string or expression.
 *
 * You can also specify `concurrency` at the job level.
 *
 * [Documentation](https://docs.github.com/actions/using-workflows/workflow-syntax-for-github-actions#concurrency)
 */
export type WorkflowConcurrency = String | ConcurrencyMapping;
export type String = string | number | boolean | null;
/**
 * Concurrency ensures that only a single job or workflow using the same concurrency group will run at a time. A concurrency group can be any string or expression.
 *
 * You can also specify `concurrency` at the job level.
 *
 * [Documentation](https://docs.github.com/actions/using-workflows/workflow-syntax-for-github-actions#concurrency)
 */
export type ConcurrencyMapping =
  | {
      'cancel-in-progress'?: NonEmptyString;
      group: NonEmptyString;
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
export type NonEmptyString = string | number | boolean | null;
/**
 * Use `defaults` to create a map of default settings that will apply to all jobs in the workflow. You can also set default settings that are only available to a job.
 *
 * [Documentation](https://docs.github.com/actions/using-workflows/workflow-syntax-for-github-actions#defaults)
 */
export type WorkflowDefaults =
  | {
      run?: WorkflowDefaultsRun;
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
export type WorkflowDefaultsRun =
  | {
      shell?: Shell;
      'working-directory'?: WorkingDirectory;
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
/**
 * Use `shell` to override the default shell settings in the runner's operating system. You can use built-in shell keywords, or you can define a custom set of shell options. The shell command that is run internally executes a temporary file that contains the commands specified in `run`.
 */
export type Shell = string | number | boolean | null;
/**
 * The `working-directory` keyword specifies the working directory where the command is run.
 */
export type WorkingDirectory = string | number | boolean | null;
/**
 * Send an email notification when a workflow run fails.
 *
 * [Documentation](https://forgejo.org/docs/next/user/actions/#enable-email-notifications)
 */
export type WorkflowEnableEmailNotifications = boolean | string;
/**
 * Allow all jobs in the workflow to generate OIDC compliant ID tokens.
 *
 * [Documentation](https://forgejo.org/docs/next/user/actions/#enable-openid-connect)
 */
export type WorkflowEnableOpenidConnect = boolean | string;
/**
 * A map of environment variables that are available to the steps of all jobs in the workflow. You can also set environment variables that are only available to the steps of a single job or to a single step.
 *
 * [Documentation](https://docs.github.com/actions/using-workflows/workflow-syntax-for-github-actions#env)
 */
export type WorkflowEnv =
  | {
      [k: string]: String | undefined;
    }
  | string;
/**
 * A workflow run is made up of one or more `jobs`, which run in parallel by default. To run jobs sequentially, you can define dependencies on other jobs using the `jobs.<job_id>.needs` keyword. Each job runs in a runner environment specified by `runs-on`.
 *
 * [Documentation](https://docs.github.com/actions/using-workflows/workflow-syntax-for-github-actions#jobs)
 */
export type Jobs =
  | {
      [k: string]: Job | undefined;
    }
  | string;
/**
 * Each job must have an id to associate with the job. The key `job_id` is a string and its value is a map of the job's configuration data. You must replace `<job_id>` with a string that is unique to the jobs object. The `<job_id>` must start with a letter or _ and contain only alphanumeric characters, -, or _.
 */
export type Job = JobFactory | WorkflowJob;
export type JobFactory =
  | {
      'cancel-timeout-minutes'?: JobTimeoutMinutes;
      concurrency?: JobConcurrency;
      container?: Container;
      'continue-on-error'?: BooleanStrategyContext;
      defaults?: JobDefaults;
      'enable-openid-connect'?: JobEnableOpenidConnect;
      env?: JobEnv;
      environment?: JobEnvironment;
      if?: JobIf;
      name?: StringStrategyContext;
      needs?: Needs;
      outputs?: JobOutputs;
      permissions?: Permissions;
      'runs-on': RunsOn;
      services?: Services;
      steps?: Steps;
      strategy?: Strategy;
      'timeout-minutes'?: JobTimeoutMinutes;
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
export type JobTimeoutMinutes = Number | String;
export type Number = number | string;
/**
 * Concurrency ensures that only a single job using the same concurrency group will run at a time. A concurrency group can be any string or expression. The expression can use any context except for the `secrets` context.
 *
 * You can also specify `concurrency` at the workflow level.
 */
export type JobConcurrency = NonEmptyString | ConcurrencyMapping;
/**
 * A container to run any steps in a job that don't already specify a container. If you have steps that use both script and container actions, the container actions will run as sibling containers on the same network with the same volume mounts.
 *
 * If you do not set a container, all steps will run directly on the host specified by runs-on unless a step refers to an action configured to run in a container.
 */
export type Container = String | ContainerMapping;
export type ContainerMapping =
  | {
      credentials?: ContainerRegistryCredentials;
      entrypoint?: SequenceOfNonEmptyString;
      env?: ContainerEnv;
      image?: NonEmptyString;
      init?: BooleanStrategyContext;
      options?: NonEmptyString;
      tty?: BooleanStrategyContext;
      volumes?: SequenceOfNonEmptyString;
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
/**
 * If the image's container registry requires authentication to pull the image, you can use `jobs.<job_id>.container.credentials` to set a map of the username and password. The credentials are the same values that you would provide to the `docker login` command.
 */
export type ContainerRegistryCredentials =
  | {
      password?: NonEmptyString;
      username?: NonEmptyString;
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
export type SequenceOfNonEmptyString = NonEmptyString[] | string;
/**
 * Use `jobs.<job_id>.container.env` to set a map of variables in the container.
 */
export type ContainerEnv =
  | {
      [k: string]: StringRunnerContext | undefined;
    }
  | string;
export type StringRunnerContext = string | number | boolean | null;
export type BooleanStrategyContext = boolean | string;
/**
 * A map of default settings that will apply to all steps in the job. You can also set default settings for the entire workflow.
 */
export type JobDefaults =
  | {
      run?: JobDefaultsRun;
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
export type JobDefaultsRun =
  | {
      shell?: Shell;
      'working-directory'?: WorkingDirectory;
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
/**
 * Allow this job to generate OIDC compliant ID tokens.
 *
 * [Documentation](https://forgejo.org/docs/next/user/actions/#jobsjob_idenable-openid-connect)
 */
export type JobEnableOpenidConnect = boolean | string;
/**
 * A map of variables that are available to all steps in the job.
 */
export type JobEnv =
  | {
      [k: string]: String | undefined;
    }
  | string;
/**
 * The environment that the job references. All environment protection rules must pass before a job referencing the environment is sent to a runner.
 */
export type JobEnvironment = String | JobEnvironmentMapping;
export type JobEnvironmentMapping =
  | {
      name: JobEnvironmentName;
      url?: StringRunnerContextNoSecrets;
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
/**
 * The name of the environment used by the job.
 */
export type JobEnvironmentName = string | number | boolean | null;
export type StringRunnerContextNoSecrets = string | number | boolean | null;
/**
 * You can use the `if` conditional to prevent a job from running unless a condition is met. You can use any supported context and expression to create a conditional.
 */
export type JobIf = string | number | boolean | null;
export type StringStrategyContext = string | number | boolean | null;
/**
 * Use `needs` to identify any jobs that must complete successfully before this job will run. It can be a string or array of strings. If a job fails, all jobs that need it are skipped unless the jobs use a conditional expression that causes the job to continue. If a run contains a series of jobs that need each other, a failure applies to all jobs in the dependency chain from the point of failure onwards.
 */
export type Needs = SequenceOfNonEmptyString | NonEmptyString;
/**
 * A map of outputs for a called workflow. Called workflow outputs are available to all downstream jobs in the caller workflow. Each output has an identifier, an optional `description,` and a `value`. The `value` must be set to the value of an output from a job within the called workflow.
 */
export type JobOutputs =
  | {
      [k: string]: StringRunnerContext | undefined;
    }
  | string;
/**
 * You can use `permissions` to modify the default permissions granted to the `GITHUB_TOKEN`, adding or removing access as required, so that you only allow the minimum required access.
 *
 * [Documentation](https://docs.github.com/actions/using-workflows/workflow-syntax-for-github-actions#permissions)
 */
export type Permissions = PermissionsMapping | PermissionLevelShorthandReadAll | PermissionLevelShorthandWriteAll;
export type PermissionsMapping =
  | {
      actions?: PermissionLevelAny;
      attestations?: PermissionLevelAny;
      checks?: PermissionLevelAny;
      contents?: PermissionLevelAny;
      deployments?: PermissionLevelAny;
      discussions?: PermissionLevelAny;
      'id-token'?: PermissionLevelWriteOrNoAccess;
      issues?: PermissionLevelAny;
      packages?: PermissionLevelAny;
      pages?: PermissionLevelAny;
      'pull-requests'?: PermissionLevelAny;
      'repository-projects'?: PermissionLevelAny;
      'security-events'?: PermissionLevelAny;
      statuses?: PermissionLevelAny;
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
/**
 * The permission level for the `GITHUB_TOKEN`.
 */
export type PermissionLevelAny = PermissionLevelRead | PermissionLevelWrite | PermissionLevelNoAccess;
/**
 * The permission level for the `GITHUB_TOKEN`. Grants `read` permission for the specified scope.
 */
export type PermissionLevelRead = 'read';
/**
 * The permission level for the `GITHUB_TOKEN`. Grants `write` permission for the specified scope.
 */
export type PermissionLevelWrite = 'write';
/**
 * The permission level for the `GITHUB_TOKEN`. Restricts all access for the specified scope.
 */
export type PermissionLevelNoAccess = 'none';
export type PermissionLevelWriteOrNoAccess = PermissionLevelWrite | PermissionLevelNoAccess;
/**
 * The permission level for the `GITHUB_TOKEN`. Grants `read` access for all scopes.
 */
export type PermissionLevelShorthandReadAll = 'read-all';
/**
 * The permission level for the `GITHUB_TOKEN`. Grants `write` access for all scopes.
 */
export type PermissionLevelShorthandWriteAll = 'write-all';
/**
 * Use `runs-on` to define the type of machine to run the job on.
 * * The destination machine can be either a GitHub-hosted runner, larger runner, or a self-hosted runner.
 * * You can target runners based on the labels assigned to them, or their group membership, or a combination of these.
 * * You can provide `runs-on` as a single string or as an array of strings.
 * * If you specify an array of strings, your workflow will execute on any runner that matches all of the specified `runs-on` values.
 * * If you would like to run your workflow on multiple machines, use `jobs.<job_id>.strategy`.
 */
export type RunsOn = NonEmptyString | SequenceOfNonEmptyString | RunsOnMapping;
export type RunsOnMapping =
  | {
      group?: NonEmptyString;
      labels?: RunsOnLabels;
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
/**
 * The label by which to filter for available runners.
 */
export type RunsOnLabels = NonEmptyString | SequenceOfNonEmptyString;
/**
 * Additional containers to host services for a job in a workflow. These are useful for creating databases or cache services like Redis. The runner on the virtual machine will automatically create a network and manage the life cycle of the service containers. When you use a service container for a job or your step uses container actions, you don't need to set port information to access the service. Docker automatically exposes all ports between containers on the same network. When both the job and the action run in a container, you can directly reference the container by its hostname. The hostname is automatically mapped to the service name. When a step does not use a container action, you must access the service using localhost and bind the ports.
 */
export type Services =
  | {
      [k: string]: Service | undefined;
    }
  | string;
export type Service = NonEmptyString | ServiceMapping;
export type ServiceMapping =
  | {
      cmd?: SequenceOfNonEmptyString;
      credentials?: ServiceContainerRegistryCredentials;
      entrypoint?: SequenceOfNonEmptyString;
      env?: ServiceEnv;
      image?: NonEmptyString;
      init?: BooleanStrategyContext;
      options?: NonEmptyString;
      ports?: SequenceOfNonEmptyString;
      tty?: BooleanStrategyContext;
      volumes?: SequenceOfNonEmptyString;
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
/**
 * If the image's container registry requires authentication to pull the image, you can specify the username and password to use when pulling the image.
 */
export type ServiceContainerRegistryCredentials =
  | {
      password?: NonEmptyString;
      username?: NonEmptyString;
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
/**
 * A map of environment variables that should be injected into the service container during startup.
 */
export type ServiceEnv =
  | {
      [k: string]: StringRunnerContext | undefined;
    }
  | string;
/**
 * A job contains a sequence of tasks called `steps`. Steps can run commands, run setup tasks, or run an action in your repository, a public repository, or an action published in a Docker registry. Not all steps run actions, but all actions run as a step. Each step runs in its own process in the runner environment and has access to the workspace and filesystem. Because steps run in their own process, changes to environment variables are not preserved between steps. GitHub provides built-in steps to set up and complete a job. Must contain either `uses` or `run`.
 */
export type Steps = StepsItem[] | string;
export type StepsItem = RunStep | RegularStep;
export type RunStep =
  | {
      'continue-on-error'?: StepContinueOnError;
      env?: StepEnv;
      id?: StepId;
      if?: StepIf;
      name?: StepName;
      run: StringStepsContext;
      shell?: Shell;
      'timeout-minutes'?: StepTimeoutMinutes;
      'working-directory'?: StringStepsContext;
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
/**
 * Prevents a job from failing when a step fails. Set to `true` to allow a job to pass when this step fails.
 */
export type StepContinueOnError = boolean | string;
/**
 * Sets variables for steps to use in the runner environment. You can also set variables for the entire workflow or a job.
 */
export type StepEnv =
  | {
      [k: string]: String | undefined;
    }
  | string;
/**
 * A unique identifier for the step. You can use the `id` to reference the step in contexts.
 */
export type StepId = string | number | boolean | null;
/**
 * Use the `if` conditional to prevent a step from running unless a condition is met. Any supported context and expression can be used to create a conditional. Expressions in an `if` conditional do not require the bracketed expression syntax. When you use expressions in an `if` conditional, you may omit the expression syntax because GitHub automatically evaluates the `if` conditional as an expression.
 */
export type StepIf = string | number | boolean | null;
/**
 * A name for your step to display on GitHub.
 */
export type StepName = string | number | boolean | null;
export type StringStepsContext = string | number | boolean | null;
/**
 * The maximum number of minutes to run the step before killing the process.
 */
export type StepTimeoutMinutes = Number | String;
export type RegularStep =
  | {
      'continue-on-error'?: StepContinueOnError;
      env?: StepEnv;
      id?: StepId;
      if?: StepIf;
      name?: StepName;
      'timeout-minutes'?: StepTimeoutMinutes;
      uses: StepUses;
      with?: StepWith;
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
/**
 * Selects an action to run as part of a step in your job. An action is a reusable unit of code. You can use an action defined in the same repository as the workflow, a public repository, or in a published Docker container image.
 */
export type StepUses = string | number | boolean | null;
/**
 * A map of the input parameters defined by the action. Each input parameter is a key/value pair. Input parameters are set as variables. When you specify an input in a workflow file or use a default input value, GitHub creates a variable for the input with the name `INPUT_<VARIABLE_NAME>`. The variable created converts input names to uppercase letters and replaces spaces with `_`.
 */
export type StepWith =
  | {
      [k: string]: String | undefined;
    }
  | string;
/**
 * Use `strategy` to use a matrix strategy for your jobs. A matrix strategy lets you use variables in a single job definition to automatically create multiple job runs that are based on the combinations of the variables.
 */
export type Strategy =
  | {
      'fail-fast'?: FailFast;
      matrix?: Matrix;
      'max-parallel'?: MaxParallel;
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
export type FailFast = Boolean | String;
export type Boolean = boolean | string;
/**
 * Use `matrix` to define a matrix of different job configurations. Within your matrix, define one or more variables followed by an array of values.
 */
export type Matrix =
  | {
      exclude?: MatrixFilter;
      include?: MatrixFilter;
      [k: string]: Sequence | MatrixFilter | undefined;
    }
  | string;
export type MatrixFilter = MatrixFilterItem[] | string;
export type MatrixFilterItem =
  | {
      [k: string]: unknown | undefined;
    }
  | string;
export type Sequence = Any[] | string;
export type Any = unknown;
export type MaxParallel = Number | String;
export type WorkflowJob =
  | {
      concurrency?: JobConcurrency;
      container?: Container;
      'enable-openid-connect'?: JobEnableOpenidConnect;
      if?: JobIf;
      name?: StringStrategyContext;
      needs?: Needs;
      permissions?: Permissions;
      'runs-on'?: RunsOn;
      secrets?: WorkflowJobSecrets;
      strategy?: Strategy;
      uses: JobUses;
      with?: WorkflowJobWith;
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
/**
 * When a job is used to call a reusable workflow, you can use `secrets` to provide a map of secrets that are passed to the called workflow.
 *
 * Any secrets that you pass must match the names defined in the called workflow.
 */
export type WorkflowJobSecrets = WorkflowJobSecretsMapping | WorkflowJobSecretsInherit;
export type WorkflowJobSecretsMapping =
  | {
      [k: string]: ScalarNeedsContextWithSecrets | undefined;
    }
  | string;
export type ScalarNeedsContextWithSecrets = String | Boolean | Number;
export type WorkflowJobSecretsInherit = 'inherit';
export type JobUses = string | number | boolean | null;
/**
 * When a job is used to call a reusable workflow, you can use `with` to provide a map of inputs that are passed to the called workflow.
 *
 * Any inputs that you pass must match the input specifications defined in the called workflow.
 */
export type WorkflowJobWith =
  | {
      [k: string]: ScalarNeedsContext | undefined;
    }
  | string;
export type ScalarNeedsContext = String | Boolean | Number;
/**
 * The name of the workflow that GitHub displays on your repository's 'Actions' tab.
 *
 * [Documentation](https://docs.github.com/actions/using-workflows/workflow-syntax-for-github-actions#name)
 */
export type WorkflowName = string | number | boolean | null;
/**
 * The GitHub event that triggers the workflow. Events can be a single string, array of events, array of event types, or an event configuration map that schedules a workflow or restricts the execution of a workflow to specific files, tags, or branch changes. View a full list of [events that trigger workflows](https://docs.github.com/actions/using-workflows/events-that-trigger-workflows).
 *
 * [Documentation](https://docs.github.com/actions/using-workflows/workflow-syntax-for-github-actions#on)
 */
export type On = OnStringStrict | OnSequenceStrict | OnMapping | (string & {}) | number | boolean | null | unknown[];
export type OnStringStrict =
  | BranchProtectionRuleString
  | CheckRunString
  | CheckSuiteString
  | CreateString
  | DeleteString
  | DeploymentString
  | DeploymentStatusString
  | DiscussionString
  | DiscussionCommentString
  | ForkString
  | GollumString
  | IssueCommentString
  | IssuesString
  | LabelString
  | MergeGroupString
  | MilestoneString
  | PageBuildString
  | ProjectString
  | ProjectCardString
  | ProjectColumnString
  | PublicString
  | PullRequestString
  | PullRequestCommentString
  | PullRequestReviewString
  | PullRequestReviewCommentString
  | PullRequestTargetString
  | PushString
  | RegistryPackageString
  | ReleaseString
  | RepositoryDispatchString
  | ScheduleString
  | StatusString
  | WatchString
  | WorkflowCallString
  | WorkflowDispatchString
  | WorkflowRunString;
/**
 * Runs your workflow when branch protection rules in the workflow repository are changed.
 */
export type BranchProtectionRuleString = 'branch_protection_rule';
/**
 * Runs your workflow when activity related to a check run occurs. A check run is an individual test that is part of a check suite.
 */
export type CheckRunString = 'check_run';
/**
 * Runs your workflow when check suite activity occurs. A check suite is a collection of the check runs created for a specific commit. Check suites summarize the status and conclusion of the check runs that are in the suite.
 */
export type CheckSuiteString = 'check_suite';
/**
 * Runs your workflow when someone creates a Git reference (Git branch or tag) in the workflow's repository.
 */
export type CreateString = 'create';
/**
 * Runs your workflow when someone deletes a Git reference (Git branch or tag) in the workflow's repository.
 */
export type DeleteString = 'delete';
/**
 * Runs your workflow when someone creates a deployment in the workflow's repository. Deployments created with a commit SHA may not have a Git ref.
 */
export type DeploymentString = 'deployment';
/**
 * Runs your workflow when a third party provides a deployment status. Deployments created with a commit SHA may not have a Git ref.
 */
export type DeploymentStatusString = 'deployment_status';
/**
 * Runs your workflow when a discussion in the workflow's repository is created or modified. For activity related to comments on a discussion, use the `discussion_comment` event.
 */
export type DiscussionString = 'discussion';
/**
 * Runs your workflow when a comment on a discussion in the workflow's repository is created or modified. For activity related to a discussion as opposed to comments on the discussion, use the `discussion` event.
 */
export type DiscussionCommentString = 'discussion_comment';
/**
 * Runs your workflow when someone forks a repository.
 */
export type ForkString = 'fork';
/**
 * Runs your workflow when someone creates or updates a Wiki page.
 */
export type GollumString = 'gollum';
/**
 * Runs your workflow when an issue or pull request comment is created, edited, or deleted.
 */
export type IssueCommentString = 'issue_comment';
/**
 * Runs your workflow when an issue in the workflow's repository is created or modified. For activity related to comments in an issue, use the `issue_comment` event.
 */
export type IssuesString = 'issues';
/**
 * Runs your workflow when a label in your workflow's repository is created or modified.
 */
export type LabelString = 'label';
/**
 * Runs your workflow when a pull request is added to a merge queue, which adds the pull request to a merge group.
 */
export type MergeGroupString = 'merge_group';
/**
 * Runs your workflow when a milestone in the workflow's repository is created or modified.
 */
export type MilestoneString = 'milestone';
/**
 * Runs your workflow when someone pushes to a branch that is the publishing source for GitHub Pages, if GitHub Pages is enabled for the repository.
 */
export type PageBuildString = 'page_build';
/**
 * Runs your workflow when a project board is created or modified. For activity related to cards or columns in a project board, use the `project_card` or `project_column` events instead.
 */
export type ProjectString = 'project';
/**
 * Runs your workflow when a card on a project board is created or modified. For activity related to project boards or columns in a project board, use the `project` or `project_column` event instead.
 */
export type ProjectCardString = 'project_card';
/**
 * Runs your workflow when a column on a project board is created or modified. For activity related to project boards or cards in a project board, use the `project` or `project_card` event instead.
 */
export type ProjectColumnString = 'project_column';
/**
 * Runs your workflow when your workflow's repository changes from private to public.
 */
export type PublicString = 'public';
/**
 * Runs your workflow when activity on a pull request in the workflow's repository occurs. If no activity types are specified, the workflow runs when a pull request is opened, reopened, or when the head branch of the pull request is updated.
 */
export type PullRequestString = 'pull_request';
/**
 * Please use the `issue_comment` event instead.
 */
export type PullRequestCommentString = 'pull_request_comment';
/**
 * Runs your workflow when a pull request review is submitted, edited, or dismissed. A pull request review is a group of pull request review comments in addition to a body comment and a state. For activity related to pull request review comments or pull request comments, use the `pull_request_review_comment` or `issue_comment` events instead.
 */
export type PullRequestReviewString = 'pull_request_review';
export type PullRequestReviewCommentString = 'pull_request_review_comment';
/**
 * Runs your workflow when activity on a pull request in the workflow's repository occurs. If no activity types are specified, the workflow runs when a pull request is opened, reopened, or when the head branch of the pull request is updated.
 *
 * This event runs in the context of the base of the pull request, rather than in the context of the merge commit, as the `pull_request` event does. This prevents execution of unsafe code from the head of the pull request that could alter your repository or steal any secrets you use in your workflow. This event allows your workflow to do things like label or comment on pull requests from forks. Avoid using this event if you need to build or run code from the pull request.
 */
export type PullRequestTargetString = 'pull_request_target';
/**
 * Runs your workflow when you push a commit or tag.
 */
export type PushString = 'push';
/**
 * Runs your workflow when activity related to GitHub Packages occurs in your repository.
 */
export type RegistryPackageString = 'registry_package';
/**
 * Runs your workflow when release activity in your repository occurs.
 */
export type ReleaseString = 'release';
/**
 * You can use the GitHub API to trigger a webhook event called `repository_dispatch` when you want to trigger a workflow for activity that happens outside of GitHub.
 */
export type RepositoryDispatchString = 'repository_dispatch';
/**
 * The `schedule` event allows you to trigger a workflow at a scheduled time.
 *
 * You can schedule a workflow to run at specific UTC times using POSIX cron syntax. Scheduled workflows run on the latest commit on the default or base branch. The shortest interval you can run scheduled workflows is once every 5 minutes. GitHub Actions does not support the non-standard syntax `@yearly`, `@monthly`, `@weekly`, `@daily`, `@hourly`, and `@reboot`.
 */
export type ScheduleString = 'schedule';
/**
 * Runs your workflow when the status of a Git commit changes. For example, commits can be marked as `error`, `failure`, `pending`, or `success`. If you want to provide more details about the status change, you may want to use the `check_run` event.
 */
export type StatusString = 'status';
/**
 * Runs your workflow when the workflow's repository is starred.
 */
export type WatchString = 'watch';
/**
 * The `workflow_call` event is used to indicate that a workflow can be called by another workflow. When a workflow is triggered with the `workflow_call` event, the event payload in the called workflow is the same event payload from the calling workflow.
 */
export type WorkflowCallString = 'workflow_call';
/**
 * The `workflow_dispatch` event allows you to manually trigger a workflow run. A workflow can be manually triggered using the GitHub API, GitHub CLI, or GitHub browser interface.
 */
export type WorkflowDispatchString = 'workflow_dispatch';
/**
 * This event occurs when a workflow run is requested or completed. It allows you to execute a workflow based on execution or completion of another workflow. The workflow started by the `workflow_run` event is able to access secrets and write tokens, even if the previous workflow was not. This is useful in cases where the previous workflow is intentionally not privileged, but you need to take a privileged action in a later workflow.
 */
export type WorkflowRunString = 'workflow_run';
export type OnSequenceStrict = OnStringStrict[] | string;
export type OnMapping =
  | {
      branch_protection_rule?: unknown;
      check_run?: unknown;
      check_suite?: unknown;
      create?: unknown;
      delete?: unknown;
      deployment?: unknown;
      deployment_status?: unknown;
      discussion?: unknown;
      discussion_comment?: unknown;
      fork?: unknown;
      gollum?: unknown;
      issue_comment?: unknown;
      issues?: unknown;
      label?: unknown;
      merge_group?: unknown;
      milestone?: unknown;
      page_build?: unknown;
      project?: unknown;
      project_card?: unknown;
      project_column?: unknown;
      public?: unknown;
      pull_request?: unknown;
      pull_request_comment?: unknown;
      pull_request_review?: unknown;
      pull_request_review_comment?: unknown;
      pull_request_target?: unknown;
      push?: unknown;
      registry_package?: unknown;
      release?: unknown;
      repository_dispatch?: unknown;
      schedule?: unknown;
      status?: unknown;
      watch?: unknown;
      workflow_call?: WorkflowCall;
      workflow_dispatch?: unknown;
      workflow_run?: unknown;
      [k: string]: unknown | undefined;
    }
  | string;
/**
 * The `workflow_call` event is used to indicate that a workflow can be called by another workflow. When a workflow is triggered with the `workflow_call` event, the event payload in the called workflow is the same event payload from the calling workflow.
 */
export type WorkflowCall = Null | WorkflowCallMapping;
export type Null = null | string;
export type WorkflowCallMapping =
  | {
      inputs?: WorkflowCallInputs;
      outputs?: WorkflowCallOutputs;
      secrets?: WorkflowCallSecrets;
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
/**
 * Inputs that are passed to the called workflow from the caller workflow.
 */
export type WorkflowCallInputs =
  | {
      [k: string]: WorkflowCallInputDefinition | undefined;
    }
  | string;
export type WorkflowCallInputDefinition =
  | {
      default?: WorkflowCallInputDefault;
      description?: String;
      required?: Boolean;
      type: WorkflowCallInputType;
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
/**
 * If a `default` parameter is not set, the default value of the input is `false` for boolean, `0` for a number, and `""` for a string.
 */
export type WorkflowCallInputDefault = String | Boolean | Number;
/**
 * Required if input is defined for the `on.workflow_call` keyword. The value of this parameter is a string specifying the data type of the input. This must be one of: `boolean`, `number`, or `string`.
 */
export type WorkflowCallInputType = InputTypeString | InputTypeBoolean | InputTypeNumber;
export type InputTypeString = 'string';
export type InputTypeBoolean = 'boolean';
export type InputTypeNumber = 'number';
/**
 * A reusable workflow may generate data that you want to use in the caller workflow. To use these outputs, you must specify them as the outputs of the reusable workflow.
 */
export type WorkflowCallOutputs =
  | {
      [k: string]: WorkflowCallOutputDefinition | undefined;
    }
  | string;
export type WorkflowCallOutputDefinition =
  | {
      description?: String;
      value: WorkflowOutputContext;
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
/**
 * The value to assign to the output parameter.
 */
export type WorkflowOutputContext = string | number | boolean | null;
/**
 * A map of the secrets that can be used in the called workflow. Within the called workflow, you can use the `secrets` context to refer to a secret.
 */
export type WorkflowCallSecrets =
  | {
      [k: string]: WorkflowCallSecretDefinition | undefined;
    }
  | string;
export type WorkflowCallSecretDefinition = Null | WorkflowCallSecretMappingDefinition;
export type WorkflowCallSecretMappingDefinition =
  | {
      description?: String;
      required?: Boolean;
      '<<'?: unknown;
      [k: `${string}\${{${string}`]: unknown | undefined;
    }
  | string;
/**
 * The name for workflow runs generated from the workflow. GitHub displays the workflow run name in the list of workflow runs on your repository's 'Actions' tab.
 *
 * [Documentation](https://docs.github.com/actions/using-workflows/workflow-syntax-for-github-actions#run-name)
 */
export type RunName = string | number | boolean | null;

export interface ForgejoWorkflow {
  concurrency?: WorkflowConcurrency;
  defaults?: WorkflowDefaults;
  description?: String;
  'enable-email-notifications'?: WorkflowEnableEmailNotifications;
  'enable-openid-connect'?: WorkflowEnableOpenidConnect;
  env?: WorkflowEnv;
  jobs: Jobs;
  name?: WorkflowName;
  on?: On;
  permissions?: Permissions;
  'run-name'?: RunName;
  '<<'?: unknown;
  __metadata?: unknown;
  [k: `${string}\${{${string}`]: unknown | undefined;
}
