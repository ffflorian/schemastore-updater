/* eslint-disable */

/**
 * An object containing configuration encrypted with project key.
 */
export type EncryptedJSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom = {
  /**
   * Flags packages that have not been updated within this period as abandoned.
   *
   * @default null
   */
  abandonmentThreshold?: string | null;
  /**
   * Labels to add to Pull Request.
   */
  addLabels?: string[];
  /**
   * Additional string value to be appended to `branchPrefix`.
   *
   * @default ""
   */
  additionalBranchPrefix?: string;
  /**
   * Additional reviewers for Pull Requests (in contrast to `reviewers`, this option adds to the existing reviewer list, rather than replacing it).
   */
  additionalReviewers?: string[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set this to `true` to allow custom crate registries.
   *
   * @default false
   */
  allowCustomCrateRegistries?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set this to `true` if repositories are allowed to run install plugins.
   *
   * @default false
   */
  allowPlugins?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set this to `true` if repositories are allowed to run install scripts.
   *
   * @default false
   */
  allowScripts?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * A list of regular expressions that decide which commands are allowed in post-upgrade tasks.
   *
   * @default []
   */
  allowedCommands?: string[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * List of allowed patterns for environment variable names in repository env config.
   *
   * @default []
   */
  allowedEnv?: string[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * List of allowed patterns for header names in repository hostRules config.
   *
   * @default ["X-*"]
   */
  allowedHeaders?: string[];
  /**
   * Configuration object for the ansible manager
   *
   * @default {"managerFilePatterns":["/(^|/)tasks/[^/]+\\.ya?ml$/"]}
   */
  ansible?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the ansible-galaxy manager
   *
   * @default {"managerFilePatterns":["/(^|/)(galaxy|requirements)(\\.ansible)?\\.ya?ml$/"]}
   */
  'ansible-galaxy'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the argocd manager
   *
   * @default {"managerFilePatterns":[]}
   */
  argocd?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the asdf manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.tool-versions$/"]}
   */
  asdf?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Assign reviewers and assignees even if the PR is to be automerged.
   *
   * @default false
   */
  assignAutomerge?: boolean;
  /**
   * Assignees for Pull Request (either username or email address depending on the platform).
   */
  assignees?: string[];
  /**
   * Determine assignees based on configured code owners and changes in PR.
   *
   * @default false
   */
  assigneesFromCodeOwners?: boolean;
  /**
   * Take a random sample of given size from `assignees`.
   *
   * @default null
   */
  assigneesSampleSize?: number | null;
  /**
   * Set to `true` to automatically approve PRs.
   *
   * @default false
   */
  autoApprove?: boolean;
  /**
   * Control whether replacement regular expressions are global matches or only the first match.
   *
   * @default true
   */
  autoReplaceGlobalMatch?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Autodiscover all repositories.
   *
   * @default false
   */
  autodiscover?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Filter the list of autodiscovered repositories.
   *
   * @default null
   */
  autodiscoverFilter?: string[] & unknown[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Filter the list of autodiscovered repositories by namespaces.
   *
   * @default null
   */
  autodiscoverNamespaces?: string[] | null;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Filter the list of autodiscovered repositories by project names.
   *
   * @default null
   */
  autodiscoverProjects?: string[] | null;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * The order method for autodiscover server side repository search.
   *
   * @default null
   */
  autodiscoverRepoOrder?: 'asc' | 'desc' | null;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * The sort method for autodiscover server side repository search.
   *
   * @default null
   */
  autodiscoverRepoSort?: 'alpha' | 'created' | 'updated' | 'size' | 'id' | null;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Filter the list of autodiscovered repositories by topics.
   *
   * @default null
   */
  autodiscoverTopics?: string[] | null;
  /**
   * Whether to automerge branches/PRs automatically, without human intervention.
   *
   * @default false
   */
  automerge?: boolean;
  /**
   * PR comment to add to trigger automerge. Only used if `automergeType=pr-comment`.
   *
   * @default "automergeComment"
   */
  automergeComment?: string;
  /**
   * Limit automerge to these times of day or week.
   *
   * @default ["at any time"]
   */
  automergeSchedule?: string[] | string;
  /**
   * The merge strategy to use when automerging PRs. Used only if `automergeType=pr`.
   *
   * @default "auto"
   */
  automergeStrategy?: 'auto' | 'fast-forward' | 'merge-commit' | 'rebase' | 'rebase-merge' | 'squash';
  /**
   * How to automerge, if enabled.
   *
   * @default "pr"
   */
  automergeType?: 'branch' | 'pr' | 'pr-comment';
  /**
   * Configuration object for the azure-pipelines manager
   */
  'azure-pipelines'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * The id of an existing work item on Azure Boards to link to each PR.
   *
   * @default 0
   */
  azureWorkItemId?: number;
  /**
   * List of one or more custom base branches defined as exact strings and/or via regex expressions.
   */
  baseBranchPatterns?: string[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * The base directory for Renovate to store local files, including repository files and cache. If left empty, Renovate will create its own temporary directory to use.
   */
  baseDir?: string;
  /**
   * Configuration object for the batect manager
   *
   * @default {"managerFilePatterns":["/(^|/)batect(-bundle)?\\.ya?ml$/"]}
   */
  batect?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the batect-wrapper manager
   *
   * @default {"managerFilePatterns":["/(^|/)batect$/"],"versioning":"semver"}
   */
  'batect-wrapper'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the bazel manager
   */
  bazel?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the bazel-module manager
   *
   * @default {"managerFilePatterns":["/(^|/|\\.)MODULE\\.bazel$/"]}
   */
  'bazel-module'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the bazelisk manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.bazelversion$/"],"pinDigests":false,"versioning":"semver"}
   */
  bazelisk?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * The PR tasks will be automatically completed after the PR is raised.
   *
   * @default false
   */
  bbAutoResolvePrTasks?: boolean;
  /**
   * Use the default reviewers (Bitbucket only).
   *
   * @default true
   */
  bbUseDefaultReviewers?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Use the repository's [development branch](https://support.atlassian.com/bitbucket-cloud/docs/branch-a-repository/#The-branching-model) as the repository's default branch.
   *
   * @default false
   */
  bbUseDevelopmentBranch?: boolean;
  /**
   * Configuration object for the bicep manager
   *
   * @default {"managerFilePatterns":["/\\.bicep$/"]}
   */
  bicep?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Controls how third-party tools like npm or Gradle are called: directly, via Docker sidecar containers, or via dynamic install.
   *
   * @default "install"
   */
  binarySource?: 'global' | 'docker' | 'install' | 'hermit';
  /**
   * Configuration object for the bitbucket-pipelines manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.?bitbucket-pipelines\\.ya?ml$/"]}
   */
  'bitbucket-pipelines'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the bitrise manager
   *
   * @default {"managerFilePatterns":["/(^|/)bitrise\\.ya?ml$/"]}
   */
  bitrise?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Limit to a maximum of x concurrent branches. 0 means no limit, `null` (default) inherits value from `prConcurrentLimit`.
   *
   * @default null
   */
  branchConcurrentLimit?: number | null;
  /**
   * Branch name template.
   *
   * @default "{{{branchPrefix}}}{{{additionalBranchPrefix}}}{{{branchTopic}}}"
   */
  branchName?: string;
  /**
   * Whether to be strict about the use of special characters within the branch name.
   *
   * @default false
   */
  branchNameStrict?: boolean;
  /**
   * Prefix to use for all branch names.
   *
   * @default "renovate/"
   */
  branchPrefix?: string;
  /**
   * Old branchPrefix value to check for existing PRs.
   *
   * @default "renovate/"
   */
  branchPrefixOld?: string;
  /**
   * Branch topic.
   */
  branchTopic?: string;
  /**
   * Configuration object for the buildkite manager
   */
  buildkite?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the buildpacks manager
   */
  buildpacks?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Bump the version in the package file being updated.
   */
  bumpVersion?: 'major' | 'minor' | 'patch' | 'prerelease';
  /**
   * A list of bumpVersion config options to bump generic version numbers.
   *
   * @default []
   */
  bumpVersions?: {
    description?: string[] | string;
    /**
     * The semver level to use when bumping versions. This is used by the `bumpVersions` feature.
     */
    bumpType?: string;
    /**
     * A list of patterns to match files that contain the version string.
     */
    filePatterns?: string[];
    /**
     * Queries to use. Valid only within `bumpVersions` or `customManagers` object.
     */
    matchStrings?: string[];
    /**
     * A name for the bumpVersion config. This is used for logging and debugging.
     */
    name?: string;
    [k: string]: unknown | undefined;
  }[];
  /**
   * Configuration object for the bun manager
   */
  bun?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the bun-version manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.bun-version$/"],"versioning":"npm"}
   */
  'bun-version'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the bundler manager
   *
   * @default {"managerFilePatterns":["/(^|/)Gemfile$/"],"versioning":"ruby"}
   */
  bundler?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * The directory where Renovate stores its cache. If left empty, Renovate creates a subdirectory within the `baseDir`.
   */
  cacheDir?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Maximum duration in minutes to keep datasource cache entries.
   *
   * @default 10080
   */
  cacheHardTtlMinutes?: number;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Cache private packages in the datasource cache. This is useful for self-hosted setups
   *
   * @default false
   */
  cachePrivatePackages?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * An object that contains cache namespace TTL override values.
   *
   * @default {}
   */
  cacheTtlOverride?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Configuration object for the cake manager
   *
   * @default {"managerFilePatterns":["/\\.cake$/"]}
   */
  cake?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the cargo manager
   *
   * @default {"commitMessageTopic":"Rust crate {{depName}}","managerFilePatterns":["/(^|/)Cargo\\.toml$/"]}
   */
  cargo?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the cdnurl manager
   *
   * @default {"managerFilePatterns":[],"versioning":"semver"}
   */
  cdnurl?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * A list of branch names to mark for creation or rebasing as if it was selected in the Dependency Dashboard issue.
   *
   * @default []
   */
  checkedBranches?: string[];
  /**
   * Configuration object for the circleci manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.circleci/.+\\.ya?ml$/"]}
   */
  circleci?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Set to `true` to initialize submodules during repository clone.
   *
   * @default false
   */
  cloneSubmodules?: boolean;
  /**
   * List of submodules names or patterns to clone when cloneSubmodules=true.
   *
   * @default ["*"]
   */
  cloneSubmodulesFilter?: string[];
  /**
   * Configuration object for the cloudbuild manager
   *
   * @default {"managerFilePatterns":["/(^|/)cloudbuild\\.ya?ml/"]}
   */
  cloudbuild?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the cocoapods manager
   *
   * @default {"managerFilePatterns":["/(^|/)Podfile$/"],"versioning":"ruby"}
   */
  cocoapods?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Commit message body template. Will be appended to commit message, separated by two line returns.
   */
  commitBody?: string;
  /**
   * If enabled, append a table in the commit message body describing all updates in the commit.
   *
   * @default false
   */
  commitBodyTable?: boolean;
  /**
   * Message to use for commit messages and pull request titles.
   */
  commitMessage?: string;
  /**
   * Action verb to use in commit messages and PR titles.
   *
   * @default "Update"
   */
  commitMessageAction?: string;
  /**
   * Extra description used after the commit message topic - typically the version.
   */
  commitMessageExtra?: string;
  /**
   * Lowercase PR- and commit titles.
   *
   * @default "auto"
   */
  commitMessageLowerCase?: 'auto' | 'never';
  /**
   * Prefix to add to start of commit messages and PR titles. Uses a semantic prefix if `semanticCommits` is enabled.
   */
  commitMessagePrefix?: string;
  /**
   * Suffix to add to end of commit messages and PR titles.
   */
  commitMessageSuffix?: string;
  /**
   * The upgrade topic/noun used in commit messages and PR titles.
   *
   * @default "dependency {{depName}}"
   */
  commitMessageTopic?: string;
  /**
   * Configuration object for the composer manager
   *
   * @default {"managerFilePatterns":["/(^|/)([\\w-]*)composer\\.json$/"],"versioning":"composer"}
   */
  composer?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configure use of `--ignore-platform-reqs` or `--ignore-platform-req` for the Composer package manager.
   *
   * @default []
   */
  composerIgnorePlatformReqs?: string[];
  /**
   * Configuration object for the conan manager
   *
   * @default {"managerFilePatterns":["/(^|/)conanfile\\.(txt|py)$/"],"datasource":"conan","versioning":"conan"}
   */
  conan?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * If enabled, issues created by Renovate are set as confidential.
   *
   * @default false
   */
  confidential?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * List of filenames where repository config will be stored.
   *
   * @default null
   */
  configFileNames?: string[] | null;
  /**
   * Enable this to get config migration PRs when needed.
   *
   * @default false
   */
  configMigration?: boolean;
  /**
   * Set this to `true` to make Renovate reuse/reopen an existing closed Config Warning issue, instead of opening a new one each time.
   *
   * @default false
   */
  configWarningReuseIssue?: boolean;
  /**
   * Configuration object to define language or manager version constraints.
   *
   * @default {}
   */
  constraints?: {
    [k: string]: string | undefined;
  };
  /**
   * Perform release filtering based on language constraints.
   *
   * @default "none"
   */
  constraintsFiltering?: 'none' | 'strict';
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * The directory where Renovate stores its containerbase cache. If left empty, Renovate creates a subdirectory within the `cacheDir`.
   */
  containerbaseDir?: string;
  /**
   * Configuration object for the copier manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.copier-answers(\\..+)?\\.ya?ml/"],"versioning":"pep440"}
   */
  copier?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the cpanfile manager
   *
   * @default {"managerFilePatterns":["/(^|/)cpanfile$/"]}
   */
  cpanfile?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the crossplane manager
   *
   * @default {"managerFilePatterns":[]}
   */
  crossplane?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the crow manager
   *
   * @default {"managerFilePatterns":["/^\\.crow(?:/[^/]+)?\\.ya?ml$/"]}
   */
  crow?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Defines custom datasources for usage by managers.
   *
   * @default {}
   */
  customDatasources?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Custom environment variables for child processes and sidecar Docker containers.
   *
   * @default {}
   */
  customEnvVariables?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Custom managers using regex matching.
   *
   * @default []
   */
  customManagers?: ({
    description?: string[] | string;
    /**
     * Optional `extractVersion` for extracted dependencies. Valid only within a `customManagers` object.
     */
    autoReplaceStringTemplate?: string;
    /**
     * Optional `currentValue` for extracted dependencies. Valid only within a `customManagers` object.
     */
    currentValueTemplate?: string;
    /**
     * Custom manager to use. Valid only within a `customManagers` object.
     */
    customType?: 'jsonata' | 'regex';
    /**
     * Optional datasource for extracted dependencies. Valid only within a `customManagers` object.
     */
    datasourceTemplate?: string;
    /**
     * Optional depName for extracted dependencies. Valid only within a `customManagers` object.
     */
    depNameTemplate?: string;
    /**
     * Optional `depType` for extracted dependencies. Valid only within a `customManagers` object.
     */
    depTypeTemplate?: string;
    /**
     * Optional `extractVersion` for extracted dependencies. Valid only within a `customManagers` object.
     */
    extractVersionTemplate?: string;
    /**
     * It specifies the syntax of the package file being managed by the custom JSONata manager.
     */
    fileFormat?: 'json' | 'toml' | 'yaml';
    /**
     * RegEx (`re2`) and glob patterns for matching manager files.
     */
    managerFilePatterns?: string[] | string;
    /**
     * Queries to use. Valid only within `bumpVersions` or `customManagers` object.
     */
    matchStrings?: string[];
    /**
     * Strategy how to interpret matchStrings.
     *
     * @default "any"
     */
    matchStringsStrategy?: 'any' | 'recursive' | 'combination';
    /**
     * Optional packageName for extracted dependencies, else defaults to `depName` value. Valid only within a `customManagers` object.
     */
    packageNameTemplate?: string;
    /**
     * Optional registry URL for extracted dependencies. Valid only within a `customManagers` object.
     */
    registryUrlTemplate?: string;
    /**
     * Optional versioning for extracted dependencies. Valid only within a `customManagers` object.
     */
    versioningTemplate?: string;
    [k: string]: unknown | undefined;
  } & (
    | {
        customType: 'jsonata';
        /**
         * It specifies the syntax of the package file being managed by the custom JSONata manager.
         */
        fileFormat: 'json' | 'toml' | 'yaml';
      }
    | {
        customType?: 'regex';
      }
  ))[];
  /**
   * Customize sections in the Dependency Dashboard issue.
   *
   * @default {}
   */
  customizeDashboard?: {
    [k: string]: string | undefined;
  };
  /**
   * List of registry URLs to use as the default for a datasource.
   *
   * @default null
   */
  defaultRegistryUrls?: string[] | null;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If set to `true`, Renovate tries to delete the additional self-hosted config file after reading it.
   *
   * @default false
   */
  deleteAdditionalConfigFile?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If set to `true`, Renovate tries to delete the self-hosted config file after reading it.
   *
   * @default false
   */
  deleteConfigFile?: boolean;
  /**
   * Whether to create a "Dependency Dashboard" issue in the repository.
   *
   * @default false
   */
  dependencyDashboard?: boolean;
  /**
   * Controls if updates need manual approval from the Dependency Dashboard issue before PRs are created.
   *
   * @default false
   */
  dependencyDashboardApproval?: boolean;
  /**
   * Set to `true` to let Renovate close the Dependency Dashboard issue if there are no more updates.
   *
   * @default false
   */
  dependencyDashboardAutoclose?: boolean;
  /**
   * The category to group branches on the Dependency Dashboard issue.
   *
   * @default null
   */
  dependencyDashboardCategory?: string | null;
  /**
   * Any text added here will be placed last in the Dependency Dashboard issue body, with a divider separator before it.
   */
  dependencyDashboardFooter?: string;
  /**
   * Any text added here will be placed first in the Dependency Dashboard issue body.
   */
  dependencyDashboardHeader?: string;
  /**
   * These labels will always be applied on the Dependency Dashboard issue, even when they have been removed manually.
   *
   * @default null
   */
  dependencyDashboardLabels?: string[] | null;
  /**
   * Control if the Dependency Dashboard issue lists CVEs supplied by [osv.dev](https://osv.dev).
   *
   * @default "none"
   */
  dependencyDashboardOSVVulnerabilitySummary?: 'none' | 'all' | 'unresolved';
  /**
   * Controls whether abandoned packages are reported in the dependency dashboard.
   *
   * @default true
   */
  dependencyDashboardReportAbandonment?: boolean;
  /**
   * Title for the Dependency Dashboard issue.
   *
   * @default "Dependency Dashboard"
   */
  dependencyDashboardTitle?: string;
  /**
   * Configuration object for the deps-edn manager
   *
   * @default {"managerFilePatterns":["/(^|/)(?:deps|bb)\\.edn$/"],"versioning":"maven"}
   */
  'deps-edn'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Plain text description for a config or preset.
   */
  description?: string[] | string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If `true`, Renovate tries to detect global manager configuration from the file system.
   *
   * @default false
   */
  detectGlobalManagerConfig?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If `true`, Renovate tries to detect host rules from environment variables.
   *
   * @default false
   */
  detectHostRulesFromEnv?: boolean;
  /**
   * Configuration object for the devbox manager
   *
   * @default {"managerFilePatterns":["/(^|/)devbox\\.json$/"]}
   */
  devbox?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the devcontainer manager
   *
   * @default {"managerFilePatterns":["/^.devcontainer/devcontainer.json$/","/^.devcontainer.json$/"]}
   */
  devcontainer?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration to apply when updating a digest (no change in tag/version).
   */
  digest?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the docker-compose manager
   *
   * @default {"managerFilePatterns":["/(^|/)(?:docker-)?compose[^/]*\\.ya?ml$/"]}
   */
  'docker-compose'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Change this value to add a prefix to the Renovate Docker sidecar container names and labels.
   *
   * @default "renovate_"
   */
  dockerChildPrefix?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Pass CLI flags to `docker run` command when `binarySource=docker`.
   */
  dockerCliOptions?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * By default, Renovate fetches up to 20 pages of Docker tags from registries. But you can set your own limit with this config option.
   *
   * @default 20
   */
  dockerMaxPages?: number;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Change this value to override the default Renovate sidecar image.
   *
   * @default "ghcr.io/containerbase/sidecar:13.24.0"
   */
  dockerSidecarImage?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set the `UID` and `GID` for Docker-based binaries if you use `binarySource=docker`.
   */
  dockerUser?: string;
  /**
   * Configuration object for the dockerfile manager
   */
  dockerfile?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * If set to `true` then Renovate creates draft PRs, instead of normal status PRs.
   *
   * @default false
   */
  draftPR?: boolean;
  /**
   * Configuration object for the droneci manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.drone\\.yml$/"]}
   */
  droneci?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If enabled, perform a dry run by logging messages instead of creating/updating/deleting branches and PRs.
   *
   * @default null
   */
  dryRun?: 'extract' | 'lookup' | 'full' | null;
  /**
   * Enable or disable corresponding functionality.
   *
   * @default true
   */
  enabled?: boolean;
  /**
   * A list of package managers to enable. Only managers on the list are enabled.
   */
  enabledManagers?: string[];
  /**
   * @default null
   */
  encrypted?: EncryptedJSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Warning text to use if encrypted config is found.
   */
  encryptedWarning?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Custom endpoint to use.
   *
   * @default null
   */
  endpoint?: string | null;
  /**
   * Environment variables that Renovate uses when executing package manager commands.
   *
   * @default {}
   */
  env?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * A file matching any of these glob patterns will not be committed, even if the file has been updated.
   *
   * @default []
   */
  excludeCommitPaths?: string[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Default execution timeout in minutes for child processes Renovate creates.
   *
   * @default 15
   */
  executionTimeout?: number;
  /**
   * Expand the configured code owner groups into a full list of group members.
   *
   * @default false
   */
  expandCodeOwnersGroups?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set this to `true` to allow passing of all environment variables to package managers.
   *
   * @default false
   */
  exposeAllEnv?: boolean;
  /**
   * Configuration presets to use or extend.
   */
  extends?: string[] | string;
  /**
   * A regex (`re2`) to extract a version from a datasource's raw version string.
   */
  extractVersion?: string;
  /**
   * Controls if and when changelogs/release notes are fetched.
   *
   * @default "pr"
   */
  fetchChangeLogs?: 'off' | 'branch' | 'pr';
  /**
   * Filter reviewers and assignees based on their availability.
   *
   * @default false
   */
  filterUnavailableUsers?: boolean;
  /**
   * Configuration object for the fleet manager
   *
   * @default {"managerFilePatterns":["/(^|/)fleet\\.ya?ml/"]}
   */
  fleet?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the flux manager
   *
   * @default {"managerFilePatterns":["/(?:^|/)gotk-components\\.ya?ml$/"]}
   */
  flux?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * If defined, packages will follow this release tag exactly.
   */
  followTag?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Any configuration set in this object will force override existing settings.
   */
  force?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Decides if CLI configuration options are moved to the `force` config section.
   *
   * @default true
   */
  forceCli?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Whether to create forks as needed at runtime when running in "fork mode".
   *
   * @default true
   */
  forkCreation?: boolean;
  /**
   * Disallow maintainers to push to Renovate pull requests when running in fork mode.
   *
   * @default false
   */
  forkModeDisallowMaintainerEdits?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * The preferred organization to create or find forked repositories, when in fork mode.
   */
  forkOrg?: string;
  /**
   * Whether to process forked repositories. By default, all forked repositories are skipped when in `autodiscover` mode.
   *
   * @default "auto"
   */
  forkProcessing?: 'auto' | 'enabled' | 'disabled';
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set a personal access token here to enable "fork mode".
   */
  forkToken?: string;
  /**
   * Configuration object for the fvm manager
   */
  fvm?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the git-submodules manager
   *
   * @default {"enabled":false,"versioning":"git","managerFilePatterns":["/(^|/)\\.gitmodules$/"]}
   */
  'git-submodules'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Author to use for Git commits. Must conform to [RFC5322](https://datatracker.ietf.org/doc/html/rfc5322).
   */
  gitAuthor?: string;
  /**
   * Git authors which are ignored by Renovate. Must conform to [RFC5322](https://datatracker.ietf.org/doc/html/rfc5322).
   */
  gitIgnoredAuthors?: string[];
  /**
   * Ignore approval rules for MRs created by Renovate, which is useful for automerge.
   *
   * @default false
   */
  gitLabIgnoreApprovals?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Which Git commands will be run with the `--no-verify` option.
   *
   * @default ["commit","push"]
   */
  gitNoVerify?: ('commit' | 'push')[] | 'commit' | 'push';
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * PGP key to use for signing Git commits.
   */
  gitPrivateKey?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Passphrase for the `gitPrivateKey`
   */
  gitPrivateKeyPassphrase?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Configure the timeout with a number of milliseconds to wait for a Git task.
   *
   * @default 0
   */
  gitTimeout?: number;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Overrides the default resolution for Git remote, e.g. to switch GitLab from HTTPS to SSH-based.
   *
   * @default "default"
   */
  gitUrl?: 'default' | 'ssh' | 'endpoint';
  /**
   * Configuration object for the github-actions manager
   */
  'github-actions'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Display warnings about GitHub token not being set.
   *
   * @default true
   */
  githubTokenWarn?: boolean;
  /**
   * Configuration object for the gitlabci manager
   *
   * @default {"managerFilePatterns":["/\\.gitlab-ci\\.ya?ml$/"]}
   */
  gitlabci?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the gitlabci-include manager
   *
   * @default {"managerFilePatterns":["/\\.gitlab-ci\\.ya?ml$/"]}
   */
  'gitlabci-include'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the glasskube manager
   *
   * @default {"managerFilePatterns":[]}
   */
  glasskube?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the gleam manager
   *
   * @default {"managerFilePatterns":["/(^|/)gleam.toml$/"],"versioning":"hex"}
   */
  gleam?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Configuration presets to use or extend for a self-hosted config.
   */
  globalExtends?: string[];
  /**
   * Directory pattern to run `go get` on.
   *
   * @default ["./..."]
   */
  goGetDirs?: string[];
  /**
   * Configuration object for the gomod manager
   *
   * @default {"managerFilePatterns":["/(^|/)go\\.mod$/"],"pinDigests":false}
   */
  gomod?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the gradle manager
   */
  gradle?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the gradle-wrapper manager
   *
   * @default {"managerFilePatterns":["/(^|/)gradle/wrapper/gradle-wrapper\\.properties$/"],"versioning":"gradle"}
   */
  'gradle-wrapper'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Config if `groupName` is enabled.
   *
   * @default {"branchTopic":"{{{groupSlug}}}","commitMessageTopic":"{{{groupName}}}"}
   */
  group?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Human understandable name for the dependency group.
   *
   * @default null
   */
  groupName?: string | null;
  /**
   * Slug to use for group (e.g. in branch name). Slug is calculated from `groupName` if `null`.
   *
   * @default null
   */
  groupSlug?: string | null;
  /**
   * If enabled, branch names will use a hashing function to ensure each branch has that length.
   *
   * @default null
   */
  hashedBranchLength?: number | null;
  /**
   * Configuration object for the haskell-cabal manager
   *
   * @default {"managerFilePatterns":["/\\.cabal$/"],"pinDigests":false}
   */
  'haskell-cabal'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the helm-requirements manager
   */
  'helm-requirements'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the helm-values manager
   */
  'helm-values'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the helmfile manager
   */
  helmfile?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the helmsman manager
   *
   * @default {"managerFilePatterns":[]}
   */
  helmsman?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the helmv3 manager
   */
  helmv3?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the hermit manager
   */
  hermit?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the homebrew manager
   */
  homebrew?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Host rules/configuration including credentials.
   */
  hostRules?: {
    description?: string[] | string;
    /**
     * A list of HTTP status codes safe to ignore even when `abortOnError=true`.
     */
    abortIgnoreStatusCodes?: number[];
    /**
     * If enabled, Renovate aborts its run when HTTP request errors occur.
     *
     * @default false
     */
    abortOnError?: boolean;
    /**
     * A list of package managers to enable artifact auth. Only managers on the list are enabled. All are enabled if `null`.
     *
     * @default null
     */
    artifactAuth?: 'composer'[] | null;
    /**
     * Authentication type for HTTP header. e.g. `"Bearer"` or `"Basic"`. Use `"Token-Only"` to use only the token without an authorization type.
     *
     * @default "Bearer"
     */
    authType?: string;
    /**
     * Limit concurrent requests per host.
     *
     * @default null
     */
    concurrentRequestLimit?: number | null;
    /**
     * Enable got DNS cache.
     *
     * @default false
     */
    dnsCache?: boolean;
    /**
     * Enable got HTTP/2 support.
     *
     * @default false
     */
    enableHttp2?: boolean;
    /**
     * Enable or disable corresponding functionality.
     *
     * @default true
     */
    enabled?: boolean;
    /**
     * Put fields to be forwarded to the HTTP request headers in the headers config option.
     */
    headers?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
    /**
     * hostType for a package rule. Can be a platform name or a datasource name.
     */
    hostType?: string;
    /**
     * The certificate chains in PEM format.
     *
     * @default null
     */
    httpsCertificate?: string | null;
    /**
     * The overriding trusted CA certificate.
     *
     * @default null
     */
    httpsCertificateAuthority?: string | null;
    /**
     * The private key in PEM format.
     *
     * @default null
     */
    httpsPrivateKey?: string | null;
    /**
     * Explicitly turn on insecure Docker registry access (HTTP).
     *
     * @default false
     */
    insecureRegistry?: boolean;
    /**
     * Enable HTTP keep-alive for hosts.
     *
     * @default false
     */
    keepAlive?: boolean;
    /**
     * A domain name, host name or base URL to match against.
     */
    matchHost?: string;
    /**
     * Limit requests rate per host.
     *
     * @default 0
     */
    maxRequestsPerSecond?: number;
    /**
     * Maximum retry-after header value to wait for before retrying a failed request.
     *
     * @default 60
     */
    maxRetryAfter?: number;
    /**
     * Match against requests that only read data and do not mutate anything.
     */
    readOnly?: boolean;
    /**
     * Timeout (in milliseconds) for queries to external endpoints.
     */
    timeout?: number;
    [k: string]: unknown | undefined;
  }[];
  /**
   * Configuration object for the html manager
   */
  html?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Maximum duration in days to keep HTTP cache entries.
   *
   * @default 90
   */
  httpCacheTtlDays?: number;
  /**
   * Avoid upgrading from a non-deprecated version to a deprecated one.
   *
   * @default true
   */
  ignoreDeprecated?: boolean;
  /**
   * Dependencies to ignore.
   */
  ignoreDeps?: string[];
  /**
   * Skip any package file whose path matches one of these. Can be a string or glob pattern.
   *
   * @default ["**\/node_modules/**","**\/bower_components/**"]
   */
  ignorePaths?: string[];
  /**
   * Set this to `true` if `allowPlugins=true` but you wish to skip running plugins when updating lock files.
   *
   * @default false
   */
  ignorePlugins?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set to `true` to fetch the entire list of PRs instead of only those authored by the Renovate user.
   *
   * @default false
   */
  ignorePrAuthor?: boolean;
  /**
   * A list of presets to ignore, including any that are nested inside an `extends` array.
   */
  ignorePresets?: string[] | string;
  /**
   * Reviewers to be ignored in PR reviewers presence (either username or email address depending on the platform).
   */
  ignoreReviewers?: string[];
  /**
   * Set this to `false` if `allowScripts=true` and you wish to run scripts when updating lock files.
   *
   * @default true
   */
  ignoreScripts?: boolean;
  /**
   * Set to `true` to enable automerging without tests.
   *
   * @default false
   */
  ignoreTests?: boolean;
  /**
   * Ignore versions with unstable SemVer.
   *
   * @default true
   */
  ignoreUnstable?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Whether to process repositories that are mirrors. By default, repositories that are mirrors are skipped.
   *
   * @default false
   */
  includeMirrors?: boolean;
  /**
   * Include package files only within these defined paths.
   *
   * @default []
   */
  includePaths?: string[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If `true`, Renovate will inherit configuration from the `inheritConfigFileName` file in `inheritConfigRepoName`.
   *
   * @default false
   */
  inheritConfig?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Renovate will look for this config file name in the `inheritConfigRepoName`.
   *
   * @default "org-inherited-config.json"
   */
  inheritConfigFileName?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Renovate will look in this repo for the `inheritConfigFileName`.
   *
   * @default "{{parentOrg}}/renovate-config"
   */
  inheritConfigRepoName?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If `true`, any `inheritedConfig` fetch error will result in an aborted run.
   *
   * @default false
   */
  inheritConfigStrict?: boolean;
  /**
   * Whether to consider passing internal checks such as `minimumReleaseAge` when determining branch status.
   *
   * @default false
   */
  internalChecksAsSuccess?: boolean;
  /**
   * When and how to filter based on internal checks.
   *
   * @default "strict"
   */
  internalChecksFilter?: 'strict' | 'flexible' | 'none';
  /**
   * Configuration object for the jenkins manager
   *
   * @default {"managerFilePatterns":["/(^|/)plugins\\.(txt|ya?ml)$/"]}
   */
  jenkins?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the jsonata manager
   *
   * @default {"pinDigests":false}
   */
  jsonata?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Configuration object for the jsonnet-bundler manager
   *
   * @default {"managerFilePatterns":["/(^|/)jsonnetfile\\.json$/"],"datasource":"git-tags"}
   */
  'jsonnet-bundler'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * If set, users can add this label to PRs to request they be kept updated with the base branch.
   */
  keepUpdatedLabel?: string;
  /**
   * Configuration object for the kotlin-script manager
   *
   * @default {"managerFilePatterns":["/^.+\\.main\\.kts$/"]}
   */
  'kotlin-script'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the kubernetes manager
   *
   * @default {"managerFilePatterns":[]}
   */
  kubernetes?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the kustomize manager
   *
   * @default {"managerFilePatterns":["/(^|/)kustomization\\.ya?ml$/"],"pinDigests":false}
   */
  kustomize?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Labels to set in Pull Request.
   */
  labels?: string[];
  /**
   * Configuration object for the leiningen manager
   *
   * @default {"managerFilePatterns":["/(^|/)project\\.clj$/"],"versioning":"maven"}
   */
  leiningen?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration for lock file maintenance.
   */
  lockFileMaintenance?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Add a global or per-repo log context to each log entry.
   *
   * @default null
   */
  logContext?: string | null;
  /**
   * Remap log levels to different levels.
   */
  logLevelRemap?: {
    description?: string[] | string;
    /**
     * Regex/minimatch expression to match against log message.
     */
    matchMessage?: string;
    /**
     * New log level to use if matchMessage matches.
     */
    newLogLevel?: 'trace' | 'debug' | 'info' | 'warn' | 'error' | 'fatal';
    [k: string]: unknown | undefined;
  }[];
  /**
   * Configuration to apply when an update type is `major`.
   *
   * @default {}
   */
  major?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the maven manager
   */
  maven?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the maven-wrapper manager
   */
  'maven-wrapper'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If set, Renovate will query the merge-confidence JSON API only for datasources that are part of this list.
   *
   * @default ["go","maven","npm","nuget","packagist","pypi","rubygems"]
   */
  mergeConfidenceDatasources?: ('go' | 'maven' | 'npm' | 'nuget' | 'packagist' | 'pypi' | 'rubygems')[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If set, Renovate will query this API for Merge Confidence data.
   *
   * @default "https://developer.mend.io/"
   */
  mergeConfidenceEndpoint?: string;
  /**
   * Configuration object for the meteor manager
   *
   * @default {"managerFilePatterns":["/(^|/)package\\.js$/"]}
   */
  meteor?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Define presets here which have been removed or renamed and should be migrated automatically.
   *
   * @default {}
   */
  migratePresets?: MigratePresetsJSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * The number of a milestone. If set, the milestone will be set when Renovate creates the PR.
   *
   * @default null
   */
  milestone?: number | null;
  /**
   * The minimum number of updates which must be in a group for branches to be created.
   *
   * @default 1
   */
  minimumGroupSize?: number;
  /**
   * Time required before a new release is considered stable.
   *
   * @default null
   */
  minimumReleaseAge?: string | null;
  /**
   * When set in conjunction with `minimumReleaseAge`, controls whether the `releaseTimestamp` for a dependency update is required.
   *
   * @default "timestamp-optional"
   */
  minimumReleaseAgeBehaviour?: 'timestamp-required' | 'timestamp-optional';
  /**
   * Configuration to apply when an update type is `minor`.
   *
   * @default {}
   */
  minor?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the mint manager
   *
   * @default {"managerFilePatterns":["/(^|/)Mintfile$/"]}
   */
  mint?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the mise manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.?mise\\.toml$/","/(^|/)\\.?mise/config\\.toml$/"]}
   */
  mise?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the mix manager
   *
   * @default {"managerFilePatterns":["/(^|/)mix\\.exs$/"]}
   */
  mix?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Mode of operation.
   *
   * @default "full"
   */
  mode?: 'full' | 'silent';
  /**
   * Configuration object for the nix manager
   */
  nix?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the nodenv manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.node-version$/"],"versioning":"node"}
   */
  nodenv?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the npm manager
   */
  npm?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * npm token used to authenticate with the default registry.
   */
  npmToken?: string;
  /**
   * String copy of `.npmrc` file. Use `\n` instead of line breaks.
   */
  npmrc?: string;
  /**
   * Whether to merge `config.npmrc` with repo `.npmrc` content if both are found.
   *
   * @default false
   */
  npmrcMerge?: boolean;
  /**
   * Configuration object for the nuget manager
   */
  nuget?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the nvm manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.nvmrc$/"],"versioning":"node","pinDigests":false}
   */
  nvm?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the ocb manager
   *
   * @default {"managerFilePatterns":[]}
   */
  ocb?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Require a Configuration PR first.
   */
  onboarding?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Change this value to override the default onboarding branch name.
   *
   * @default "renovate/configure"
   */
  onboardingBranch?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Change this value to override the default onboarding commit message.
   *
   * @default null
   */
  onboardingCommitMessage?: string | null;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Configuration to use for onboarding PRs.
   *
   * @default {"$schema":"https://docs.renovatebot.com/renovate-schema.json"}
   */
  onboardingConfig?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Change this value to override the default onboarding config file name.
   *
   * @default "renovate.json"
   */
  onboardingConfigFileName?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Onboard the repository even if no dependencies are found.
   *
   * @default "auto"
   */
  onboardingNoDeps?: 'auto' | 'enabled' | 'disabled';
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Change this value to override the default onboarding PR title.
   *
   * @default "Configure Renovate"
   */
  onboardingPrTitle?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set to enable rebase/retry markdown checkbox for onboarding PRs.
   *
   * @default false
   */
  onboardingRebaseCheckbox?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set to `true` to perform a check for disabled config prior to cloning.
   *
   * @default false
   */
  optimizeForDisabled?: boolean;
  /**
   * Configuration object for the osgi manager
   *
   * @default {"managerFilePatterns":["/(^|/)src/main/features/.+\\.json$/"]}
   */
  osgi?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Use vulnerability alerts from `osv.dev`.
   *
   * @default false
   */
  osvVulnerabilityAlerts?: boolean;
  /**
   * Rules for matching packages.
   */
  packageRules?: {
    description?: string[] | string;
    /**
     * A version range or regex pattern capturing allowed versions for dependencies.
     */
    allowedVersions?: string;
    /**
     * Set a custom URL for the changelog. Renovate will put this URL in the PR body text.
     */
    changelogUrl?: string;
    /**
     * Enable or disable corresponding functionality.
     *
     * @default true
     */
    enabled?: boolean;
    /**
     * List of strings containing exact matches (e.g. `["main"]`) and/or regex expressions (e.g. `["/^release/.* /"]`). Valid only within a `packageRules` object.
     */
    matchBaseBranches?: string[] | string;
    /**
     * List of categories to match (for example: `["python"]`). Valid only within a `packageRules` object.
     */
    matchCategories?: string[] | string;
    /**
     * Merge confidence levels to match against (`low`, `neutral`, `high`, `very high`). Valid only within `packageRules` object.
     */
    matchConfidence?: ('low' | 'neutral' | 'high' | 'very high')[] | 'low' | 'neutral' | 'high' | 'very high';
    /**
     * Matches the current age of the package derived from its release timestamp. Valid only within a `packageRules` object.
     */
    matchCurrentAge?: string;
    /**
     * A regex or glob pattern to match against the raw `currentValue` string of a dependency. Valid only within a `packageRules` object.
     */
    matchCurrentValue?: string;
    /**
     * A version, or range of versions, to match against the current version of a package. Valid only within a `packageRules` object.
     */
    matchCurrentVersion?: string;
    /**
     * List of datasources to match (e.g. `["orb"]`). Valid only within a `packageRules` object.
     */
    matchDatasources?: string[] | string;
    /**
     * Dep names to match. Valid only within a `packageRules` object.
     */
    matchDepNames?: string[] | string;
    /**
     * List of depTypes to match (e.g. [`peerDependencies`]). Valid only within `packageRules` object.
     */
    matchDepTypes?: string[] | string;
    /**
     * List of strings to do an exact match against package and lock files with full path. Only works inside a `packageRules` object.
     */
    matchFileNames?: string[];
    /**
     * A JSONata expression to match against the full config object. Valid only within a `packageRules` object.
     */
    matchJsonata?: string[];
    /**
     * List of package managers to match (e.g. `["pipenv"]`). Valid only within a `packageRules` object.
     */
    matchManagers?: string[] | string;
    /**
     * A regex or glob pattern to match against the raw `newValue` string of a dependency. Valid only within a `packageRules` object.
     */
    matchNewValue?: string;
    /**
     * Package names to match. Valid only within a `packageRules` object.
     */
    matchPackageNames?: string[] | string;
    /**
     * List of repositories to match (e.g. `["** /*-archived"]`). Valid only within a `packageRules` object.
     */
    matchRepositories?: string[] | string;
    /**
     * A list of exact match URLs (or URL patterns) to match sourceUrl against.
     */
    matchSourceUrls?: string[] | string;
    /**
     * Update types to match against (`major`, `minor`, `pin`, `pinDigest`, etc). Valid only within `packageRules` object.
     */
    matchUpdateTypes?:
      | (
          | 'major'
          | 'minor'
          | 'patch'
          | 'pin'
          | 'pinDigest'
          | 'digest'
          | 'lockFileMaintenance'
          | 'rollback'
          | 'bump'
          | 'replacement'
        )[]
      | 'major'
      | 'minor'
      | 'patch'
      | 'pin'
      | 'pinDigest'
      | 'digest'
      | 'lockFileMaintenance'
      | 'rollback'
      | 'bump'
      | 'replacement';
    /**
     * Override the datasource value.
     */
    overrideDatasource?: string;
    /**
     * Override the depName value.
     */
    overrideDepName?: string;
    /**
     * Override the packageName value.
     */
    overridePackageName?: string;
    /**
     * Set sorting priority for PR creation. PRs with higher priority are created first, negative priority last.
     *
     * @default 0
     */
    prPriority?: number;
    /**
     * The name of the new dependency that replaces the old deprecated dependency.
     */
    replacementName?: string;
    /**
     * Controls what the replacement package name.
     *
     * @default "{{{packageName}}}"
     */
    replacementNameTemplate?: string;
    /**
     * The version of the new dependency that replaces the old deprecated dependency.
     */
    replacementVersion?: string;
    /**
     * Template field for the version of the new dependency that replaces the old deprecated dependency.
     */
    replacementVersionTemplate?: string;
    /**
     * The source directory in which the package is present at its source.
     */
    sourceDirectory?: string;
    /**
     * The source URL of the package.
     */
    sourceUrl?: string;
    [k: string]: unknown | undefined;
  }[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Password for authentication.
   */
  password?: string;
  /**
   * Configuration to apply when an update type is `patch`.
   *
   * @default {}
   */
  patch?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the pep621 manager
   *
   * @default {"managerFilePatterns":["/(^|/)pyproject\\.toml$/"]}
   */
  pep621?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the pep723 manager
   *
   * @default {"managerFilePatterns":[]}
   */
  pep723?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If set to `true`: keep repository data between runs instead of deleting the data.
   *
   * @default false
   */
  persistRepoData?: boolean;
  /**
   * Configuration to apply when an update type is `pin`.
   */
  pin?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration to apply when pinning a digest (no change in tag/version).
   */
  pinDigest?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Whether to add digests to Dockerfile source images.
   *
   * @default false
   */
  pinDigests?: boolean;
  /**
   * Configuration object for the pip-compile manager
   */
  'pip-compile'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the pip_requirements manager
   *
   * @default {"managerFilePatterns":["/(^|/)[\\w-]*requirements([-.]\\w+)?\\.(txt|pip)$/"]}
   */
  pip_requirements?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the pip_setup manager
   *
   * @default {"managerFilePatterns":["/(^|/)setup\\.py$/"]}
   */
  pip_setup?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the pipenv manager
   *
   * @default {"managerFilePatterns":["/(^|/)Pipfile$/"]}
   */
  pipenv?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the pixi manager
   *
   * @default {"managerFilePatterns":["/(^|/)pyproject\\.toml$/","/(^|/)pixi\\.toml$/"]}
   */
  pixi?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Platform type of repository.
   *
   * @default "github"
   */
  platform?:
    | 'azure'
    | 'bitbucket'
    | 'bitbucket-server'
    | 'codecommit'
    | 'forgejo'
    | 'gerrit'
    | 'gitea'
    | 'github'
    | 'gitlab'
    | 'local';
  /**
   * Controls if platform-native auto-merge is used.
   *
   * @default true
   */
  platformAutomerge?: boolean;
  /**
   * Use platform API to perform commits instead of using Git directly.
   *
   * @default "auto"
   */
  platformCommit?: 'auto' | 'disabled' | 'enabled';
  /**
   * Configuration object for the poetry manager
   *
   * @default {"managerFilePatterns":["/(^|/)pyproject\\.toml$/"]}
   */
  poetry?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Enable post-update options to be run after package/artifact updating.
   *
   * @default []
   */
  postUpdateOptions?: (
    | 'bundlerConservative'
    | 'composerWithAll'
    | 'dotnetWorkloadRestore'
    | 'gomodMassage'
    | 'gomodTidy'
    | 'gomodTidy1.17'
    | 'gomodTidyE'
    | 'gomodUpdateImportPaths'
    | 'gomodSkipVendor'
    | 'gomodVendor'
    | 'helmUpdateSubChartArchives'
    | 'kustomizeInflateHelmCharts'
    | 'npmDedupe'
    | 'npmInstallTwice'
    | 'pnpmDedupe'
    | 'yarnDedupeFewer'
    | 'yarnDedupeHighest'
  )[];
  /**
   * Post-upgrade tasks that are executed before a commit is made by Renovate.
   *
   * @default {"commands":[],"fileFilters":[],"executionMode":"update"}
   */
  postUpgradeTasks?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * List of columns to use in PR bodies.
   *
   * @default ["Package","Type","Update","Change","Pending"]
   */
  prBodyColumns?: string[];
  /**
   * Table column definitions to use in PR tables.
   */
  prBodyDefinitions?: {
    [k: string]: unknown | undefined;
  };
  /**
   * List of extra notes or templates to include in the Pull Request body.
   *
   * @default []
   */
  prBodyNotes?: string[] | string;
  /**
   * Pull Request body template. Controls which sections are rendered in the body of the pull request.
   */
  prBodyTemplate?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set the maximum number of commits per Renovate run. By default there is no limit.
   *
   * @default 0
   */
  prCommitsPerRunLimit?: number;
  /**
   * Limit to a maximum of x concurrent branches/PRs. 0 means no limit.
   *
   * @default 10
   */
  prConcurrentLimit?: number;
  /**
   * When to create the PR for a branch.
   *
   * @default "immediate"
   */
  prCreation?: 'immediate' | 'not-pending' | 'status-success' | 'approval';
  /**
   * Text added here will be placed last in the PR body, with a divider separator before it.
   *
   * @default "This PR has been generated by [Renovate Bot](https://github.com/renovatebot/renovate)."
   */
  prFooter?: string;
  /**
   * Text added here will be placed first in the PR body.
   */
  prHeader?: string;
  /**
   * Rate limit PRs to maximum x created per hour. 0 means no limit.
   *
   * @default 2
   */
  prHourlyLimit?: number;
  /**
   * Timeout in hours for when `prCreation=not-pending`.
   *
   * @default 25
   */
  prNotPendingHours?: number;
  /**
   * Pull Request title template. Inherits from `commitMessage` if null.
   *
   * @default null
   */
  prTitle?: string | null;
  /**
   * Whether to bypass appending extra context to the Pull Request title.
   *
   * @default false
   */
  prTitleStrict?: boolean;
  /**
   * Configuration object for the pre-commit manager
   */
  'pre-commit'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Cache resolved presets in package cache.
   *
   * @default false
   */
  presetCachePersistence?: boolean;
  /**
   * If enabled, Renovate logs the fully resolved config for each repository, plus the fully resolved presets.
   *
   * @default false
   */
  printConfig?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Server-side private key.
   */
  privateKey?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Secondary or old private key to try.
   */
  privateKeyOld?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Path to the Server-side private key.
   */
  privateKeyPath?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Path to the Server-side old private key.
   */
  privateKeyPathOld?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Environment variables to be used in global config only.
   *
   * @default {}
   */
  processEnv?: MigratePresetsJSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Links which are used in PRs, issues and comments.
   */
  productLinks?: MigratePresetsJSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Set to `true` to enable branch pruning after automerging.
   *
   * @default true
   */
  pruneBranchAfterAutomerge?: boolean;
  /**
   * Set to `false` to disable pruning stale branches.
   *
   * @default true
   */
  pruneStaleBranches?: boolean;
  /**
   * Configuration object for the pub manager
   *
   * @default {"managerFilePatterns":["/(^|/)pubspec\\.ya?ml$/"]}
   */
  pub?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the puppet manager
   *
   * @default {"managerFilePatterns":["/(^|/)Puppetfile$/"]}
   */
  puppet?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the pyenv manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.python-version$/"],"versioning":"docker","pinDigests":false}
   */
  pyenv?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the quadlet manager
   *
   * @default {"managerFilePatterns":["/.+\\.container$/","/.+\\.image$/","/.+\\.volume$/"]}
   */
  quadlet?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Determines how to modify or update existing ranges.
   *
   * @default "auto"
   */
  rangeStrategy?: 'auto' | 'pin' | 'bump' | 'replace' | 'widen' | 'update-lockfile' | 'in-range-only';
  /**
   * Label to request a rebase from Renovate bot.
   *
   * @default "rebase"
   */
  rebaseLabel?: string;
  /**
   * Controls when Renovate rebases an existing branch.
   *
   * @default "auto"
   */
  rebaseWhen?: 'auto' | 'never' | 'conflicted' | 'behind-base-branch' | 'automerging';
  /**
   * Recreate PRs even if same ones were closed previously.
   *
   * @default "auto"
   */
  recreateWhen?: 'auto' | 'always' | 'never';
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Key prefix for redis cache entries.
   */
  redisPrefix?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If set, this Redis URL will be used for caching instead of the file system.
   */
  redisUrl?: string;
  /**
   * Configuration object for the regex manager
   *
   * @default {"pinDigests":false}
   */
  regex?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Aliases for registries.
   *
   * @default {}
   */
  registryAliases?: MigratePresetsJSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * List of URLs to try for dependency lookup. Package manager specific.
   *
   * @default null
   */
  registryUrls?: string[] | null;
  /**
   * Configuration object for the renovate-config-presets manager
   */
  'renovate-config-presets'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration to apply when replacing a dependency.
   */
  replacement?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Select whether to perform a direct replacement or alias replacement.
   *
   * @default "replace"
   */
  replacementApproach?: 'replace' | 'alias';
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Path to where the file should be written. In case of `s3` this has to be a full S3 URI.
   *
   * @default null
   */
  reportPath?: string | null;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set how, or if, reports should be generated.
   *
   * @default null
   */
  reportType?: 'logging' | 'file' | 's3' | null;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * List of Repositories.
   */
  repositories?: string[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * This option decides if Renovate uses a JSON cache to speed up extractions.
   *
   * @default "disabled"
   */
  repositoryCache?: 'disabled' | 'enabled' | 'reset';
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set the type of renovate repository cache if `repositoryCache` is enabled.
   *
   * @default "local"
   */
  repositoryCacheType?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Controls Renovate's behavior regarding repository config files such as `renovate.json`.
   *
   * @default "required"
   */
  requireConfig?: 'required' | 'optional' | 'ignored';
  /**
   * Ignore versions newer than npm "latest" version.
   *
   * @default true
   */
  respectLatest?: boolean;
  /**
   * Requested reviewers for Pull Requests (either username or email address depending on the platform).
   */
  reviewers?: string[];
  /**
   * Determine reviewers based on configured code owners and changes in PR.
   *
   * @default false
   */
  reviewersFromCodeOwners?: boolean;
  /**
   * Take a random sample of given size from `reviewers`.
   *
   * @default null
   */
  reviewersSampleSize?: number | null;
  /**
   * Configuration to apply when rolling back a version.
   */
  rollback?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Create PRs to roll back versions if the current version is not found in the registry.
   *
   * @default false
   */
  rollbackPrs?: boolean;
  /**
   * Configuration object for the ruby-version manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.ruby-version$/"],"versioning":"ruby"}
   */
  'ruby-version'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the runtime-version manager
   *
   * @default {"managerFilePatterns":["/(^|/)runtime.txt$/"],"pinDigests":false}
   */
  'runtime-version'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If set, Renovate will use this string as the `endpoint` when creating the AWS S3 client instance.
   */
  s3Endpoint?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If set, Renovate will enable `forcePathStyle` when creating the AWS S3 client instance.
   *
   * @default false
   */
  s3PathStyle?: boolean;
  /**
   * Configuration object for the sbt manager
   */
  sbt?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the scalafmt manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.scalafmt.conf$/"]}
   */
  scalafmt?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Limit branch creation to these times of day or week.
   *
   * @default ["at any time"]
   */
  schedule?: string[] | string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Object which holds secret name/value pairs.
   *
   * @default {}
   */
  secrets?: MigratePresetsJSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Commit scope to use if Semantic Commits are enabled.
   *
   * @default "deps"
   */
  semanticCommitScope?: string;
  /**
   * Commit type to use if Semantic Commits is enabled.
   *
   * @default "chore"
   */
  semanticCommitType?: string;
  /**
   * Enable Semantic Commit prefixes for commits and PR titles.
   *
   * @default "auto"
   */
  semanticCommits?: 'auto' | 'enabled' | 'disabled';
  /**
   * If set to `false`, Renovate will upgrade dependencies to their latest release only. Renovate will not separate major or minor branches.
   *
   * @default true
   */
  separateMajorMinor?: boolean;
  /**
   * If set to `true`, Renovate will separate `minor` and `patch` updates into separate branches.
   *
   * @default false
   */
  separateMinorPatch?: boolean;
  /**
   * If set to `true`, PRs will be raised separately for each available `major` upgrade version.
   *
   * @default false
   */
  separateMultipleMajor?: boolean;
  /**
   * If set to `true`, Renovate creates separate PRs for each `minor` stream.
   *
   * @default false
   */
  separateMultipleMinor?: boolean;
  /**
   * Configuration object for the setup-cfg manager
   *
   * @default {"managerFilePatterns":["/(^|/)setup\\.cfg$/"],"versioning":"pep440"}
   */
  'setup-cfg'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Skip Renovate's automatic artifact updating.
   *
   * @default false
   */
  skipArtifactsUpdate?: boolean;
  /**
   * Skip installing modules/dependencies if lock file updating is possible without a full install.
   *
   * @default null
   */
  skipInstalls?: boolean | null;
  /**
   * Custom strings to use as status check names.
   */
  statusCheckNames?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Label to make Renovate stop updating a PR.
   *
   * @default "stop-updating"
   */
  stopUpdatingLabel?: string;
  /**
   * Options to suppress various types of warnings and other notifications.
   *
   * @default []
   */
  suppressNotifications?: (
    | 'artifactErrors'
    | 'branchAutomergeFailure'
    | 'configErrorIssue'
    | 'dependencyLookupWarnings'
    | 'lockFileErrors'
    | 'missingCredentialsError'
    | 'onboardingClose'
    | 'prEditedNotification'
    | 'prIgnoreNotification'
  )[];
  /**
   * Configuration object for the sveltos manager
   *
   * @default {"managerFilePatterns":[]}
   */
  sveltos?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the swift manager
   *
   * @default {"managerFilePatterns":["/(^|/)Package\\.swift/"],"versioning":"swift","pinDigests":false}
   */
  swift?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the tekton manager
   *
   * @default {"managerFilePatterns":[]}
   */
  tekton?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the terraform manager
   */
  terraform?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the terraform-version manager
   */
  'terraform-version'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the terragrunt manager
   */
  terragrunt?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the terragrunt-version manager
   */
  'terragrunt-version'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the tflint-plugin manager
   */
  'tflint-plugin'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Must conform to [IANA Time Zone](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) format.
   */
  timezone?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Repository Auth Token.
   */
  token?: string;
  /**
   * Configuration object for the travis manager
   *
   * @default {"managerFilePatterns":["/^\\.travis\\.ya?ml$/"],"major":{"enabled":false},"versioning":"node"}
   */
  travis?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the typst manager
   *
   * @default {"managerFilePatterns":["/\\.typ$/"]}
   */
  typst?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Enable or disable Unicode emoji.
   *
   * @default true
   */
  unicodeEmoji?: boolean;
  /**
   * Configuration object for the unity3d manager
   *
   * @default {"managerFilePatterns":["**\/ProjectSettings/ProjectVersion.txt"]}
   */
  unity3d?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Whether to update internal dep versions in a monorepo. Works on Yarn Workspaces.
   *
   * @default false
   */
  updateInternalDeps?: boolean;
  /**
   * Whether to update branches when not scheduled. Renovate will not create branches outside of the schedule.
   *
   * @default true
   */
  updateNotScheduled?: boolean;
  /**
   * Whether to update pinned (single version) dependencies or not.
   *
   * @default true
   */
  updatePinnedDependencies?: boolean;
  /**
   * Whether to read configuration from base branches instead of only the default branch.
   *
   * @default "none"
   */
  useBaseBranchConfig?: 'merge' | 'none';
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If `false`, Renovate does not try to access cloud metadata services.
   *
   * @default true
   */
  useCloudMetadataServices?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If set to any string, Renovate will use this as the `user-agent` it sends with HTTP requests.
   *
   * @default null
   */
  userAgent?: string | null;
  /**
   * User-facing strings for the Renovate comment when a PR is closed.
   */
  userStrings?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Username for authentication.
   */
  username?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Object which holds variable name/value pairs.
   *
   * @default {}
   */
  variables?: MigratePresetsJSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Configuration object for the velaci manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.vela\\.ya?ml$/"]}
   */
  velaci?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the vendir manager
   *
   * @default {"commitMessageTopic":"vendir {{depName}}","managerFilePatterns":["/(^|/)vendir\\.yml$/"]}
   */
  vendir?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * A regex (`re2`) with named capture groups to show how version and compatibility are split from a raw version string.
   */
  versionCompatibility?: string;
  /**
   * Versioning to use for filtering and comparisons.
   */
  versioning?:
    | 'aws-eks-addon'
    | 'aws-machine-image'
    | 'azure-rest-api'
    | 'bazel-module'
    | 'cargo'
    | 'composer'
    | 'conan'
    | 'conda'
    | 'deb'
    | 'debian'
    | 'devbox'
    | 'docker'
    | 'git'
    | 'glasskube'
    | 'go-mod-directive'
    | 'gradle'
    | 'hashicorp'
    | 'helm'
    | 'hermit'
    | 'hex'
    | 'ivy'
    | 'kubernetes-api'
    | 'lambda-node'
    | 'loose'
    | 'maven'
    | 'nixpkgs'
    | 'node'
    | 'npm'
    | 'nuget'
    | 'pep440'
    | 'perl'
    | 'poetry'
    | 'pvp'
    | 'python'
    | 'redhat'
    | 'regex'
    | 'rez'
    | 'rpm'
    | 'ruby'
    | 'same-major'
    | 'semver'
    | 'semver-coerced'
    | 'semver-partial'
    | 'swift'
    | 'ubuntu'
    | 'unity3d'
    | 'unity3d-packages'
    | (string & {});
  /**
   * Config to apply when a PR is needed due to a vulnerability in the existing package version.
   */
  vulnerabilityAlerts?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the woodpecker manager
   *
   * @default {"managerFilePatterns":["/^\\.woodpecker(?:/[^/]+)?\\.ya?ml$/"]}
   */
  woodpecker?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Writes discovered repositories to a JSON file and then exit.
   */
  writeDiscoveredRepos?: string;
  [k: string]: unknown | undefined;
} | null;

export interface JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom {
  /**
   * Flags packages that have not been updated within this period as abandoned.
   *
   * @default null
   */
  abandonmentThreshold?: string | null;
  /**
   * Labels to add to Pull Request.
   */
  addLabels?: string[];
  /**
   * Additional string value to be appended to `branchPrefix`.
   *
   * @default ""
   */
  additionalBranchPrefix?: string;
  /**
   * Additional reviewers for Pull Requests (in contrast to `reviewers`, this option adds to the existing reviewer list, rather than replacing it).
   */
  additionalReviewers?: string[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set this to `true` to allow custom crate registries.
   *
   * @default false
   */
  allowCustomCrateRegistries?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set this to `true` if repositories are allowed to run install plugins.
   *
   * @default false
   */
  allowPlugins?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set this to `true` if repositories are allowed to run install scripts.
   *
   * @default false
   */
  allowScripts?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * A list of regular expressions that decide which commands are allowed in post-upgrade tasks.
   *
   * @default []
   */
  allowedCommands?: string[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * List of allowed patterns for environment variable names in repository env config.
   *
   * @default []
   */
  allowedEnv?: string[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * List of allowed patterns for header names in repository hostRules config.
   *
   * @default ["X-*"]
   */
  allowedHeaders?: string[];
  /**
   * Configuration object for the ansible manager
   *
   * @default {"managerFilePatterns":["/(^|/)tasks/[^/]+\\.ya?ml$/"]}
   */
  ansible?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the ansible-galaxy manager
   *
   * @default {"managerFilePatterns":["/(^|/)(galaxy|requirements)(\\.ansible)?\\.ya?ml$/"]}
   */
  'ansible-galaxy'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the argocd manager
   *
   * @default {"managerFilePatterns":[]}
   */
  argocd?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the asdf manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.tool-versions$/"]}
   */
  asdf?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Assign reviewers and assignees even if the PR is to be automerged.
   *
   * @default false
   */
  assignAutomerge?: boolean;
  /**
   * Assignees for Pull Request (either username or email address depending on the platform).
   */
  assignees?: string[];
  /**
   * Determine assignees based on configured code owners and changes in PR.
   *
   * @default false
   */
  assigneesFromCodeOwners?: boolean;
  /**
   * Take a random sample of given size from `assignees`.
   *
   * @default null
   */
  assigneesSampleSize?: number | null;
  /**
   * Set to `true` to automatically approve PRs.
   *
   * @default false
   */
  autoApprove?: boolean;
  /**
   * Control whether replacement regular expressions are global matches or only the first match.
   *
   * @default true
   */
  autoReplaceGlobalMatch?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Autodiscover all repositories.
   *
   * @default false
   */
  autodiscover?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Filter the list of autodiscovered repositories.
   *
   * @default null
   */
  autodiscoverFilter?: string[] & unknown[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Filter the list of autodiscovered repositories by namespaces.
   *
   * @default null
   */
  autodiscoverNamespaces?: string[] | null;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Filter the list of autodiscovered repositories by project names.
   *
   * @default null
   */
  autodiscoverProjects?: string[] | null;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * The order method for autodiscover server side repository search.
   *
   * @default null
   */
  autodiscoverRepoOrder?: 'asc' | 'desc' | null;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * The sort method for autodiscover server side repository search.
   *
   * @default null
   */
  autodiscoverRepoSort?: 'alpha' | 'created' | 'updated' | 'size' | 'id' | null;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Filter the list of autodiscovered repositories by topics.
   *
   * @default null
   */
  autodiscoverTopics?: string[] | null;
  /**
   * Whether to automerge branches/PRs automatically, without human intervention.
   *
   * @default false
   */
  automerge?: boolean;
  /**
   * PR comment to add to trigger automerge. Only used if `automergeType=pr-comment`.
   *
   * @default "automergeComment"
   */
  automergeComment?: string;
  /**
   * Limit automerge to these times of day or week.
   *
   * @default ["at any time"]
   */
  automergeSchedule?: string[] | string;
  /**
   * The merge strategy to use when automerging PRs. Used only if `automergeType=pr`.
   *
   * @default "auto"
   */
  automergeStrategy?: 'auto' | 'fast-forward' | 'merge-commit' | 'rebase' | 'rebase-merge' | 'squash';
  /**
   * How to automerge, if enabled.
   *
   * @default "pr"
   */
  automergeType?: 'branch' | 'pr' | 'pr-comment';
  /**
   * Configuration object for the azure-pipelines manager
   */
  'azure-pipelines'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * The id of an existing work item on Azure Boards to link to each PR.
   *
   * @default 0
   */
  azureWorkItemId?: number;
  /**
   * List of one or more custom base branches defined as exact strings and/or via regex expressions.
   */
  baseBranchPatterns?: string[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * The base directory for Renovate to store local files, including repository files and cache. If left empty, Renovate will create its own temporary directory to use.
   */
  baseDir?: string;
  /**
   * Configuration object for the batect manager
   *
   * @default {"managerFilePatterns":["/(^|/)batect(-bundle)?\\.ya?ml$/"]}
   */
  batect?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the batect-wrapper manager
   *
   * @default {"managerFilePatterns":["/(^|/)batect$/"],"versioning":"semver"}
   */
  'batect-wrapper'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the bazel manager
   */
  bazel?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the bazel-module manager
   *
   * @default {"managerFilePatterns":["/(^|/|\\.)MODULE\\.bazel$/"]}
   */
  'bazel-module'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the bazelisk manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.bazelversion$/"],"pinDigests":false,"versioning":"semver"}
   */
  bazelisk?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * The PR tasks will be automatically completed after the PR is raised.
   *
   * @default false
   */
  bbAutoResolvePrTasks?: boolean;
  /**
   * Use the default reviewers (Bitbucket only).
   *
   * @default true
   */
  bbUseDefaultReviewers?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Use the repository's [development branch](https://support.atlassian.com/bitbucket-cloud/docs/branch-a-repository/#The-branching-model) as the repository's default branch.
   *
   * @default false
   */
  bbUseDevelopmentBranch?: boolean;
  /**
   * Configuration object for the bicep manager
   *
   * @default {"managerFilePatterns":["/\\.bicep$/"]}
   */
  bicep?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Controls how third-party tools like npm or Gradle are called: directly, via Docker sidecar containers, or via dynamic install.
   *
   * @default "install"
   */
  binarySource?: 'global' | 'docker' | 'install' | 'hermit';
  /**
   * Configuration object for the bitbucket-pipelines manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.?bitbucket-pipelines\\.ya?ml$/"]}
   */
  'bitbucket-pipelines'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the bitrise manager
   *
   * @default {"managerFilePatterns":["/(^|/)bitrise\\.ya?ml$/"]}
   */
  bitrise?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Limit to a maximum of x concurrent branches. 0 means no limit, `null` (default) inherits value from `prConcurrentLimit`.
   *
   * @default null
   */
  branchConcurrentLimit?: number | null;
  /**
   * Branch name template.
   *
   * @default "{{{branchPrefix}}}{{{additionalBranchPrefix}}}{{{branchTopic}}}"
   */
  branchName?: string;
  /**
   * Whether to be strict about the use of special characters within the branch name.
   *
   * @default false
   */
  branchNameStrict?: boolean;
  /**
   * Prefix to use for all branch names.
   *
   * @default "renovate/"
   */
  branchPrefix?: string;
  /**
   * Old branchPrefix value to check for existing PRs.
   *
   * @default "renovate/"
   */
  branchPrefixOld?: string;
  /**
   * Branch topic.
   */
  branchTopic?: string;
  /**
   * Configuration object for the buildkite manager
   */
  buildkite?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the buildpacks manager
   */
  buildpacks?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Bump the version in the package file being updated.
   */
  bumpVersion?: 'major' | 'minor' | 'patch' | 'prerelease';
  /**
   * A list of bumpVersion config options to bump generic version numbers.
   *
   * @default []
   */
  bumpVersions?: {
    description?: string[] | string;
    /**
     * The semver level to use when bumping versions. This is used by the `bumpVersions` feature.
     */
    bumpType?: string;
    /**
     * A list of patterns to match files that contain the version string.
     */
    filePatterns?: string[];
    /**
     * Queries to use. Valid only within `bumpVersions` or `customManagers` object.
     */
    matchStrings?: string[];
    /**
     * A name for the bumpVersion config. This is used for logging and debugging.
     */
    name?: string;
    [k: string]: unknown | undefined;
  }[];
  /**
   * Configuration object for the bun manager
   */
  bun?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the bun-version manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.bun-version$/"],"versioning":"npm"}
   */
  'bun-version'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the bundler manager
   *
   * @default {"managerFilePatterns":["/(^|/)Gemfile$/"],"versioning":"ruby"}
   */
  bundler?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * The directory where Renovate stores its cache. If left empty, Renovate creates a subdirectory within the `baseDir`.
   */
  cacheDir?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Maximum duration in minutes to keep datasource cache entries.
   *
   * @default 10080
   */
  cacheHardTtlMinutes?: number;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Cache private packages in the datasource cache. This is useful for self-hosted setups
   *
   * @default false
   */
  cachePrivatePackages?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * An object that contains cache namespace TTL override values.
   *
   * @default {}
   */
  cacheTtlOverride?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Configuration object for the cake manager
   *
   * @default {"managerFilePatterns":["/\\.cake$/"]}
   */
  cake?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the cargo manager
   *
   * @default {"commitMessageTopic":"Rust crate {{depName}}","managerFilePatterns":["/(^|/)Cargo\\.toml$/"]}
   */
  cargo?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the cdnurl manager
   *
   * @default {"managerFilePatterns":[],"versioning":"semver"}
   */
  cdnurl?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * A list of branch names to mark for creation or rebasing as if it was selected in the Dependency Dashboard issue.
   *
   * @default []
   */
  checkedBranches?: string[];
  /**
   * Configuration object for the circleci manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.circleci/.+\\.ya?ml$/"]}
   */
  circleci?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Set to `true` to initialize submodules during repository clone.
   *
   * @default false
   */
  cloneSubmodules?: boolean;
  /**
   * List of submodules names or patterns to clone when cloneSubmodules=true.
   *
   * @default ["*"]
   */
  cloneSubmodulesFilter?: string[];
  /**
   * Configuration object for the cloudbuild manager
   *
   * @default {"managerFilePatterns":["/(^|/)cloudbuild\\.ya?ml/"]}
   */
  cloudbuild?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the cocoapods manager
   *
   * @default {"managerFilePatterns":["/(^|/)Podfile$/"],"versioning":"ruby"}
   */
  cocoapods?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Commit message body template. Will be appended to commit message, separated by two line returns.
   */
  commitBody?: string;
  /**
   * If enabled, append a table in the commit message body describing all updates in the commit.
   *
   * @default false
   */
  commitBodyTable?: boolean;
  /**
   * Message to use for commit messages and pull request titles.
   */
  commitMessage?: string;
  /**
   * Action verb to use in commit messages and PR titles.
   *
   * @default "Update"
   */
  commitMessageAction?: string;
  /**
   * Extra description used after the commit message topic - typically the version.
   */
  commitMessageExtra?: string;
  /**
   * Lowercase PR- and commit titles.
   *
   * @default "auto"
   */
  commitMessageLowerCase?: 'auto' | 'never';
  /**
   * Prefix to add to start of commit messages and PR titles. Uses a semantic prefix if `semanticCommits` is enabled.
   */
  commitMessagePrefix?: string;
  /**
   * Suffix to add to end of commit messages and PR titles.
   */
  commitMessageSuffix?: string;
  /**
   * The upgrade topic/noun used in commit messages and PR titles.
   *
   * @default "dependency {{depName}}"
   */
  commitMessageTopic?: string;
  /**
   * Configuration object for the composer manager
   *
   * @default {"managerFilePatterns":["/(^|/)([\\w-]*)composer\\.json$/"],"versioning":"composer"}
   */
  composer?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configure use of `--ignore-platform-reqs` or `--ignore-platform-req` for the Composer package manager.
   *
   * @default []
   */
  composerIgnorePlatformReqs?: string[];
  /**
   * Configuration object for the conan manager
   *
   * @default {"managerFilePatterns":["/(^|/)conanfile\\.(txt|py)$/"],"datasource":"conan","versioning":"conan"}
   */
  conan?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * If enabled, issues created by Renovate are set as confidential.
   *
   * @default false
   */
  confidential?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * List of filenames where repository config will be stored.
   *
   * @default null
   */
  configFileNames?: string[] | null;
  /**
   * Enable this to get config migration PRs when needed.
   *
   * @default false
   */
  configMigration?: boolean;
  /**
   * Set this to `true` to make Renovate reuse/reopen an existing closed Config Warning issue, instead of opening a new one each time.
   *
   * @default false
   */
  configWarningReuseIssue?: boolean;
  /**
   * Configuration object to define language or manager version constraints.
   *
   * @default {}
   */
  constraints?: {
    [k: string]: string | undefined;
  };
  /**
   * Perform release filtering based on language constraints.
   *
   * @default "none"
   */
  constraintsFiltering?: 'none' | 'strict';
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * The directory where Renovate stores its containerbase cache. If left empty, Renovate creates a subdirectory within the `cacheDir`.
   */
  containerbaseDir?: string;
  /**
   * Configuration object for the copier manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.copier-answers(\\..+)?\\.ya?ml/"],"versioning":"pep440"}
   */
  copier?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the cpanfile manager
   *
   * @default {"managerFilePatterns":["/(^|/)cpanfile$/"]}
   */
  cpanfile?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the crossplane manager
   *
   * @default {"managerFilePatterns":[]}
   */
  crossplane?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the crow manager
   *
   * @default {"managerFilePatterns":["/^\\.crow(?:/[^/]+)?\\.ya?ml$/"]}
   */
  crow?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Defines custom datasources for usage by managers.
   *
   * @default {}
   */
  customDatasources?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Custom environment variables for child processes and sidecar Docker containers.
   *
   * @default {}
   */
  customEnvVariables?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Custom managers using regex matching.
   *
   * @default []
   */
  customManagers?: ({
    description?: string[] | string;
    /**
     * Optional `extractVersion` for extracted dependencies. Valid only within a `customManagers` object.
     */
    autoReplaceStringTemplate?: string;
    /**
     * Optional `currentValue` for extracted dependencies. Valid only within a `customManagers` object.
     */
    currentValueTemplate?: string;
    /**
     * Custom manager to use. Valid only within a `customManagers` object.
     */
    customType?: 'jsonata' | 'regex';
    /**
     * Optional datasource for extracted dependencies. Valid only within a `customManagers` object.
     */
    datasourceTemplate?: string;
    /**
     * Optional depName for extracted dependencies. Valid only within a `customManagers` object.
     */
    depNameTemplate?: string;
    /**
     * Optional `depType` for extracted dependencies. Valid only within a `customManagers` object.
     */
    depTypeTemplate?: string;
    /**
     * Optional `extractVersion` for extracted dependencies. Valid only within a `customManagers` object.
     */
    extractVersionTemplate?: string;
    /**
     * It specifies the syntax of the package file being managed by the custom JSONata manager.
     */
    fileFormat?: 'json' | 'toml' | 'yaml';
    /**
     * RegEx (`re2`) and glob patterns for matching manager files.
     */
    managerFilePatterns?: string[] | string;
    /**
     * Queries to use. Valid only within `bumpVersions` or `customManagers` object.
     */
    matchStrings?: string[];
    /**
     * Strategy how to interpret matchStrings.
     *
     * @default "any"
     */
    matchStringsStrategy?: 'any' | 'recursive' | 'combination';
    /**
     * Optional packageName for extracted dependencies, else defaults to `depName` value. Valid only within a `customManagers` object.
     */
    packageNameTemplate?: string;
    /**
     * Optional registry URL for extracted dependencies. Valid only within a `customManagers` object.
     */
    registryUrlTemplate?: string;
    /**
     * Optional versioning for extracted dependencies. Valid only within a `customManagers` object.
     */
    versioningTemplate?: string;
    [k: string]: unknown | undefined;
  } & (
    | {
        customType: 'jsonata';
        /**
         * It specifies the syntax of the package file being managed by the custom JSONata manager.
         */
        fileFormat: 'json' | 'toml' | 'yaml';
      }
    | {
        customType?: 'regex';
      }
  ))[];
  /**
   * Customize sections in the Dependency Dashboard issue.
   *
   * @default {}
   */
  customizeDashboard?: {
    [k: string]: string | undefined;
  };
  /**
   * List of registry URLs to use as the default for a datasource.
   *
   * @default null
   */
  defaultRegistryUrls?: string[] | null;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If set to `true`, Renovate tries to delete the additional self-hosted config file after reading it.
   *
   * @default false
   */
  deleteAdditionalConfigFile?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If set to `true`, Renovate tries to delete the self-hosted config file after reading it.
   *
   * @default false
   */
  deleteConfigFile?: boolean;
  /**
   * Whether to create a "Dependency Dashboard" issue in the repository.
   *
   * @default false
   */
  dependencyDashboard?: boolean;
  /**
   * Controls if updates need manual approval from the Dependency Dashboard issue before PRs are created.
   *
   * @default false
   */
  dependencyDashboardApproval?: boolean;
  /**
   * Set to `true` to let Renovate close the Dependency Dashboard issue if there are no more updates.
   *
   * @default false
   */
  dependencyDashboardAutoclose?: boolean;
  /**
   * The category to group branches on the Dependency Dashboard issue.
   *
   * @default null
   */
  dependencyDashboardCategory?: string | null;
  /**
   * Any text added here will be placed last in the Dependency Dashboard issue body, with a divider separator before it.
   */
  dependencyDashboardFooter?: string;
  /**
   * Any text added here will be placed first in the Dependency Dashboard issue body.
   */
  dependencyDashboardHeader?: string;
  /**
   * These labels will always be applied on the Dependency Dashboard issue, even when they have been removed manually.
   *
   * @default null
   */
  dependencyDashboardLabels?: string[] | null;
  /**
   * Control if the Dependency Dashboard issue lists CVEs supplied by [osv.dev](https://osv.dev).
   *
   * @default "none"
   */
  dependencyDashboardOSVVulnerabilitySummary?: 'none' | 'all' | 'unresolved';
  /**
   * Controls whether abandoned packages are reported in the dependency dashboard.
   *
   * @default true
   */
  dependencyDashboardReportAbandonment?: boolean;
  /**
   * Title for the Dependency Dashboard issue.
   *
   * @default "Dependency Dashboard"
   */
  dependencyDashboardTitle?: string;
  /**
   * Configuration object for the deps-edn manager
   *
   * @default {"managerFilePatterns":["/(^|/)(?:deps|bb)\\.edn$/"],"versioning":"maven"}
   */
  'deps-edn'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Plain text description for a config or preset.
   */
  description?: string[] | string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If `true`, Renovate tries to detect global manager configuration from the file system.
   *
   * @default false
   */
  detectGlobalManagerConfig?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If `true`, Renovate tries to detect host rules from environment variables.
   *
   * @default false
   */
  detectHostRulesFromEnv?: boolean;
  /**
   * Configuration object for the devbox manager
   *
   * @default {"managerFilePatterns":["/(^|/)devbox\\.json$/"]}
   */
  devbox?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the devcontainer manager
   *
   * @default {"managerFilePatterns":["/^.devcontainer/devcontainer.json$/","/^.devcontainer.json$/"]}
   */
  devcontainer?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration to apply when updating a digest (no change in tag/version).
   */
  digest?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the docker-compose manager
   *
   * @default {"managerFilePatterns":["/(^|/)(?:docker-)?compose[^/]*\\.ya?ml$/"]}
   */
  'docker-compose'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Change this value to add a prefix to the Renovate Docker sidecar container names and labels.
   *
   * @default "renovate_"
   */
  dockerChildPrefix?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Pass CLI flags to `docker run` command when `binarySource=docker`.
   */
  dockerCliOptions?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * By default, Renovate fetches up to 20 pages of Docker tags from registries. But you can set your own limit with this config option.
   *
   * @default 20
   */
  dockerMaxPages?: number;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Change this value to override the default Renovate sidecar image.
   *
   * @default "ghcr.io/containerbase/sidecar:13.24.0"
   */
  dockerSidecarImage?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set the `UID` and `GID` for Docker-based binaries if you use `binarySource=docker`.
   */
  dockerUser?: string;
  /**
   * Configuration object for the dockerfile manager
   */
  dockerfile?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * If set to `true` then Renovate creates draft PRs, instead of normal status PRs.
   *
   * @default false
   */
  draftPR?: boolean;
  /**
   * Configuration object for the droneci manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.drone\\.yml$/"]}
   */
  droneci?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If enabled, perform a dry run by logging messages instead of creating/updating/deleting branches and PRs.
   *
   * @default null
   */
  dryRun?: 'extract' | 'lookup' | 'full' | null;
  /**
   * Enable or disable corresponding functionality.
   *
   * @default true
   */
  enabled?: boolean;
  /**
   * A list of package managers to enable. Only managers on the list are enabled.
   */
  enabledManagers?: string[];
  /**
   * @default null
   */
  encrypted?: EncryptedJSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Warning text to use if encrypted config is found.
   */
  encryptedWarning?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Custom endpoint to use.
   *
   * @default null
   */
  endpoint?: string | null;
  /**
   * Environment variables that Renovate uses when executing package manager commands.
   *
   * @default {}
   */
  env?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * A file matching any of these glob patterns will not be committed, even if the file has been updated.
   *
   * @default []
   */
  excludeCommitPaths?: string[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Default execution timeout in minutes for child processes Renovate creates.
   *
   * @default 15
   */
  executionTimeout?: number;
  /**
   * Expand the configured code owner groups into a full list of group members.
   *
   * @default false
   */
  expandCodeOwnersGroups?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set this to `true` to allow passing of all environment variables to package managers.
   *
   * @default false
   */
  exposeAllEnv?: boolean;
  /**
   * Configuration presets to use or extend.
   */
  extends?: string[] | string;
  /**
   * A regex (`re2`) to extract a version from a datasource's raw version string.
   */
  extractVersion?: string;
  /**
   * Controls if and when changelogs/release notes are fetched.
   *
   * @default "pr"
   */
  fetchChangeLogs?: 'off' | 'branch' | 'pr';
  /**
   * Filter reviewers and assignees based on their availability.
   *
   * @default false
   */
  filterUnavailableUsers?: boolean;
  /**
   * Configuration object for the fleet manager
   *
   * @default {"managerFilePatterns":["/(^|/)fleet\\.ya?ml/"]}
   */
  fleet?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the flux manager
   *
   * @default {"managerFilePatterns":["/(?:^|/)gotk-components\\.ya?ml$/"]}
   */
  flux?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * If defined, packages will follow this release tag exactly.
   */
  followTag?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Any configuration set in this object will force override existing settings.
   */
  force?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Decides if CLI configuration options are moved to the `force` config section.
   *
   * @default true
   */
  forceCli?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Whether to create forks as needed at runtime when running in "fork mode".
   *
   * @default true
   */
  forkCreation?: boolean;
  /**
   * Disallow maintainers to push to Renovate pull requests when running in fork mode.
   *
   * @default false
   */
  forkModeDisallowMaintainerEdits?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * The preferred organization to create or find forked repositories, when in fork mode.
   */
  forkOrg?: string;
  /**
   * Whether to process forked repositories. By default, all forked repositories are skipped when in `autodiscover` mode.
   *
   * @default "auto"
   */
  forkProcessing?: 'auto' | 'enabled' | 'disabled';
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set a personal access token here to enable "fork mode".
   */
  forkToken?: string;
  /**
   * Configuration object for the fvm manager
   */
  fvm?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the git-submodules manager
   *
   * @default {"enabled":false,"versioning":"git","managerFilePatterns":["/(^|/)\\.gitmodules$/"]}
   */
  'git-submodules'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Author to use for Git commits. Must conform to [RFC5322](https://datatracker.ietf.org/doc/html/rfc5322).
   */
  gitAuthor?: string;
  /**
   * Git authors which are ignored by Renovate. Must conform to [RFC5322](https://datatracker.ietf.org/doc/html/rfc5322).
   */
  gitIgnoredAuthors?: string[];
  /**
   * Ignore approval rules for MRs created by Renovate, which is useful for automerge.
   *
   * @default false
   */
  gitLabIgnoreApprovals?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Which Git commands will be run with the `--no-verify` option.
   *
   * @default ["commit","push"]
   */
  gitNoVerify?: ('commit' | 'push')[] | 'commit' | 'push';
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * PGP key to use for signing Git commits.
   */
  gitPrivateKey?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Passphrase for the `gitPrivateKey`
   */
  gitPrivateKeyPassphrase?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Configure the timeout with a number of milliseconds to wait for a Git task.
   *
   * @default 0
   */
  gitTimeout?: number;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Overrides the default resolution for Git remote, e.g. to switch GitLab from HTTPS to SSH-based.
   *
   * @default "default"
   */
  gitUrl?: 'default' | 'ssh' | 'endpoint';
  /**
   * Configuration object for the github-actions manager
   */
  'github-actions'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Display warnings about GitHub token not being set.
   *
   * @default true
   */
  githubTokenWarn?: boolean;
  /**
   * Configuration object for the gitlabci manager
   *
   * @default {"managerFilePatterns":["/\\.gitlab-ci\\.ya?ml$/"]}
   */
  gitlabci?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the gitlabci-include manager
   *
   * @default {"managerFilePatterns":["/\\.gitlab-ci\\.ya?ml$/"]}
   */
  'gitlabci-include'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the glasskube manager
   *
   * @default {"managerFilePatterns":[]}
   */
  glasskube?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the gleam manager
   *
   * @default {"managerFilePatterns":["/(^|/)gleam.toml$/"],"versioning":"hex"}
   */
  gleam?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Configuration presets to use or extend for a self-hosted config.
   */
  globalExtends?: string[];
  /**
   * Directory pattern to run `go get` on.
   *
   * @default ["./..."]
   */
  goGetDirs?: string[];
  /**
   * Configuration object for the gomod manager
   *
   * @default {"managerFilePatterns":["/(^|/)go\\.mod$/"],"pinDigests":false}
   */
  gomod?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the gradle manager
   */
  gradle?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the gradle-wrapper manager
   *
   * @default {"managerFilePatterns":["/(^|/)gradle/wrapper/gradle-wrapper\\.properties$/"],"versioning":"gradle"}
   */
  'gradle-wrapper'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Config if `groupName` is enabled.
   *
   * @default {"branchTopic":"{{{groupSlug}}}","commitMessageTopic":"{{{groupName}}}"}
   */
  group?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Human understandable name for the dependency group.
   *
   * @default null
   */
  groupName?: string | null;
  /**
   * Slug to use for group (e.g. in branch name). Slug is calculated from `groupName` if `null`.
   *
   * @default null
   */
  groupSlug?: string | null;
  /**
   * If enabled, branch names will use a hashing function to ensure each branch has that length.
   *
   * @default null
   */
  hashedBranchLength?: number | null;
  /**
   * Configuration object for the haskell-cabal manager
   *
   * @default {"managerFilePatterns":["/\\.cabal$/"],"pinDigests":false}
   */
  'haskell-cabal'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the helm-requirements manager
   */
  'helm-requirements'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the helm-values manager
   */
  'helm-values'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the helmfile manager
   */
  helmfile?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the helmsman manager
   *
   * @default {"managerFilePatterns":[]}
   */
  helmsman?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the helmv3 manager
   */
  helmv3?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the hermit manager
   */
  hermit?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the homebrew manager
   */
  homebrew?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Host rules/configuration including credentials.
   */
  hostRules?: {
    description?: string[] | string;
    /**
     * A list of HTTP status codes safe to ignore even when `abortOnError=true`.
     */
    abortIgnoreStatusCodes?: number[];
    /**
     * If enabled, Renovate aborts its run when HTTP request errors occur.
     *
     * @default false
     */
    abortOnError?: boolean;
    /**
     * A list of package managers to enable artifact auth. Only managers on the list are enabled. All are enabled if `null`.
     *
     * @default null
     */
    artifactAuth?: 'composer'[] | null;
    /**
     * Authentication type for HTTP header. e.g. `"Bearer"` or `"Basic"`. Use `"Token-Only"` to use only the token without an authorization type.
     *
     * @default "Bearer"
     */
    authType?: string;
    /**
     * Limit concurrent requests per host.
     *
     * @default null
     */
    concurrentRequestLimit?: number | null;
    /**
     * Enable got DNS cache.
     *
     * @default false
     */
    dnsCache?: boolean;
    /**
     * Enable got HTTP/2 support.
     *
     * @default false
     */
    enableHttp2?: boolean;
    /**
     * Enable or disable corresponding functionality.
     *
     * @default true
     */
    enabled?: boolean;
    /**
     * Put fields to be forwarded to the HTTP request headers in the headers config option.
     */
    headers?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
    /**
     * hostType for a package rule. Can be a platform name or a datasource name.
     */
    hostType?: string;
    /**
     * The certificate chains in PEM format.
     *
     * @default null
     */
    httpsCertificate?: string | null;
    /**
     * The overriding trusted CA certificate.
     *
     * @default null
     */
    httpsCertificateAuthority?: string | null;
    /**
     * The private key in PEM format.
     *
     * @default null
     */
    httpsPrivateKey?: string | null;
    /**
     * Explicitly turn on insecure Docker registry access (HTTP).
     *
     * @default false
     */
    insecureRegistry?: boolean;
    /**
     * Enable HTTP keep-alive for hosts.
     *
     * @default false
     */
    keepAlive?: boolean;
    /**
     * A domain name, host name or base URL to match against.
     */
    matchHost?: string;
    /**
     * Limit requests rate per host.
     *
     * @default 0
     */
    maxRequestsPerSecond?: number;
    /**
     * Maximum retry-after header value to wait for before retrying a failed request.
     *
     * @default 60
     */
    maxRetryAfter?: number;
    /**
     * Match against requests that only read data and do not mutate anything.
     */
    readOnly?: boolean;
    /**
     * Timeout (in milliseconds) for queries to external endpoints.
     */
    timeout?: number;
    [k: string]: unknown | undefined;
  }[];
  /**
   * Configuration object for the html manager
   */
  html?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Maximum duration in days to keep HTTP cache entries.
   *
   * @default 90
   */
  httpCacheTtlDays?: number;
  /**
   * Avoid upgrading from a non-deprecated version to a deprecated one.
   *
   * @default true
   */
  ignoreDeprecated?: boolean;
  /**
   * Dependencies to ignore.
   */
  ignoreDeps?: string[];
  /**
   * Skip any package file whose path matches one of these. Can be a string or glob pattern.
   *
   * @default ["**\/node_modules/**","**\/bower_components/**"]
   */
  ignorePaths?: string[];
  /**
   * Set this to `true` if `allowPlugins=true` but you wish to skip running plugins when updating lock files.
   *
   * @default false
   */
  ignorePlugins?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set to `true` to fetch the entire list of PRs instead of only those authored by the Renovate user.
   *
   * @default false
   */
  ignorePrAuthor?: boolean;
  /**
   * A list of presets to ignore, including any that are nested inside an `extends` array.
   */
  ignorePresets?: string[] | string;
  /**
   * Reviewers to be ignored in PR reviewers presence (either username or email address depending on the platform).
   */
  ignoreReviewers?: string[];
  /**
   * Set this to `false` if `allowScripts=true` and you wish to run scripts when updating lock files.
   *
   * @default true
   */
  ignoreScripts?: boolean;
  /**
   * Set to `true` to enable automerging without tests.
   *
   * @default false
   */
  ignoreTests?: boolean;
  /**
   * Ignore versions with unstable SemVer.
   *
   * @default true
   */
  ignoreUnstable?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Whether to process repositories that are mirrors. By default, repositories that are mirrors are skipped.
   *
   * @default false
   */
  includeMirrors?: boolean;
  /**
   * Include package files only within these defined paths.
   *
   * @default []
   */
  includePaths?: string[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If `true`, Renovate will inherit configuration from the `inheritConfigFileName` file in `inheritConfigRepoName`.
   *
   * @default false
   */
  inheritConfig?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Renovate will look for this config file name in the `inheritConfigRepoName`.
   *
   * @default "org-inherited-config.json"
   */
  inheritConfigFileName?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Renovate will look in this repo for the `inheritConfigFileName`.
   *
   * @default "{{parentOrg}}/renovate-config"
   */
  inheritConfigRepoName?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If `true`, any `inheritedConfig` fetch error will result in an aborted run.
   *
   * @default false
   */
  inheritConfigStrict?: boolean;
  /**
   * Whether to consider passing internal checks such as `minimumReleaseAge` when determining branch status.
   *
   * @default false
   */
  internalChecksAsSuccess?: boolean;
  /**
   * When and how to filter based on internal checks.
   *
   * @default "strict"
   */
  internalChecksFilter?: 'strict' | 'flexible' | 'none';
  /**
   * Configuration object for the jenkins manager
   *
   * @default {"managerFilePatterns":["/(^|/)plugins\\.(txt|ya?ml)$/"]}
   */
  jenkins?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the jsonata manager
   *
   * @default {"pinDigests":false}
   */
  jsonata?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Configuration object for the jsonnet-bundler manager
   *
   * @default {"managerFilePatterns":["/(^|/)jsonnetfile\\.json$/"],"datasource":"git-tags"}
   */
  'jsonnet-bundler'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * If set, users can add this label to PRs to request they be kept updated with the base branch.
   */
  keepUpdatedLabel?: string;
  /**
   * Configuration object for the kotlin-script manager
   *
   * @default {"managerFilePatterns":["/^.+\\.main\\.kts$/"]}
   */
  'kotlin-script'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the kubernetes manager
   *
   * @default {"managerFilePatterns":[]}
   */
  kubernetes?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the kustomize manager
   *
   * @default {"managerFilePatterns":["/(^|/)kustomization\\.ya?ml$/"],"pinDigests":false}
   */
  kustomize?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Labels to set in Pull Request.
   */
  labels?: string[];
  /**
   * Configuration object for the leiningen manager
   *
   * @default {"managerFilePatterns":["/(^|/)project\\.clj$/"],"versioning":"maven"}
   */
  leiningen?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration for lock file maintenance.
   */
  lockFileMaintenance?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Add a global or per-repo log context to each log entry.
   *
   * @default null
   */
  logContext?: string | null;
  /**
   * Remap log levels to different levels.
   */
  logLevelRemap?: {
    description?: string[] | string;
    /**
     * Regex/minimatch expression to match against log message.
     */
    matchMessage?: string;
    /**
     * New log level to use if matchMessage matches.
     */
    newLogLevel?: 'trace' | 'debug' | 'info' | 'warn' | 'error' | 'fatal';
    [k: string]: unknown | undefined;
  }[];
  /**
   * Configuration to apply when an update type is `major`.
   *
   * @default {}
   */
  major?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the maven manager
   */
  maven?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the maven-wrapper manager
   */
  'maven-wrapper'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If set, Renovate will query the merge-confidence JSON API only for datasources that are part of this list.
   *
   * @default ["go","maven","npm","nuget","packagist","pypi","rubygems"]
   */
  mergeConfidenceDatasources?: ('go' | 'maven' | 'npm' | 'nuget' | 'packagist' | 'pypi' | 'rubygems')[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If set, Renovate will query this API for Merge Confidence data.
   *
   * @default "https://developer.mend.io/"
   */
  mergeConfidenceEndpoint?: string;
  /**
   * Configuration object for the meteor manager
   *
   * @default {"managerFilePatterns":["/(^|/)package\\.js$/"]}
   */
  meteor?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Define presets here which have been removed or renamed and should be migrated automatically.
   *
   * @default {}
   */
  migratePresets?: MigratePresetsJSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * The number of a milestone. If set, the milestone will be set when Renovate creates the PR.
   *
   * @default null
   */
  milestone?: number | null;
  /**
   * The minimum number of updates which must be in a group for branches to be created.
   *
   * @default 1
   */
  minimumGroupSize?: number;
  /**
   * Time required before a new release is considered stable.
   *
   * @default null
   */
  minimumReleaseAge?: string | null;
  /**
   * When set in conjunction with `minimumReleaseAge`, controls whether the `releaseTimestamp` for a dependency update is required.
   *
   * @default "timestamp-optional"
   */
  minimumReleaseAgeBehaviour?: 'timestamp-required' | 'timestamp-optional';
  /**
   * Configuration to apply when an update type is `minor`.
   *
   * @default {}
   */
  minor?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the mint manager
   *
   * @default {"managerFilePatterns":["/(^|/)Mintfile$/"]}
   */
  mint?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the mise manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.?mise\\.toml$/","/(^|/)\\.?mise/config\\.toml$/"]}
   */
  mise?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the mix manager
   *
   * @default {"managerFilePatterns":["/(^|/)mix\\.exs$/"]}
   */
  mix?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Mode of operation.
   *
   * @default "full"
   */
  mode?: 'full' | 'silent';
  /**
   * Configuration object for the nix manager
   */
  nix?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the nodenv manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.node-version$/"],"versioning":"node"}
   */
  nodenv?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the npm manager
   */
  npm?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * npm token used to authenticate with the default registry.
   */
  npmToken?: string;
  /**
   * String copy of `.npmrc` file. Use `\n` instead of line breaks.
   */
  npmrc?: string;
  /**
   * Whether to merge `config.npmrc` with repo `.npmrc` content if both are found.
   *
   * @default false
   */
  npmrcMerge?: boolean;
  /**
   * Configuration object for the nuget manager
   */
  nuget?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the nvm manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.nvmrc$/"],"versioning":"node","pinDigests":false}
   */
  nvm?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the ocb manager
   *
   * @default {"managerFilePatterns":[]}
   */
  ocb?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Require a Configuration PR first.
   */
  onboarding?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Change this value to override the default onboarding branch name.
   *
   * @default "renovate/configure"
   */
  onboardingBranch?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Change this value to override the default onboarding commit message.
   *
   * @default null
   */
  onboardingCommitMessage?: string | null;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Configuration to use for onboarding PRs.
   *
   * @default {"$schema":"https://docs.renovatebot.com/renovate-schema.json"}
   */
  onboardingConfig?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Change this value to override the default onboarding config file name.
   *
   * @default "renovate.json"
   */
  onboardingConfigFileName?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Onboard the repository even if no dependencies are found.
   *
   * @default "auto"
   */
  onboardingNoDeps?: 'auto' | 'enabled' | 'disabled';
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Change this value to override the default onboarding PR title.
   *
   * @default "Configure Renovate"
   */
  onboardingPrTitle?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set to enable rebase/retry markdown checkbox for onboarding PRs.
   *
   * @default false
   */
  onboardingRebaseCheckbox?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set to `true` to perform a check for disabled config prior to cloning.
   *
   * @default false
   */
  optimizeForDisabled?: boolean;
  /**
   * Configuration object for the osgi manager
   *
   * @default {"managerFilePatterns":["/(^|/)src/main/features/.+\\.json$/"]}
   */
  osgi?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Use vulnerability alerts from `osv.dev`.
   *
   * @default false
   */
  osvVulnerabilityAlerts?: boolean;
  /**
   * Rules for matching packages.
   */
  packageRules?: {
    description?: string[] | string;
    /**
     * A version range or regex pattern capturing allowed versions for dependencies.
     */
    allowedVersions?: string;
    /**
     * Set a custom URL for the changelog. Renovate will put this URL in the PR body text.
     */
    changelogUrl?: string;
    /**
     * Enable or disable corresponding functionality.
     *
     * @default true
     */
    enabled?: boolean;
    /**
     * List of strings containing exact matches (e.g. `["main"]`) and/or regex expressions (e.g. `["/^release/.* /"]`). Valid only within a `packageRules` object.
     */
    matchBaseBranches?: string[] | string;
    /**
     * List of categories to match (for example: `["python"]`). Valid only within a `packageRules` object.
     */
    matchCategories?: string[] | string;
    /**
     * Merge confidence levels to match against (`low`, `neutral`, `high`, `very high`). Valid only within `packageRules` object.
     */
    matchConfidence?: ('low' | 'neutral' | 'high' | 'very high')[] | 'low' | 'neutral' | 'high' | 'very high';
    /**
     * Matches the current age of the package derived from its release timestamp. Valid only within a `packageRules` object.
     */
    matchCurrentAge?: string;
    /**
     * A regex or glob pattern to match against the raw `currentValue` string of a dependency. Valid only within a `packageRules` object.
     */
    matchCurrentValue?: string;
    /**
     * A version, or range of versions, to match against the current version of a package. Valid only within a `packageRules` object.
     */
    matchCurrentVersion?: string;
    /**
     * List of datasources to match (e.g. `["orb"]`). Valid only within a `packageRules` object.
     */
    matchDatasources?: string[] | string;
    /**
     * Dep names to match. Valid only within a `packageRules` object.
     */
    matchDepNames?: string[] | string;
    /**
     * List of depTypes to match (e.g. [`peerDependencies`]). Valid only within `packageRules` object.
     */
    matchDepTypes?: string[] | string;
    /**
     * List of strings to do an exact match against package and lock files with full path. Only works inside a `packageRules` object.
     */
    matchFileNames?: string[];
    /**
     * A JSONata expression to match against the full config object. Valid only within a `packageRules` object.
     */
    matchJsonata?: string[];
    /**
     * List of package managers to match (e.g. `["pipenv"]`). Valid only within a `packageRules` object.
     */
    matchManagers?: string[] | string;
    /**
     * A regex or glob pattern to match against the raw `newValue` string of a dependency. Valid only within a `packageRules` object.
     */
    matchNewValue?: string;
    /**
     * Package names to match. Valid only within a `packageRules` object.
     */
    matchPackageNames?: string[] | string;
    /**
     * List of repositories to match (e.g. `["** /*-archived"]`). Valid only within a `packageRules` object.
     */
    matchRepositories?: string[] | string;
    /**
     * A list of exact match URLs (or URL patterns) to match sourceUrl against.
     */
    matchSourceUrls?: string[] | string;
    /**
     * Update types to match against (`major`, `minor`, `pin`, `pinDigest`, etc). Valid only within `packageRules` object.
     */
    matchUpdateTypes?:
      | (
          | 'major'
          | 'minor'
          | 'patch'
          | 'pin'
          | 'pinDigest'
          | 'digest'
          | 'lockFileMaintenance'
          | 'rollback'
          | 'bump'
          | 'replacement'
        )[]
      | 'major'
      | 'minor'
      | 'patch'
      | 'pin'
      | 'pinDigest'
      | 'digest'
      | 'lockFileMaintenance'
      | 'rollback'
      | 'bump'
      | 'replacement';
    /**
     * Override the datasource value.
     */
    overrideDatasource?: string;
    /**
     * Override the depName value.
     */
    overrideDepName?: string;
    /**
     * Override the packageName value.
     */
    overridePackageName?: string;
    /**
     * Set sorting priority for PR creation. PRs with higher priority are created first, negative priority last.
     *
     * @default 0
     */
    prPriority?: number;
    /**
     * The name of the new dependency that replaces the old deprecated dependency.
     */
    replacementName?: string;
    /**
     * Controls what the replacement package name.
     *
     * @default "{{{packageName}}}"
     */
    replacementNameTemplate?: string;
    /**
     * The version of the new dependency that replaces the old deprecated dependency.
     */
    replacementVersion?: string;
    /**
     * Template field for the version of the new dependency that replaces the old deprecated dependency.
     */
    replacementVersionTemplate?: string;
    /**
     * The source directory in which the package is present at its source.
     */
    sourceDirectory?: string;
    /**
     * The source URL of the package.
     */
    sourceUrl?: string;
    [k: string]: unknown | undefined;
  }[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Password for authentication.
   */
  password?: string;
  /**
   * Configuration to apply when an update type is `patch`.
   *
   * @default {}
   */
  patch?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the pep621 manager
   *
   * @default {"managerFilePatterns":["/(^|/)pyproject\\.toml$/"]}
   */
  pep621?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the pep723 manager
   *
   * @default {"managerFilePatterns":[]}
   */
  pep723?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If set to `true`: keep repository data between runs instead of deleting the data.
   *
   * @default false
   */
  persistRepoData?: boolean;
  /**
   * Configuration to apply when an update type is `pin`.
   */
  pin?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration to apply when pinning a digest (no change in tag/version).
   */
  pinDigest?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Whether to add digests to Dockerfile source images.
   *
   * @default false
   */
  pinDigests?: boolean;
  /**
   * Configuration object for the pip-compile manager
   */
  'pip-compile'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the pip_requirements manager
   *
   * @default {"managerFilePatterns":["/(^|/)[\\w-]*requirements([-.]\\w+)?\\.(txt|pip)$/"]}
   */
  pip_requirements?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the pip_setup manager
   *
   * @default {"managerFilePatterns":["/(^|/)setup\\.py$/"]}
   */
  pip_setup?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the pipenv manager
   *
   * @default {"managerFilePatterns":["/(^|/)Pipfile$/"]}
   */
  pipenv?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the pixi manager
   *
   * @default {"managerFilePatterns":["/(^|/)pyproject\\.toml$/","/(^|/)pixi\\.toml$/"]}
   */
  pixi?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Platform type of repository.
   *
   * @default "github"
   */
  platform?:
    | 'azure'
    | 'bitbucket'
    | 'bitbucket-server'
    | 'codecommit'
    | 'forgejo'
    | 'gerrit'
    | 'gitea'
    | 'github'
    | 'gitlab'
    | 'local';
  /**
   * Controls if platform-native auto-merge is used.
   *
   * @default true
   */
  platformAutomerge?: boolean;
  /**
   * Use platform API to perform commits instead of using Git directly.
   *
   * @default "auto"
   */
  platformCommit?: 'auto' | 'disabled' | 'enabled';
  /**
   * Configuration object for the poetry manager
   *
   * @default {"managerFilePatterns":["/(^|/)pyproject\\.toml$/"]}
   */
  poetry?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Enable post-update options to be run after package/artifact updating.
   *
   * @default []
   */
  postUpdateOptions?: (
    | 'bundlerConservative'
    | 'composerWithAll'
    | 'dotnetWorkloadRestore'
    | 'gomodMassage'
    | 'gomodTidy'
    | 'gomodTidy1.17'
    | 'gomodTidyE'
    | 'gomodUpdateImportPaths'
    | 'gomodSkipVendor'
    | 'gomodVendor'
    | 'helmUpdateSubChartArchives'
    | 'kustomizeInflateHelmCharts'
    | 'npmDedupe'
    | 'npmInstallTwice'
    | 'pnpmDedupe'
    | 'yarnDedupeFewer'
    | 'yarnDedupeHighest'
  )[];
  /**
   * Post-upgrade tasks that are executed before a commit is made by Renovate.
   *
   * @default {"commands":[],"fileFilters":[],"executionMode":"update"}
   */
  postUpgradeTasks?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * List of columns to use in PR bodies.
   *
   * @default ["Package","Type","Update","Change","Pending"]
   */
  prBodyColumns?: string[];
  /**
   * Table column definitions to use in PR tables.
   */
  prBodyDefinitions?: {
    [k: string]: unknown | undefined;
  };
  /**
   * List of extra notes or templates to include in the Pull Request body.
   *
   * @default []
   */
  prBodyNotes?: string[] | string;
  /**
   * Pull Request body template. Controls which sections are rendered in the body of the pull request.
   */
  prBodyTemplate?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set the maximum number of commits per Renovate run. By default there is no limit.
   *
   * @default 0
   */
  prCommitsPerRunLimit?: number;
  /**
   * Limit to a maximum of x concurrent branches/PRs. 0 means no limit.
   *
   * @default 10
   */
  prConcurrentLimit?: number;
  /**
   * When to create the PR for a branch.
   *
   * @default "immediate"
   */
  prCreation?: 'immediate' | 'not-pending' | 'status-success' | 'approval';
  /**
   * Text added here will be placed last in the PR body, with a divider separator before it.
   *
   * @default "This PR has been generated by [Renovate Bot](https://github.com/renovatebot/renovate)."
   */
  prFooter?: string;
  /**
   * Text added here will be placed first in the PR body.
   */
  prHeader?: string;
  /**
   * Rate limit PRs to maximum x created per hour. 0 means no limit.
   *
   * @default 2
   */
  prHourlyLimit?: number;
  /**
   * Timeout in hours for when `prCreation=not-pending`.
   *
   * @default 25
   */
  prNotPendingHours?: number;
  /**
   * Pull Request title template. Inherits from `commitMessage` if null.
   *
   * @default null
   */
  prTitle?: string | null;
  /**
   * Whether to bypass appending extra context to the Pull Request title.
   *
   * @default false
   */
  prTitleStrict?: boolean;
  /**
   * Configuration object for the pre-commit manager
   */
  'pre-commit'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Cache resolved presets in package cache.
   *
   * @default false
   */
  presetCachePersistence?: boolean;
  /**
   * If enabled, Renovate logs the fully resolved config for each repository, plus the fully resolved presets.
   *
   * @default false
   */
  printConfig?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Server-side private key.
   */
  privateKey?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Secondary or old private key to try.
   */
  privateKeyOld?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Path to the Server-side private key.
   */
  privateKeyPath?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Path to the Server-side old private key.
   */
  privateKeyPathOld?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Environment variables to be used in global config only.
   *
   * @default {}
   */
  processEnv?: MigratePresetsJSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Links which are used in PRs, issues and comments.
   */
  productLinks?: MigratePresetsJSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Set to `true` to enable branch pruning after automerging.
   *
   * @default true
   */
  pruneBranchAfterAutomerge?: boolean;
  /**
   * Set to `false` to disable pruning stale branches.
   *
   * @default true
   */
  pruneStaleBranches?: boolean;
  /**
   * Configuration object for the pub manager
   *
   * @default {"managerFilePatterns":["/(^|/)pubspec\\.ya?ml$/"]}
   */
  pub?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the puppet manager
   *
   * @default {"managerFilePatterns":["/(^|/)Puppetfile$/"]}
   */
  puppet?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the pyenv manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.python-version$/"],"versioning":"docker","pinDigests":false}
   */
  pyenv?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the quadlet manager
   *
   * @default {"managerFilePatterns":["/.+\\.container$/","/.+\\.image$/","/.+\\.volume$/"]}
   */
  quadlet?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Determines how to modify or update existing ranges.
   *
   * @default "auto"
   */
  rangeStrategy?: 'auto' | 'pin' | 'bump' | 'replace' | 'widen' | 'update-lockfile' | 'in-range-only';
  /**
   * Label to request a rebase from Renovate bot.
   *
   * @default "rebase"
   */
  rebaseLabel?: string;
  /**
   * Controls when Renovate rebases an existing branch.
   *
   * @default "auto"
   */
  rebaseWhen?: 'auto' | 'never' | 'conflicted' | 'behind-base-branch' | 'automerging';
  /**
   * Recreate PRs even if same ones were closed previously.
   *
   * @default "auto"
   */
  recreateWhen?: 'auto' | 'always' | 'never';
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Key prefix for redis cache entries.
   */
  redisPrefix?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If set, this Redis URL will be used for caching instead of the file system.
   */
  redisUrl?: string;
  /**
   * Configuration object for the regex manager
   *
   * @default {"pinDigests":false}
   */
  regex?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Aliases for registries.
   *
   * @default {}
   */
  registryAliases?: MigratePresetsJSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * List of URLs to try for dependency lookup. Package manager specific.
   *
   * @default null
   */
  registryUrls?: string[] | null;
  /**
   * Configuration object for the renovate-config-presets manager
   */
  'renovate-config-presets'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration to apply when replacing a dependency.
   */
  replacement?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Select whether to perform a direct replacement or alias replacement.
   *
   * @default "replace"
   */
  replacementApproach?: 'replace' | 'alias';
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Path to where the file should be written. In case of `s3` this has to be a full S3 URI.
   *
   * @default null
   */
  reportPath?: string | null;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set how, or if, reports should be generated.
   *
   * @default null
   */
  reportType?: 'logging' | 'file' | 's3' | null;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * List of Repositories.
   */
  repositories?: string[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * This option decides if Renovate uses a JSON cache to speed up extractions.
   *
   * @default "disabled"
   */
  repositoryCache?: 'disabled' | 'enabled' | 'reset';
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set the type of renovate repository cache if `repositoryCache` is enabled.
   *
   * @default "local"
   */
  repositoryCacheType?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Controls Renovate's behavior regarding repository config files such as `renovate.json`.
   *
   * @default "required"
   */
  requireConfig?: 'required' | 'optional' | 'ignored';
  /**
   * Ignore versions newer than npm "latest" version.
   *
   * @default true
   */
  respectLatest?: boolean;
  /**
   * Requested reviewers for Pull Requests (either username or email address depending on the platform).
   */
  reviewers?: string[];
  /**
   * Determine reviewers based on configured code owners and changes in PR.
   *
   * @default false
   */
  reviewersFromCodeOwners?: boolean;
  /**
   * Take a random sample of given size from `reviewers`.
   *
   * @default null
   */
  reviewersSampleSize?: number | null;
  /**
   * Configuration to apply when rolling back a version.
   */
  rollback?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Create PRs to roll back versions if the current version is not found in the registry.
   *
   * @default false
   */
  rollbackPrs?: boolean;
  /**
   * Configuration object for the ruby-version manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.ruby-version$/"],"versioning":"ruby"}
   */
  'ruby-version'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the runtime-version manager
   *
   * @default {"managerFilePatterns":["/(^|/)runtime.txt$/"],"pinDigests":false}
   */
  'runtime-version'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If set, Renovate will use this string as the `endpoint` when creating the AWS S3 client instance.
   */
  s3Endpoint?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If set, Renovate will enable `forcePathStyle` when creating the AWS S3 client instance.
   *
   * @default false
   */
  s3PathStyle?: boolean;
  /**
   * Configuration object for the sbt manager
   */
  sbt?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the scalafmt manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.scalafmt.conf$/"]}
   */
  scalafmt?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Limit branch creation to these times of day or week.
   *
   * @default ["at any time"]
   */
  schedule?: string[] | string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Object which holds secret name/value pairs.
   *
   * @default {}
   */
  secrets?: MigratePresetsJSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Commit scope to use if Semantic Commits are enabled.
   *
   * @default "deps"
   */
  semanticCommitScope?: string;
  /**
   * Commit type to use if Semantic Commits is enabled.
   *
   * @default "chore"
   */
  semanticCommitType?: string;
  /**
   * Enable Semantic Commit prefixes for commits and PR titles.
   *
   * @default "auto"
   */
  semanticCommits?: 'auto' | 'enabled' | 'disabled';
  /**
   * If set to `false`, Renovate will upgrade dependencies to their latest release only. Renovate will not separate major or minor branches.
   *
   * @default true
   */
  separateMajorMinor?: boolean;
  /**
   * If set to `true`, Renovate will separate `minor` and `patch` updates into separate branches.
   *
   * @default false
   */
  separateMinorPatch?: boolean;
  /**
   * If set to `true`, PRs will be raised separately for each available `major` upgrade version.
   *
   * @default false
   */
  separateMultipleMajor?: boolean;
  /**
   * If set to `true`, Renovate creates separate PRs for each `minor` stream.
   *
   * @default false
   */
  separateMultipleMinor?: boolean;
  /**
   * Configuration object for the setup-cfg manager
   *
   * @default {"managerFilePatterns":["/(^|/)setup\\.cfg$/"],"versioning":"pep440"}
   */
  'setup-cfg'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Skip Renovate's automatic artifact updating.
   *
   * @default false
   */
  skipArtifactsUpdate?: boolean;
  /**
   * Skip installing modules/dependencies if lock file updating is possible without a full install.
   *
   * @default null
   */
  skipInstalls?: boolean | null;
  /**
   * Custom strings to use as status check names.
   */
  statusCheckNames?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Label to make Renovate stop updating a PR.
   *
   * @default "stop-updating"
   */
  stopUpdatingLabel?: string;
  /**
   * Options to suppress various types of warnings and other notifications.
   *
   * @default []
   */
  suppressNotifications?: (
    | 'artifactErrors'
    | 'branchAutomergeFailure'
    | 'configErrorIssue'
    | 'dependencyLookupWarnings'
    | 'lockFileErrors'
    | 'missingCredentialsError'
    | 'onboardingClose'
    | 'prEditedNotification'
    | 'prIgnoreNotification'
  )[];
  /**
   * Configuration object for the sveltos manager
   *
   * @default {"managerFilePatterns":[]}
   */
  sveltos?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the swift manager
   *
   * @default {"managerFilePatterns":["/(^|/)Package\\.swift/"],"versioning":"swift","pinDigests":false}
   */
  swift?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the tekton manager
   *
   * @default {"managerFilePatterns":[]}
   */
  tekton?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the terraform manager
   */
  terraform?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the terraform-version manager
   */
  'terraform-version'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the terragrunt manager
   */
  terragrunt?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the terragrunt-version manager
   */
  'terragrunt-version'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the tflint-plugin manager
   */
  'tflint-plugin'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Must conform to [IANA Time Zone](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) format.
   */
  timezone?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Repository Auth Token.
   */
  token?: string;
  /**
   * Configuration object for the travis manager
   *
   * @default {"managerFilePatterns":["/^\\.travis\\.ya?ml$/"],"major":{"enabled":false},"versioning":"node"}
   */
  travis?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the typst manager
   *
   * @default {"managerFilePatterns":["/\\.typ$/"]}
   */
  typst?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Enable or disable Unicode emoji.
   *
   * @default true
   */
  unicodeEmoji?: boolean;
  /**
   * Configuration object for the unity3d manager
   *
   * @default {"managerFilePatterns":["**\/ProjectSettings/ProjectVersion.txt"]}
   */
  unity3d?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Whether to update internal dep versions in a monorepo. Works on Yarn Workspaces.
   *
   * @default false
   */
  updateInternalDeps?: boolean;
  /**
   * Whether to update branches when not scheduled. Renovate will not create branches outside of the schedule.
   *
   * @default true
   */
  updateNotScheduled?: boolean;
  /**
   * Whether to update pinned (single version) dependencies or not.
   *
   * @default true
   */
  updatePinnedDependencies?: boolean;
  /**
   * Whether to read configuration from base branches instead of only the default branch.
   *
   * @default "none"
   */
  useBaseBranchConfig?: 'merge' | 'none';
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If `false`, Renovate does not try to access cloud metadata services.
   *
   * @default true
   */
  useCloudMetadataServices?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If set to any string, Renovate will use this as the `user-agent` it sends with HTTP requests.
   *
   * @default null
   */
  userAgent?: string | null;
  /**
   * User-facing strings for the Renovate comment when a PR is closed.
   */
  userStrings?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Username for authentication.
   */
  username?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Object which holds variable name/value pairs.
   *
   * @default {}
   */
  variables?: MigratePresetsJSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Configuration object for the velaci manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.vela\\.ya?ml$/"]}
   */
  velaci?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the vendir manager
   *
   * @default {"commitMessageTopic":"vendir {{depName}}","managerFilePatterns":["/(^|/)vendir\\.yml$/"]}
   */
  vendir?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * A regex (`re2`) with named capture groups to show how version and compatibility are split from a raw version string.
   */
  versionCompatibility?: string;
  /**
   * Versioning to use for filtering and comparisons.
   */
  versioning?:
    | 'aws-eks-addon'
    | 'aws-machine-image'
    | 'azure-rest-api'
    | 'bazel-module'
    | 'cargo'
    | 'composer'
    | 'conan'
    | 'conda'
    | 'deb'
    | 'debian'
    | 'devbox'
    | 'docker'
    | 'git'
    | 'glasskube'
    | 'go-mod-directive'
    | 'gradle'
    | 'hashicorp'
    | 'helm'
    | 'hermit'
    | 'hex'
    | 'ivy'
    | 'kubernetes-api'
    | 'lambda-node'
    | 'loose'
    | 'maven'
    | 'nixpkgs'
    | 'node'
    | 'npm'
    | 'nuget'
    | 'pep440'
    | 'perl'
    | 'poetry'
    | 'pvp'
    | 'python'
    | 'redhat'
    | 'regex'
    | 'rez'
    | 'rpm'
    | 'ruby'
    | 'same-major'
    | 'semver'
    | 'semver-coerced'
    | 'semver-partial'
    | 'swift'
    | 'ubuntu'
    | 'unity3d'
    | 'unity3d-packages'
    | (string & {});
  /**
   * Config to apply when a PR is needed due to a vulnerability in the existing package version.
   */
  vulnerabilityAlerts?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the woodpecker manager
   *
   * @default {"managerFilePatterns":["/^\\.woodpecker(?:/[^/]+)?\\.ya?ml$/"]}
   */
  woodpecker?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Writes discovered repositories to a JSON file and then exit.
   */
  writeDiscoveredRepos?: string;
  [k: string]: unknown | undefined;
}
export interface MigratePresetsJSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom {
  /**
   * Flags packages that have not been updated within this period as abandoned.
   *
   * @default null
   */
  abandonmentThreshold?: string | null;
  /**
   * Labels to add to Pull Request.
   */
  addLabels?: string[];
  /**
   * Additional string value to be appended to `branchPrefix`.
   *
   * @default ""
   */
  additionalBranchPrefix?: string;
  /**
   * Additional reviewers for Pull Requests (in contrast to `reviewers`, this option adds to the existing reviewer list, rather than replacing it).
   */
  additionalReviewers?: string[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set this to `true` to allow custom crate registries.
   *
   * @default false
   */
  allowCustomCrateRegistries?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set this to `true` if repositories are allowed to run install plugins.
   *
   * @default false
   */
  allowPlugins?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set this to `true` if repositories are allowed to run install scripts.
   *
   * @default false
   */
  allowScripts?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * A list of regular expressions that decide which commands are allowed in post-upgrade tasks.
   *
   * @default []
   */
  allowedCommands?: string[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * List of allowed patterns for environment variable names in repository env config.
   *
   * @default []
   */
  allowedEnv?: string[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * List of allowed patterns for header names in repository hostRules config.
   *
   * @default ["X-*"]
   */
  allowedHeaders?: string[];
  /**
   * Configuration object for the ansible manager
   *
   * @default {"managerFilePatterns":["/(^|/)tasks/[^/]+\\.ya?ml$/"]}
   */
  ansible?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the ansible-galaxy manager
   *
   * @default {"managerFilePatterns":["/(^|/)(galaxy|requirements)(\\.ansible)?\\.ya?ml$/"]}
   */
  'ansible-galaxy'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the argocd manager
   *
   * @default {"managerFilePatterns":[]}
   */
  argocd?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the asdf manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.tool-versions$/"]}
   */
  asdf?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Assign reviewers and assignees even if the PR is to be automerged.
   *
   * @default false
   */
  assignAutomerge?: boolean;
  /**
   * Assignees for Pull Request (either username or email address depending on the platform).
   */
  assignees?: string[];
  /**
   * Determine assignees based on configured code owners and changes in PR.
   *
   * @default false
   */
  assigneesFromCodeOwners?: boolean;
  /**
   * Take a random sample of given size from `assignees`.
   *
   * @default null
   */
  assigneesSampleSize?: number | null;
  /**
   * Set to `true` to automatically approve PRs.
   *
   * @default false
   */
  autoApprove?: boolean;
  /**
   * Control whether replacement regular expressions are global matches or only the first match.
   *
   * @default true
   */
  autoReplaceGlobalMatch?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Autodiscover all repositories.
   *
   * @default false
   */
  autodiscover?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Filter the list of autodiscovered repositories.
   *
   * @default null
   */
  autodiscoverFilter?: string[] & unknown[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Filter the list of autodiscovered repositories by namespaces.
   *
   * @default null
   */
  autodiscoverNamespaces?: string[] | null;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Filter the list of autodiscovered repositories by project names.
   *
   * @default null
   */
  autodiscoverProjects?: string[] | null;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * The order method for autodiscover server side repository search.
   *
   * @default null
   */
  autodiscoverRepoOrder?: 'asc' | 'desc' | null;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * The sort method for autodiscover server side repository search.
   *
   * @default null
   */
  autodiscoverRepoSort?: 'alpha' | 'created' | 'updated' | 'size' | 'id' | null;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Filter the list of autodiscovered repositories by topics.
   *
   * @default null
   */
  autodiscoverTopics?: string[] | null;
  /**
   * Whether to automerge branches/PRs automatically, without human intervention.
   *
   * @default false
   */
  automerge?: boolean;
  /**
   * PR comment to add to trigger automerge. Only used if `automergeType=pr-comment`.
   *
   * @default "automergeComment"
   */
  automergeComment?: string;
  /**
   * Limit automerge to these times of day or week.
   *
   * @default ["at any time"]
   */
  automergeSchedule?: string[] | string;
  /**
   * The merge strategy to use when automerging PRs. Used only if `automergeType=pr`.
   *
   * @default "auto"
   */
  automergeStrategy?: 'auto' | 'fast-forward' | 'merge-commit' | 'rebase' | 'rebase-merge' | 'squash';
  /**
   * How to automerge, if enabled.
   *
   * @default "pr"
   */
  automergeType?: 'branch' | 'pr' | 'pr-comment';
  /**
   * Configuration object for the azure-pipelines manager
   */
  'azure-pipelines'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * The id of an existing work item on Azure Boards to link to each PR.
   *
   * @default 0
   */
  azureWorkItemId?: number;
  /**
   * List of one or more custom base branches defined as exact strings and/or via regex expressions.
   */
  baseBranchPatterns?: string[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * The base directory for Renovate to store local files, including repository files and cache. If left empty, Renovate will create its own temporary directory to use.
   */
  baseDir?: string;
  /**
   * Configuration object for the batect manager
   *
   * @default {"managerFilePatterns":["/(^|/)batect(-bundle)?\\.ya?ml$/"]}
   */
  batect?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the batect-wrapper manager
   *
   * @default {"managerFilePatterns":["/(^|/)batect$/"],"versioning":"semver"}
   */
  'batect-wrapper'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the bazel manager
   */
  bazel?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the bazel-module manager
   *
   * @default {"managerFilePatterns":["/(^|/|\\.)MODULE\\.bazel$/"]}
   */
  'bazel-module'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the bazelisk manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.bazelversion$/"],"pinDigests":false,"versioning":"semver"}
   */
  bazelisk?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * The PR tasks will be automatically completed after the PR is raised.
   *
   * @default false
   */
  bbAutoResolvePrTasks?: boolean;
  /**
   * Use the default reviewers (Bitbucket only).
   *
   * @default true
   */
  bbUseDefaultReviewers?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Use the repository's [development branch](https://support.atlassian.com/bitbucket-cloud/docs/branch-a-repository/#The-branching-model) as the repository's default branch.
   *
   * @default false
   */
  bbUseDevelopmentBranch?: boolean;
  /**
   * Configuration object for the bicep manager
   *
   * @default {"managerFilePatterns":["/\\.bicep$/"]}
   */
  bicep?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Controls how third-party tools like npm or Gradle are called: directly, via Docker sidecar containers, or via dynamic install.
   *
   * @default "install"
   */
  binarySource?: 'global' | 'docker' | 'install' | 'hermit';
  /**
   * Configuration object for the bitbucket-pipelines manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.?bitbucket-pipelines\\.ya?ml$/"]}
   */
  'bitbucket-pipelines'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the bitrise manager
   *
   * @default {"managerFilePatterns":["/(^|/)bitrise\\.ya?ml$/"]}
   */
  bitrise?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Limit to a maximum of x concurrent branches. 0 means no limit, `null` (default) inherits value from `prConcurrentLimit`.
   *
   * @default null
   */
  branchConcurrentLimit?: number | null;
  /**
   * Branch name template.
   *
   * @default "{{{branchPrefix}}}{{{additionalBranchPrefix}}}{{{branchTopic}}}"
   */
  branchName?: string;
  /**
   * Whether to be strict about the use of special characters within the branch name.
   *
   * @default false
   */
  branchNameStrict?: boolean;
  /**
   * Prefix to use for all branch names.
   *
   * @default "renovate/"
   */
  branchPrefix?: string;
  /**
   * Old branchPrefix value to check for existing PRs.
   *
   * @default "renovate/"
   */
  branchPrefixOld?: string;
  /**
   * Branch topic.
   */
  branchTopic?: string;
  /**
   * Configuration object for the buildkite manager
   */
  buildkite?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the buildpacks manager
   */
  buildpacks?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Bump the version in the package file being updated.
   */
  bumpVersion?: 'major' | 'minor' | 'patch' | 'prerelease';
  /**
   * A list of bumpVersion config options to bump generic version numbers.
   *
   * @default []
   */
  bumpVersions?: {
    description?: string[] | string;
    /**
     * The semver level to use when bumping versions. This is used by the `bumpVersions` feature.
     */
    bumpType?: string;
    /**
     * A list of patterns to match files that contain the version string.
     */
    filePatterns?: string[];
    /**
     * Queries to use. Valid only within `bumpVersions` or `customManagers` object.
     */
    matchStrings?: string[];
    /**
     * A name for the bumpVersion config. This is used for logging and debugging.
     */
    name?: string;
    [k: string]: unknown | undefined;
  }[];
  /**
   * Configuration object for the bun manager
   */
  bun?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the bun-version manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.bun-version$/"],"versioning":"npm"}
   */
  'bun-version'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the bundler manager
   *
   * @default {"managerFilePatterns":["/(^|/)Gemfile$/"],"versioning":"ruby"}
   */
  bundler?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * The directory where Renovate stores its cache. If left empty, Renovate creates a subdirectory within the `baseDir`.
   */
  cacheDir?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Maximum duration in minutes to keep datasource cache entries.
   *
   * @default 10080
   */
  cacheHardTtlMinutes?: number;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Cache private packages in the datasource cache. This is useful for self-hosted setups
   *
   * @default false
   */
  cachePrivatePackages?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * An object that contains cache namespace TTL override values.
   *
   * @default {}
   */
  cacheTtlOverride?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Configuration object for the cake manager
   *
   * @default {"managerFilePatterns":["/\\.cake$/"]}
   */
  cake?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the cargo manager
   *
   * @default {"commitMessageTopic":"Rust crate {{depName}}","managerFilePatterns":["/(^|/)Cargo\\.toml$/"]}
   */
  cargo?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the cdnurl manager
   *
   * @default {"managerFilePatterns":[],"versioning":"semver"}
   */
  cdnurl?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * A list of branch names to mark for creation or rebasing as if it was selected in the Dependency Dashboard issue.
   *
   * @default []
   */
  checkedBranches?: string[];
  /**
   * Configuration object for the circleci manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.circleci/.+\\.ya?ml$/"]}
   */
  circleci?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Set to `true` to initialize submodules during repository clone.
   *
   * @default false
   */
  cloneSubmodules?: boolean;
  /**
   * List of submodules names or patterns to clone when cloneSubmodules=true.
   *
   * @default ["*"]
   */
  cloneSubmodulesFilter?: string[];
  /**
   * Configuration object for the cloudbuild manager
   *
   * @default {"managerFilePatterns":["/(^|/)cloudbuild\\.ya?ml/"]}
   */
  cloudbuild?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the cocoapods manager
   *
   * @default {"managerFilePatterns":["/(^|/)Podfile$/"],"versioning":"ruby"}
   */
  cocoapods?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Commit message body template. Will be appended to commit message, separated by two line returns.
   */
  commitBody?: string;
  /**
   * If enabled, append a table in the commit message body describing all updates in the commit.
   *
   * @default false
   */
  commitBodyTable?: boolean;
  /**
   * Message to use for commit messages and pull request titles.
   */
  commitMessage?: string;
  /**
   * Action verb to use in commit messages and PR titles.
   *
   * @default "Update"
   */
  commitMessageAction?: string;
  /**
   * Extra description used after the commit message topic - typically the version.
   */
  commitMessageExtra?: string;
  /**
   * Lowercase PR- and commit titles.
   *
   * @default "auto"
   */
  commitMessageLowerCase?: 'auto' | 'never';
  /**
   * Prefix to add to start of commit messages and PR titles. Uses a semantic prefix if `semanticCommits` is enabled.
   */
  commitMessagePrefix?: string;
  /**
   * Suffix to add to end of commit messages and PR titles.
   */
  commitMessageSuffix?: string;
  /**
   * The upgrade topic/noun used in commit messages and PR titles.
   *
   * @default "dependency {{depName}}"
   */
  commitMessageTopic?: string;
  /**
   * Configuration object for the composer manager
   *
   * @default {"managerFilePatterns":["/(^|/)([\\w-]*)composer\\.json$/"],"versioning":"composer"}
   */
  composer?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configure use of `--ignore-platform-reqs` or `--ignore-platform-req` for the Composer package manager.
   *
   * @default []
   */
  composerIgnorePlatformReqs?: string[];
  /**
   * Configuration object for the conan manager
   *
   * @default {"managerFilePatterns":["/(^|/)conanfile\\.(txt|py)$/"],"datasource":"conan","versioning":"conan"}
   */
  conan?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * If enabled, issues created by Renovate are set as confidential.
   *
   * @default false
   */
  confidential?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * List of filenames where repository config will be stored.
   *
   * @default null
   */
  configFileNames?: string[] | null;
  /**
   * Enable this to get config migration PRs when needed.
   *
   * @default false
   */
  configMigration?: boolean;
  /**
   * Set this to `true` to make Renovate reuse/reopen an existing closed Config Warning issue, instead of opening a new one each time.
   *
   * @default false
   */
  configWarningReuseIssue?: boolean;
  /**
   * Configuration object to define language or manager version constraints.
   *
   * @default {}
   */
  constraints?: {
    [k: string]: string | undefined;
  };
  /**
   * Perform release filtering based on language constraints.
   *
   * @default "none"
   */
  constraintsFiltering?: 'none' | 'strict';
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * The directory where Renovate stores its containerbase cache. If left empty, Renovate creates a subdirectory within the `cacheDir`.
   */
  containerbaseDir?: string;
  /**
   * Configuration object for the copier manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.copier-answers(\\..+)?\\.ya?ml/"],"versioning":"pep440"}
   */
  copier?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the cpanfile manager
   *
   * @default {"managerFilePatterns":["/(^|/)cpanfile$/"]}
   */
  cpanfile?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the crossplane manager
   *
   * @default {"managerFilePatterns":[]}
   */
  crossplane?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the crow manager
   *
   * @default {"managerFilePatterns":["/^\\.crow(?:/[^/]+)?\\.ya?ml$/"]}
   */
  crow?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Defines custom datasources for usage by managers.
   *
   * @default {}
   */
  customDatasources?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Custom environment variables for child processes and sidecar Docker containers.
   *
   * @default {}
   */
  customEnvVariables?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Custom managers using regex matching.
   *
   * @default []
   */
  customManagers?: ({
    description?: string[] | string;
    /**
     * Optional `extractVersion` for extracted dependencies. Valid only within a `customManagers` object.
     */
    autoReplaceStringTemplate?: string;
    /**
     * Optional `currentValue` for extracted dependencies. Valid only within a `customManagers` object.
     */
    currentValueTemplate?: string;
    /**
     * Custom manager to use. Valid only within a `customManagers` object.
     */
    customType?: 'jsonata' | 'regex';
    /**
     * Optional datasource for extracted dependencies. Valid only within a `customManagers` object.
     */
    datasourceTemplate?: string;
    /**
     * Optional depName for extracted dependencies. Valid only within a `customManagers` object.
     */
    depNameTemplate?: string;
    /**
     * Optional `depType` for extracted dependencies. Valid only within a `customManagers` object.
     */
    depTypeTemplate?: string;
    /**
     * Optional `extractVersion` for extracted dependencies. Valid only within a `customManagers` object.
     */
    extractVersionTemplate?: string;
    /**
     * It specifies the syntax of the package file being managed by the custom JSONata manager.
     */
    fileFormat?: 'json' | 'toml' | 'yaml';
    /**
     * RegEx (`re2`) and glob patterns for matching manager files.
     */
    managerFilePatterns?: string[] | string;
    /**
     * Queries to use. Valid only within `bumpVersions` or `customManagers` object.
     */
    matchStrings?: string[];
    /**
     * Strategy how to interpret matchStrings.
     *
     * @default "any"
     */
    matchStringsStrategy?: 'any' | 'recursive' | 'combination';
    /**
     * Optional packageName for extracted dependencies, else defaults to `depName` value. Valid only within a `customManagers` object.
     */
    packageNameTemplate?: string;
    /**
     * Optional registry URL for extracted dependencies. Valid only within a `customManagers` object.
     */
    registryUrlTemplate?: string;
    /**
     * Optional versioning for extracted dependencies. Valid only within a `customManagers` object.
     */
    versioningTemplate?: string;
    [k: string]: unknown | undefined;
  } & (
    | {
        customType: 'jsonata';
        /**
         * It specifies the syntax of the package file being managed by the custom JSONata manager.
         */
        fileFormat: 'json' | 'toml' | 'yaml';
      }
    | {
        customType?: 'regex';
      }
  ))[];
  /**
   * Customize sections in the Dependency Dashboard issue.
   *
   * @default {}
   */
  customizeDashboard?: {
    [k: string]: string | undefined;
  };
  /**
   * List of registry URLs to use as the default for a datasource.
   *
   * @default null
   */
  defaultRegistryUrls?: string[] | null;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If set to `true`, Renovate tries to delete the additional self-hosted config file after reading it.
   *
   * @default false
   */
  deleteAdditionalConfigFile?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If set to `true`, Renovate tries to delete the self-hosted config file after reading it.
   *
   * @default false
   */
  deleteConfigFile?: boolean;
  /**
   * Whether to create a "Dependency Dashboard" issue in the repository.
   *
   * @default false
   */
  dependencyDashboard?: boolean;
  /**
   * Controls if updates need manual approval from the Dependency Dashboard issue before PRs are created.
   *
   * @default false
   */
  dependencyDashboardApproval?: boolean;
  /**
   * Set to `true` to let Renovate close the Dependency Dashboard issue if there are no more updates.
   *
   * @default false
   */
  dependencyDashboardAutoclose?: boolean;
  /**
   * The category to group branches on the Dependency Dashboard issue.
   *
   * @default null
   */
  dependencyDashboardCategory?: string | null;
  /**
   * Any text added here will be placed last in the Dependency Dashboard issue body, with a divider separator before it.
   */
  dependencyDashboardFooter?: string;
  /**
   * Any text added here will be placed first in the Dependency Dashboard issue body.
   */
  dependencyDashboardHeader?: string;
  /**
   * These labels will always be applied on the Dependency Dashboard issue, even when they have been removed manually.
   *
   * @default null
   */
  dependencyDashboardLabels?: string[] | null;
  /**
   * Control if the Dependency Dashboard issue lists CVEs supplied by [osv.dev](https://osv.dev).
   *
   * @default "none"
   */
  dependencyDashboardOSVVulnerabilitySummary?: 'none' | 'all' | 'unresolved';
  /**
   * Controls whether abandoned packages are reported in the dependency dashboard.
   *
   * @default true
   */
  dependencyDashboardReportAbandonment?: boolean;
  /**
   * Title for the Dependency Dashboard issue.
   *
   * @default "Dependency Dashboard"
   */
  dependencyDashboardTitle?: string;
  /**
   * Configuration object for the deps-edn manager
   *
   * @default {"managerFilePatterns":["/(^|/)(?:deps|bb)\\.edn$/"],"versioning":"maven"}
   */
  'deps-edn'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Plain text description for a config or preset.
   */
  description?: string[] | string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If `true`, Renovate tries to detect global manager configuration from the file system.
   *
   * @default false
   */
  detectGlobalManagerConfig?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If `true`, Renovate tries to detect host rules from environment variables.
   *
   * @default false
   */
  detectHostRulesFromEnv?: boolean;
  /**
   * Configuration object for the devbox manager
   *
   * @default {"managerFilePatterns":["/(^|/)devbox\\.json$/"]}
   */
  devbox?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the devcontainer manager
   *
   * @default {"managerFilePatterns":["/^.devcontainer/devcontainer.json$/","/^.devcontainer.json$/"]}
   */
  devcontainer?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration to apply when updating a digest (no change in tag/version).
   */
  digest?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the docker-compose manager
   *
   * @default {"managerFilePatterns":["/(^|/)(?:docker-)?compose[^/]*\\.ya?ml$/"]}
   */
  'docker-compose'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Change this value to add a prefix to the Renovate Docker sidecar container names and labels.
   *
   * @default "renovate_"
   */
  dockerChildPrefix?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Pass CLI flags to `docker run` command when `binarySource=docker`.
   */
  dockerCliOptions?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * By default, Renovate fetches up to 20 pages of Docker tags from registries. But you can set your own limit with this config option.
   *
   * @default 20
   */
  dockerMaxPages?: number;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Change this value to override the default Renovate sidecar image.
   *
   * @default "ghcr.io/containerbase/sidecar:13.24.0"
   */
  dockerSidecarImage?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set the `UID` and `GID` for Docker-based binaries if you use `binarySource=docker`.
   */
  dockerUser?: string;
  /**
   * Configuration object for the dockerfile manager
   */
  dockerfile?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * If set to `true` then Renovate creates draft PRs, instead of normal status PRs.
   *
   * @default false
   */
  draftPR?: boolean;
  /**
   * Configuration object for the droneci manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.drone\\.yml$/"]}
   */
  droneci?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If enabled, perform a dry run by logging messages instead of creating/updating/deleting branches and PRs.
   *
   * @default null
   */
  dryRun?: 'extract' | 'lookup' | 'full' | null;
  /**
   * Enable or disable corresponding functionality.
   *
   * @default true
   */
  enabled?: boolean;
  /**
   * A list of package managers to enable. Only managers on the list are enabled.
   */
  enabledManagers?: string[];
  /**
   * @default null
   */
  encrypted?: EncryptedJSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Warning text to use if encrypted config is found.
   */
  encryptedWarning?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Custom endpoint to use.
   *
   * @default null
   */
  endpoint?: string | null;
  /**
   * Environment variables that Renovate uses when executing package manager commands.
   *
   * @default {}
   */
  env?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * A file matching any of these glob patterns will not be committed, even if the file has been updated.
   *
   * @default []
   */
  excludeCommitPaths?: string[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Default execution timeout in minutes for child processes Renovate creates.
   *
   * @default 15
   */
  executionTimeout?: number;
  /**
   * Expand the configured code owner groups into a full list of group members.
   *
   * @default false
   */
  expandCodeOwnersGroups?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set this to `true` to allow passing of all environment variables to package managers.
   *
   * @default false
   */
  exposeAllEnv?: boolean;
  /**
   * Configuration presets to use or extend.
   */
  extends?: string[] | string;
  /**
   * A regex (`re2`) to extract a version from a datasource's raw version string.
   */
  extractVersion?: string;
  /**
   * Controls if and when changelogs/release notes are fetched.
   *
   * @default "pr"
   */
  fetchChangeLogs?: 'off' | 'branch' | 'pr';
  /**
   * Filter reviewers and assignees based on their availability.
   *
   * @default false
   */
  filterUnavailableUsers?: boolean;
  /**
   * Configuration object for the fleet manager
   *
   * @default {"managerFilePatterns":["/(^|/)fleet\\.ya?ml/"]}
   */
  fleet?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the flux manager
   *
   * @default {"managerFilePatterns":["/(?:^|/)gotk-components\\.ya?ml$/"]}
   */
  flux?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * If defined, packages will follow this release tag exactly.
   */
  followTag?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Any configuration set in this object will force override existing settings.
   */
  force?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Decides if CLI configuration options are moved to the `force` config section.
   *
   * @default true
   */
  forceCli?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Whether to create forks as needed at runtime when running in "fork mode".
   *
   * @default true
   */
  forkCreation?: boolean;
  /**
   * Disallow maintainers to push to Renovate pull requests when running in fork mode.
   *
   * @default false
   */
  forkModeDisallowMaintainerEdits?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * The preferred organization to create or find forked repositories, when in fork mode.
   */
  forkOrg?: string;
  /**
   * Whether to process forked repositories. By default, all forked repositories are skipped when in `autodiscover` mode.
   *
   * @default "auto"
   */
  forkProcessing?: 'auto' | 'enabled' | 'disabled';
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set a personal access token here to enable "fork mode".
   */
  forkToken?: string;
  /**
   * Configuration object for the fvm manager
   */
  fvm?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the git-submodules manager
   *
   * @default {"enabled":false,"versioning":"git","managerFilePatterns":["/(^|/)\\.gitmodules$/"]}
   */
  'git-submodules'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Author to use for Git commits. Must conform to [RFC5322](https://datatracker.ietf.org/doc/html/rfc5322).
   */
  gitAuthor?: string;
  /**
   * Git authors which are ignored by Renovate. Must conform to [RFC5322](https://datatracker.ietf.org/doc/html/rfc5322).
   */
  gitIgnoredAuthors?: string[];
  /**
   * Ignore approval rules for MRs created by Renovate, which is useful for automerge.
   *
   * @default false
   */
  gitLabIgnoreApprovals?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Which Git commands will be run with the `--no-verify` option.
   *
   * @default ["commit","push"]
   */
  gitNoVerify?: ('commit' | 'push')[] | 'commit' | 'push';
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * PGP key to use for signing Git commits.
   */
  gitPrivateKey?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Passphrase for the `gitPrivateKey`
   */
  gitPrivateKeyPassphrase?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Configure the timeout with a number of milliseconds to wait for a Git task.
   *
   * @default 0
   */
  gitTimeout?: number;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Overrides the default resolution for Git remote, e.g. to switch GitLab from HTTPS to SSH-based.
   *
   * @default "default"
   */
  gitUrl?: 'default' | 'ssh' | 'endpoint';
  /**
   * Configuration object for the github-actions manager
   */
  'github-actions'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Display warnings about GitHub token not being set.
   *
   * @default true
   */
  githubTokenWarn?: boolean;
  /**
   * Configuration object for the gitlabci manager
   *
   * @default {"managerFilePatterns":["/\\.gitlab-ci\\.ya?ml$/"]}
   */
  gitlabci?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the gitlabci-include manager
   *
   * @default {"managerFilePatterns":["/\\.gitlab-ci\\.ya?ml$/"]}
   */
  'gitlabci-include'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the glasskube manager
   *
   * @default {"managerFilePatterns":[]}
   */
  glasskube?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the gleam manager
   *
   * @default {"managerFilePatterns":["/(^|/)gleam.toml$/"],"versioning":"hex"}
   */
  gleam?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Configuration presets to use or extend for a self-hosted config.
   */
  globalExtends?: string[];
  /**
   * Directory pattern to run `go get` on.
   *
   * @default ["./..."]
   */
  goGetDirs?: string[];
  /**
   * Configuration object for the gomod manager
   *
   * @default {"managerFilePatterns":["/(^|/)go\\.mod$/"],"pinDigests":false}
   */
  gomod?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the gradle manager
   */
  gradle?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the gradle-wrapper manager
   *
   * @default {"managerFilePatterns":["/(^|/)gradle/wrapper/gradle-wrapper\\.properties$/"],"versioning":"gradle"}
   */
  'gradle-wrapper'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Config if `groupName` is enabled.
   *
   * @default {"branchTopic":"{{{groupSlug}}}","commitMessageTopic":"{{{groupName}}}"}
   */
  group?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Human understandable name for the dependency group.
   *
   * @default null
   */
  groupName?: string | null;
  /**
   * Slug to use for group (e.g. in branch name). Slug is calculated from `groupName` if `null`.
   *
   * @default null
   */
  groupSlug?: string | null;
  /**
   * If enabled, branch names will use a hashing function to ensure each branch has that length.
   *
   * @default null
   */
  hashedBranchLength?: number | null;
  /**
   * Configuration object for the haskell-cabal manager
   *
   * @default {"managerFilePatterns":["/\\.cabal$/"],"pinDigests":false}
   */
  'haskell-cabal'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the helm-requirements manager
   */
  'helm-requirements'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the helm-values manager
   */
  'helm-values'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the helmfile manager
   */
  helmfile?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the helmsman manager
   *
   * @default {"managerFilePatterns":[]}
   */
  helmsman?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the helmv3 manager
   */
  helmv3?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the hermit manager
   */
  hermit?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the homebrew manager
   */
  homebrew?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Host rules/configuration including credentials.
   */
  hostRules?: {
    description?: string[] | string;
    /**
     * A list of HTTP status codes safe to ignore even when `abortOnError=true`.
     */
    abortIgnoreStatusCodes?: number[];
    /**
     * If enabled, Renovate aborts its run when HTTP request errors occur.
     *
     * @default false
     */
    abortOnError?: boolean;
    /**
     * A list of package managers to enable artifact auth. Only managers on the list are enabled. All are enabled if `null`.
     *
     * @default null
     */
    artifactAuth?: 'composer'[] | null;
    /**
     * Authentication type for HTTP header. e.g. `"Bearer"` or `"Basic"`. Use `"Token-Only"` to use only the token without an authorization type.
     *
     * @default "Bearer"
     */
    authType?: string;
    /**
     * Limit concurrent requests per host.
     *
     * @default null
     */
    concurrentRequestLimit?: number | null;
    /**
     * Enable got DNS cache.
     *
     * @default false
     */
    dnsCache?: boolean;
    /**
     * Enable got HTTP/2 support.
     *
     * @default false
     */
    enableHttp2?: boolean;
    /**
     * Enable or disable corresponding functionality.
     *
     * @default true
     */
    enabled?: boolean;
    /**
     * Put fields to be forwarded to the HTTP request headers in the headers config option.
     */
    headers?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
    /**
     * hostType for a package rule. Can be a platform name or a datasource name.
     */
    hostType?: string;
    /**
     * The certificate chains in PEM format.
     *
     * @default null
     */
    httpsCertificate?: string | null;
    /**
     * The overriding trusted CA certificate.
     *
     * @default null
     */
    httpsCertificateAuthority?: string | null;
    /**
     * The private key in PEM format.
     *
     * @default null
     */
    httpsPrivateKey?: string | null;
    /**
     * Explicitly turn on insecure Docker registry access (HTTP).
     *
     * @default false
     */
    insecureRegistry?: boolean;
    /**
     * Enable HTTP keep-alive for hosts.
     *
     * @default false
     */
    keepAlive?: boolean;
    /**
     * A domain name, host name or base URL to match against.
     */
    matchHost?: string;
    /**
     * Limit requests rate per host.
     *
     * @default 0
     */
    maxRequestsPerSecond?: number;
    /**
     * Maximum retry-after header value to wait for before retrying a failed request.
     *
     * @default 60
     */
    maxRetryAfter?: number;
    /**
     * Match against requests that only read data and do not mutate anything.
     */
    readOnly?: boolean;
    /**
     * Timeout (in milliseconds) for queries to external endpoints.
     */
    timeout?: number;
    [k: string]: unknown | undefined;
  }[];
  /**
   * Configuration object for the html manager
   */
  html?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Maximum duration in days to keep HTTP cache entries.
   *
   * @default 90
   */
  httpCacheTtlDays?: number;
  /**
   * Avoid upgrading from a non-deprecated version to a deprecated one.
   *
   * @default true
   */
  ignoreDeprecated?: boolean;
  /**
   * Dependencies to ignore.
   */
  ignoreDeps?: string[];
  /**
   * Skip any package file whose path matches one of these. Can be a string or glob pattern.
   *
   * @default ["**\/node_modules/**","**\/bower_components/**"]
   */
  ignorePaths?: string[];
  /**
   * Set this to `true` if `allowPlugins=true` but you wish to skip running plugins when updating lock files.
   *
   * @default false
   */
  ignorePlugins?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set to `true` to fetch the entire list of PRs instead of only those authored by the Renovate user.
   *
   * @default false
   */
  ignorePrAuthor?: boolean;
  /**
   * A list of presets to ignore, including any that are nested inside an `extends` array.
   */
  ignorePresets?: string[] | string;
  /**
   * Reviewers to be ignored in PR reviewers presence (either username or email address depending on the platform).
   */
  ignoreReviewers?: string[];
  /**
   * Set this to `false` if `allowScripts=true` and you wish to run scripts when updating lock files.
   *
   * @default true
   */
  ignoreScripts?: boolean;
  /**
   * Set to `true` to enable automerging without tests.
   *
   * @default false
   */
  ignoreTests?: boolean;
  /**
   * Ignore versions with unstable SemVer.
   *
   * @default true
   */
  ignoreUnstable?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Whether to process repositories that are mirrors. By default, repositories that are mirrors are skipped.
   *
   * @default false
   */
  includeMirrors?: boolean;
  /**
   * Include package files only within these defined paths.
   *
   * @default []
   */
  includePaths?: string[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If `true`, Renovate will inherit configuration from the `inheritConfigFileName` file in `inheritConfigRepoName`.
   *
   * @default false
   */
  inheritConfig?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Renovate will look for this config file name in the `inheritConfigRepoName`.
   *
   * @default "org-inherited-config.json"
   */
  inheritConfigFileName?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Renovate will look in this repo for the `inheritConfigFileName`.
   *
   * @default "{{parentOrg}}/renovate-config"
   */
  inheritConfigRepoName?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If `true`, any `inheritedConfig` fetch error will result in an aborted run.
   *
   * @default false
   */
  inheritConfigStrict?: boolean;
  /**
   * Whether to consider passing internal checks such as `minimumReleaseAge` when determining branch status.
   *
   * @default false
   */
  internalChecksAsSuccess?: boolean;
  /**
   * When and how to filter based on internal checks.
   *
   * @default "strict"
   */
  internalChecksFilter?: 'strict' | 'flexible' | 'none';
  /**
   * Configuration object for the jenkins manager
   *
   * @default {"managerFilePatterns":["/(^|/)plugins\\.(txt|ya?ml)$/"]}
   */
  jenkins?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the jsonata manager
   *
   * @default {"pinDigests":false}
   */
  jsonata?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Configuration object for the jsonnet-bundler manager
   *
   * @default {"managerFilePatterns":["/(^|/)jsonnetfile\\.json$/"],"datasource":"git-tags"}
   */
  'jsonnet-bundler'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * If set, users can add this label to PRs to request they be kept updated with the base branch.
   */
  keepUpdatedLabel?: string;
  /**
   * Configuration object for the kotlin-script manager
   *
   * @default {"managerFilePatterns":["/^.+\\.main\\.kts$/"]}
   */
  'kotlin-script'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the kubernetes manager
   *
   * @default {"managerFilePatterns":[]}
   */
  kubernetes?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the kustomize manager
   *
   * @default {"managerFilePatterns":["/(^|/)kustomization\\.ya?ml$/"],"pinDigests":false}
   */
  kustomize?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Labels to set in Pull Request.
   */
  labels?: string[];
  /**
   * Configuration object for the leiningen manager
   *
   * @default {"managerFilePatterns":["/(^|/)project\\.clj$/"],"versioning":"maven"}
   */
  leiningen?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration for lock file maintenance.
   */
  lockFileMaintenance?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Add a global or per-repo log context to each log entry.
   *
   * @default null
   */
  logContext?: string | null;
  /**
   * Remap log levels to different levels.
   */
  logLevelRemap?: {
    description?: string[] | string;
    /**
     * Regex/minimatch expression to match against log message.
     */
    matchMessage?: string;
    /**
     * New log level to use if matchMessage matches.
     */
    newLogLevel?: 'trace' | 'debug' | 'info' | 'warn' | 'error' | 'fatal';
    [k: string]: unknown | undefined;
  }[];
  /**
   * Configuration to apply when an update type is `major`.
   *
   * @default {}
   */
  major?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the maven manager
   */
  maven?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the maven-wrapper manager
   */
  'maven-wrapper'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If set, Renovate will query the merge-confidence JSON API only for datasources that are part of this list.
   *
   * @default ["go","maven","npm","nuget","packagist","pypi","rubygems"]
   */
  mergeConfidenceDatasources?: ('go' | 'maven' | 'npm' | 'nuget' | 'packagist' | 'pypi' | 'rubygems')[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If set, Renovate will query this API for Merge Confidence data.
   *
   * @default "https://developer.mend.io/"
   */
  mergeConfidenceEndpoint?: string;
  /**
   * Configuration object for the meteor manager
   *
   * @default {"managerFilePatterns":["/(^|/)package\\.js$/"]}
   */
  meteor?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Define presets here which have been removed or renamed and should be migrated automatically.
   *
   * @default {}
   */
  migratePresets?: MigratePresetsJSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * The number of a milestone. If set, the milestone will be set when Renovate creates the PR.
   *
   * @default null
   */
  milestone?: number | null;
  /**
   * The minimum number of updates which must be in a group for branches to be created.
   *
   * @default 1
   */
  minimumGroupSize?: number;
  /**
   * Time required before a new release is considered stable.
   *
   * @default null
   */
  minimumReleaseAge?: string | null;
  /**
   * When set in conjunction with `minimumReleaseAge`, controls whether the `releaseTimestamp` for a dependency update is required.
   *
   * @default "timestamp-optional"
   */
  minimumReleaseAgeBehaviour?: 'timestamp-required' | 'timestamp-optional';
  /**
   * Configuration to apply when an update type is `minor`.
   *
   * @default {}
   */
  minor?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the mint manager
   *
   * @default {"managerFilePatterns":["/(^|/)Mintfile$/"]}
   */
  mint?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the mise manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.?mise\\.toml$/","/(^|/)\\.?mise/config\\.toml$/"]}
   */
  mise?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the mix manager
   *
   * @default {"managerFilePatterns":["/(^|/)mix\\.exs$/"]}
   */
  mix?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Mode of operation.
   *
   * @default "full"
   */
  mode?: 'full' | 'silent';
  /**
   * Configuration object for the nix manager
   */
  nix?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the nodenv manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.node-version$/"],"versioning":"node"}
   */
  nodenv?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the npm manager
   */
  npm?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * npm token used to authenticate with the default registry.
   */
  npmToken?: string;
  /**
   * String copy of `.npmrc` file. Use `\n` instead of line breaks.
   */
  npmrc?: string;
  /**
   * Whether to merge `config.npmrc` with repo `.npmrc` content if both are found.
   *
   * @default false
   */
  npmrcMerge?: boolean;
  /**
   * Configuration object for the nuget manager
   */
  nuget?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the nvm manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.nvmrc$/"],"versioning":"node","pinDigests":false}
   */
  nvm?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the ocb manager
   *
   * @default {"managerFilePatterns":[]}
   */
  ocb?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Require a Configuration PR first.
   */
  onboarding?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Change this value to override the default onboarding branch name.
   *
   * @default "renovate/configure"
   */
  onboardingBranch?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Change this value to override the default onboarding commit message.
   *
   * @default null
   */
  onboardingCommitMessage?: string | null;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Configuration to use for onboarding PRs.
   *
   * @default {"$schema":"https://docs.renovatebot.com/renovate-schema.json"}
   */
  onboardingConfig?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Change this value to override the default onboarding config file name.
   *
   * @default "renovate.json"
   */
  onboardingConfigFileName?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Onboard the repository even if no dependencies are found.
   *
   * @default "auto"
   */
  onboardingNoDeps?: 'auto' | 'enabled' | 'disabled';
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Change this value to override the default onboarding PR title.
   *
   * @default "Configure Renovate"
   */
  onboardingPrTitle?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set to enable rebase/retry markdown checkbox for onboarding PRs.
   *
   * @default false
   */
  onboardingRebaseCheckbox?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set to `true` to perform a check for disabled config prior to cloning.
   *
   * @default false
   */
  optimizeForDisabled?: boolean;
  /**
   * Configuration object for the osgi manager
   *
   * @default {"managerFilePatterns":["/(^|/)src/main/features/.+\\.json$/"]}
   */
  osgi?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Use vulnerability alerts from `osv.dev`.
   *
   * @default false
   */
  osvVulnerabilityAlerts?: boolean;
  /**
   * Rules for matching packages.
   */
  packageRules?: {
    description?: string[] | string;
    /**
     * A version range or regex pattern capturing allowed versions for dependencies.
     */
    allowedVersions?: string;
    /**
     * Set a custom URL for the changelog. Renovate will put this URL in the PR body text.
     */
    changelogUrl?: string;
    /**
     * Enable or disable corresponding functionality.
     *
     * @default true
     */
    enabled?: boolean;
    /**
     * List of strings containing exact matches (e.g. `["main"]`) and/or regex expressions (e.g. `["/^release/.* /"]`). Valid only within a `packageRules` object.
     */
    matchBaseBranches?: string[] | string;
    /**
     * List of categories to match (for example: `["python"]`). Valid only within a `packageRules` object.
     */
    matchCategories?: string[] | string;
    /**
     * Merge confidence levels to match against (`low`, `neutral`, `high`, `very high`). Valid only within `packageRules` object.
     */
    matchConfidence?: ('low' | 'neutral' | 'high' | 'very high')[] | 'low' | 'neutral' | 'high' | 'very high';
    /**
     * Matches the current age of the package derived from its release timestamp. Valid only within a `packageRules` object.
     */
    matchCurrentAge?: string;
    /**
     * A regex or glob pattern to match against the raw `currentValue` string of a dependency. Valid only within a `packageRules` object.
     */
    matchCurrentValue?: string;
    /**
     * A version, or range of versions, to match against the current version of a package. Valid only within a `packageRules` object.
     */
    matchCurrentVersion?: string;
    /**
     * List of datasources to match (e.g. `["orb"]`). Valid only within a `packageRules` object.
     */
    matchDatasources?: string[] | string;
    /**
     * Dep names to match. Valid only within a `packageRules` object.
     */
    matchDepNames?: string[] | string;
    /**
     * List of depTypes to match (e.g. [`peerDependencies`]). Valid only within `packageRules` object.
     */
    matchDepTypes?: string[] | string;
    /**
     * List of strings to do an exact match against package and lock files with full path. Only works inside a `packageRules` object.
     */
    matchFileNames?: string[];
    /**
     * A JSONata expression to match against the full config object. Valid only within a `packageRules` object.
     */
    matchJsonata?: string[];
    /**
     * List of package managers to match (e.g. `["pipenv"]`). Valid only within a `packageRules` object.
     */
    matchManagers?: string[] | string;
    /**
     * A regex or glob pattern to match against the raw `newValue` string of a dependency. Valid only within a `packageRules` object.
     */
    matchNewValue?: string;
    /**
     * Package names to match. Valid only within a `packageRules` object.
     */
    matchPackageNames?: string[] | string;
    /**
     * List of repositories to match (e.g. `["** /*-archived"]`). Valid only within a `packageRules` object.
     */
    matchRepositories?: string[] | string;
    /**
     * A list of exact match URLs (or URL patterns) to match sourceUrl against.
     */
    matchSourceUrls?: string[] | string;
    /**
     * Update types to match against (`major`, `minor`, `pin`, `pinDigest`, etc). Valid only within `packageRules` object.
     */
    matchUpdateTypes?:
      | (
          | 'major'
          | 'minor'
          | 'patch'
          | 'pin'
          | 'pinDigest'
          | 'digest'
          | 'lockFileMaintenance'
          | 'rollback'
          | 'bump'
          | 'replacement'
        )[]
      | 'major'
      | 'minor'
      | 'patch'
      | 'pin'
      | 'pinDigest'
      | 'digest'
      | 'lockFileMaintenance'
      | 'rollback'
      | 'bump'
      | 'replacement';
    /**
     * Override the datasource value.
     */
    overrideDatasource?: string;
    /**
     * Override the depName value.
     */
    overrideDepName?: string;
    /**
     * Override the packageName value.
     */
    overridePackageName?: string;
    /**
     * Set sorting priority for PR creation. PRs with higher priority are created first, negative priority last.
     *
     * @default 0
     */
    prPriority?: number;
    /**
     * The name of the new dependency that replaces the old deprecated dependency.
     */
    replacementName?: string;
    /**
     * Controls what the replacement package name.
     *
     * @default "{{{packageName}}}"
     */
    replacementNameTemplate?: string;
    /**
     * The version of the new dependency that replaces the old deprecated dependency.
     */
    replacementVersion?: string;
    /**
     * Template field for the version of the new dependency that replaces the old deprecated dependency.
     */
    replacementVersionTemplate?: string;
    /**
     * The source directory in which the package is present at its source.
     */
    sourceDirectory?: string;
    /**
     * The source URL of the package.
     */
    sourceUrl?: string;
    [k: string]: unknown | undefined;
  }[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Password for authentication.
   */
  password?: string;
  /**
   * Configuration to apply when an update type is `patch`.
   *
   * @default {}
   */
  patch?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the pep621 manager
   *
   * @default {"managerFilePatterns":["/(^|/)pyproject\\.toml$/"]}
   */
  pep621?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the pep723 manager
   *
   * @default {"managerFilePatterns":[]}
   */
  pep723?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If set to `true`: keep repository data between runs instead of deleting the data.
   *
   * @default false
   */
  persistRepoData?: boolean;
  /**
   * Configuration to apply when an update type is `pin`.
   */
  pin?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration to apply when pinning a digest (no change in tag/version).
   */
  pinDigest?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Whether to add digests to Dockerfile source images.
   *
   * @default false
   */
  pinDigests?: boolean;
  /**
   * Configuration object for the pip-compile manager
   */
  'pip-compile'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the pip_requirements manager
   *
   * @default {"managerFilePatterns":["/(^|/)[\\w-]*requirements([-.]\\w+)?\\.(txt|pip)$/"]}
   */
  pip_requirements?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the pip_setup manager
   *
   * @default {"managerFilePatterns":["/(^|/)setup\\.py$/"]}
   */
  pip_setup?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the pipenv manager
   *
   * @default {"managerFilePatterns":["/(^|/)Pipfile$/"]}
   */
  pipenv?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the pixi manager
   *
   * @default {"managerFilePatterns":["/(^|/)pyproject\\.toml$/","/(^|/)pixi\\.toml$/"]}
   */
  pixi?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Platform type of repository.
   *
   * @default "github"
   */
  platform?:
    | 'azure'
    | 'bitbucket'
    | 'bitbucket-server'
    | 'codecommit'
    | 'forgejo'
    | 'gerrit'
    | 'gitea'
    | 'github'
    | 'gitlab'
    | 'local';
  /**
   * Controls if platform-native auto-merge is used.
   *
   * @default true
   */
  platformAutomerge?: boolean;
  /**
   * Use platform API to perform commits instead of using Git directly.
   *
   * @default "auto"
   */
  platformCommit?: 'auto' | 'disabled' | 'enabled';
  /**
   * Configuration object for the poetry manager
   *
   * @default {"managerFilePatterns":["/(^|/)pyproject\\.toml$/"]}
   */
  poetry?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Enable post-update options to be run after package/artifact updating.
   *
   * @default []
   */
  postUpdateOptions?: (
    | 'bundlerConservative'
    | 'composerWithAll'
    | 'dotnetWorkloadRestore'
    | 'gomodMassage'
    | 'gomodTidy'
    | 'gomodTidy1.17'
    | 'gomodTidyE'
    | 'gomodUpdateImportPaths'
    | 'gomodSkipVendor'
    | 'gomodVendor'
    | 'helmUpdateSubChartArchives'
    | 'kustomizeInflateHelmCharts'
    | 'npmDedupe'
    | 'npmInstallTwice'
    | 'pnpmDedupe'
    | 'yarnDedupeFewer'
    | 'yarnDedupeHighest'
  )[];
  /**
   * Post-upgrade tasks that are executed before a commit is made by Renovate.
   *
   * @default {"commands":[],"fileFilters":[],"executionMode":"update"}
   */
  postUpgradeTasks?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * List of columns to use in PR bodies.
   *
   * @default ["Package","Type","Update","Change","Pending"]
   */
  prBodyColumns?: string[];
  /**
   * Table column definitions to use in PR tables.
   */
  prBodyDefinitions?: {
    [k: string]: unknown | undefined;
  };
  /**
   * List of extra notes or templates to include in the Pull Request body.
   *
   * @default []
   */
  prBodyNotes?: string[] | string;
  /**
   * Pull Request body template. Controls which sections are rendered in the body of the pull request.
   */
  prBodyTemplate?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set the maximum number of commits per Renovate run. By default there is no limit.
   *
   * @default 0
   */
  prCommitsPerRunLimit?: number;
  /**
   * Limit to a maximum of x concurrent branches/PRs. 0 means no limit.
   *
   * @default 10
   */
  prConcurrentLimit?: number;
  /**
   * When to create the PR for a branch.
   *
   * @default "immediate"
   */
  prCreation?: 'immediate' | 'not-pending' | 'status-success' | 'approval';
  /**
   * Text added here will be placed last in the PR body, with a divider separator before it.
   *
   * @default "This PR has been generated by [Renovate Bot](https://github.com/renovatebot/renovate)."
   */
  prFooter?: string;
  /**
   * Text added here will be placed first in the PR body.
   */
  prHeader?: string;
  /**
   * Rate limit PRs to maximum x created per hour. 0 means no limit.
   *
   * @default 2
   */
  prHourlyLimit?: number;
  /**
   * Timeout in hours for when `prCreation=not-pending`.
   *
   * @default 25
   */
  prNotPendingHours?: number;
  /**
   * Pull Request title template. Inherits from `commitMessage` if null.
   *
   * @default null
   */
  prTitle?: string | null;
  /**
   * Whether to bypass appending extra context to the Pull Request title.
   *
   * @default false
   */
  prTitleStrict?: boolean;
  /**
   * Configuration object for the pre-commit manager
   */
  'pre-commit'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Cache resolved presets in package cache.
   *
   * @default false
   */
  presetCachePersistence?: boolean;
  /**
   * If enabled, Renovate logs the fully resolved config for each repository, plus the fully resolved presets.
   *
   * @default false
   */
  printConfig?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Server-side private key.
   */
  privateKey?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Secondary or old private key to try.
   */
  privateKeyOld?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Path to the Server-side private key.
   */
  privateKeyPath?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Path to the Server-side old private key.
   */
  privateKeyPathOld?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Environment variables to be used in global config only.
   *
   * @default {}
   */
  processEnv?: MigratePresetsJSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Links which are used in PRs, issues and comments.
   */
  productLinks?: MigratePresetsJSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Set to `true` to enable branch pruning after automerging.
   *
   * @default true
   */
  pruneBranchAfterAutomerge?: boolean;
  /**
   * Set to `false` to disable pruning stale branches.
   *
   * @default true
   */
  pruneStaleBranches?: boolean;
  /**
   * Configuration object for the pub manager
   *
   * @default {"managerFilePatterns":["/(^|/)pubspec\\.ya?ml$/"]}
   */
  pub?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the puppet manager
   *
   * @default {"managerFilePatterns":["/(^|/)Puppetfile$/"]}
   */
  puppet?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the pyenv manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.python-version$/"],"versioning":"docker","pinDigests":false}
   */
  pyenv?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the quadlet manager
   *
   * @default {"managerFilePatterns":["/.+\\.container$/","/.+\\.image$/","/.+\\.volume$/"]}
   */
  quadlet?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Determines how to modify or update existing ranges.
   *
   * @default "auto"
   */
  rangeStrategy?: 'auto' | 'pin' | 'bump' | 'replace' | 'widen' | 'update-lockfile' | 'in-range-only';
  /**
   * Label to request a rebase from Renovate bot.
   *
   * @default "rebase"
   */
  rebaseLabel?: string;
  /**
   * Controls when Renovate rebases an existing branch.
   *
   * @default "auto"
   */
  rebaseWhen?: 'auto' | 'never' | 'conflicted' | 'behind-base-branch' | 'automerging';
  /**
   * Recreate PRs even if same ones were closed previously.
   *
   * @default "auto"
   */
  recreateWhen?: 'auto' | 'always' | 'never';
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Key prefix for redis cache entries.
   */
  redisPrefix?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If set, this Redis URL will be used for caching instead of the file system.
   */
  redisUrl?: string;
  /**
   * Configuration object for the regex manager
   *
   * @default {"pinDigests":false}
   */
  regex?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Aliases for registries.
   *
   * @default {}
   */
  registryAliases?: MigratePresetsJSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * List of URLs to try for dependency lookup. Package manager specific.
   *
   * @default null
   */
  registryUrls?: string[] | null;
  /**
   * Configuration object for the renovate-config-presets manager
   */
  'renovate-config-presets'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration to apply when replacing a dependency.
   */
  replacement?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Select whether to perform a direct replacement or alias replacement.
   *
   * @default "replace"
   */
  replacementApproach?: 'replace' | 'alias';
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Path to where the file should be written. In case of `s3` this has to be a full S3 URI.
   *
   * @default null
   */
  reportPath?: string | null;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set how, or if, reports should be generated.
   *
   * @default null
   */
  reportType?: 'logging' | 'file' | 's3' | null;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * List of Repositories.
   */
  repositories?: string[];
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * This option decides if Renovate uses a JSON cache to speed up extractions.
   *
   * @default "disabled"
   */
  repositoryCache?: 'disabled' | 'enabled' | 'reset';
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Set the type of renovate repository cache if `repositoryCache` is enabled.
   *
   * @default "local"
   */
  repositoryCacheType?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Controls Renovate's behavior regarding repository config files such as `renovate.json`.
   *
   * @default "required"
   */
  requireConfig?: 'required' | 'optional' | 'ignored';
  /**
   * Ignore versions newer than npm "latest" version.
   *
   * @default true
   */
  respectLatest?: boolean;
  /**
   * Requested reviewers for Pull Requests (either username or email address depending on the platform).
   */
  reviewers?: string[];
  /**
   * Determine reviewers based on configured code owners and changes in PR.
   *
   * @default false
   */
  reviewersFromCodeOwners?: boolean;
  /**
   * Take a random sample of given size from `reviewers`.
   *
   * @default null
   */
  reviewersSampleSize?: number | null;
  /**
   * Configuration to apply when rolling back a version.
   */
  rollback?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Create PRs to roll back versions if the current version is not found in the registry.
   *
   * @default false
   */
  rollbackPrs?: boolean;
  /**
   * Configuration object for the ruby-version manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.ruby-version$/"],"versioning":"ruby"}
   */
  'ruby-version'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the runtime-version manager
   *
   * @default {"managerFilePatterns":["/(^|/)runtime.txt$/"],"pinDigests":false}
   */
  'runtime-version'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If set, Renovate will use this string as the `endpoint` when creating the AWS S3 client instance.
   */
  s3Endpoint?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If set, Renovate will enable `forcePathStyle` when creating the AWS S3 client instance.
   *
   * @default false
   */
  s3PathStyle?: boolean;
  /**
   * Configuration object for the sbt manager
   */
  sbt?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the scalafmt manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.scalafmt.conf$/"]}
   */
  scalafmt?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Limit branch creation to these times of day or week.
   *
   * @default ["at any time"]
   */
  schedule?: string[] | string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Object which holds secret name/value pairs.
   *
   * @default {}
   */
  secrets?: MigratePresetsJSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Commit scope to use if Semantic Commits are enabled.
   *
   * @default "deps"
   */
  semanticCommitScope?: string;
  /**
   * Commit type to use if Semantic Commits is enabled.
   *
   * @default "chore"
   */
  semanticCommitType?: string;
  /**
   * Enable Semantic Commit prefixes for commits and PR titles.
   *
   * @default "auto"
   */
  semanticCommits?: 'auto' | 'enabled' | 'disabled';
  /**
   * If set to `false`, Renovate will upgrade dependencies to their latest release only. Renovate will not separate major or minor branches.
   *
   * @default true
   */
  separateMajorMinor?: boolean;
  /**
   * If set to `true`, Renovate will separate `minor` and `patch` updates into separate branches.
   *
   * @default false
   */
  separateMinorPatch?: boolean;
  /**
   * If set to `true`, PRs will be raised separately for each available `major` upgrade version.
   *
   * @default false
   */
  separateMultipleMajor?: boolean;
  /**
   * If set to `true`, Renovate creates separate PRs for each `minor` stream.
   *
   * @default false
   */
  separateMultipleMinor?: boolean;
  /**
   * Configuration object for the setup-cfg manager
   *
   * @default {"managerFilePatterns":["/(^|/)setup\\.cfg$/"],"versioning":"pep440"}
   */
  'setup-cfg'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Skip Renovate's automatic artifact updating.
   *
   * @default false
   */
  skipArtifactsUpdate?: boolean;
  /**
   * Skip installing modules/dependencies if lock file updating is possible without a full install.
   *
   * @default null
   */
  skipInstalls?: boolean | null;
  /**
   * Custom strings to use as status check names.
   */
  statusCheckNames?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Label to make Renovate stop updating a PR.
   *
   * @default "stop-updating"
   */
  stopUpdatingLabel?: string;
  /**
   * Options to suppress various types of warnings and other notifications.
   *
   * @default []
   */
  suppressNotifications?: (
    | 'artifactErrors'
    | 'branchAutomergeFailure'
    | 'configErrorIssue'
    | 'dependencyLookupWarnings'
    | 'lockFileErrors'
    | 'missingCredentialsError'
    | 'onboardingClose'
    | 'prEditedNotification'
    | 'prIgnoreNotification'
  )[];
  /**
   * Configuration object for the sveltos manager
   *
   * @default {"managerFilePatterns":[]}
   */
  sveltos?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the swift manager
   *
   * @default {"managerFilePatterns":["/(^|/)Package\\.swift/"],"versioning":"swift","pinDigests":false}
   */
  swift?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the tekton manager
   *
   * @default {"managerFilePatterns":[]}
   */
  tekton?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the terraform manager
   */
  terraform?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the terraform-version manager
   */
  'terraform-version'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the terragrunt manager
   */
  terragrunt?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the terragrunt-version manager
   */
  'terragrunt-version'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the tflint-plugin manager
   */
  'tflint-plugin'?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Must conform to [IANA Time Zone](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) format.
   */
  timezone?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Repository Auth Token.
   */
  token?: string;
  /**
   * Configuration object for the travis manager
   *
   * @default {"managerFilePatterns":["/^\\.travis\\.ya?ml$/"],"major":{"enabled":false},"versioning":"node"}
   */
  travis?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the typst manager
   *
   * @default {"managerFilePatterns":["/\\.typ$/"]}
   */
  typst?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Enable or disable Unicode emoji.
   *
   * @default true
   */
  unicodeEmoji?: boolean;
  /**
   * Configuration object for the unity3d manager
   *
   * @default {"managerFilePatterns":["**\/ProjectSettings/ProjectVersion.txt"]}
   */
  unity3d?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Whether to update internal dep versions in a monorepo. Works on Yarn Workspaces.
   *
   * @default false
   */
  updateInternalDeps?: boolean;
  /**
   * Whether to update branches when not scheduled. Renovate will not create branches outside of the schedule.
   *
   * @default true
   */
  updateNotScheduled?: boolean;
  /**
   * Whether to update pinned (single version) dependencies or not.
   *
   * @default true
   */
  updatePinnedDependencies?: boolean;
  /**
   * Whether to read configuration from base branches instead of only the default branch.
   *
   * @default "none"
   */
  useBaseBranchConfig?: 'merge' | 'none';
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If `false`, Renovate does not try to access cloud metadata services.
   *
   * @default true
   */
  useCloudMetadataServices?: boolean;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * If set to any string, Renovate will use this as the `user-agent` it sends with HTTP requests.
   *
   * @default null
   */
  userAgent?: string | null;
  /**
   * User-facing strings for the Renovate comment when a PR is closed.
   */
  userStrings?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Username for authentication.
   */
  username?: string;
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Object which holds variable name/value pairs.
   *
   * @default {}
   */
  variables?: MigratePresetsJSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Configuration object for the velaci manager
   *
   * @default {"managerFilePatterns":["/(^|/)\\.vela\\.ya?ml$/"]}
   */
  velaci?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the vendir manager
   *
   * @default {"commitMessageTopic":"vendir {{depName}}","managerFilePatterns":["/(^|/)vendir\\.yml$/"]}
   */
  vendir?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * A regex (`re2`) with named capture groups to show how version and compatibility are split from a raw version string.
   */
  versionCompatibility?: string;
  /**
   * Versioning to use for filtering and comparisons.
   */
  versioning?:
    | 'aws-eks-addon'
    | 'aws-machine-image'
    | 'azure-rest-api'
    | 'bazel-module'
    | 'cargo'
    | 'composer'
    | 'conan'
    | 'conda'
    | 'deb'
    | 'debian'
    | 'devbox'
    | 'docker'
    | 'git'
    | 'glasskube'
    | 'go-mod-directive'
    | 'gradle'
    | 'hashicorp'
    | 'helm'
    | 'hermit'
    | 'hex'
    | 'ivy'
    | 'kubernetes-api'
    | 'lambda-node'
    | 'loose'
    | 'maven'
    | 'nixpkgs'
    | 'node'
    | 'npm'
    | 'nuget'
    | 'pep440'
    | 'perl'
    | 'poetry'
    | 'pvp'
    | 'python'
    | 'redhat'
    | 'regex'
    | 'rez'
    | 'rpm'
    | 'ruby'
    | 'same-major'
    | 'semver'
    | 'semver-coerced'
    | 'semver-partial'
    | 'swift'
    | 'ubuntu'
    | 'unity3d'
    | 'unity3d-packages'
    | (string & {});
  /**
   * Config to apply when a PR is needed due to a vulnerability in the existing package version.
   */
  vulnerabilityAlerts?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration object for the woodpecker manager
   *
   * @default {"managerFilePatterns":["/^\\.woodpecker(?:/[^/]+)?\\.ya?ml$/"]}
   */
  woodpecker?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: This configuration option is only intended to be used with 'global' configuration when self-hosting, not used in a repository configuration file. Renovate likely won't use the configuration, and these fields will be removed from the repository configuration documentation in Renovate v43 (https://github.com/renovatebot/renovate/issues/38728)
   *
   * Writes discovered repositories to a JSON file and then exit.
   */
  writeDiscoveredRepos?: string;
  [k: string]:
    | string
    | null
    | string[]
    | boolean
    | (JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
        [k: string]: unknown | undefined;
      })
    | number
    | (string[] & unknown[])
    | 'asc'
    | 'desc'
    | 'alpha'
    | 'created'
    | 'updated'
    | 'size'
    | 'id'
    | 'auto'
    | 'fast-forward'
    | 'merge-commit'
    | 'rebase'
    | 'rebase-merge'
    | 'squash'
    | 'branch'
    | 'pr'
    | 'pr-comment'
    | 'global'
    | 'docker'
    | 'install'
    | 'hermit'
    | 'major'
    | 'minor'
    | 'patch'
    | 'prerelease'
    | {
        description?: string[] | string;
        /**
         * The semver level to use when bumping versions. This is used by the `bumpVersions` feature.
         */
        bumpType?: string;
        /**
         * A list of patterns to match files that contain the version string.
         */
        filePatterns?: string[];
        /**
         * Queries to use. Valid only within `bumpVersions` or `customManagers` object.
         */
        matchStrings?: string[];
        /**
         * A name for the bumpVersion config. This is used for logging and debugging.
         */
        name?: string;
        [k: string]: unknown | undefined;
      }[]
    | JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom
    | 'never'
    | {
        [k: string]: string | undefined;
      }
    | 'none'
    | 'strict'
    | ({
        description?: string[] | string;
        /**
         * Optional `extractVersion` for extracted dependencies. Valid only within a `customManagers` object.
         */
        autoReplaceStringTemplate?: string;
        /**
         * Optional `currentValue` for extracted dependencies. Valid only within a `customManagers` object.
         */
        currentValueTemplate?: string;
        /**
         * Custom manager to use. Valid only within a `customManagers` object.
         */
        customType?: 'jsonata' | 'regex';
        /**
         * Optional datasource for extracted dependencies. Valid only within a `customManagers` object.
         */
        datasourceTemplate?: string;
        /**
         * Optional depName for extracted dependencies. Valid only within a `customManagers` object.
         */
        depNameTemplate?: string;
        /**
         * Optional `depType` for extracted dependencies. Valid only within a `customManagers` object.
         */
        depTypeTemplate?: string;
        /**
         * Optional `extractVersion` for extracted dependencies. Valid only within a `customManagers` object.
         */
        extractVersionTemplate?: string;
        /**
         * It specifies the syntax of the package file being managed by the custom JSONata manager.
         */
        fileFormat?: 'json' | 'toml' | 'yaml';
        /**
         * RegEx (`re2`) and glob patterns for matching manager files.
         */
        managerFilePatterns?: string[] | string;
        /**
         * Queries to use. Valid only within `bumpVersions` or `customManagers` object.
         */
        matchStrings?: string[];
        /**
         * Strategy how to interpret matchStrings.
         *
         * @default "any"
         */
        matchStringsStrategy?: 'any' | 'recursive' | 'combination';
        /**
         * Optional packageName for extracted dependencies, else defaults to `depName` value. Valid only within a `customManagers` object.
         */
        packageNameTemplate?: string;
        /**
         * Optional registry URL for extracted dependencies. Valid only within a `customManagers` object.
         */
        registryUrlTemplate?: string;
        /**
         * Optional versioning for extracted dependencies. Valid only within a `customManagers` object.
         */
        versioningTemplate?: string;
        [k: string]: unknown | undefined;
      } & (
        | {
            customType: 'jsonata';
            /**
             * It specifies the syntax of the package file being managed by the custom JSONata manager.
             */
            fileFormat: 'json' | 'toml' | 'yaml';
          }
        | {
            customType?: 'regex';
          }
      ))[]
    | 'all'
    | 'unresolved'
    | 'extract'
    | 'lookup'
    | 'full'
    | EncryptedJSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom
    | 'off'
    | 'enabled'
    | 'disabled'
    | ('commit' | 'push')[]
    | 'commit'
    | 'push'
    | 'default'
    | 'ssh'
    | 'endpoint'
    | {
        description?: string[] | string;
        /**
         * A list of HTTP status codes safe to ignore even when `abortOnError=true`.
         */
        abortIgnoreStatusCodes?: number[];
        /**
         * If enabled, Renovate aborts its run when HTTP request errors occur.
         *
         * @default false
         */
        abortOnError?: boolean;
        /**
         * A list of package managers to enable artifact auth. Only managers on the list are enabled. All are enabled if `null`.
         *
         * @default null
         */
        artifactAuth?: 'composer'[] | null;
        /**
         * Authentication type for HTTP header. e.g. `"Bearer"` or `"Basic"`. Use `"Token-Only"` to use only the token without an authorization type.
         *
         * @default "Bearer"
         */
        authType?: string;
        /**
         * Limit concurrent requests per host.
         *
         * @default null
         */
        concurrentRequestLimit?: number | null;
        /**
         * Enable got DNS cache.
         *
         * @default false
         */
        dnsCache?: boolean;
        /**
         * Enable got HTTP/2 support.
         *
         * @default false
         */
        enableHttp2?: boolean;
        /**
         * Enable or disable corresponding functionality.
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Put fields to be forwarded to the HTTP request headers in the headers config option.
         */
        headers?: JSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom;
        /**
         * hostType for a package rule. Can be a platform name or a datasource name.
         */
        hostType?: string;
        /**
         * The certificate chains in PEM format.
         *
         * @default null
         */
        httpsCertificate?: string | null;
        /**
         * The overriding trusted CA certificate.
         *
         * @default null
         */
        httpsCertificateAuthority?: string | null;
        /**
         * The private key in PEM format.
         *
         * @default null
         */
        httpsPrivateKey?: string | null;
        /**
         * Explicitly turn on insecure Docker registry access (HTTP).
         *
         * @default false
         */
        insecureRegistry?: boolean;
        /**
         * Enable HTTP keep-alive for hosts.
         *
         * @default false
         */
        keepAlive?: boolean;
        /**
         * A domain name, host name or base URL to match against.
         */
        matchHost?: string;
        /**
         * Limit requests rate per host.
         *
         * @default 0
         */
        maxRequestsPerSecond?: number;
        /**
         * Maximum retry-after header value to wait for before retrying a failed request.
         *
         * @default 60
         */
        maxRetryAfter?: number;
        /**
         * Match against requests that only read data and do not mutate anything.
         */
        readOnly?: boolean;
        /**
         * Timeout (in milliseconds) for queries to external endpoints.
         */
        timeout?: number;
        [k: string]: unknown | undefined;
      }[]
    | 'flexible'
    | {
        description?: string[] | string;
        /**
         * Regex/minimatch expression to match against log message.
         */
        matchMessage?: string;
        /**
         * New log level to use if matchMessage matches.
         */
        newLogLevel?: 'trace' | 'debug' | 'info' | 'warn' | 'error' | 'fatal';
        [k: string]: unknown | undefined;
      }[]
    | ('go' | 'maven' | 'npm' | 'nuget' | 'packagist' | 'pypi' | 'rubygems')[]
    | MigratePresetsJSONSchemaForRenovate411731GlobalSelfHostingConfigurationHttpsRenovatebotCom
    | 'timestamp-required'
    | 'timestamp-optional'
    | 'silent'
    | {
        description?: string[] | string;
        /**
         * A version range or regex pattern capturing allowed versions for dependencies.
         */
        allowedVersions?: string;
        /**
         * Set a custom URL for the changelog. Renovate will put this URL in the PR body text.
         */
        changelogUrl?: string;
        /**
         * Enable or disable corresponding functionality.
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * List of strings containing exact matches (e.g. `["main"]`) and/or regex expressions (e.g. `["/^release/.* /"]`). Valid only within a `packageRules` object.
         */
        matchBaseBranches?: string[] | string;
        /**
         * List of categories to match (for example: `["python"]`). Valid only within a `packageRules` object.
         */
        matchCategories?: string[] | string;
        /**
         * Merge confidence levels to match against (`low`, `neutral`, `high`, `very high`). Valid only within `packageRules` object.
         */
        matchConfidence?: ('low' | 'neutral' | 'high' | 'very high')[] | 'low' | 'neutral' | 'high' | 'very high';
        /**
         * Matches the current age of the package derived from its release timestamp. Valid only within a `packageRules` object.
         */
        matchCurrentAge?: string;
        /**
         * A regex or glob pattern to match against the raw `currentValue` string of a dependency. Valid only within a `packageRules` object.
         */
        matchCurrentValue?: string;
        /**
         * A version, or range of versions, to match against the current version of a package. Valid only within a `packageRules` object.
         */
        matchCurrentVersion?: string;
        /**
         * List of datasources to match (e.g. `["orb"]`). Valid only within a `packageRules` object.
         */
        matchDatasources?: string[] | string;
        /**
         * Dep names to match. Valid only within a `packageRules` object.
         */
        matchDepNames?: string[] | string;
        /**
         * List of depTypes to match (e.g. [`peerDependencies`]). Valid only within `packageRules` object.
         */
        matchDepTypes?: string[] | string;
        /**
         * List of strings to do an exact match against package and lock files with full path. Only works inside a `packageRules` object.
         */
        matchFileNames?: string[];
        /**
         * A JSONata expression to match against the full config object. Valid only within a `packageRules` object.
         */
        matchJsonata?: string[];
        /**
         * List of package managers to match (e.g. `["pipenv"]`). Valid only within a `packageRules` object.
         */
        matchManagers?: string[] | string;
        /**
         * A regex or glob pattern to match against the raw `newValue` string of a dependency. Valid only within a `packageRules` object.
         */
        matchNewValue?: string;
        /**
         * Package names to match. Valid only within a `packageRules` object.
         */
        matchPackageNames?: string[] | string;
        /**
         * List of repositories to match (e.g. `["** /*-archived"]`). Valid only within a `packageRules` object.
         */
        matchRepositories?: string[] | string;
        /**
         * A list of exact match URLs (or URL patterns) to match sourceUrl against.
         */
        matchSourceUrls?: string[] | string;
        /**
         * Update types to match against (`major`, `minor`, `pin`, `pinDigest`, etc). Valid only within `packageRules` object.
         */
        matchUpdateTypes?:
          | (
              | 'major'
              | 'minor'
              | 'patch'
              | 'pin'
              | 'pinDigest'
              | 'digest'
              | 'lockFileMaintenance'
              | 'rollback'
              | 'bump'
              | 'replacement'
            )[]
          | 'major'
          | 'minor'
          | 'patch'
          | 'pin'
          | 'pinDigest'
          | 'digest'
          | 'lockFileMaintenance'
          | 'rollback'
          | 'bump'
          | 'replacement';
        /**
         * Override the datasource value.
         */
        overrideDatasource?: string;
        /**
         * Override the depName value.
         */
        overrideDepName?: string;
        /**
         * Override the packageName value.
         */
        overridePackageName?: string;
        /**
         * Set sorting priority for PR creation. PRs with higher priority are created first, negative priority last.
         *
         * @default 0
         */
        prPriority?: number;
        /**
         * The name of the new dependency that replaces the old deprecated dependency.
         */
        replacementName?: string;
        /**
         * Controls what the replacement package name.
         *
         * @default "{{{packageName}}}"
         */
        replacementNameTemplate?: string;
        /**
         * The version of the new dependency that replaces the old deprecated dependency.
         */
        replacementVersion?: string;
        /**
         * Template field for the version of the new dependency that replaces the old deprecated dependency.
         */
        replacementVersionTemplate?: string;
        /**
         * The source directory in which the package is present at its source.
         */
        sourceDirectory?: string;
        /**
         * The source URL of the package.
         */
        sourceUrl?: string;
        [k: string]: unknown | undefined;
      }[]
    | 'azure'
    | 'bitbucket'
    | 'bitbucket-server'
    | 'codecommit'
    | 'forgejo'
    | 'gerrit'
    | 'gitea'
    | 'github'
    | 'gitlab'
    | 'local'
    | (
        | 'bundlerConservative'
        | 'composerWithAll'
        | 'dotnetWorkloadRestore'
        | 'gomodMassage'
        | 'gomodTidy'
        | 'gomodTidy1.17'
        | 'gomodTidyE'
        | 'gomodUpdateImportPaths'
        | 'gomodSkipVendor'
        | 'gomodVendor'
        | 'helmUpdateSubChartArchives'
        | 'kustomizeInflateHelmCharts'
        | 'npmDedupe'
        | 'npmInstallTwice'
        | 'pnpmDedupe'
        | 'yarnDedupeFewer'
        | 'yarnDedupeHighest'
      )[]
    | {
        [k: string]: unknown | undefined;
      }
    | 'immediate'
    | 'not-pending'
    | 'status-success'
    | 'approval'
    | 'pin'
    | 'bump'
    | 'replace'
    | 'widen'
    | 'update-lockfile'
    | 'in-range-only'
    | 'conflicted'
    | 'behind-base-branch'
    | 'automerging'
    | 'always'
    | 'alias'
    | 'logging'
    | 'file'
    | 's3'
    | 'reset'
    | 'required'
    | 'optional'
    | 'ignored'
    | (
        | 'artifactErrors'
        | 'branchAutomergeFailure'
        | 'configErrorIssue'
        | 'dependencyLookupWarnings'
        | 'lockFileErrors'
        | 'missingCredentialsError'
        | 'onboardingClose'
        | 'prEditedNotification'
        | 'prIgnoreNotification'
      )[]
    | 'merge'
    | (
        | 'aws-eks-addon'
        | 'aws-machine-image'
        | 'azure-rest-api'
        | 'bazel-module'
        | 'cargo'
        | 'composer'
        | 'conan'
        | 'conda'
        | 'deb'
        | 'debian'
        | 'devbox'
        | 'docker'
        | 'git'
        | 'glasskube'
        | 'go-mod-directive'
        | 'gradle'
        | 'hashicorp'
        | 'helm'
        | 'hermit'
        | 'hex'
        | 'ivy'
        | 'kubernetes-api'
        | 'lambda-node'
        | 'loose'
        | 'maven'
        | 'nixpkgs'
        | 'node'
        | 'npm'
        | 'nuget'
        | 'pep440'
        | 'perl'
        | 'poetry'
        | 'pvp'
        | 'python'
        | 'redhat'
        | 'regex'
        | 'rez'
        | 'rpm'
        | 'ruby'
        | 'same-major'
        | 'semver'
        | 'semver-coerced'
        | 'semver-partial'
        | 'swift'
        | 'ubuntu'
        | 'unity3d'
        | 'unity3d-packages'
        | (string & {})
      )
    | undefined;
}
