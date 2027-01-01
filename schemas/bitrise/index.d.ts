/* eslint-disable */

export type Bitrise = (
  | {
      format_version: unknown;
    }
  | {
      include: unknown;
    }
) & {
  /**
   * The version of the Bitrise configuration format. The Bitrise CLI checks it to ensure compatibility between the configuration file and the CLI version. This is relevant for locally run builds: on the Bitrise website, the CLI is always up to date, so the `format_version` property doesn't have an effect on builds triggered.
   */
  format_version?: string;
  /**
   * The default Step library for the Steps used in your configuration. Bitrise uses this source if no specific source is provided for a given Step.
   */
  default_step_lib_source?: string;
  /**
   * The type of your Bitrise project, such as ios, android, flutter, and so on.
   */
  project_type?: string;
  /**
   * The title of the Bitrise configuration.
   */
  title?: string;
  /**
   * A short summary of the Bitrise configuration.
   */
  summary?: string;
  /**
   * A detailed description of the Bitrise configuration.
   */
  description?: string;
  /**
   * Docker container definitions used by Steps as service containers.
   */
  services?: {
    [k: string]: ContainerModel | undefined;
  };
  /**
   * Docker container definitions used by Steps as execution containers.
   */
  containers?: {
    [k: string]: ContainerModel | undefined;
  };
  app?: AppModel;
  /**
   * Stores project metadata key-value pairs related to the Bitrise configuration. Most importantly, it defines the default stack and the build machine type for the project.
   */
  meta?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Defines the build triggers on a project level. This is the legacy method of configuring triggers: we recommend using target-based triggers defined as part of a Pipeline or a Workflow instead.
   */
  trigger_map?: TriggerMapItemModel[];
  /**
   * Define Pipelines in your project's configuration. Pipelines can be used to organize the entire CI/CD process and to set up advanced configurations with multiple different tasks running parallel and/or sequentially.
   */
  pipelines?: {
    [k: string]: PipelineModel | undefined;
  };
  /**
   * Defines Stages in your configuration. A Stage is a collection of Workflows that are executed sequentially as part of a Pipeline.
   */
  stages?: {
    [k: string]: StageModel | undefined;
  };
  /**
   * The Workflows included in your configuration. A Workflow is a collection of Steps: reusable, configurable units of work. Steps are executed sequentially within a Workflow.
   */
  workflows?: {
    [k: string]: WorkflowModel | undefined;
  };
  /**
   * Step bundles allow you to group multiple Steps into a single unit. With Step bundles, you can reuse Steps and sequences of Steps.
   */
  step_bundles?: {
    [k: string]: StepBundleModel | undefined;
  };
  /**
   * Declarative configuration for tool versions used in the build.
   */
  tools?: ToolsModel;
  tool_config?: ToolConfigModel;
  /**
   * The `include` property allows you to use other configuration YAML files in your Bitrise configuration, to break down large, complex YAML files into smaller, modular components.
   *
   * Items: An included configuration file.
   */
  include?: IncludeItemModel[];
};
/**
 * A list of Environment Variables.
 *
 * Items: An Environment Variable defined as a key-value pair, with optional properties.
 */
export type EnvModel = {
  [k: string]: unknown | undefined;
}[];
/**
 * The name that will appear on the status report sent to connected services (like GitHub, GitLab, Bitbucket, etc.) after the build is finished.
 */
export type StatusReportNameModel = string;
export type TriggerMapItemRegexConditionModel = {
  /**
   * A glob pattern used to match against the condition.
   */
  pattern?: string;
  /**
   * A regular expression pattern used to match against the condition.
   */
  regex?: string;
} & (
  | {
      pattern: unknown;
      regex?: never;
    }
  | {
      regex: unknown;
      pattern?: never;
    }
);
/**
 * Build priority determines a build's position in the build queue. A build with a higher priority is executed sooner than a build with a lower priority. You can set priorities for Pipelines, Workflows, build triggers, and when manually starting a new build.
 */
export type PriorityModel = number;
export type PushTriggerMapItemCommitsConditionModel = {
  /**
   * A glob pattern used to match against the condition.
   */
  pattern?: string;
  /**
   * A regular expression pattern used to match against the condition.
   */
  regex?: string;
  /**
   * Defines whether Bitrise should evaluate every commit message or changed file in a code push or only those belonging to the most recent commit. Its default value is `false`.
   */
  last_commit?: boolean;
} & (
  | {
      pattern: unknown;
      regex?: never;
    }
  | {
      regex: unknown;
      pattern?: never;
    }
);
/**
 * This interface was referenced by `WorkflowModel`'s JSON-Schema definition
 * via the `patternProperty` "^bundle::.+".
 *
 * This interface was referenced by `StepBundleModel`'s JSON-Schema definition
 * via the `patternProperty` "^bundle::.+".
 */
export type StepBundleOverrideModel = {
  title?: string;
  summary?: string;
  description?: string;
  /**
   * Overrides the `run_if` condition of the Step bundle for this bundle invocation.
   */
  run_if?: string;
  envs?: EnvModel;
  inputs?: EnvModel;
  /**
   * Overrides the execution container for this bundle invocation.
   */
  execution_container?: ContainerReferenceModel;
  /**
   * Overrides the service containers for this bundle invocation.
   */
  service_containers?: ContainerReferenceModel[];
} | null;
/**
 * A reference to a container. Can be specified as a container ID string or as an object with the container ID as the key and optional configuration as the value.
 */
export type ContainerReferenceModel =
  | string
  /**
   * The container ID with optional configuration.
   */
  | {
      [k: string]: ContainerReferenceConfigModel | undefined;
    };

export interface ContainerModel {
  /**
   * The type of the container. Use `execution` for containers that execute Steps, and `service` for background service containers.
   */
  type?: 'execution' | 'service';
  /**
   * The Docker image for the container, in `[REPOSITORY[:TAG]]` format.
   */
  image: string;
  /**
   * Credentials for authenticating with a Docker registry when pulling the image.
   */
  credentials?: DockerCredentialModel;
  /**
   * Port mappings that expose container ports to the host or to other containers.
   *
   * Items: A port mapping in the format `[HostPort]:[ContainerPort]`.
   */
  ports?: string[];
  /**
   * Environment variables passed to the Docker container. Workflow-level `envs` are also inherited by containers.
   */
  envs?: EnvModel;
  /**
   * Additional options passed to the `docker create` command. Note: `--network`, `--volume` (`-v`), and `--entrypoint` are not supported.
   */
  options?: string;
}
export interface DockerCredentialModel {
  /**
   * The username used for the `docker login` command.
   */
  username: string;
  /**
   * The password used for the `docker login` command. Use a Secret environment variable to avoid exposing the value in the configuration.
   */
  password: string;
  /**
   * The server used for the `docker login` command. Optional if the server is already part of the image reference.
   */
  server?: string;
}
export interface AppModel {
  /**
   * The title of the project.
   */
  title?: string;
  /**
   * A short summary of the project.
   */
  summary?: string;
  /**
   * A detailed description of the project.
   */
  description?: string;
  /**
   * The name that will appear on the status report sent to connected services (like GitHub, GitLab, Bitbucket, and so on) after the build is finished.
   */
  status_report_name?: StatusReportNameModel;
  /**
   * Environment Variables defined for the project.
   */
  envs?: EnvModel;
}
export interface TriggerMapItemModel {
  /**
   * The type of the code event the trigger looks for.
   */
  type?: 'push' | 'pull_request' | 'tag';
  /**
   * If this property is true, the trigger is active and can trigger Bitrise builds.
   */
  enabled?: boolean;
  /**
   * The name of the Pipeline that will be triggered if the code event matches the trigger condition.
   */
  pipeline?: string;
  /**
   * The name of the Workflow that will be triggered if the code event matches the trigger condition.
   */
  workflow?: string;
  /**
   * A branch of the project's repository. Bitrise triggers a build if code is pushed to the branch defined in this property.
   */
  push_branch?: TriggerMapItemRegexConditionModel | string;
  /**
   * Define a Git commit message that should trigger a Bitrise build.
   */
  commit_message?: TriggerMapItemRegexConditionModel | string;
  /**
   * Set a filepath or a folder. If any file or files change in that location, Bitrise triggers a build.
   */
  changed_files?: TriggerMapItemRegexConditionModel | string;
  /**
   * Bitrise triggers a build if the branch name in this property matches the source branch of a pull request opened in the project's repository.
   */
  pull_request_source_branch?: TriggerMapItemRegexConditionModel | string;
  /**
   * Bitrise triggers a build if the branch name in the property matches the target branch of a pull request opened in the project's repository.
   */
  pull_request_target_branch?: TriggerMapItemRegexConditionModel | string;
  /**
   * If this property is `true`, draft pull requests can trigger builds, too.
   */
  draft_pull_request_enabled?: boolean;
  /**
   * You can mark pull requests with labels. If a pull request's label matches the label in this property, Bitrise triggers a build.
   */
  pull_request_label?: TriggerMapItemRegexConditionModel | string;
  /**
   * This property looks for comments on pull requests to trigger Bitrise builds.
   */
  pull_request_comment?: TriggerMapItemRegexConditionModel | string;
  /**
   * Bitrise triggers a build when a Git tag matching the tag defined in this property is pushed to the project's repository.
   */
  tag?: TriggerMapItemRegexConditionModel | string;
  /**
   * A pattern used to match against specific code event attributes.
   */
  pattern?: string;
  /**
   * If this property is true, pull requests are allowed to trigger Bitrise builds.
   */
  is_pull_request_allowed?: boolean;
}
export interface PipelineModel {
  /**
   * The title of the Pipeline.
   */
  title?: string;
  /**
   * A short summary of the Pipeline.
   */
  summary?: string;
  /**
   * A detailed description of the Pipeline.
   */
  description?: string;
  /**
   * Target-based triggers defined for the Pipeline: if a code event matches the condition defined in a trigger, Bitrise will trigger a build with the Pipeline.
   */
  triggers?: TriggersModel;
  /**
   * The name that will appear on the status report sent to connected services (like GitHub, GitLab, Bitbucket, and so on) after the build is finished.
   */
  status_report_name?: StatusReportNameModel;
  /**
   * The list of Stages that are part of the Pipeline configuration.
   *
   * Items: A Stage that is part of the Pipeline configuration.
   */
  stages?: {
    [k: string]: StageModel | undefined;
  }[];
  /**
   * The Workflows that are part of the Pipeline configuration. You can create dependencies between Workflows with the `depends_on` property.
   */
  workflows?: {
    [k: string]: GraphPipelineWorkflowModel | undefined;
  };
  priority?: PriorityModel;
}
export interface TriggersModel {
  /**
   * The property determines whether a defined trigger is active. The default value is `true`. If you want to disable the trigger, set it to `false`.
   */
  enabled?: boolean;
  /**
   * Code push triggers: they define the conditions for triggering a Bitrise build when code is pushed to the project's repository.
   *
   * Items: A push trigger configuration.
   */
  push?: PushTriggerModel[];
  /**
   * Pull request triggers: they define the conditions for triggering a Bitrise build when a pull request is opened in the project's repository.
   *
   * Items: A pull request trigger configuration.
   */
  pull_request?: PullrequestTriggerModel[];
  /**
   * Git tag triggers: they define the conditions for triggering a Bitrise build when a Git tag is pushed to the project's repository.
   */
  tag?: TagTriggerModel[];
}
export interface PushTriggerModel {
  /**
   * If this property is true, the push trigger is active and can trigger Bitrise builds.
   */
  enabled?: boolean;
  priority?: PriorityModel;
  /**
   * A branch of the project's repository. Bitrise triggers a build if code is pushed to the branch defined in this property.
   */
  branch?: TriggerMapItemRegexConditionModel | string;
  /**
   * Define a Git commit message that should trigger a Bitrise build.
   */
  commit_message?: PushTriggerMapItemCommitsConditionModel | string;
  /**
   * Set a filepath or a folder. If any file or files change in that location, Bitrise triggers a build.
   */
  changed_files?: PushTriggerMapItemCommitsConditionModel | string;
}
export interface PullrequestTriggerModel {
  /**
   * If this property is true, the pull request trigger is active and can trigger Bitrise builds.
   */
  enabled?: boolean;
  /**
   * The priority of the pull request trigger.
   */
  priority?: PriorityModel;
  /**
   * If this property is `true`, draft pull requests can trigger builds, too.
   */
  draft_enabled?: boolean;
  /**
   * Bitrise triggers a build if the branch name in this property matches the source branch of a pull request opened in the project's repository.
   */
  source_branch?: TriggerMapItemRegexConditionModel | string;
  /**
   * Bitrise triggers a build if the branch name in the property matches the target branch of a pull request opened in the project's repository.
   */
  target_branch?: TriggerMapItemRegexConditionModel | string;
  /**
   * If a pull request's label matches the label in this property, Bitrise triggers a build.
   */
  label?: TriggerMapItemRegexConditionModel | string;
  /**
   * This property looks for comments on pull requests to trigger Bitrise builds.
   */
  comment?: TriggerMapItemRegexConditionModel | string;
  /**
   * Define a Git commit message that should trigger a Bitrise build.
   */
  commit_message?: TriggerMapItemRegexConditionModel | string;
  /**
   * Set a filepath or a folder. If any file or files change in that location in a pull request, Bitrise triggers a build.
   */
  changed_files?: TriggerMapItemRegexConditionModel | string;
}
export interface TagTriggerModel {
  /**
   * If this property is true, the tag trigger is active and can trigger Bitrise builds.
   */
  enabled?: boolean;
  /**
   * The priority of the tag trigger.
   */
  priority?: PriorityModel;
  /**
   * This property looks for the name of a Git tag to trigger a Bitrise build.
   */
  name?: TriggerMapItemRegexConditionModel | string;
}
export interface StageModel {
  /**
   * The title of the Stage.
   */
  title?: string;
  /**
   * A short summary of the Stage.
   */
  summary?: string;
  /**
   * A detailed description of the Stage.
   */
  description?: string;
  /**
   * When this property is true, the Pipeline and any other running Stages are aborted if this Stage fails.
   */
  abort_on_fail?: boolean;
  /**
   * When this property is true, the Stage will always run, even if a previous Stage in the Pipeline failed.
   */
  should_always_run?: boolean;
  /**
   * The list of Workflows that are part of the Stage configuration.
   *
   * Items: A Workflow that is part of the Stage configuration.
   */
  workflows?: {
    [k: string]: WorkflowStageConfigModel | undefined;
  }[];
}
export interface WorkflowStageConfigModel {
  /**
   * A Go template expression that defines the conditions for running the Workflow within the Stage.
   */
  run_if?: string;
}
export interface GraphPipelineWorkflowModel {
  /**
   * This property defines the Workflows that this Workflow depends on. If any of the Workflows in the list fails, this Workflow won't run.
   *
   * Items: The name of a Workflow that this Workflow depends on.
   */
  depends_on?: string[];
  /**
   * When this property is `true`, the Pipeline and any other running Workflows are aborted if this Workflow fails.
   */
  abort_on_fail?: boolean;
  /**
   * This property defines whether a Workflow should run if a previous Workflow failed. Set to `workflow` if you want this Workflow to always run regardless of failures. The default value is `none`.
   */
  should_always_run?: 'none' | 'workflow';
  run_if?: GraphPipelineWorkflowRunIfModel;
  /**
   * The `parallel` property allows you to run copies of the same Workflow in parallel, in a single instruction. This is particularly useful for test sharding. It takes an integer or an Environment Variable.
   */
  parallel?: number | string;
  uses?: string;
  inputs?: EnvModel;
}
/**
 * The conditions defined for running a Workflow.
 */
export interface GraphPipelineWorkflowRunIfModel {
  /**
   * A Go template expression that defines the conditions for running the Workflow.
   */
  expression: string;
}
export interface WorkflowModel {
  /**
   * The title of the Workflow.
   */
  title?: string;
  /**
   * A short summary of the Workflow.
   */
  summary?: string;
  /**
   * A detailed description of the Workflow.
   */
  description?: string;
  /**
   * Target-based triggers defined for the Workflow: if a code event matches the condition defined in a trigger, Bitrise will trigger a build with the Workflow.
   */
  triggers?: TriggersModel;
  status_report_name?: StatusReportNameModel;
  /**
   * The Workflows that will run before this Workflow starts.
   *
   * Items: The name of a Workflow that will run before this Workflow starts.
   */
  before_run?: string[];
  /**
   * The Workflows that will run after this Workflow is successfully finished.
   *
   * Items: The name of a Workflow that will run after this Workflow is successfully finished.
   */
  after_run?: string[];
  /**
   * Environment Variables defined for the Workflow.
   */
  envs?: EnvModel;
  /**
   * The list of Steps in the Workflow.
   */
  steps?: {
    /**
     * A with group defining Steps to be executed within a specific container environment.
     */
    with?: WithModel;
    [k: string]: StepBundleOverrideModel | BitriseStep | WithModel | undefined;
  }[];
  /**
   * The priority of the Workflow.
   */
  priority?: PriorityModel;
  /**
   * Declarative configuration for tool versions used in the Workflow.
   */
  tools?: ToolsModel;
  /**
   * Stores project metadata key-value pairs. Most importantly, it defines the stack and the machine type for the Workflow.
   */
  meta?: {
    [k: string]: unknown | undefined;
  };
}
export interface WithModel {
  /**
   * The name of the container that will be used as the execution environment.
   */
  container?: string;
  /**
   * The name of the service container that will be used to run services.
   */
  services?: string[];
  /**
   * The list of Steps to be executed within the specified container environment.
   */
  steps: {
    /**
     * A Step in the Workflow.
     *
     * This interface was referenced by `WithModel`'s JSON-Schema definition
     * via the `patternProperty` "^(?!bundle::)(?!with$).*".
     */
    [k: string]: BitriseStep | undefined;
  }[];
}
/**
 * This interface was referenced by `WorkflowModel`'s JSON-Schema definition
 * via the `patternProperty` "^(?!bundle::)(?!with$).*".
 *
 * This interface was referenced by `StepBundleModel`'s JSON-Schema definition
 * via the `patternProperty` "^(?!bundle::)(?!with$).*".
 */
export interface BitriseStep {
  /**
   * The human-readable title of the Step.
   */
  title?: string;
  /**
   * A short summary of what the Step does.
   */
  summary?: string;
  /**
   * A more detailed overview of the Step's function and configuration.
   */
  description?: string;
  /**
   * A web URL where users can find more information about the Step or the tools and services it implements.
   */
  website?: string;
  /**
   * The URL of the repository of the Step's source code.
   */
  source_code_url?: string;
  /**
   * A URL where users can get support for the Step.
   */
  support_url?: string;
  /**
   * The date and time when the Step was published to the Step Library. This is auto-generated and should not be set manually.
   */
  published_at?: string;
  /**
   * The source code repository and commit information of the Step.
   */
  source?: StepSourceModel;
  /**
   * URLs of assets associated with the Step, such as icon images. This is auto-generated and only set in the spec.json file in the Step Library.
   */
  asset_urls?: {
    /**
     * A URL pointing to a Step asset such as an icon image.
     */
    [k: string]: string | undefined;
  };
  /**
   * This property defines the host operating systems the Step is compatible with. For example, `linux` or `macos`.
   *
   * Items: The host operating system tag.
   */
  host_os_tags?: string[];
  /**
   * This property defines the project type category of the Step. For example, `flutter` or `ios`.
   *
   * Items: The project type tag.
   */
  project_type_tags?: string[];
  /**
   * This property defines the functional category of the Step. For example, `utility`, `test`, or `notification`.
   *
   * Items: A functional category tag. For example, `utility`, `test`, or `notification`.
   */
  type_tags?: string[];
  /**
   * The dependencies required by the Step.
   */
  dependencies?: DependencyModel[];
  /**
   * The toolkit used by the Step.
   */
  toolkit?: StepToolkitModel;
  /**
   * The dependencies required by the Step.
   */
  deps?: DepsModel;
  /**
   * If this property is true, the Step requires admin user privileges to run.
   */
  is_requires_admin_user?: boolean;
  /**
   * If this property is true, the Step will always run, even if a previous Step in the Workflow failed.
   */
  is_always_run?: boolean;
  /**
   * If this property is true, the build won't fail even if this Step fails. For example, if a Step restoring a cache archive fails, you might still want to run the build.
   */
  is_skippable?: boolean;
  /**
   * This property sets conditions for running a Step. It requires boolean value or a valid Go template expression.
   */
  run_if?: string;
  /**
   * This property defines a time limit for a Step: if the Step runs longer than the defined time, the Step fails. Define the limit in seconds.
   */
  timeout?: number;
  /**
   * This property defines a time limit for a Step that produces no output: if the Step runs for the defined number of seconds without producing any output, the Step fails. Define the limit in seconds.
   */
  no_output_timeout?: number;
  /**
   * Additional metadata related to the Step.
   */
  meta?: {
    [k: string]: unknown | undefined;
  };
  /**
   * The execution container for this Step. The Step runs inside the specified Docker container.
   */
  execution_container?:
    | string
    /**
     * The container ID with optional configuration.
     */
    | {
        [k: string]: ContainerReferenceConfigModel | undefined;
      };
  /**
   * Service containers to run alongside this Step as background services.
   *
   * Items: A reference to a container. Can be specified as a container ID string or as an object with the container ID as the key and optional configuration as the value.
   */
  service_containers?: (
    | string
    /**
     * The container ID with optional configuration.
     */
    | {
        [k: string]: ContainerReferenceConfigModel | undefined;
      }
  )[];
  /**
   * The inputs of the Step.
   *
   * Items: An input parameter of the Step.
   */
  inputs?: {
    [k: string]: unknown | undefined;
  }[];
  /**
   * The outputs the Step generates.
   *
   * Items: An output parameter of the Step.
   */
  outputs?: {
    [k: string]: unknown | undefined;
  }[];
  /**
   * Platform-specific executable binaries
   */
  executables?: {
    [k: string]: ExecutableModel | undefined;
  };
}
export interface StepSourceModel {
  /**
   * The Git repository URL of the Step's source code.
   */
  git?: string;
  /**
   * The commit hash for the version tag of the Step's current version.
   */
  commit?: string;
}
export interface DependencyModel {
  /**
   * The package manager used to handle the dependency.
   */
  manager?: string;
  /**
   * The name of the dependency.
   */
  name?: string;
}
export interface StepToolkitModel {
  /**
   * The Bash toolkit configuration for the Step.
   */
  bash?: BashStepToolkitModel;
  /**
   * The Go toolkit configuration for the Step.
   */
  go?: GoStepToolkitModel;
}
export interface BashStepToolkitModel {
  /**
   * The path to the bash script file that serves as the entry point for the Step.
   */
  entry_file?: string;
}
export interface GoStepToolkitModel {
  /**
   * The name of the Go package that serves as the entry point for the Step.
   */
  package_name: string;
}
export interface DepsModel {
  /**
   * List of Homebrew dependencies required by the Step.
   *
   * Items: A Homebrew dependency required by the Step.
   */
  brew?: BrewDepModel[];
  /**
   * List of apt-get dependencies required by the Step.
   *
   * Items: An apt-get dependency required by the Step.
   */
  apt_get?: AptGetDepModel[];
  /**
   * List of dependencies that are only checked for existence.
   *
   * Items: A dependency that is only checked for existence.
   */
  check_only?: CheckOnlyDepModel[];
}
export interface BrewDepModel {
  /**
   * The name of the package to be installed via Homebrew.
   */
  name?: string;
  /**
   * The name of the binary. This is optional and can be used if the binary name differs from the package name.
   */
  bin_name?: string;
}
export interface AptGetDepModel {
  /**
   * The name of the package to be installed via apt-get.
   */
  name?: string;
  /**
   * The name of the binary. This is optional and can be used if the binary name differs from the package name.
   */
  bin_name?: string;
}
export interface CheckOnlyDepModel {
  /**
   * The name of the binary or tool to check for. If it is not present on the system, the Step will fail before running.
   */
  name?: string;
}
/**
 * Additional configuration for a container reference.
 */
export interface ContainerReferenceConfigModel {
  /**
   * If true, the current container instance is discarded and a fresh one is started for this Step.
   */
  recreate?: boolean;
}
/**
 * Platform-specific executable binary.
 */
export interface ExecutableModel {
  /**
   * The URI where the executable binary is stored.
   */
  storage_uri?: string;
  /**
   * The hash of the executable binary for integrity verification.
   */
  hash?: string;
  [k: string]: unknown | undefined;
}
/**
 * Mapping of tool IDs to versions to set up. Version syntax supports exact versions (e.g. '1.2.3'), partial matches to the latest release (e.g. '22:latest'), partial matches to installed versions (e.g. '1.2:installed'), as well as the special aliases 'latest' and 'installed' to select the highest respective version.
 */
export interface ToolsModel {
  /**
   * The version of the tool to set up.
   */
  [k: string]: string | undefined;
}
export interface StepBundleModel {
  /**
   * The title of the Step bundle.
   */
  title?: string;
  /**
   * A short summary of the Step bundle.
   */
  summary?: string;
  /**
   * A detailed description of the Step bundle.
   */
  description?: string;
  /**
   * A Go template expression that defines the default condition for running the Step bundle. If it evaluates to false, all Steps in the bundle are skipped. A Step bundle reference can override it.
   */
  run_if?: string;
  envs?: EnvModel;
  /**
   * Inputs defined for the Step bundle: these are values that can be set when the Step bundle is added to a Workflow.
   */
  inputs?: EnvModel;
  /**
   * The default execution container for Steps in this bundle. Steps in the bundle inherit this container unless they define their own.
   */
  execution_container?: ContainerReferenceModel;
  /**
   * The default service containers for Steps in this bundle. Service containers accumulate additively through the hierarchy.
   */
  service_containers?: ContainerReferenceModel[];
  /**
   * The Steps included in the Step bundle.
   */
  steps?: {
    [k: string]: StepBundleOverrideModel | BitriseStep | undefined;
  }[];
}
export interface ToolConfigModel {
  /**
   * Tool provider to use for setup. Defaults to 'asdf' if not specified.
   */
  provider?: 'asdf' | 'mise';
  /**
   * Additional tool plugins beyond Bitrise's vetted and tested integrations for common tools. Maps tool IDs to asdf plugin repository URLs.
   */
  extra_plugins?: {
    /**
     * URL to the plugin source repository (git clone URL)
     */
    [k: string]: string | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface IncludeItemModel {
  /**
   * The file path of the included configuration file. This path is relative to the root of the repository.
   */
  path: string;
  /**
   * The name of the repository that contains the included configuration file. You do not need the URL, just the name. Leave it empty if the file is in the same repository as your current configuration file.
   */
  repository?: string;
  /**
   * The repository branch that contains the included configuration file. It has a lower priority than `tag` and `commit`.
   */
  branch?: string;
  /**
   * The commit hash of the commit that contains the included configuration file. It takes priority over `branch` and `tag` if they are all specified.
   */
  commit?: string;
  /**
   * The Git tag of the commit that contains the included configuration file. It has a higher priority than `branch` but a lower priority than `commit`.
   */
  tag?: string;
}
