/* eslint-disable */

/**
 * Flags packages that have not been updated within this period as abandoned.
 * See also: https://docs.renovatebot.com/configuration-options/#abandonmentthreshold
 */
export type AbandonmentThreshold = string | null;
/**
 * Labels to add to Pull Request.
 * See also: https://docs.renovatebot.com/configuration-options/#addlabels
 */
export type AddLabels = string[];
/**
 * Additional string value to be appended to `branchPrefix`.
 * See also: https://docs.renovatebot.com/configuration-options/#additionalbranchprefix
 */
export type AdditionalBranchPrefix = string;
/**
 * Additional reviewers for Pull Requests (in contrast to `reviewers`, this option adds to the existing reviewer list, rather than replacing it).
 * See also: https://docs.renovatebot.com/configuration-options/#additionalreviewers
 */
export type AdditionalReviewers = string[];
/**
 * Set this to `true` to allow custom crate registries.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#allowcustomcrateregistries
 */
export type AllowCustomCrateRegistries = boolean;
/**
 * Set this to `true` if repositories are allowed to run install plugins.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#allowplugins
 */
export type AllowPlugins = boolean;
/**
 * Set this to `true` if repositories are allowed to run install scripts.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#allowscripts
 */
export type AllowScripts = boolean;
/**
 * Whether to run commands for `postUpgradeTasks` inside a shell. This has security implications, as it means that they can call out to other commands or access shell variables. It is difficult to craft an `allowedCommands` regex to restrict this.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#allowshellexecutorforpostupgradecommands
 */
export type AllowShellExecutorForPostUpgradeCommands = boolean;
/**
 * A list of regular expressions that decide which commands are allowed in post-upgrade tasks.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#allowedcommands
 */
export type AllowedCommands = string[];
/**
 * List of allowed patterns for environment variable names in repository env config.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#allowedenv
 */
export type AllowedEnv = string[];
/**
 * List of allowed patterns for header names in repository hostRules config.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#allowedheaders
 */
export type AllowedHeaders = string[];
/**
 * List of possibly unsafe executions which are permitted to run. This enables global control over any implicit commands
 *         which are run as part of a renovate run. This is similar to `allowedCommands` but is specifically used to control executions
 *         which run automatically, and are not explicitly added in `postUpgradeTasks`
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#allowedunsafeexecutions
 */
export type AllowedUnsafeExecutions = ('bazelModDeps' | 'goGenerate' | 'gradleWrapper' | 'mise' | 'pixi')[];
/**
 * Configuration object for the ansible manager
 * See also: https://docs.renovatebot.com/configuration-options/#ansible
 */
export type Ansible = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the ansible-galaxy manager
 * See also: https://docs.renovatebot.com/configuration-options/#ansible-galaxy
 */
export type AnsibleGalaxy = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the ant manager
 * See also: https://docs.renovatebot.com/configuration-options/#ant
 */
export type Ant = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the argocd manager
 * See also: https://docs.renovatebot.com/configuration-options/#argocd
 */
export type Argocd = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the asdf manager
 * See also: https://docs.renovatebot.com/configuration-options/#asdf
 */
export type Asdf = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Assign reviewers and assignees even if the PR is to be automerged.
 * See also: https://docs.renovatebot.com/configuration-options/#assignautomerge
 */
export type AssignAutomerge = boolean;
/**
 * Assignees for Pull Request (either username or email address depending on the platform).
 * See also: https://docs.renovatebot.com/configuration-options/#assignees
 */
export type Assignees = string[];
/**
 * Determine assignees based on configured code owners and changes in PR.
 * See also: https://docs.renovatebot.com/configuration-options/#assigneesfromcodeowners
 */
export type AssigneesFromCodeOwners = boolean;
/**
 * Take a random sample of given size from `assignees`.
 * See also: https://docs.renovatebot.com/configuration-options/#assigneessamplesize
 */
export type AssigneesSampleSize = number | null;
/**
 * Set to `true` to automatically approve PRs.
 * See also: https://docs.renovatebot.com/configuration-options/#autoapprove
 */
export type AutoApprove = boolean;
/**
 * Control whether replacement regular expressions are global matches or only the first match.
 * See also: https://docs.renovatebot.com/configuration-options/#autoreplaceglobalmatch
 */
export type AutoReplaceGlobalMatch = boolean;
/**
 * Autodiscover all repositories.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#autodiscover
 */
export type Autodiscover = boolean;
/**
 * Filter the list of autodiscovered repositories.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#autodiscoverfilter
 */
export type AutodiscoverFilter = string[] & unknown[];
/**
 * Filter the list of autodiscovered repositories by namespaces.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#autodiscovernamespaces
 */
export type AutodiscoverNamespaces = string[] | null;
/**
 * Filter the list of autodiscovered repositories by project names.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#autodiscoverprojects
 */
export type AutodiscoverProjects = string[] | null;
/**
 * The order method for autodiscover server side repository search.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#autodiscoverrepoorder
 */
export type AutodiscoverRepoOrder = 'asc' | 'desc' | null;
/**
 * The sort method for autodiscover server side repository search.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#autodiscoverreposort
 */
export type AutodiscoverRepoSort = 'alpha' | 'created' | 'created_at' | 'updated' | 'updated_at' | 'size' | 'id' | null;
/**
 * Filter the list of autodiscovered repositories by topics.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#autodiscovertopics
 */
export type AutodiscoverTopics = string[] | null;
/**
 * Whether to automerge branches/PRs automatically, without human intervention.
 * See also: https://docs.renovatebot.com/configuration-options/#automerge
 */
export type Automerge = boolean;
/**
 * PR comment to add to trigger automerge. Only used if `automergeType=pr-comment`.
 * See also: https://docs.renovatebot.com/configuration-options/#automergecomment
 */
export type AutomergeComment = string;
/**
 * Limit automerge to these times of day or week.
 * See also: https://docs.renovatebot.com/configuration-options/#automergeschedule
 */
export type AutomergeSchedule = string[] | string;
/**
 * The merge strategy to use when automerging PRs. Used only if `automergeType=pr`.
 * See also: https://docs.renovatebot.com/configuration-options/#automergestrategy
 */
export type AutomergeStrategy = 'auto' | 'fast-forward' | 'merge-commit' | 'rebase' | 'rebase-merge' | 'squash';
/**
 * How to automerge, if enabled.
 * See also: https://docs.renovatebot.com/configuration-options/#automergetype
 */
export type AutomergeType = 'branch' | 'pr' | 'pr-comment';
/**
 * Configuration object for the azure-pipelines manager
 * See also: https://docs.renovatebot.com/configuration-options/#azure-pipelines
 */
export type AzurePipelines = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * The id of an existing work item on Azure Boards to link to each PR.
 * See also: https://docs.renovatebot.com/configuration-options/#azureworkitemid
 */
export type AzureWorkItemId = number;
/**
 * The work item type Renovate uses for its issues (e.g. the Dependency Dashboard) on Azure DevOps.
 * See also: https://docs.renovatebot.com/configuration-options/#azureworkitemtype
 */
export type AzureWorkItemType = string;
/**
 * List of one or more custom base branches defined as exact strings and/or via regex expressions.
 * See also: https://docs.renovatebot.com/configuration-options/#basebranchpatterns
 */
export type BaseBranchPatterns = string[];
/**
 * The base directory for Renovate to store local files, including repository files and cache. If left empty, Renovate will create its own temporary directory to use.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#basedir
 */
export type BaseDir = string;
/**
 * Configuration object for the batect manager
 * See also: https://docs.renovatebot.com/configuration-options/#batect
 */
export type Batect = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the batect-wrapper manager
 * See also: https://docs.renovatebot.com/configuration-options/#batect-wrapper
 */
export type BatectWrapper = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the bazel manager
 * See also: https://docs.renovatebot.com/configuration-options/#bazel
 */
export type Bazel = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the bazel-module manager
 * See also: https://docs.renovatebot.com/configuration-options/#bazel-module
 */
export type BazelModule = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the bazelisk manager
 * See also: https://docs.renovatebot.com/configuration-options/#bazelisk
 */
export type Bazelisk = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * The PR tasks will be automatically completed after the PR is raised.
 * See also: https://docs.renovatebot.com/configuration-options/#bbautoresolveprtasks
 */
export type BbAutoResolvePrTasks = boolean;
/**
 * Use the default reviewers (Bitbucket only).
 * See also: https://docs.renovatebot.com/configuration-options/#bbusedefaultreviewers
 */
export type BbUseDefaultReviewers = boolean;
/**
 * Use the repository's [development branch](https://support.atlassian.com/bitbucket-cloud/docs/branch-a-repository/#The-branching-model) as the repository's default branch.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#bbusedevelopmentbranch
 */
export type BbUseDevelopmentBranch = boolean;
/**
 * Configuration object for the bicep manager
 * See also: https://docs.renovatebot.com/configuration-options/#bicep
 */
export type Bicep = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Controls how third-party tools like npm or Gradle are called: directly, via Docker sidecar containers, or via dynamic install.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#binarysource
 */
export type BinarySource = 'global' | 'docker' | 'install' | 'hermit';
/**
 * Configuration object for the bitbucket-pipelines manager
 * See also: https://docs.renovatebot.com/configuration-options/#bitbucket-pipelines
 */
export type BitbucketPipelines = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the bitrise manager
 * See also: https://docs.renovatebot.com/configuration-options/#bitrise
 */
export type Bitrise = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Limit to a maximum of x concurrent branches. 0 means no limit, `null` (default) inherits value from `prConcurrentLimit`.
 * See also: https://docs.renovatebot.com/configuration-options/#branchconcurrentlimit
 */
export type BranchConcurrentLimit = number | null;
/**
 * Branch name template.
 * See also: https://docs.renovatebot.com/configuration-options/#branchname
 */
export type BranchName = string;
/**
 * Whether to be strict about the use of special characters within the branch name.
 * See also: https://docs.renovatebot.com/configuration-options/#branchnamestrict
 */
export type BranchNameStrict = boolean;
/**
 * Prefix to use for all branch names.
 * See also: https://docs.renovatebot.com/configuration-options/#branchprefix
 */
export type BranchPrefix = string;
/**
 * Old branchPrefix value to check for existing PRs.
 * See also: https://docs.renovatebot.com/configuration-options/#branchprefixold
 */
export type BranchPrefixOld = string;
/**
 * Branch topic.
 * See also: https://docs.renovatebot.com/configuration-options/#branchtopic
 */
export type BranchTopic = string;
/**
 * Configuration object for the buildkite manager
 * See also: https://docs.renovatebot.com/configuration-options/#buildkite
 */
export type Buildkite = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the buildpacks manager
 * See also: https://docs.renovatebot.com/configuration-options/#buildpacks
 */
export type Buildpacks = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Bump the version in the package file being updated.
 * See also: https://docs.renovatebot.com/configuration-options/#bumpversion
 */
export type BumpVersion = 'major' | 'minor' | 'patch' | 'prerelease';
/**
 * The semver level to use when bumping versions. This is used by the `bumpVersions` feature.
 * See also: https://docs.renovatebot.com/configuration-options/#bumpversionsbumptype
 */
export type BumpType = 'major' | 'minor' | 'patch' | 'sync' | (string & {});
/**
 * A list of patterns to match files that contain the version string.
 * See also: https://docs.renovatebot.com/configuration-options/#bumpversionsfilepatterns
 */
export type FilePatterns = string[];
/**
 * Queries to use. Valid only within `bumpVersions` or `customManagers` object. Templating is supported within `bumpVersions` only.
 * See also: https://docs.renovatebot.com/configuration-options/#bumpversionsmatchstrings
 */
export type MatchStrings = string[];
/**
 * A name for the bumpVersion config. This is used for logging and debugging.
 * See also: https://docs.renovatebot.com/configuration-options/#bumpversionsname
 */
export type Name = string;
/**
 * A list of bumpVersion config options to bump generic version numbers.
 * See also: https://docs.renovatebot.com/configuration-options/#bumpversions
 */
export type BumpVersions = {
  description?: string[] | string;
  bumpType?: BumpType;
  filePatterns?: FilePatterns;
  matchStrings?: MatchStrings;
  name?: Name;
  [k: string]: unknown | undefined;
}[];
/**
 * Configuration object for the bun manager
 * See also: https://docs.renovatebot.com/configuration-options/#bun
 */
export type Bun = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the bun-version manager
 * See also: https://docs.renovatebot.com/configuration-options/#bun-version
 */
export type BunVersion = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the bundler manager
 * See also: https://docs.renovatebot.com/configuration-options/#bundler
 */
export type Bundler = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * The directory where Renovate stores its cache. If left empty, Renovate creates a subdirectory within the `baseDir`.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#cachedir
 */
export type CacheDir = string;
/**
 * Maximum duration in minutes to keep datasource cache entries.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#cachehardttlminutes
 */
export type CacheHardTtlMinutes = number;
/**
 * Cache private packages in the datasource cache. This is useful for self-hosted setups
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#cacheprivatepackages
 */
export type CachePrivatePackages = boolean;
/**
 * Configuration object for the cake manager
 * See also: https://docs.renovatebot.com/configuration-options/#cake
 */
export type Cake = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the cargo manager
 * See also: https://docs.renovatebot.com/configuration-options/#cargo
 */
export type Cargo = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the cdnurl manager
 * See also: https://docs.renovatebot.com/configuration-options/#cdnurl
 */
export type Cdnurl = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * A list of branch names to mark for creation or rebasing as if it was selected in the Dependency Dashboard issue.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#checkedbranches
 */
export type CheckedBranches = string[];
/**
 * Configuration object for the circleci manager
 * See also: https://docs.renovatebot.com/configuration-options/#circleci
 */
export type Circleci = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Set to `true` to initialize submodules during repository clone.
 * See also: https://docs.renovatebot.com/configuration-options/#clonesubmodules
 */
export type CloneSubmodules = boolean;
/**
 * List of submodules names or patterns to clone when cloneSubmodules=true.
 * See also: https://docs.renovatebot.com/configuration-options/#clonesubmodulesfilter
 */
export type CloneSubmodulesFilter = string[];
/**
 * Configuration object for the cloudbuild manager
 * See also: https://docs.renovatebot.com/configuration-options/#cloudbuild
 */
export type Cloudbuild = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the cocoapods manager
 * See also: https://docs.renovatebot.com/configuration-options/#cocoapods
 */
export type Cocoapods = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Commit message body template. Will be appended to commit message, separated by two line returns.
 * See also: https://docs.renovatebot.com/configuration-options/#commitbody
 */
export type CommitBody = string;
/**
 * If enabled, append a table in the commit message body describing all updates in the commit.
 * See also: https://docs.renovatebot.com/configuration-options/#commitbodytable
 */
export type CommitBodyTable = boolean;
/**
 * Rate limit commits to maximum x per hour. 0 means no limit.
 * See also: https://docs.renovatebot.com/configuration-options/#commithourlylimit
 */
export type CommitHourlyLimit = number;
/**
 * Message to use for commit messages and pull request titles.
 * See also: https://docs.renovatebot.com/configuration-options/#commitmessage
 */
export type CommitMessage = string;
/**
 * Action verb to use in commit messages and PR titles.
 * See also: https://docs.renovatebot.com/configuration-options/#commitmessageaction
 */
export type CommitMessageAction = string;
/**
 * Extra description used after the commit message topic - typically the version.
 * See also: https://docs.renovatebot.com/configuration-options/#commitmessageextra
 */
export type CommitMessageExtra = string;
/**
 * Lowercase PR- and commit titles.
 * See also: https://docs.renovatebot.com/configuration-options/#commitmessagelowercase
 */
export type CommitMessageLowerCase = 'auto' | 'never';
/**
 * Prefix to add to start of commit messages and PR titles. Uses a semantic prefix if `semanticCommits` is enabled.
 * See also: https://docs.renovatebot.com/configuration-options/#commitmessageprefix
 */
export type CommitMessagePrefix = string;
/**
 * Suffix to add to end of commit messages and PR titles.
 * See also: https://docs.renovatebot.com/configuration-options/#commitmessagesuffix
 */
export type CommitMessageSuffix = string;
/**
 * The upgrade topic/noun used in commit messages and PR titles.
 * See also: https://docs.renovatebot.com/configuration-options/#commitmessagetopic
 */
export type CommitMessageTopic = string;
/**
 * Structured git trailers (`Key: value` lines) to add in the final block of the commit message.
 * See also: https://docs.renovatebot.com/configuration-options/#committrailers
 */
export type CommitTrailers = string[] | null;
/**
 * Configuration object for the composer manager
 * See also: https://docs.renovatebot.com/configuration-options/#composer
 */
export type Composer = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configure use of `--ignore-platform-reqs` or `--ignore-platform-req` for the Composer package manager.
 * See also: https://docs.renovatebot.com/configuration-options/#composerignoreplatformreqs
 */
export type ComposerIgnorePlatformReqs = string[];
/**
 * Configuration object for the conan manager
 * See also: https://docs.renovatebot.com/configuration-options/#conan
 */
export type Conan = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * If enabled, issues created by Renovate are set as confidential.
 * See also: https://docs.renovatebot.com/configuration-options/#confidential
 */
export type Confidential = boolean;
/**
 * List of filenames where repository config will be stored.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#configfilenames
 */
export type ConfigFileNames = string[] | null;
/**
 * Enable this to get config migration PRs when needed.
 * See also: https://docs.renovatebot.com/configuration-options/#configmigration
 */
export type ConfigMigration = boolean;
/**
 * If enabled, config validation errors will be reported as errors instead of warnings, and Renovate will exit with a non-zero exit code.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#configvalidationerror
 */
export type ConfigValidationError = boolean;
/**
 * Set this to `true` to make Renovate reuse/reopen an existing closed Config Warning issue, instead of opening a new one each time.
 * See also: https://docs.renovatebot.com/configuration-options/#configwarningreuseissue
 */
export type ConfigWarningReuseIssue = boolean;
/**
 * Perform release filtering based on language constraints.
 * See also: https://docs.renovatebot.com/configuration-options/#constraintsfiltering
 */
export type ConstraintsFiltering = 'none' | 'strict';
/**
 * The directory where Renovate stores its containerbase cache. If left empty, Renovate creates a subdirectory within the `cacheDir`.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#containerbasedir
 */
export type ContainerbaseDir = string;
/**
 * Configuration object for the copier manager
 * See also: https://docs.renovatebot.com/configuration-options/#copier
 */
export type Copier = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the cpanfile manager
 * See also: https://docs.renovatebot.com/configuration-options/#cpanfile
 */
export type Cpanfile = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the crossplane manager
 * See also: https://docs.renovatebot.com/configuration-options/#crossplane
 */
export type Crossplane = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the crow manager
 * See also: https://docs.renovatebot.com/configuration-options/#crow
 */
export type Crow = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Defines custom datasources for usage by managers.
 * See also: https://docs.renovatebot.com/configuration-options/#customdatasources
 */
export type CustomDatasources = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Optional `extractVersion` for extracted dependencies. Valid only within a `customManagers` object.
 * See also: https://docs.renovatebot.com/configuration-options/#custommanagersautoreplacestringtemplate
 */
export type AutoReplaceStringTemplate = string;
/**
 * Optional `currentValue` for extracted dependencies. Valid only within a `customManagers` object.
 * See also: https://docs.renovatebot.com/configuration-options/#custommanagerscurrentvaluetemplate
 */
export type CurrentValueTemplate = string;
/**
 * Custom manager to use. Valid only within a `customManagers` object.
 * See also: https://docs.renovatebot.com/configuration-options/#custommanagerscustomtype
 */
export type CustomType = 'jsonata' | 'regex';
/**
 * Optional datasource for extracted dependencies. Valid only within a `customManagers` object.
 * See also: https://docs.renovatebot.com/configuration-options/#custommanagersdatasourcetemplate
 */
export type DatasourceTemplate = string;
/**
 * Optional depName for extracted dependencies. Valid only within a `customManagers` object.
 * See also: https://docs.renovatebot.com/configuration-options/#custommanagersdepnametemplate
 */
export type DepNameTemplate = string;
/**
 * Optional `depType` for extracted dependencies. Valid only within a `customManagers` object.
 * See also: https://docs.renovatebot.com/configuration-options/#custommanagersdeptypetemplate
 */
export type DepTypeTemplate = string;
/**
 * Optional `extractVersion` for extracted dependencies. Valid only within a `customManagers` object.
 * See also: https://docs.renovatebot.com/configuration-options/#custommanagersextractversiontemplate
 */
export type ExtractVersionTemplate = string;
/**
 * It specifies the syntax of the package file being managed by the custom JSONata manager.
 * See also: https://docs.renovatebot.com/configuration-options/#custommanagersfileformat
 */
export type FileFormat = 'json' | 'toml' | 'yaml';
/**
 * RegEx (`re2`) and glob patterns for matching manager files.
 * See also: https://docs.renovatebot.com/configuration-options/#ansiblemanagerfilepatterns
 */
export type ManagerFilePatterns = string[] | string;
/**
 * Strategy how to interpret matchStrings.
 * See also: https://docs.renovatebot.com/configuration-options/#custommanagersmatchstringsstrategy
 */
export type MatchStringsStrategy = 'any' | 'recursive' | 'combination';
/**
 * Optional packageName for extracted dependencies, else defaults to `depName` value. Valid only within a `customManagers` object.
 * See also: https://docs.renovatebot.com/configuration-options/#custommanagerspackagenametemplate
 */
export type PackageNameTemplate = string;
/**
 * Optional registry URL for extracted dependencies. Valid only within a `customManagers` object.
 * See also: https://docs.renovatebot.com/configuration-options/#custommanagersregistryurltemplate
 */
export type RegistryUrlTemplate = string;
/**
 * Optional versioning for extracted dependencies. Valid only within a `customManagers` object.
 * See also: https://docs.renovatebot.com/configuration-options/#custommanagersversioningtemplate
 */
export type VersioningTemplate = string;
/**
 * Custom managers using regex matching.
 * See also: https://docs.renovatebot.com/configuration-options/#custommanagers
 */
export type CustomManagers = ({
  description?: string[] | string;
  autoReplaceStringTemplate?: AutoReplaceStringTemplate;
  currentValueTemplate?: CurrentValueTemplate;
  customType?: CustomType;
  datasourceTemplate?: DatasourceTemplate;
  depNameTemplate?: DepNameTemplate;
  depTypeTemplate?: DepTypeTemplate;
  extractVersionTemplate?: ExtractVersionTemplate;
  fileFormat?: FileFormat;
  managerFilePatterns?: ManagerFilePatterns;
  matchStrings?: MatchStrings;
  /**
   * @default "any"
   */
  matchStringsStrategy?: MatchStringsStrategy;
  packageNameTemplate?: PackageNameTemplate;
  registryUrlTemplate?: RegistryUrlTemplate;
  versioningTemplate?: VersioningTemplate;
  [k: string]: unknown | undefined;
} & (
  | {
      customType: 'jsonata';
      fileFormat: FileFormat;
    }
  | {
      customType?: 'regex';
    }
))[];
/**
 * List of registry URLs to use as the default for a datasource.
 * See also: https://docs.renovatebot.com/configuration-options/#defaultregistryurls
 */
export type DefaultRegistryUrls = string[] | null;
/**
 * If set to `true`, Renovate tries to delete the additional self-hosted config file after reading it.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#deleteadditionalconfigfile
 */
export type DeleteAdditionalConfigFile = boolean;
/**
 * If set to `true`, Renovate tries to delete the self-hosted config file after reading it.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#deleteconfigfile
 */
export type DeleteConfigFile = boolean;
/**
 * Configuration object for the deno manager
 * See also: https://docs.renovatebot.com/configuration-options/#deno
 */
export type Deno = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Whether to create a "Dependency Dashboard" issue in the repository.
 * See also: https://docs.renovatebot.com/configuration-options/#dependencydashboard
 */
export type DependencyDashboard = boolean;
/**
 * Controls if updates need manual approval from the Dependency Dashboard issue before PRs are created.
 * See also: https://docs.renovatebot.com/configuration-options/#dependencydashboardapproval
 */
export type DependencyDashboardApproval = boolean;
/**
 * Set to `true` to let Renovate close the Dependency Dashboard issue if there are no more updates.
 * See also: https://docs.renovatebot.com/configuration-options/#dependencydashboardautoclose
 */
export type DependencyDashboardAutoclose = boolean;
/**
 * The category to group branches on the Dependency Dashboard issue.
 * See also: https://docs.renovatebot.com/configuration-options/#dependencydashboardcategory
 */
export type DependencyDashboardCategory = string | null;
/**
 * Any text added here will be placed last in the Dependency Dashboard issue body, with a divider separator before it.
 * See also: https://docs.renovatebot.com/configuration-options/#dependencydashboardfooter
 */
export type DependencyDashboardFooter = string;
/**
 * Any text added here will be placed first in the Dependency Dashboard issue body.
 * See also: https://docs.renovatebot.com/configuration-options/#dependencydashboardheader
 */
export type DependencyDashboardHeader = string;
/**
 * These labels will always be applied on the Dependency Dashboard issue, even when they have been removed manually.
 * See also: https://docs.renovatebot.com/configuration-options/#dependencydashboardlabels
 */
export type DependencyDashboardLabels = string[] | null;
/**
 * Control if the Dependency Dashboard issue lists CVEs supplied by [osv.dev](https://osv.dev).
 * See also: https://docs.renovatebot.com/configuration-options/#dependencydashboardosvvulnerabilitysummary
 */
export type DependencyDashboardOSVVulnerabilitySummary = 'none' | 'all' | 'unresolved';
/**
 * Controls whether abandoned packages are reported in the dependency dashboard.
 * See also: https://docs.renovatebot.com/configuration-options/#dependencydashboardreportabandonment
 */
export type DependencyDashboardReportAbandonment = boolean;
/**
 * Title for the Dependency Dashboard issue.
 * See also: https://docs.renovatebot.com/configuration-options/#dependencydashboardtitle
 */
export type DependencyDashboardTitle = string;
/**
 * Configuration object for the deps-edn manager
 * See also: https://docs.renovatebot.com/configuration-options/#deps-edn
 */
export type DepsEdn = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Plain text description for a config or preset.
 * See also: https://docs.renovatebot.com/configuration-options/#description
 */
export type Description = string[] | string;
/**
 * If `true`, Renovate tries to detect global manager configuration from the file system.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#detectglobalmanagerconfig
 */
export type DetectGlobalManagerConfig = boolean;
/**
 * If `true`, Renovate tries to detect host rules from environment variables.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#detecthostrulesfromenv
 */
export type DetectHostRulesFromEnv = boolean;
/**
 * Configuration object for the devbox manager
 * See also: https://docs.renovatebot.com/configuration-options/#devbox
 */
export type Devbox = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the devcontainer manager
 * See also: https://docs.renovatebot.com/configuration-options/#devcontainer
 */
export type Devcontainer = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration to apply when updating a digest (no change in tag/version).
 * See also: https://docs.renovatebot.com/configuration-options/#digest
 */
export type Digest = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the docker-compose manager
 * See also: https://docs.renovatebot.com/configuration-options/#docker-compose
 */
export type DockerCompose = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Change this value to add a prefix to the Renovate Docker sidecar container names and labels.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#dockerchildprefix
 */
export type DockerChildPrefix = string;
/**
 * Pass CLI flags to `docker run` command when `binarySource=docker`.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#dockerclioptions
 */
export type DockerCliOptions = string;
/**
 * By default, Renovate fetches up to 20 pages of Docker tags from registries. But you can set your own limit with this config option.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#dockermaxpages
 */
export type DockerMaxPages = number;
/**
 * Change this value to override the default Renovate sidecar image.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#dockersidecarimage
 */
export type DockerSidecarImage = string;
/**
 * Set the `UID` and `GID` for Docker-based binaries if you use `binarySource=docker`.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#dockeruser
 */
export type DockerUser = string;
/**
 * Configuration object for the dockerfile manager
 * See also: https://docs.renovatebot.com/configuration-options/#dockerfile
 */
export type Dockerfile = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * If set to `true` then Renovate creates draft PRs, instead of normal status PRs.
 * See also: https://docs.renovatebot.com/configuration-options/#draftpr
 */
export type DraftPR = boolean;
/**
 * Configuration object for the droneci manager
 * See also: https://docs.renovatebot.com/configuration-options/#droneci
 */
export type Droneci = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * If enabled, perform a dry run by logging messages instead of creating/updating/deleting branches and PRs.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#dryrun
 */
export type DryRun = 'extract' | 'lookup' | 'full' | null;
/**
 * Enable or disable corresponding functionality.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesenabled
 */
export type Enabled = boolean;
/**
 * A list of package managers to enable. Only managers on the list are enabled.
 * See also: https://docs.renovatebot.com/configuration-options/#enabledmanagers
 */
export type EnabledManagers = string[];
/**
 * An object containing configuration encrypted with project key.
 * See also: https://docs.renovatebot.com/configuration-options/#encrypted
 */
export type Encrypted = {
  /**
   * @default null
   */
  abandonmentThreshold?: AbandonmentThreshold;
  addLabels?: AddLabels;
  /**
   * @default ""
   */
  additionalBranchPrefix?: AdditionalBranchPrefix;
  additionalReviewers?: AdditionalReviewers;
  /**
   * @default false
   */
  allowCustomCrateRegistries?: AllowCustomCrateRegistries;
  /**
   * @default false
   */
  allowPlugins?: AllowPlugins;
  /**
   * @default false
   */
  allowScripts?: AllowScripts;
  /**
   * @default false
   */
  allowShellExecutorForPostUpgradeCommands?: AllowShellExecutorForPostUpgradeCommands;
  /**
   * @default []
   */
  allowedCommands?: AllowedCommands;
  /**
   * @default []
   */
  allowedEnv?: AllowedEnv;
  /**
   * @default ["X-*"]
   */
  allowedHeaders?: AllowedHeaders;
  /**
   * @default []
   */
  allowedUnsafeExecutions?: AllowedUnsafeExecutions;
  /**
   * @default {"managerFilePatterns":["/(^|/)tasks/[^/]+\\.ya?ml$/"]}
   */
  ansible?: Ansible;
  /**
   * @default {"managerFilePatterns":["/(^|/)(galaxy|requirements)(\\.ansible)?\\.ya?ml$/"]}
   */
  'ansible-galaxy'?: AnsibleGalaxy;
  /**
   * @default {"managerFilePatterns":["**\/build.xml"]}
   */
  ant?: Ant;
  /**
   * @default {"managerFilePatterns":[]}
   */
  argocd?: Argocd;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.tool-versions$/"]}
   */
  asdf?: Asdf;
  /**
   * @default false
   */
  assignAutomerge?: AssignAutomerge;
  assignees?: Assignees;
  /**
   * @default false
   */
  assigneesFromCodeOwners?: AssigneesFromCodeOwners;
  /**
   * @default null
   */
  assigneesSampleSize?: AssigneesSampleSize;
  /**
   * @default false
   */
  autoApprove?: AutoApprove;
  /**
   * @default true
   */
  autoReplaceGlobalMatch?: AutoReplaceGlobalMatch;
  /**
   * @default false
   */
  autodiscover?: Autodiscover;
  /**
   * @default null
   */
  autodiscoverFilter?: AutodiscoverFilter;
  /**
   * @default null
   */
  autodiscoverNamespaces?: AutodiscoverNamespaces;
  /**
   * @default null
   */
  autodiscoverProjects?: AutodiscoverProjects;
  /**
   * @default null
   */
  autodiscoverRepoOrder?: AutodiscoverRepoOrder;
  /**
   * @default null
   */
  autodiscoverRepoSort?: AutodiscoverRepoSort;
  /**
   * @default null
   */
  autodiscoverTopics?: AutodiscoverTopics;
  /**
   * @default false
   */
  automerge?: Automerge;
  /**
   * @default "automergeComment"
   */
  automergeComment?: AutomergeComment;
  /**
   * @default ["at any time"]
   */
  automergeSchedule?: AutomergeSchedule;
  /**
   * @default "auto"
   */
  automergeStrategy?: AutomergeStrategy;
  /**
   * @default "pr"
   */
  automergeType?: AutomergeType;
  'azure-pipelines'?: AzurePipelines;
  /**
   * @default 0
   */
  azureWorkItemId?: AzureWorkItemId;
  /**
   * @default "Issue"
   */
  azureWorkItemType?: AzureWorkItemType;
  baseBranchPatterns?: BaseBranchPatterns;
  baseDir?: BaseDir;
  /**
   * @default {"managerFilePatterns":["/(^|/)batect(-bundle)?\\.ya?ml$/"]}
   */
  batect?: Batect;
  /**
   * @default {"managerFilePatterns":["/(^|/)batect$/"],"versioning":"semver"}
   */
  'batect-wrapper'?: BatectWrapper;
  bazel?: Bazel;
  /**
   * @default {"managerFilePatterns":["/(^|/|\\.)MODULE\\.bazel$/"]}
   */
  'bazel-module'?: BazelModule;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.bazelversion$/"],"pinDigests":false,"versioning":"semver"}
   */
  bazelisk?: Bazelisk;
  /**
   * @default false
   */
  bbAutoResolvePrTasks?: BbAutoResolvePrTasks;
  /**
   * @default true
   */
  bbUseDefaultReviewers?: BbUseDefaultReviewers;
  /**
   * @default false
   */
  bbUseDevelopmentBranch?: BbUseDevelopmentBranch;
  /**
   * @default {"managerFilePatterns":["/\\.bicep$/"]}
   */
  bicep?: Bicep;
  /**
   * @default "install"
   */
  binarySource?: BinarySource;
  /**
   * @default {"managerFilePatterns":["**\/*-pipelines.yml"]}
   */
  'bitbucket-pipelines'?: BitbucketPipelines;
  /**
   * @default {"managerFilePatterns":["/(^|/)bitrise\\.ya?ml$/"]}
   */
  bitrise?: Bitrise;
  /**
   * @default null
   */
  branchConcurrentLimit?: BranchConcurrentLimit;
  /**
   * @default "{{{branchPrefix}}}{{{additionalBranchPrefix}}}{{{branchTopic}}}"
   */
  branchName?: BranchName;
  /**
   * @default false
   */
  branchNameStrict?: BranchNameStrict;
  /**
   * @default "renovate/"
   */
  branchPrefix?: BranchPrefix;
  /**
   * @default "renovate/"
   */
  branchPrefixOld?: BranchPrefixOld;
  branchTopic?: BranchTopic;
  buildkite?: Buildkite;
  buildpacks?: Buildpacks;
  bumpVersion?: BumpVersion;
  /**
   * @default []
   */
  bumpVersions?: BumpVersions;
  bun?: Bun;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.bun-version$/"],"versioning":"npm"}
   */
  'bun-version'?: BunVersion;
  /**
   * @default {"managerFilePatterns":["/(^|/)Gemfile$/"],"versioning":"ruby"}
   */
  bundler?: Bundler;
  cacheDir?: CacheDir;
  /**
   * @default 10080
   */
  cacheHardTtlMinutes?: CacheHardTtlMinutes;
  /**
   * @default false
   */
  cachePrivatePackages?: CachePrivatePackages;
  /**
   * An object that contains cache namespace TTL override values.
   * See also: https://docs.renovatebot.com/self-hosted-configuration/#cachettloverride
   *
   * @default {}
   */
  cacheTtlOverride?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * @default {"managerFilePatterns":["/\\.cake$/"]}
   */
  cake?: Cake;
  /**
   * @default {"commitMessageTopic":"Rust crate {{depName}}","managerFilePatterns":["/(^|/)Cargo\\.toml$/"]}
   */
  cargo?: Cargo;
  /**
   * @default {"managerFilePatterns":[],"versioning":"semver"}
   */
  cdnurl?: Cdnurl;
  /**
   * @default []
   */
  checkedBranches?: CheckedBranches;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.circleci/.+\\.ya?ml$/"]}
   */
  circleci?: Circleci;
  /**
   * @default false
   */
  cloneSubmodules?: CloneSubmodules;
  /**
   * @default ["*"]
   */
  cloneSubmodulesFilter?: CloneSubmodulesFilter;
  /**
   * @default {"managerFilePatterns":["/(^|/)cloudbuild\\.ya?ml/"]}
   */
  cloudbuild?: Cloudbuild;
  /**
   * @default {"managerFilePatterns":["/(^|/)Podfile$/"],"versioning":"ruby"}
   */
  cocoapods?: Cocoapods;
  commitBody?: CommitBody;
  /**
   * @default false
   */
  commitBodyTable?: CommitBodyTable;
  /**
   * @default 0
   */
  commitHourlyLimit?: CommitHourlyLimit;
  commitMessage?: CommitMessage;
  /**
   * @default "Update"
   */
  commitMessageAction?: CommitMessageAction;
  commitMessageExtra?: CommitMessageExtra;
  /**
   * @default "auto"
   */
  commitMessageLowerCase?: CommitMessageLowerCase;
  commitMessagePrefix?: CommitMessagePrefix;
  commitMessageSuffix?: CommitMessageSuffix;
  /**
   * @default "dependency {{depName}}"
   */
  commitMessageTopic?: CommitMessageTopic;
  /**
   * @default null
   */
  commitTrailers?: CommitTrailers;
  /**
   * @default {"managerFilePatterns":["/(^|/)([\\w-]*)composer\\.json$/"],"versioning":"composer"}
   */
  composer?: Composer;
  /**
   * @default []
   */
  composerIgnorePlatformReqs?: ComposerIgnorePlatformReqs;
  /**
   * @default {"managerFilePatterns":["/(^|/)conanfile\\.(txt|py)$/"],"datasource":"conan","versioning":"conan"}
   */
  conan?: Conan;
  /**
   * @default false
   */
  confidential?: Confidential;
  /**
   * @default null
   */
  configFileNames?: ConfigFileNames;
  /**
   * @default false
   */
  configMigration?: ConfigMigration;
  /**
   * @default false
   */
  configValidationError?: ConfigValidationError;
  /**
   * @default false
   */
  configWarningReuseIssue?: ConfigWarningReuseIssue;
  /**
   * @default {}
   */
  constraints?: Constraints;
  /**
   * @default "none"
   */
  constraintsFiltering?: ConstraintsFiltering;
  /**
   * @default {}
   */
  constraintsVersioning?: ConstraintsVersioning;
  containerbaseDir?: ContainerbaseDir;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.copier-answers(\\..+)?\\.ya?ml/"],"versioning":"pep440"}
   */
  copier?: Copier;
  /**
   * @default {"managerFilePatterns":["/(^|/)cpanfile$/"]}
   */
  cpanfile?: Cpanfile;
  /**
   * @default {"managerFilePatterns":[]}
   */
  crossplane?: Crossplane;
  /**
   * @default {"managerFilePatterns":["/^\\.crow(?:/[^/]+)?\\.ya?ml$/"]}
   */
  crow?: Crow;
  /**
   * @default {}
   */
  customDatasources?: CustomDatasources;
  /**
   * Custom environment variables for child processes and sidecar Docker containers.
   * See also: https://docs.renovatebot.com/self-hosted-configuration/#customenvvariables
   *
   * @default {}
   */
  customEnvVariables?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * @default []
   */
  customManagers?: CustomManagers;
  /**
   * @default {}
   */
  customizeDashboard?: CustomizeDashboard;
  /**
   * @default null
   */
  defaultRegistryUrls?: DefaultRegistryUrls;
  /**
   * @default false
   */
  deleteAdditionalConfigFile?: DeleteAdditionalConfigFile;
  /**
   * @default false
   */
  deleteConfigFile?: DeleteConfigFile;
  deno?: Deno;
  /**
   * @default false
   */
  dependencyDashboard?: DependencyDashboard;
  /**
   * @default false
   */
  dependencyDashboardApproval?: DependencyDashboardApproval;
  /**
   * @default false
   */
  dependencyDashboardAutoclose?: DependencyDashboardAutoclose;
  /**
   * @default null
   */
  dependencyDashboardCategory?: DependencyDashboardCategory;
  dependencyDashboardFooter?: DependencyDashboardFooter;
  dependencyDashboardHeader?: DependencyDashboardHeader;
  /**
   * @default null
   */
  dependencyDashboardLabels?: DependencyDashboardLabels;
  /**
   * @default "none"
   */
  dependencyDashboardOSVVulnerabilitySummary?: DependencyDashboardOSVVulnerabilitySummary;
  /**
   * @default true
   */
  dependencyDashboardReportAbandonment?: DependencyDashboardReportAbandonment;
  /**
   * @default "Dependency Dashboard"
   */
  dependencyDashboardTitle?: DependencyDashboardTitle;
  /**
   * @default {"managerFilePatterns":["/(^|/)(?:deps|bb)\\.edn$/"],"versioning":"maven"}
   */
  'deps-edn'?: DepsEdn;
  description?: Description;
  /**
   * @default false
   */
  detectGlobalManagerConfig?: DetectGlobalManagerConfig;
  /**
   * @default false
   */
  detectHostRulesFromEnv?: DetectHostRulesFromEnv;
  /**
   * @default {"managerFilePatterns":["/(^|/)devbox\\.json$/"]}
   */
  devbox?: Devbox;
  /**
   * @default {"managerFilePatterns":["/^.devcontainer/devcontainer.json$/","/^.devcontainer.json$/"]}
   */
  devcontainer?: Devcontainer;
  digest?: Digest;
  /**
   * @default {"managerFilePatterns":["/(^|/)(?:docker-)?compose[^/]*\\.ya?ml$/"]}
   */
  'docker-compose'?: DockerCompose;
  /**
   * @default "renovate_"
   */
  dockerChildPrefix?: DockerChildPrefix;
  dockerCliOptions?: DockerCliOptions;
  /**
   * @default 20
   */
  dockerMaxPages?: DockerMaxPages;
  /**
   * @default "ghcr.io/renovatebot/base-image:13.78.1"
   */
  dockerSidecarImage?: DockerSidecarImage;
  /**
   * @default "12021"
   */
  dockerUser?: DockerUser;
  dockerfile?: Dockerfile;
  /**
   * @default false
   */
  draftPR?: DraftPR;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.drone\\.yml$/"]}
   */
  droneci?: Droneci;
  /**
   * @default null
   */
  dryRun?: DryRun;
  /**
   * @default true
   */
  enabled?: Enabled;
  enabledManagers?: EnabledManagers;
  /**
   * @default null
   */
  encrypted?: Encrypted;
  encryptedWarning?: EncryptedWarning;
  /**
   * @default null
   */
  endpoint?: Endpoint;
  /**
   * Environment variables that Renovate uses when executing package manager commands.
   * See also: https://docs.renovatebot.com/configuration-options/#env
   *
   * @default {}
   */
  env?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * @default []
   */
  excludeCommitPaths?: ExcludeCommitPaths;
  /**
   * @default 15
   */
  executionTimeout?: ExecutionTimeout;
  /**
   * @default false
   */
  expandCodeOwnersGroups?: ExpandCodeOwnersGroups;
  /**
   * @default false
   */
  exposeAllEnv?: ExposeAllEnv;
  extends?: Extends;
  extractVersion?: ExtractVersion;
  /**
   * @default "pr"
   */
  fetchChangeLogs?: FetchChangeLogs;
  /**
   * @default false
   */
  filterUnavailableUsers?: FilterUnavailableUsers;
  /**
   * @default {"managerFilePatterns":["/(^|/)fleet\\.ya?ml/"]}
   */
  fleet?: Fleet;
  /**
   * @default {"managerFilePatterns":["/(?:^|/)gotk-components\\.ya?ml$/"]}
   */
  flux?: Flux;
  followTag?: FollowTag;
  /**
   * Any configuration set in this object will force override existing settings.
   * See also: https://docs.renovatebot.com/self-hosted-configuration/#force
   */
  force?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * @default true
   */
  forceCli?: ForceCli;
  /**
   * @default true
   */
  forkCreation?: ForkCreation;
  /**
   * @default false
   */
  forkModeDisallowMaintainerEdits?: ForkModeDisallowMaintainerEdits;
  forkOrg?: ForkOrg;
  /**
   * @default "auto"
   */
  forkProcessing?: ForkProcessing;
  forkToken?: ForkToken;
  fvm?: Fvm;
  /**
   * @default {"enabled":false,"versioning":"git","managerFilePatterns":["/(^|/)\\.gitmodules$/"]}
   */
  'git-submodules'?: GitSubmodules;
  gitAuthor?: GitAuthor;
  gitIgnoredAuthors?: GitIgnoredAuthors;
  /**
   * @default false
   */
  gitLabIgnoreApprovals?: GitLabIgnoreApprovals;
  /**
   * @default ["commit","push"]
   */
  gitNoVerify?: GitNoVerify;
  gitPrivateKey?: GitPrivateKey;
  gitPrivateKeyPassphrase?: GitPrivateKeyPassphrase;
  /**
   * @default 0
   */
  gitTimeout?: GitTimeout;
  /**
   * @default "default"
   */
  gitUrl?: GitUrl;
  'github-actions'?: GithubActions;
  /**
   * @default true
   */
  githubTokenWarn?: GithubTokenWarn;
  /**
   * @default {"managerFilePatterns":["/\\.gitlab-ci\\.ya?ml$/"]}
   */
  gitlabci?: Gitlabci;
  /**
   * @default {"managerFilePatterns":["/\\.gitlab-ci\\.ya?ml$/"]}
   */
  'gitlabci-include'?: GitlabciInclude;
  /**
   * @default {"managerFilePatterns":[]}
   */
  glasskube?: Glasskube;
  /**
   * @default {"managerFilePatterns":["/(^|/)gleam.toml$/"],"versioning":"hex"}
   */
  gleam?: Gleam;
  globalExtends?: GlobalExtends;
  /**
   * @default ["./..."]
   */
  goGetDirs?: GoGetDirs;
  /**
   * @default {"managerFilePatterns":["/(^|/)go\\.mod$/"],"pinDigests":false}
   */
  gomod?: Gomod;
  gradle?: Gradle;
  /**
   * @default {"managerFilePatterns":["/(^|/)gradle/wrapper/gradle-wrapper\\.properties$/"],"versioning":"gradle"}
   */
  'gradle-wrapper'?: GradleWrapper;
  /**
   * Config if `groupName` is enabled.
   * See also: https://docs.renovatebot.com/configuration-options/#group
   *
   * @default {"branchTopic":"{{{groupSlug}}}","commitMessageTopic":"{{{groupName}}}"}
   */
  group?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * @default null
   */
  groupName?: GroupName;
  /**
   * @default false
   */
  groupSingleUpdates?: GroupSingleUpdates;
  /**
   * @default null
   */
  groupSlug?: GroupSlug;
  /**
   * @default null
   */
  hashedBranchLength?: HashedBranchLength;
  /**
   * @default {"managerFilePatterns":["/\\.cabal$/"],"pinDigests":false}
   */
  'haskell-cabal'?: HaskellCabal;
  'helm-requirements'?: HelmRequirements;
  'helm-values'?: HelmValues;
  helmfile?: Helmfile;
  /**
   * @default {"managerFilePatterns":[]}
   */
  helmsman?: Helmsman;
  helmv3?: Helmv3;
  hermit?: Hermit;
  /**
   * @default {"managerFilePatterns":["/(^|/)manifest\\.json$/"]}
   */
  'homeassistant-manifest'?: HomeassistantManifest;
  homebrew?: Homebrew;
  hostRules?: HostRules;
  html?: Html;
  /**
   * @default 90
   */
  httpCacheTtlDays?: HttpCacheTtlDays;
  /**
   * @default true
   */
  ignoreDeprecated?: IgnoreDeprecated;
  ignoreDeps?: IgnoreDeps;
  /**
   * @default ["**\/node_modules/**","**\/bower_components/**"]
   */
  ignorePaths?: IgnorePaths;
  /**
   * @default false
   */
  ignorePlugins?: IgnorePlugins;
  /**
   * @default false
   */
  ignorePrAuthor?: IgnorePrAuthor;
  ignorePresets?: IgnorePresets;
  ignoreReviewers?: IgnoreReviewers;
  /**
   * @default true
   */
  ignoreScripts?: IgnoreScripts;
  /**
   * @default false
   */
  ignoreTests?: IgnoreTests;
  /**
   * @default true
   */
  ignoreUnstable?: IgnoreUnstable;
  /**
   * @default false
   */
  includeMirrors?: IncludeMirrors;
  /**
   * @default []
   */
  includePaths?: IncludePaths;
  /**
   * @default false
   */
  inheritConfig?: InheritConfig;
  /**
   * @default "org-inherited-config.json"
   */
  inheritConfigFileName?: InheritConfigFileName;
  /**
   * @default "{{parentOrg}}/renovate-config"
   */
  inheritConfigRepoName?: InheritConfigRepoName;
  /**
   * @default false
   */
  inheritConfigStrict?: InheritConfigStrict;
  /**
   * @default false
   */
  internalChecksAsSuccess?: InternalChecksAsSuccess;
  /**
   * @default "strict"
   */
  internalChecksFilter?: InternalChecksFilter;
  /**
   * @default {"managerFilePatterns":["/(^|/)plugins\\.(txt|ya?ml)$/"]}
   */
  jenkins?: Jenkins;
  /**
   * Configuration object for the jsonata manager
   * See also: https://docs.renovatebot.com/configuration-options/#jsonata
   *
   * @default {"pinDigests":false}
   */
  jsonata?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * @default {"managerFilePatterns":["/(^|/)jsonnetfile\\.json$/"],"datasource":"git-tags"}
   */
  'jsonnet-bundler'?: JsonnetBundler;
  keepUpdatedLabel?: KeepUpdatedLabel;
  /**
   * @default {"managerFilePatterns":["/^.+\\.main\\.kts$/"]}
   */
  'kotlin-script'?: KotlinScript;
  /**
   * @default {"managerFilePatterns":[]}
   */
  kubernetes?: Kubernetes;
  /**
   * @default {"managerFilePatterns":["/(^|/)kustomization\\.ya?ml$/"],"pinDigests":false}
   */
  kustomize?: Kustomize;
  labels?: Labels;
  /**
   * @default {"managerFilePatterns":["/(^|/)project\\.clj$/"],"versioning":"maven"}
   */
  leiningen?: Leiningen;
  lockFileMaintenance?: LockFileMaintenance;
  /**
   * @default null
   */
  logContext?: LogContext;
  logLevelRemap?: LogLevelRemap;
  /**
   * @default {}
   */
  major?: Major;
  maven?: Maven;
  /**
   * @default {"managerFilePatterns":["/(^|\\/).mvn/wrapper/maven-wrapper.properties$/","/(^|\\/)mvnw(.cmd)?$/"]}
   */
  'maven-wrapper'?: MavenWrapper;
  /**
   * @default 500
   */
  maxMajorIncrement?: MaxMajorIncrement;
  /**
   * @default ["go","maven","npm","nuget","packagist","pypi","rubygems"]
   */
  mergeConfidenceDatasources?: MergeConfidenceDatasources;
  /**
   * @default "https://developer.mend.io/"
   */
  mergeConfidenceEndpoint?: MergeConfidenceEndpoint;
  /**
   * @default {"managerFilePatterns":["/(^|/)package\\.js$/"]}
   */
  meteor?: Meteor;
  /**
   * @default {}
   */
  migratePresets?: MigratePresets;
  /**
   * @default null
   */
  milestone?: Milestone;
  /**
   * @default 1
   */
  minimumGroupSize?: MinimumGroupSize;
  /**
   * @default null
   */
  minimumReleaseAge?: MinimumReleaseAge;
  /**
   * @default "timestamp-required"
   */
  minimumReleaseAgeBehaviour?: MinimumReleaseAgeBehaviour;
  /**
   * @default {}
   */
  minor?: Minor;
  /**
   * @default {"managerFilePatterns":["/(^|/)Mintfile$/"]}
   */
  mint?: Mint;
  mise?: Mise;
  /**
   * @default {"managerFilePatterns":["/(^|/)mix\\.exs$/"]}
   */
  mix?: Mix;
  /**
   * @default "full"
   */
  mode?: Mode;
  nix?: Nix;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.node-version$/"],"versioning":"node"}
   */
  nodenv?: Nodenv;
  npm?: Npm;
  npmToken?: NpmToken;
  npmrc?: Npmrc;
  /**
   * @default false
   */
  npmrcMerge?: NpmrcMerge;
  nuget?: Nuget;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.nvmrc$/"],"versioning":"node","pinDigests":false}
   */
  nvm?: Nvm;
  /**
   * @default {"managerFilePatterns":[]}
   */
  ocb?: Ocb;
  onboarding?: Onboarding;
  /**
   * @default null
   */
  onboardingAutoCloseAge?: OnboardingAutoCloseAge;
  /**
   * @default "renovate/configure"
   */
  onboardingBranch?: OnboardingBranch;
  /**
   * @default null
   */
  onboardingCommitMessage?: OnboardingCommitMessage;
  /**
   * Configuration to use for onboarding PRs.
   * See also: https://docs.renovatebot.com/self-hosted-configuration/#onboardingconfig
   *
   * @default {"$schema":"https://docs.renovatebot.com/renovate-schema.json"}
   */
  onboardingConfig?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * @default "renovate.json"
   */
  onboardingConfigFileName?: OnboardingConfigFileName;
  /**
   * @default "auto"
   */
  onboardingNoDeps?: OnboardingNoDeps;
  /**
   * @default "Configure Renovate"
   */
  onboardingPrTitle?: OnboardingPrTitle;
  /**
   * @default false
   */
  onboardingRebaseCheckbox?: OnboardingRebaseCheckbox;
  /**
   * @default false
   */
  optimizeForDisabled?: OptimizeForDisabled;
  /**
   * @default {"managerFilePatterns":["/(^|/)src/main/features/.+\\.json$/"]}
   */
  osgi?: Osgi;
  /**
   * @default false
   */
  osvVulnerabilityAlerts?: OsvVulnerabilityAlerts;
  packageRules?: PackageRules;
  password?: Password;
  /**
   * @default {}
   */
  patch?: Patch;
  /**
   * @default {"managerFilePatterns":["/(^|/)pyproject\\.toml$/"]}
   */
  pep621?: Pep621;
  /**
   * @default {"managerFilePatterns":[]}
   */
  pep723?: Pep723;
  /**
   * @default false
   */
  persistRepoData?: PersistRepoData;
  pin?: Pin;
  pinDigest?: PinDigest;
  /**
   * @default false
   */
  pinDigests?: PinDigests;
  'pip-compile'?: PipCompile;
  /**
   * @default {"managerFilePatterns":["/(^|/)[\\w-]*requirements([-._]\\w+)?\\.(txt|pip)$/"]}
   */
  pip_requirements?: PipRequirements;
  /**
   * @default {"managerFilePatterns":["/(^|/)setup\\.py$/"]}
   */
  pip_setup?: PipSetup;
  /**
   * @default {"managerFilePatterns":["/(^|/)Pipfile$/"]}
   */
  pipenv?: Pipenv;
  /**
   * @default {"managerFilePatterns":["/(^|/)pyproject\\.toml$/","/(^|/)pixi\\.toml$/"]}
   */
  pixi?: Pixi;
  /**
   * @default "github"
   */
  platform?: Platform;
  /**
   * @default true
   */
  platformAutomerge?: PlatformAutomerge;
  /**
   * @default "auto"
   */
  platformCommit?: PlatformCommit;
  /**
   * @default {"managerFilePatterns":["/(^|/)pyproject\\.toml$/"]}
   */
  poetry?: Poetry;
  /**
   * @default []
   */
  postUpdateOptions?: PostUpdateOptions;
  /**
   * @default {"commands":[],"fileFilters":[],"executionMode":"update","installTools":{}}
   */
  postUpgradeTasks?: PostUpgradeTasks;
  /**
   * @default ["Package","Type","Update","Change","Pending"]
   */
  prBodyColumns?: PrBodyColumns;
  prBodyDefinitions?: PrBodyDefinitions;
  prBodyHeadingDefinitions?: PrBodyHeadingDefinitions;
  /**
   * @default []
   */
  prBodyNotes?: PrBodyNotes;
  prBodyTemplate?: PrBodyTemplate;
  /**
   * @default 100
   */
  prCacheSyncMaxPages?: PrCacheSyncMaxPages;
  /**
   * @default 0
   */
  prCommitsPerRunLimit?: PrCommitsPerRunLimit;
  /**
   * @default 10
   */
  prConcurrentLimit?: PrConcurrentLimit;
  /**
   * @default "immediate"
   */
  prCreation?: PrCreation;
  /**
   * @default "This PR has been generated by [Mend Renovate](https://github.com/renovatebot/renovate)."
   */
  prFooter?: PrFooter;
  prHeader?: PrHeader;
  /**
   * @default 2
   */
  prHourlyLimit?: PrHourlyLimit;
  /**
   * @default 25
   */
  prNotPendingHours?: PrNotPendingHours;
  /**
   * @default null
   */
  prTitle?: PrTitle;
  /**
   * @default false
   */
  prTitleStrict?: PrTitleStrict;
  'pre-commit'?: PreCommit;
  /**
   * @default false
   */
  presetCachePersistence?: PresetCachePersistence;
  /**
   * @default false
   */
  printConfig?: PrintConfig;
  privateKey?: PrivateKey;
  privateKeyOld?: PrivateKeyOld;
  privateKeyPath?: PrivateKeyPath;
  privateKeyPathOld?: PrivateKeyPathOld;
  /**
   * Environment variables to be used in global config only.
   * See also: https://docs.renovatebot.com/self-hosted-configuration/#processenv
   *
   * @default {}
   */
  processEnv?: MigratePresets;
  /**
   * Links which are used in PRs, issues and comments.
   * See also: https://docs.renovatebot.com/self-hosted-configuration/#productlinks
   */
  productLinks?: MigratePresets;
  /**
   * @default {"managerFilePatterns":["**\/.prototools"]}
   */
  proto?: Proto;
  /**
   * @default true
   */
  pruneBranchAfterAutomerge?: PruneBranchAfterAutomerge;
  /**
   * @default true
   */
  pruneStaleBranches?: PruneStaleBranches;
  /**
   * @default {"managerFilePatterns":["/(^|/)pubspec\\.ya?ml$/"]}
   */
  pub?: Pub;
  /**
   * @default {"managerFilePatterns":["/(^|/)Puppetfile$/"]}
   */
  puppet?: Puppet;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.python-version$/"],"versioning":"docker","pinDigests":false}
   */
  pyenv?: Pyenv;
  /**
   * @default {"managerFilePatterns":["/.+\\.container$/","/.+\\.image$/","/.+\\.volume$/"]}
   */
  quadlet?: Quadlet;
  /**
   * @default "auto"
   */
  rangeStrategy?: RangeStrategy;
  /**
   * @default false
   */
  rebaseAllOpenBranches?: RebaseAllOpenBranches;
  /**
   * @default "rebase"
   */
  rebaseLabel?: RebaseLabel;
  /**
   * @default "auto"
   */
  rebaseWhen?: RebaseWhen;
  /**
   * @default "auto"
   */
  recreateWhen?: RecreateWhen;
  redisPrefix?: RedisPrefix;
  redisUrl?: RedisUrl;
  /**
   * Configuration object for the regex manager
   * See also: https://docs.renovatebot.com/configuration-options/#regex
   *
   * @default {"pinDigests":false}
   */
  regex?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Aliases for registries.
   * See also: https://docs.renovatebot.com/configuration-options/#registryaliases
   *
   * @default {}
   */
  registryAliases?: MigratePresets;
  /**
   * @default null
   */
  registryUrls?: RegistryUrls;
  'renovate-config'?: RenovateConfig;
  replacement?: Replacement;
  /**
   * @default "replace"
   */
  replacementApproach?: ReplacementApproach;
  /**
   * @default false
   */
  reportFormatting?: ReportFormatting;
  /**
   * @default null
   */
  reportPath?: ReportPath;
  /**
   * @default null
   */
  reportType?: ReportType;
  repositories?: Repositories;
  /**
   * @default "disabled"
   */
  repositoryCache?: RepositoryCache;
  /**
   * @default false
   */
  repositoryCacheForceLocal?: RepositoryCacheForceLocal;
  /**
   * @default "local"
   */
  repositoryCacheType?: RepositoryCacheType;
  /**
   * @default "required"
   */
  requireConfig?: RequireConfig;
  /**
   * @default true
   */
  respectLatest?: RespectLatest;
  reviewers?: Reviewers;
  /**
   * @default false
   */
  reviewersFromCodeOwners?: ReviewersFromCodeOwners;
  /**
   * @default null
   */
  reviewersSampleSize?: ReviewersSampleSize;
  rollback?: Rollback;
  /**
   * @default false
   */
  rollbackPrs?: RollbackPrs;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.ruby-version$/"],"versioning":"ruby"}
   */
  'ruby-version'?: RubyVersion;
  /**
   * @default {"managerFilePatterns":["/(^|/)runtime.txt$/"],"pinDigests":false}
   */
  'runtime-version'?: RuntimeVersion;
  /**
   * @default {"commitMessageTopic":"Rust","managerFilePatterns":["/(^|/)rust-toolchain(\\.toml)?$/"]}
   */
  'rust-toolchain'?: RustToolchain;
  s3Endpoint?: S3Endpoint;
  /**
   * @default false
   */
  s3PathStyle?: S3PathStyle;
  sbt?: Sbt;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.scalafmt.conf$/"]}
   */
  scalafmt?: Scalafmt;
  /**
   * @default ["at any time"]
   */
  schedule?: Schedule;
  /**
   * Object which holds secret name/value pairs.
   * See also: https://docs.renovatebot.com/self-hosted-configuration/#secrets
   *
   * @default {}
   */
  secrets?: MigratePresets;
  /**
   * @default "deps"
   */
  semanticCommitScope?: SemanticCommitScope;
  /**
   * @default "chore"
   */
  semanticCommitType?: SemanticCommitType;
  /**
   * @default "auto"
   */
  semanticCommits?: SemanticCommits;
  /**
   * @default true
   */
  separateMajorMinor?: SeparateMajorMinor;
  /**
   * @default false
   */
  separateMinorPatch?: SeparateMinorPatch;
  /**
   * @default false
   */
  separateMultipleMajor?: SeparateMultipleMajor;
  /**
   * @default false
   */
  separateMultipleMinor?: SeparateMultipleMinor;
  /**
   * @default {"managerFilePatterns":["/(^|/)setup\\.cfg$/"],"versioning":"pep440"}
   */
  'setup-cfg'?: SetupCfg;
  /**
   * @default false
   */
  skipArtifactsUpdate?: SkipArtifactsUpdate;
  /**
   * @default null
   */
  skipInstalls?: SkipInstalls;
  /**
   * @default {"managerFilePatterns":["/(^|/)smithy-build\\.json$/"]}
   */
  smithy?: Smithy;
  /**
   * Custom strings to use as status check names.
   * See also: https://docs.renovatebot.com/configuration-options/#statuschecknames
   */
  statusCheckNames?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Control when each Renovate status check is set on branches. Keys match `statusCheckNames`.
   * See also: https://docs.renovatebot.com/configuration-options/#statuscheckwhen
   */
  statusCheckWhen?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * @default "stop-updating"
   */
  stopUpdatingLabel?: StopUpdatingLabel;
  /**
   * @default []
   */
  suppressNotifications?: SuppressNotifications;
  /**
   * @default {"managerFilePatterns":[]}
   */
  sveltos?: Sveltos;
  /**
   * @default {"managerFilePatterns":["/(^|/)Package\\.swift/"],"versioning":"swift","pinDigests":false}
   */
  swift?: Swift;
  /**
   * @default {"managerFilePatterns":[]}
   */
  tekton?: Tekton;
  terraform?: Terraform;
  'terraform-version'?: TerraformVersion;
  terragrunt?: Terragrunt;
  'terragrunt-version'?: TerragruntVersion;
  'tflint-plugin'?: TflintPlugin;
  timezone?: Timezone;
  token?: Token;
  /**
   * @default {"jvmMaxMemory":512,"jvmMemory":512}
   */
  toolSettings?: ToolSettings;
  /**
   * @default {"managerFilePatterns":["/^\\.travis\\.ya?ml$/"],"major":{"enabled":false},"versioning":"node"}
   */
  travis?: Travis;
  /**
   * @default {"managerFilePatterns":["/\\.typ$/"]}
   */
  typst?: Typst;
  /**
   * @default true
   */
  unicodeEmoji?: UnicodeEmoji;
  /**
   * @default {"managerFilePatterns":["**\/ProjectSettings/ProjectVersion.txt"]}
   */
  unity3d?: Unity3D;
  /**
   * @default false
   */
  updateInternalDeps?: UpdateInternalDeps;
  /**
   * @default true
   */
  updateNotScheduled?: UpdateNotScheduled;
  /**
   * @default true
   */
  updatePinnedDependencies?: UpdatePinnedDependencies;
  /**
   * @default "none"
   */
  useBaseBranchConfig?: UseBaseBranchConfig;
  /**
   * @default true
   */
  useCloudMetadataServices?: UseCloudMetadataServices;
  /**
   * @default "Renovate/{{renovateVersion}} (https://github.com/renovatebot/renovate)"
   */
  userAgent?: UserAgent;
  userStrings?: UserStrings;
  username?: Username;
  /**
   * Object which holds variable name/value pairs.
   * See also: https://docs.renovatebot.com/self-hosted-configuration/#variables
   *
   * @default {}
   */
  variables?: MigratePresets;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.vela\\.ya?ml$/"]}
   */
  velaci?: Velaci;
  /**
   * @default {"commitMessageTopic":"vendir {{depName}}","managerFilePatterns":["/(^|/)vendir\\.yml$/"]}
   */
  vendir?: Vendir;
  versionCompatibility?: VersionCompatibility;
  versioning?: Versioning;
  vulnerabilityAlerts?: VulnerabilityAlerts;
  /**
   * @default {"managerFilePatterns":["/^\\.woodpecker(?:/[^/]+)?\\.ya?ml$/"]}
   */
  woodpecker?: Woodpecker;
  writeDiscoveredRepos?: WriteDiscoveredRepos;
  /**
   * @default {"managerFilePatterns":["**\/project.yml"],"pinDigests":false}
   */
  xcodegen?: Xcodegen;
  [k: string]: unknown | undefined;
} | null;
/**
 * Warning text to use if encrypted config is found.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#encryptedwarning
 */
export type EncryptedWarning = string;
/**
 * Custom endpoint to use.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#endpoint
 */
export type Endpoint = string | null;
/**
 * A file matching any of these glob patterns will not be committed, even if the file has been updated.
 * See also: https://docs.renovatebot.com/configuration-options/#excludecommitpaths
 */
export type ExcludeCommitPaths = string[];
/**
 * Default execution timeout in minutes for child processes Renovate creates.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#executiontimeout
 */
export type ExecutionTimeout = number;
/**
 * Expand the configured code owner groups into a full list of group members.
 * See also: https://docs.renovatebot.com/configuration-options/#expandcodeownersgroups
 */
export type ExpandCodeOwnersGroups = boolean;
/**
 * Set this to `true` to allow passing of all environment variables to package managers.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#exposeallenv
 */
export type ExposeAllEnv = boolean;
/**
 * Configuration presets to use or extend.
 * See also: https://docs.renovatebot.com/configuration-options/#extends
 */
export type Extends =
  | (
      | 'config:best-practices'
      | 'config:recommended'
      | 'mergeConfidence:all-badges'
      | 'abandonments:recommended'
      | 'group:all'
      | 'replacements:all'
      | 'security:minimumReleaseAgeNpm'
      | 'security:only-security-updates'
      | (string & {})
    )[]
  | string;
/**
 * A regex (`re2`) to extract a version from a datasource's raw version string.
 * See also: https://docs.renovatebot.com/configuration-options/#extractversion
 */
export type ExtractVersion = string;
/**
 * Controls if and when changelogs/release notes are fetched.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesfetchchangelogs
 */
export type FetchChangeLogs = 'off' | 'branch' | 'pr';
/**
 * Filter reviewers and assignees based on their availability.
 * See also: https://docs.renovatebot.com/configuration-options/#filterunavailableusers
 */
export type FilterUnavailableUsers = boolean;
/**
 * Configuration object for the fleet manager
 * See also: https://docs.renovatebot.com/configuration-options/#fleet
 */
export type Fleet = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the flux manager
 * See also: https://docs.renovatebot.com/configuration-options/#flux
 */
export type Flux = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * If defined, packages will follow this release tag exactly.
 * See also: https://docs.renovatebot.com/configuration-options/#followtag
 */
export type FollowTag = string;
/**
 * Decides if CLI configuration options are moved to the `force` config section.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#forcecli
 */
export type ForceCli = boolean;
/**
 * Whether to create forks as needed at runtime when running in "fork mode".
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#forkcreation
 */
export type ForkCreation = boolean;
/**
 * Disallow maintainers to push to Renovate pull requests when running in fork mode.
 * See also: https://docs.renovatebot.com/configuration-options/#forkmodedisallowmaintaineredits
 */
export type ForkModeDisallowMaintainerEdits = boolean;
/**
 * The preferred organization to create or find forked repositories, when in fork mode.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#forkorg
 */
export type ForkOrg = string;
/**
 * Whether to process forked repositories. By default, all forked repositories are skipped when in `autodiscover` mode.
 * See also: https://docs.renovatebot.com/configuration-options/#forkprocessing
 */
export type ForkProcessing = 'auto' | 'enabled' | 'disabled';
/**
 * Set a personal access token here to enable "fork mode".
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#forktoken
 */
export type ForkToken = string;
/**
 * Configuration object for the fvm manager
 * See also: https://docs.renovatebot.com/configuration-options/#fvm
 */
export type Fvm = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the git-submodules manager
 * See also: https://docs.renovatebot.com/configuration-options/#git-submodules
 */
export type GitSubmodules = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Author to use for Git commits. Must conform to [RFC5322](https://datatracker.ietf.org/doc/html/rfc5322).
 * See also: https://docs.renovatebot.com/configuration-options/#gitauthor
 */
export type GitAuthor = string;
/**
 * Git authors which are ignored by Renovate. Must conform to [RFC5322](https://datatracker.ietf.org/doc/html/rfc5322).
 * See also: https://docs.renovatebot.com/configuration-options/#gitignoredauthors
 */
export type GitIgnoredAuthors = string[];
/**
 * Ignore approval rules for MRs created by Renovate, which is useful for automerge.
 * See also: https://docs.renovatebot.com/configuration-options/#gitlabignoreapprovals
 */
export type GitLabIgnoreApprovals = boolean;
/**
 * Which Git commands will be run with the `--no-verify` option.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#gitnoverify
 */
export type GitNoVerify = ('commit' | 'push' | (string & {}))[] | ('commit' | 'push' | (string & {}));
/**
 * PGP key to use for signing Git commits.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#gitprivatekey
 */
export type GitPrivateKey = string;
/**
 * Passphrase for the `gitPrivateKey`
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#gitprivatekeypassphrase
 */
export type GitPrivateKeyPassphrase = string;
/**
 * Configure the timeout with a number of milliseconds to wait for a Git task.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#gittimeout
 */
export type GitTimeout = number;
/**
 * Overrides the default resolution for Git remote, e.g. to switch GitLab from HTTPS to SSH-based.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#giturl
 */
export type GitUrl = 'default' | 'ssh' | 'endpoint';
/**
 * Configuration object for the github-actions manager
 * See also: https://docs.renovatebot.com/configuration-options/#github-actions
 */
export type GithubActions = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Display warnings about GitHub token not being set.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#githubtokenwarn
 */
export type GithubTokenWarn = boolean;
/**
 * Configuration object for the gitlabci manager
 * See also: https://docs.renovatebot.com/configuration-options/#gitlabci
 */
export type Gitlabci = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the gitlabci-include manager
 * See also: https://docs.renovatebot.com/configuration-options/#gitlabci-include
 */
export type GitlabciInclude = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the glasskube manager
 * See also: https://docs.renovatebot.com/configuration-options/#glasskube
 */
export type Glasskube = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the gleam manager
 * See also: https://docs.renovatebot.com/configuration-options/#gleam
 */
export type Gleam = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration presets to use or extend for a self-hosted config.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#globalextends
 */
export type GlobalExtends = string[];
/**
 * Directory pattern to run `go get` on.
 * See also: https://docs.renovatebot.com/configuration-options/#gogetdirs
 */
export type GoGetDirs = string[];
/**
 * Configuration object for the gomod manager
 * See also: https://docs.renovatebot.com/configuration-options/#gomod
 */
export type Gomod = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the gradle manager
 * See also: https://docs.renovatebot.com/configuration-options/#gradle
 */
export type Gradle = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the gradle-wrapper manager
 * See also: https://docs.renovatebot.com/configuration-options/#gradle-wrapper
 */
export type GradleWrapper = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Human understandable name for the dependency group.
 * See also: https://docs.renovatebot.com/configuration-options/#groupname
 */
export type GroupName = string | null;
/**
 * Apply group settings even when the group contains only one update.
 * See also: https://docs.renovatebot.com/configuration-options/#groupsingleupdates
 */
export type GroupSingleUpdates = boolean;
/**
 * Slug to use for group (e.g. in branch name). Slug is calculated from `groupName` if `null`.
 * See also: https://docs.renovatebot.com/configuration-options/#groupslug
 */
export type GroupSlug = string | null;
/**
 * If enabled, branch names will use a hashing function to ensure each branch has that length.
 * See also: https://docs.renovatebot.com/configuration-options/#hashedbranchlength
 */
export type HashedBranchLength = number | null;
/**
 * Configuration object for the haskell-cabal manager
 * See also: https://docs.renovatebot.com/configuration-options/#haskell-cabal
 */
export type HaskellCabal = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the helm-requirements manager
 * See also: https://docs.renovatebot.com/configuration-options/#helm-requirements
 */
export type HelmRequirements = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the helm-values manager
 * See also: https://docs.renovatebot.com/configuration-options/#helm-values
 */
export type HelmValues = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the helmfile manager
 * See also: https://docs.renovatebot.com/configuration-options/#helmfile
 */
export type Helmfile = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the helmsman manager
 * See also: https://docs.renovatebot.com/configuration-options/#helmsman
 */
export type Helmsman = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the helmv3 manager
 * See also: https://docs.renovatebot.com/configuration-options/#helmv3
 */
export type Helmv3 = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the hermit manager
 * See also: https://docs.renovatebot.com/configuration-options/#hermit
 */
export type Hermit = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the homeassistant-manifest manager
 * See also: https://docs.renovatebot.com/configuration-options/#homeassistant-manifest
 */
export type HomeassistantManifest = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the homebrew manager
 * See also: https://docs.renovatebot.com/configuration-options/#homebrew
 */
export type Homebrew = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * A list of HTTP status codes safe to ignore even when `abortOnError=true`.
 * See also: https://docs.renovatebot.com/configuration-options/#hostrulesabortignorestatuscodes
 */
export type AbortIgnoreStatusCodes = number[];
/**
 * If enabled, Renovate aborts its run when HTTP request errors occur.
 * See also: https://docs.renovatebot.com/configuration-options/#hostrulesabortonerror
 */
export type AbortOnError = boolean;
/**
 * A list of package managers to enable artifact auth. Only managers on the list are enabled. All are enabled if `null`.
 * See also: https://docs.renovatebot.com/configuration-options/#hostrulesartifactauth
 */
export type ArtifactAuth = 'composer'[] | null;
/**
 * Authentication type for HTTP header. e.g. `"Bearer"` or `"Basic"`. Use `"Token-Only"` to use only the token without an authorization type.
 * See also: https://docs.renovatebot.com/configuration-options/#hostrulesauthtype
 */
export type AuthType = string;
/**
 * Limit concurrent requests per host.
 * See also: https://docs.renovatebot.com/configuration-options/#hostrulesconcurrentrequestlimit
 */
export type ConcurrentRequestLimit = number | null;
/**
 * Enable got DNS cache.
 * See also: https://docs.renovatebot.com/configuration-options/#hostrulesdnscache
 */
export type DnsCache = boolean;
/**
 * Enable got HTTP/2 support.
 * See also: https://docs.renovatebot.com/configuration-options/#hostrulesenablehttp2
 */
export type EnableHttp2 = boolean;
/**
 * hostType for a package rule. Can be a platform name or a datasource name.
 * See also: https://docs.renovatebot.com/configuration-options/#hostruleshosttype
 */
export type HostType = string;
/**
 * The certificate chains in PEM format.
 * See also: https://docs.renovatebot.com/configuration-options/#hostruleshttpscertificate
 */
export type HttpsCertificate = string | null;
/**
 * The overriding trusted CA certificate.
 * See also: https://docs.renovatebot.com/configuration-options/#hostruleshttpscertificateauthority
 */
export type HttpsCertificateAuthority = string | null;
/**
 * The private key in PEM format.
 * See also: https://docs.renovatebot.com/configuration-options/#hostruleshttpsprivatekey
 */
export type HttpsPrivateKey = string | null;
/**
 * Explicitly turn on insecure Docker registry access (HTTP).
 * See also: https://docs.renovatebot.com/configuration-options/#hostrulesinsecureregistry
 */
export type InsecureRegistry = boolean;
/**
 * Enable HTTP keep-alive for hosts.
 * See also: https://docs.renovatebot.com/configuration-options/#hostruleskeepalive
 */
export type KeepAlive = boolean;
/**
 * A domain name, host name or base URL to match against.
 * See also: https://docs.renovatebot.com/configuration-options/#hostrulesmatchhost
 */
export type MatchHost = string;
/**
 * Limit requests rate per host.
 * See also: https://docs.renovatebot.com/configuration-options/#hostrulesmaxrequestspersecond
 */
export type MaxRequestsPerSecond = number;
/**
 * Maximum retry-after header value to wait for before retrying a failed request.
 * See also: https://docs.renovatebot.com/configuration-options/#hostrulesmaxretryafter
 */
export type MaxRetryAfter = number;
/**
 * Match against requests that only read data and do not mutate anything.
 * See also: https://docs.renovatebot.com/configuration-options/#hostrulesreadonly
 */
export type ReadOnly = boolean;
/**
 * Timeout (in milliseconds) for queries to external endpoints.
 * See also: https://docs.renovatebot.com/configuration-options/#hostrulestimeout
 */
export type Timeout = number;
/**
 * Host rules/configuration including credentials.
 * See also: https://docs.renovatebot.com/configuration-options/#hostrules
 */
export type HostRules = {
  description?: string[] | string;
  abortIgnoreStatusCodes?: AbortIgnoreStatusCodes;
  /**
   * @default false
   */
  abortOnError?: AbortOnError;
  /**
   * @default null
   */
  artifactAuth?: ArtifactAuth;
  /**
   * @default "Bearer"
   */
  authType?: AuthType;
  /**
   * @default null
   */
  concurrentRequestLimit?: ConcurrentRequestLimit;
  /**
   * @default false
   */
  dnsCache?: DnsCache;
  /**
   * @default false
   */
  enableHttp2?: EnableHttp2;
  /**
   * @default true
   */
  enabled?: Enabled;
  /**
   * Put fields to be forwarded to the HTTP request headers in the headers config option.
   * See also: https://docs.renovatebot.com/configuration-options/#hostrulesheaders
   */
  headers?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  hostType?: HostType;
  /**
   * @default null
   */
  httpsCertificate?: HttpsCertificate;
  /**
   * @default null
   */
  httpsCertificateAuthority?: HttpsCertificateAuthority;
  /**
   * @default null
   */
  httpsPrivateKey?: HttpsPrivateKey;
  /**
   * @default false
   */
  insecureRegistry?: InsecureRegistry;
  /**
   * @default false
   */
  keepAlive?: KeepAlive;
  matchHost?: MatchHost;
  /**
   * @default 0
   */
  maxRequestsPerSecond?: MaxRequestsPerSecond;
  /**
   * @default 60
   */
  maxRetryAfter?: MaxRetryAfter;
  readOnly?: ReadOnly;
  timeout?: Timeout;
  [k: string]: unknown | undefined;
}[];
/**
 * Configuration object for the html manager
 * See also: https://docs.renovatebot.com/configuration-options/#html
 */
export type Html = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Maximum duration in days to keep HTTP cache entries.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#httpcachettldays
 */
export type HttpCacheTtlDays = number;
/**
 * Avoid upgrading from a non-deprecated version to a deprecated one.
 * See also: https://docs.renovatebot.com/configuration-options/#ignoredeprecated
 */
export type IgnoreDeprecated = boolean;
/**
 * Dependencies to ignore.
 * See also: https://docs.renovatebot.com/configuration-options/#ignoredeps
 */
export type IgnoreDeps = string[];
/**
 * Skip any package file whose path matches one of these. Can be a string or glob pattern.
 * See also: https://docs.renovatebot.com/configuration-options/#ignorepaths
 */
export type IgnorePaths = string[];
/**
 * Set this to `true` if `allowPlugins=true` but you wish to skip running plugins when updating lock files.
 * See also: https://docs.renovatebot.com/configuration-options/#ignoreplugins
 */
export type IgnorePlugins = boolean;
/**
 * Set to `true` to fetch the entire list of PRs instead of only those authored by the Renovate user.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#ignoreprauthor
 */
export type IgnorePrAuthor = boolean;
/**
 * A list of presets to ignore, including any that are nested inside an `extends` array.
 * See also: https://docs.renovatebot.com/configuration-options/#ignorepresets
 */
export type IgnorePresets = string[] | string;
/**
 * Reviewers to be ignored in PR reviewers presence (either username or email address depending on the platform).
 * See also: https://docs.renovatebot.com/configuration-options/#ignorereviewers
 */
export type IgnoreReviewers = string[];
/**
 * Set this to `false` if `allowScripts=true` and you wish to run scripts when updating lock files.
 * See also: https://docs.renovatebot.com/configuration-options/#ignorescripts
 */
export type IgnoreScripts = boolean;
/**
 * Set to `true` to enable automerging without tests.
 * See also: https://docs.renovatebot.com/configuration-options/#ignoretests
 */
export type IgnoreTests = boolean;
/**
 * Ignore versions with unstable SemVer.
 * See also: https://docs.renovatebot.com/configuration-options/#ignoreunstable
 */
export type IgnoreUnstable = boolean;
/**
 * Whether to process repositories that are mirrors. By default, repositories that are mirrors are skipped.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#includemirrors
 */
export type IncludeMirrors = boolean;
/**
 * Include package files only within these defined paths.
 * See also: https://docs.renovatebot.com/configuration-options/#includepaths
 */
export type IncludePaths = string[];
/**
 * If `true`, Renovate will inherit configuration from the `inheritConfigFileName` file in `inheritConfigRepoName`.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#inheritconfig
 */
export type InheritConfig = boolean;
/**
 * Renovate will look for this config file name in the `inheritConfigRepoName`.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#inheritconfigfilename
 */
export type InheritConfigFileName = string;
/**
 * Renovate will look in this repo for the `inheritConfigFileName`.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#inheritconfigreponame
 */
export type InheritConfigRepoName = string;
/**
 * If `true`, any `inheritedConfig` fetch error will result in an aborted run.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#inheritconfigstrict
 */
export type InheritConfigStrict = boolean;
/**
 * Whether to consider passing internal checks such as `minimumReleaseAge` when determining branch status.
 * See also: https://docs.renovatebot.com/configuration-options/#internalchecksassuccess
 */
export type InternalChecksAsSuccess = boolean;
/**
 * When and how to filter based on internal checks.
 * See also: https://docs.renovatebot.com/configuration-options/#internalchecksfilter
 */
export type InternalChecksFilter = 'strict' | 'flexible' | 'none';
/**
 * Configuration object for the jenkins manager
 * See also: https://docs.renovatebot.com/configuration-options/#jenkins
 */
export type Jenkins = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the jsonnet-bundler manager
 * See also: https://docs.renovatebot.com/configuration-options/#jsonnet-bundler
 */
export type JsonnetBundler = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * If set, users can add this label to PRs to request they be kept updated with the base branch.
 * See also: https://docs.renovatebot.com/configuration-options/#keepupdatedlabel
 */
export type KeepUpdatedLabel = string;
/**
 * Configuration object for the kotlin-script manager
 * See also: https://docs.renovatebot.com/configuration-options/#kotlin-script
 */
export type KotlinScript = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the kubernetes manager
 * See also: https://docs.renovatebot.com/configuration-options/#kubernetes
 */
export type Kubernetes = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the kustomize manager
 * See also: https://docs.renovatebot.com/configuration-options/#kustomize
 */
export type Kustomize = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Labels to set in Pull Request.
 * See also: https://docs.renovatebot.com/configuration-options/#labels
 */
export type Labels = string[];
/**
 * Configuration object for the leiningen manager
 * See also: https://docs.renovatebot.com/configuration-options/#leiningen
 */
export type Leiningen = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration for lock file maintenance.
 * See also: https://docs.renovatebot.com/configuration-options/#lockfilemaintenance
 */
export type LockFileMaintenance = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Add a global or per-repo log context to each log entry.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#logcontext
 */
export type LogContext = string | null;
/**
 * Regex/minimatch expression to match against log message.
 * See also: https://docs.renovatebot.com/configuration-options/#loglevelremapmatchmessage
 */
export type MatchMessage = string;
/**
 * New log level to use if matchMessage matches.
 * See also: https://docs.renovatebot.com/configuration-options/#loglevelremapnewloglevel
 */
export type NewLogLevel = 'trace' | 'debug' | 'info' | 'warn' | 'error' | 'fatal';
/**
 * Remap log levels to different levels.
 * See also: https://docs.renovatebot.com/configuration-options/#loglevelremap
 */
export type LogLevelRemap = {
  description?: string[] | string;
  matchMessage?: MatchMessage;
  newLogLevel?: NewLogLevel;
  [k: string]: unknown | undefined;
}[];
/**
 * Configuration to apply when an update type is `major`.
 * See also: https://docs.renovatebot.com/configuration-options/#major
 */
export type Major = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the maven manager
 * See also: https://docs.renovatebot.com/configuration-options/#maven
 */
export type Maven = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the maven-wrapper manager
 * See also: https://docs.renovatebot.com/configuration-options/#maven-wrapper
 */
export type MavenWrapper = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Limit the maximum major version increment allowed. Set to 0 to disable.
 * See also: https://docs.renovatebot.com/configuration-options/#maxmajorincrement
 */
export type MaxMajorIncrement = number;
/**
 * If set, Renovate will query the merge-confidence JSON API only for datasources that are part of this list.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#mergeconfidencedatasources
 */
export type MergeConfidenceDatasources = ('go' | 'maven' | 'npm' | 'nuget' | 'packagist' | 'pypi' | 'rubygems')[];
/**
 * If set, Renovate will query this API for Merge Confidence data.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#mergeconfidenceendpoint
 */
export type MergeConfidenceEndpoint = string;
/**
 * Configuration object for the meteor manager
 * See also: https://docs.renovatebot.com/configuration-options/#meteor
 */
export type Meteor = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * The number of a milestone. If set, the milestone will be set when Renovate creates the PR.
 * See also: https://docs.renovatebot.com/configuration-options/#milestone
 */
export type Milestone = number | null;
/**
 * The minimum number of updates which must be in a group for branches to be created.
 * See also: https://docs.renovatebot.com/configuration-options/#minimumgroupsize
 */
export type MinimumGroupSize = number;
/**
 * Time required before a new release is considered stable.
 * See also: https://docs.renovatebot.com/configuration-options/#minimumreleaseage
 */
export type MinimumReleaseAge = string | null;
/**
 * When set in conjunction with `minimumReleaseAge`, controls whether the `releaseTimestamp` for a dependency update is required.
 * See also: https://docs.renovatebot.com/configuration-options/#minimumreleaseagebehaviour
 */
export type MinimumReleaseAgeBehaviour = 'timestamp-required' | 'timestamp-optional';
/**
 * Configuration to apply when an update type is `minor`.
 * See also: https://docs.renovatebot.com/configuration-options/#minor
 */
export type Minor = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the mint manager
 * See also: https://docs.renovatebot.com/configuration-options/#mint
 */
export type Mint = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the mise manager
 * See also: https://docs.renovatebot.com/configuration-options/#mise
 */
export type Mise = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the mix manager
 * See also: https://docs.renovatebot.com/configuration-options/#mix
 */
export type Mix = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Mode of operation.
 * See also: https://docs.renovatebot.com/configuration-options/#mode
 */
export type Mode = 'full' | 'silent';
/**
 * Configuration object for the nix manager
 * See also: https://docs.renovatebot.com/configuration-options/#nix
 */
export type Nix = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the nodenv manager
 * See also: https://docs.renovatebot.com/configuration-options/#nodenv
 */
export type Nodenv = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the npm manager
 * See also: https://docs.renovatebot.com/configuration-options/#npm
 */
export type Npm = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * npm token used to authenticate with the default registry.
 * See also: https://docs.renovatebot.com/configuration-options/#npmtoken
 */
export type NpmToken = string;
/**
 * String copy of `.npmrc` file. Use `\n` instead of line breaks.
 * See also: https://docs.renovatebot.com/configuration-options/#npmrc
 */
export type Npmrc = string;
/**
 * Whether to merge `config.npmrc` with repo `.npmrc` content if both are found.
 * See also: https://docs.renovatebot.com/configuration-options/#npmrcmerge
 */
export type NpmrcMerge = boolean;
/**
 * Configuration object for the nuget manager
 * See also: https://docs.renovatebot.com/configuration-options/#nuget
 */
export type Nuget = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the nvm manager
 * See also: https://docs.renovatebot.com/configuration-options/#nvm
 */
export type Nvm = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the ocb manager
 * See also: https://docs.renovatebot.com/configuration-options/#ocb
 */
export type Ocb = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Require a Configuration PR first.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#onboarding
 */
export type Onboarding = boolean;
/**
 * Maximum number of days after which Renovate will stop trying to onboard the repository, and will close any existing onboarding PRs
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#onboardingautocloseage
 */
export type OnboardingAutoCloseAge = number | null;
/**
 * Change this value to override the default onboarding branch name.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#onboardingbranch
 */
export type OnboardingBranch = string;
/**
 * Change this value to override the default onboarding commit message.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#onboardingcommitmessage
 */
export type OnboardingCommitMessage = string | null;
/**
 * Change this value to override the default onboarding config file name.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#onboardingconfigfilename
 */
export type OnboardingConfigFileName = string;
/**
 * Onboard the repository even if no dependencies are found.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#onboardingnodeps
 */
export type OnboardingNoDeps = 'auto' | 'enabled' | 'disabled';
/**
 * Change this value to override the default onboarding PR title.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#onboardingprtitle
 */
export type OnboardingPrTitle = string;
/**
 * Set to enable rebase/retry markdown checkbox for onboarding PRs.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#onboardingrebasecheckbox
 */
export type OnboardingRebaseCheckbox = boolean;
/**
 * Set to `true` to perform a check for disabled config prior to cloning.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#optimizefordisabled
 */
export type OptimizeForDisabled = boolean;
/**
 * Configuration object for the osgi manager
 * See also: https://docs.renovatebot.com/configuration-options/#osgi
 */
export type Osgi = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Use vulnerability alerts from `osv.dev`.
 * See also: https://docs.renovatebot.com/configuration-options/#osvvulnerabilityalerts
 */
export type OsvVulnerabilityAlerts = boolean;
/**
 * A version range or regex pattern capturing allowed versions for dependencies.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesallowedversions
 */
export type AllowedVersions = string;
/**
 * Set a custom URL for the changelog. Renovate will put this URL in the PR body text.
 * See also: https://docs.renovatebot.com/configuration-options/#packageruleschangelogurl
 */
export type ChangelogUrl = string;
/**
 * List of strings containing exact matches (e.g. `["main"]`) and/or regex expressions (e.g. `["/^release/.* /"]`). Valid only within a `packageRules` object.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesmatchbasebranches
 */
export type MatchBaseBranches = string[] | string;
/**
 * List of categories to match (for example: `["python"]`). Valid only within a `packageRules` object.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesmatchcategories
 */
export type MatchCategories = string[] | string;
/**
 * Merge confidence levels to match against (`low`, `neutral`, `high`, `very high`). Valid only within `packageRules` object.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesmatchconfidence
 */
export type MatchConfidence =
  | ('low' | 'neutral' | 'high' | 'very high' | (string & {}))[]
  | ('low' | 'neutral' | 'high' | 'very high' | (string & {}));
/**
 * Matches the current age of the package derived from its release timestamp. Valid only within a `packageRules` object.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesmatchcurrentage
 */
export type MatchCurrentAge = string;
/**
 * A regex or glob pattern to match against the raw `currentValue` string of a dependency. Valid only within a `packageRules` object.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesmatchcurrentvalue
 */
export type MatchCurrentValue = string;
/**
 * A version, or range of versions, to match against the current version of a package. Valid only within a `packageRules` object.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesmatchcurrentversion
 */
export type MatchCurrentVersion = string;
/**
 * List of datasources to match (e.g. `["orb"]`). Valid only within a `packageRules` object.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesmatchdatasources
 */
export type MatchDatasources = string[] | string;
/**
 * Dep names to match. Valid only within a `packageRules` object.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesmatchdepnames
 */
export type MatchDepNames = string[] | string;
/**
 * List of depTypes to match (e.g. [`peerDependencies`]). Valid only within `packageRules` object.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesmatchdeptypes
 */
export type MatchDepTypes = string[] | string;
/**
 * List of patterns to match against package and lock file paths. Valid only within a `packageRules` object.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesmatchfilenames
 */
export type MatchFileNames = string[];
/**
 * A JSONata expression to match against the full config object. Valid only within a `packageRules` object.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesmatchjsonata
 */
export type MatchJsonata = string[];
/**
 * List of package managers to match (e.g. `["pipenv"]`). Valid only within a `packageRules` object.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesmatchmanagers
 */
export type MatchManagers = string[] | string;
/**
 * A regex or glob pattern to match against the raw `newValue` string of a dependency. Valid only within a `packageRules` object.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesmatchnewvalue
 */
export type MatchNewValue = string;
/**
 * Package names to match. Valid only within a `packageRules` object.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesmatchpackagenames
 */
export type MatchPackageNames = string[] | string;
/**
 * A list of URLs (or URL patterns) to match against registryUrls.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesmatchregistryurls
 */
export type MatchRegistryUrls = string[] | string;
/**
 * List of repositories to match (e.g. `["** /*-archived"]`). Valid only within a `packageRules` object.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesmatchrepositories
 */
export type MatchRepositories = string[] | string;
/**
 * A list of exact match URLs (or URL patterns) to match sourceUrl against.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesmatchsourceurls
 */
export type MatchSourceUrls = string[] | string;
/**
 * Update types to match against (`major`, `minor`, `pin`, `pinDigest`, etc). Valid only within `packageRules` object.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesmatchupdatetypes
 */
export type MatchUpdateTypes =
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
      | (string & {})
    )[]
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
      | (string & {})
    );
/**
 * Override the datasource value.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesoverridedatasource
 */
export type OverrideDatasource = string;
/**
 * Override the depName value.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesoverridedepname
 */
export type OverrideDepName = string;
/**
 * Override the packageName value.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesoverridepackagename
 */
export type OverridePackageName = string;
/**
 * Set sorting priority for PR creation. PRs with higher priority are created first, negative priority last.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesprpriority
 */
export type PrPriority = number;
/**
 * The name of the new dependency that replaces the old deprecated dependency.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesreplacementname
 */
export type ReplacementName = string;
/**
 * Controls what the replacement package name.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesreplacementnametemplate
 */
export type ReplacementNameTemplate = string;
/**
 * The version of the new dependency that replaces the old deprecated dependency.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesreplacementversion
 */
export type ReplacementVersion = string;
/**
 * Template field for the version of the new dependency that replaces the old deprecated dependency.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulesreplacementversiontemplate
 */
export type ReplacementVersionTemplate = string;
/**
 * The source directory in which the package is present at its source.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulessourcedirectory
 */
export type SourceDirectory = string;
/**
 * The source URL of the package.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerulessourceurl
 */
export type SourceUrl = string;
/**
 * Rules for matching packages.
 * See also: https://docs.renovatebot.com/configuration-options/#packagerules
 */
export type PackageRules = {
  description?: string[] | string;
  allowedVersions?: AllowedVersions;
  changelogUrl?: ChangelogUrl;
  /**
   * @default true
   */
  enabled?: Enabled;
  /**
   * @default "pr"
   */
  fetchChangeLogs?: FetchChangeLogs;
  matchBaseBranches?: MatchBaseBranches;
  matchCategories?: MatchCategories;
  matchConfidence?: MatchConfidence;
  matchCurrentAge?: MatchCurrentAge;
  matchCurrentValue?: MatchCurrentValue;
  matchCurrentVersion?: MatchCurrentVersion;
  matchDatasources?: MatchDatasources;
  matchDepNames?: MatchDepNames;
  matchDepTypes?: MatchDepTypes;
  matchFileNames?: MatchFileNames;
  matchJsonata?: MatchJsonata;
  matchManagers?: MatchManagers;
  matchNewValue?: MatchNewValue;
  matchPackageNames?: MatchPackageNames;
  matchRegistryUrls?: MatchRegistryUrls;
  matchRepositories?: MatchRepositories;
  matchSourceUrls?: MatchSourceUrls;
  matchUpdateTypes?: MatchUpdateTypes;
  overrideDatasource?: OverrideDatasource;
  overrideDepName?: OverrideDepName;
  overridePackageName?: OverridePackageName;
  /**
   * @default 0
   */
  prPriority?: PrPriority;
  replacementName?: ReplacementName;
  /**
   * @default "{{{packageName}}}"
   */
  replacementNameTemplate?: ReplacementNameTemplate;
  replacementVersion?: ReplacementVersion;
  replacementVersionTemplate?: ReplacementVersionTemplate;
  sourceDirectory?: SourceDirectory;
  sourceUrl?: SourceUrl;
  [k: string]: unknown | undefined;
}[];
/**
 * Password for authentication.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#password
 */
export type Password = string;
/**
 * Configuration to apply when an update type is `patch`.
 * See also: https://docs.renovatebot.com/configuration-options/#patch
 */
export type Patch = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the pep621 manager
 * See also: https://docs.renovatebot.com/configuration-options/#pep621
 */
export type Pep621 = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the pep723 manager
 * See also: https://docs.renovatebot.com/configuration-options/#pep723
 */
export type Pep723 = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * If set to `true`: keep repository data between runs instead of deleting the data.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#persistrepodata
 */
export type PersistRepoData = boolean;
/**
 * Configuration to apply when an update type is `pin`.
 * See also: https://docs.renovatebot.com/configuration-options/#pin
 */
export type Pin = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration to apply when pinning a digest (no change in tag/version).
 * See also: https://docs.renovatebot.com/configuration-options/#pindigest
 */
export type PinDigest = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Whether to add digests to Dockerfile source images.
 * See also: https://docs.renovatebot.com/configuration-options/#pindigests
 */
export type PinDigests = boolean;
/**
 * Configuration object for the pip-compile manager
 * See also: https://docs.renovatebot.com/configuration-options/#pip-compile
 */
export type PipCompile = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the pip_requirements manager
 * See also: https://docs.renovatebot.com/configuration-options/#pip_requirements
 */
export type PipRequirements = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the pip_setup manager
 * See also: https://docs.renovatebot.com/configuration-options/#pip_setup
 */
export type PipSetup = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the pipenv manager
 * See also: https://docs.renovatebot.com/configuration-options/#pipenv
 */
export type Pipenv = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the pixi manager
 * See also: https://docs.renovatebot.com/configuration-options/#pixi
 */
export type Pixi = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Platform type of repository.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#platform
 */
export type Platform =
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
  | 'scm-manager';
/**
 * Controls if platform-native auto-merge is used.
 * See also: https://docs.renovatebot.com/configuration-options/#platformautomerge
 */
export type PlatformAutomerge = boolean;
/**
 * Use platform API to perform commits instead of using Git directly.
 * See also: https://docs.renovatebot.com/configuration-options/#platformcommit
 */
export type PlatformCommit = 'auto' | 'disabled' | 'enabled';
/**
 * Configuration object for the poetry manager
 * See also: https://docs.renovatebot.com/configuration-options/#poetry
 */
export type Poetry = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Enable post-update options to be run after package/artifact updating.
 * See also: https://docs.renovatebot.com/configuration-options/#postupdateoptions
 */
export type PostUpdateOptions = (
  | 'bundlerConservative'
  | 'composerWithAll'
  | 'composerNoMinimalChanges'
  | 'dotnetWorkloadRestore'
  | 'gomodMassage'
  | 'gomodTidy'
  | 'gomodTidy1.17'
  | 'gomodTidyE'
  | 'gomodUpdateImportPaths'
  | 'gomodSkipVendor'
  | 'gomodVendor'
  | 'goGenerate'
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
 * See also: https://docs.renovatebot.com/configuration-options/#postupgradetasks
 */
export type PostUpgradeTasks = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * List of columns to use in PR bodies.
 * See also: https://docs.renovatebot.com/configuration-options/#prbodycolumns
 */
export type PrBodyColumns = string[];
/**
 * List of extra notes or templates to include in the Pull Request body.
 * See also: https://docs.renovatebot.com/configuration-options/#prbodynotes
 */
export type PrBodyNotes = string[] | string;
/**
 * Pull Request body template. Controls which sections are rendered in the body of the pull request.
 * See also: https://docs.renovatebot.com/configuration-options/#prbodytemplate
 */
export type PrBodyTemplate = string;
/**
 * Maximum number of pages to fetch when syncing the pull request cache.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#prcachesyncmaxpages
 */
export type PrCacheSyncMaxPages = number;
/**
 * Set the maximum number of commits per Renovate run. By default there is no limit.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#prcommitsperrunlimit
 */
export type PrCommitsPerRunLimit = number;
/**
 * Limit to a maximum of x concurrent branches/PRs. 0 means no limit.
 * See also: https://docs.renovatebot.com/configuration-options/#prconcurrentlimit
 */
export type PrConcurrentLimit = number;
/**
 * When to create the PR for a branch.
 * See also: https://docs.renovatebot.com/configuration-options/#prcreation
 */
export type PrCreation = 'immediate' | 'not-pending' | 'status-success' | 'approval';
/**
 * Text added here will be placed last in the PR body, with a divider separator before it.
 * See also: https://docs.renovatebot.com/configuration-options/#prfooter
 */
export type PrFooter = string;
/**
 * Text added here will be placed first in the PR body.
 * See also: https://docs.renovatebot.com/configuration-options/#prheader
 */
export type PrHeader = string;
/**
 * Rate limit PRs to maximum x created per hour. 0 means no limit.
 * See also: https://docs.renovatebot.com/configuration-options/#prhourlylimit
 */
export type PrHourlyLimit = number;
/**
 * Timeout in hours for when `prCreation=not-pending`.
 * See also: https://docs.renovatebot.com/configuration-options/#prnotpendinghours
 */
export type PrNotPendingHours = number;
/**
 * Pull Request title template. Inherits from `commitMessage` if null.
 * See also: https://docs.renovatebot.com/configuration-options/#prtitle
 */
export type PrTitle = string | null;
/**
 * Whether to bypass appending extra context to the Pull Request title.
 * See also: https://docs.renovatebot.com/configuration-options/#prtitlestrict
 */
export type PrTitleStrict = boolean;
/**
 * Configuration object for the pre-commit manager
 * See also: https://docs.renovatebot.com/configuration-options/#pre-commit
 */
export type PreCommit = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Cache resolved presets in package cache.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#presetcachepersistence
 */
export type PresetCachePersistence = boolean;
/**
 * If enabled, Renovate logs the fully resolved config for each repository, plus the fully resolved presets.
 * See also: https://docs.renovatebot.com/configuration-options/#printconfig
 */
export type PrintConfig = boolean;
/**
 * Server-side private key.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#privatekey
 */
export type PrivateKey = string;
/**
 * Secondary or old private key to try.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#privatekeyold
 */
export type PrivateKeyOld = string;
/**
 * Path to the Server-side private key.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#privatekeypath
 */
export type PrivateKeyPath = string;
/**
 * Path to the Server-side old private key.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#privatekeypathold
 */
export type PrivateKeyPathOld = string;
/**
 * Configuration object for the proto manager
 * See also: https://docs.renovatebot.com/configuration-options/#proto
 */
export type Proto = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Set to `true` to enable branch pruning after automerging.
 * See also: https://docs.renovatebot.com/configuration-options/#prunebranchafterautomerge
 */
export type PruneBranchAfterAutomerge = boolean;
/**
 * Set to `false` to disable pruning stale branches.
 * See also: https://docs.renovatebot.com/configuration-options/#prunestalebranches
 */
export type PruneStaleBranches = boolean;
/**
 * Configuration object for the pub manager
 * See also: https://docs.renovatebot.com/configuration-options/#pub
 */
export type Pub = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the puppet manager
 * See also: https://docs.renovatebot.com/configuration-options/#puppet
 */
export type Puppet = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the pyenv manager
 * See also: https://docs.renovatebot.com/configuration-options/#pyenv
 */
export type Pyenv = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the quadlet manager
 * See also: https://docs.renovatebot.com/configuration-options/#quadlet
 */
export type Quadlet = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Determines how to modify or update existing ranges.
 * See also: https://docs.renovatebot.com/configuration-options/#rangestrategy
 */
export type RangeStrategy = 'auto' | 'pin' | 'bump' | 'replace' | 'widen' | 'update-lockfile' | 'in-range-only';
/**
 * Rebase all open branches at once, as if the rebase-all-open-PRs checkbox was selected in the Dependency Dashboard issue.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#rebaseallopenbranches
 */
export type RebaseAllOpenBranches = boolean;
/**
 * Label to request a rebase from Renovate bot.
 * See also: https://docs.renovatebot.com/configuration-options/#rebaselabel
 */
export type RebaseLabel = string;
/**
 * Controls when Renovate rebases an existing branch.
 * See also: https://docs.renovatebot.com/configuration-options/#rebasewhen
 */
export type RebaseWhen = 'auto' | 'never' | 'conflicted' | 'behind-base-branch' | 'automerging';
/**
 * Recreate PRs even if same ones were closed previously.
 * See also: https://docs.renovatebot.com/configuration-options/#recreatewhen
 */
export type RecreateWhen = 'auto' | 'always' | 'never';
/**
 * Key prefix for redis cache entries.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#redisprefix
 */
export type RedisPrefix = string;
/**
 * If set, this Redis URL will be used for caching instead of the file system.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#redisurl
 */
export type RedisUrl = string;
/**
 * List of URLs to try for dependency lookup. Package manager specific.
 * See also: https://docs.renovatebot.com/configuration-options/#registryurls
 */
export type RegistryUrls = string[] | null;
/**
 * Configuration object for the renovate-config manager
 * See also: https://docs.renovatebot.com/configuration-options/#renovate-config
 */
export type RenovateConfig = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration to apply when replacing a dependency.
 * See also: https://docs.renovatebot.com/configuration-options/#replacement
 */
export type Replacement = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Select whether to perform a direct replacement or alias replacement.
 * See also: https://docs.renovatebot.com/configuration-options/#replacementapproach
 */
export type ReplacementApproach = 'replace' | 'alias';
/**
 * If set to `true`, Renovate will format the report JSON with Prettier before writing.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#reportformatting
 */
export type ReportFormatting = boolean;
/**
 * Path to where the file should be written. In case of `s3` this has to be a full S3 URI.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#reportpath
 */
export type ReportPath = string | null;
/**
 * Set how, or if, reports should be generated.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#reporttype
 */
export type ReportType = 'logging' | 'file' | 's3' | null;
/**
 * List of Repositories.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#repositories
 */
export type Repositories = string[];
/**
 * This option decides if Renovate uses a JSON cache to speed up extractions.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#repositorycache
 */
export type RepositoryCache = 'disabled' | 'enabled' | 'reset';
/**
 * If set to `true`, Renovate will persist repository cache locally after uploading to S3.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#repositorycacheforcelocal
 */
export type RepositoryCacheForceLocal = boolean;
/**
 * Set the type of renovate repository cache if `repositoryCache` is enabled.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#repositorycachetype
 */
export type RepositoryCacheType = string;
/**
 * Controls Renovate's behavior regarding repository config files such as `renovate.json`.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#requireconfig
 */
export type RequireConfig = 'required' | 'optional' | 'ignored';
/**
 * Ignore versions newer than npm "latest" version.
 * See also: https://docs.renovatebot.com/configuration-options/#respectlatest
 */
export type RespectLatest = boolean;
/**
 * Requested reviewers for Pull Requests (either username or email address depending on the platform).
 * See also: https://docs.renovatebot.com/configuration-options/#reviewers
 */
export type Reviewers = string[];
/**
 * Determine reviewers based on configured code owners and changes in PR.
 * See also: https://docs.renovatebot.com/configuration-options/#reviewersfromcodeowners
 */
export type ReviewersFromCodeOwners = boolean;
/**
 * Take a random sample of given size from `reviewers`.
 * See also: https://docs.renovatebot.com/configuration-options/#reviewerssamplesize
 */
export type ReviewersSampleSize = number | null;
/**
 * Configuration to apply when rolling back a version.
 * See also: https://docs.renovatebot.com/configuration-options/#rollback
 */
export type Rollback = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Create PRs to roll back versions if the current version is not found in the registry.
 * See also: https://docs.renovatebot.com/configuration-options/#rollbackprs
 */
export type RollbackPrs = boolean;
/**
 * Configuration object for the ruby-version manager
 * See also: https://docs.renovatebot.com/configuration-options/#ruby-version
 */
export type RubyVersion = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the runtime-version manager
 * See also: https://docs.renovatebot.com/configuration-options/#runtime-version
 */
export type RuntimeVersion = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the rust-toolchain manager
 * See also: https://docs.renovatebot.com/configuration-options/#rust-toolchain
 */
export type RustToolchain = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * If set, Renovate will use this string as the `endpoint` when creating the AWS S3 client instance.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#s3endpoint
 */
export type S3Endpoint = string;
/**
 * If set, Renovate will enable `forcePathStyle` when creating the AWS S3 client instance.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#s3pathstyle
 */
export type S3PathStyle = boolean;
/**
 * Configuration object for the sbt manager
 * See also: https://docs.renovatebot.com/configuration-options/#sbt
 */
export type Sbt = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the scalafmt manager
 * See also: https://docs.renovatebot.com/configuration-options/#scalafmt
 */
export type Scalafmt = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Limit branch creation to these times of day or week.
 * See also: https://docs.renovatebot.com/configuration-options/#schedule
 */
export type Schedule = string[] | string;
/**
 * Commit scope to use if Semantic Commits are enabled.
 * See also: https://docs.renovatebot.com/configuration-options/#semanticcommitscope
 */
export type SemanticCommitScope = string;
/**
 * Commit type to use if Semantic Commits is enabled.
 * See also: https://docs.renovatebot.com/configuration-options/#semanticcommittype
 */
export type SemanticCommitType = string;
/**
 * Enable Semantic Commit prefixes for commits and PR titles.
 * See also: https://docs.renovatebot.com/configuration-options/#semanticcommits
 */
export type SemanticCommits = 'auto' | 'enabled' | 'disabled';
/**
 * If set to `false`, Renovate will upgrade dependencies to their latest release only. Renovate will not separate major or minor branches.
 * See also: https://docs.renovatebot.com/configuration-options/#separatemajorminor
 */
export type SeparateMajorMinor = boolean;
/**
 * If set to `true`, Renovate will separate `minor` and `patch` updates into separate branches.
 * See also: https://docs.renovatebot.com/configuration-options/#separateminorpatch
 */
export type SeparateMinorPatch = boolean;
/**
 * If set to `true`, PRs will be raised separately for each available `major` upgrade version.
 * See also: https://docs.renovatebot.com/configuration-options/#separatemultiplemajor
 */
export type SeparateMultipleMajor = boolean;
/**
 * If set to `true`, Renovate creates separate PRs for each `minor` stream.
 * See also: https://docs.renovatebot.com/configuration-options/#separatemultipleminor
 */
export type SeparateMultipleMinor = boolean;
/**
 * Configuration object for the setup-cfg manager
 * See also: https://docs.renovatebot.com/configuration-options/#setup-cfg
 */
export type SetupCfg = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Skip Renovate's automatic artifact updating.
 * See also: https://docs.renovatebot.com/configuration-options/#skipartifactsupdate
 */
export type SkipArtifactsUpdate = boolean;
/**
 * Skip installing modules/dependencies if lock file updating is possible without a full install.
 * See also: https://docs.renovatebot.com/configuration-options/#skipinstalls
 */
export type SkipInstalls = boolean | null;
/**
 * Configuration object for the smithy manager
 * See also: https://docs.renovatebot.com/configuration-options/#smithy
 */
export type Smithy = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Label to make Renovate stop updating a PR.
 * See also: https://docs.renovatebot.com/configuration-options/#stopupdatinglabel
 */
export type StopUpdatingLabel = string;
/**
 * Options to suppress various types of warnings and other notifications.
 * See also: https://docs.renovatebot.com/configuration-options/#suppressnotifications
 */
export type SuppressNotifications = (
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
 * See also: https://docs.renovatebot.com/configuration-options/#sveltos
 */
export type Sveltos = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the swift manager
 * See also: https://docs.renovatebot.com/configuration-options/#swift
 */
export type Swift = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the tekton manager
 * See also: https://docs.renovatebot.com/configuration-options/#tekton
 */
export type Tekton = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the terraform manager
 * See also: https://docs.renovatebot.com/configuration-options/#terraform
 */
export type Terraform = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the terraform-version manager
 * See also: https://docs.renovatebot.com/configuration-options/#terraform-version
 */
export type TerraformVersion = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the terragrunt manager
 * See also: https://docs.renovatebot.com/configuration-options/#terragrunt
 */
export type Terragrunt = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the terragrunt-version manager
 * See also: https://docs.renovatebot.com/configuration-options/#terragrunt-version
 */
export type TerragruntVersion = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the tflint-plugin manager
 * See also: https://docs.renovatebot.com/configuration-options/#tflint-plugin
 */
export type TflintPlugin = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Must conform to [IANA Time Zone](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) format.
 * See also: https://docs.renovatebot.com/configuration-options/#timezone
 */
export type Timezone = string;
/**
 * Repository Auth Token.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#token
 */
export type Token = string;
/**
 * Tool specific configuration. Global self-hosted configuration takes precedence.
 * See also: https://docs.renovatebot.com/configuration-options/#toolsettings
 */
export type ToolSettings = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the travis manager
 * See also: https://docs.renovatebot.com/configuration-options/#travis
 */
export type Travis = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the typst manager
 * See also: https://docs.renovatebot.com/configuration-options/#typst
 */
export type Typst = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Enable or disable Unicode emoji.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#unicodeemoji
 */
export type UnicodeEmoji = boolean;
/**
 * Configuration object for the unity3d manager
 * See also: https://docs.renovatebot.com/configuration-options/#unity3d
 */
export type Unity3D = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Whether to update internal dep versions in a monorepo. Works on Yarn Workspaces.
 * See also: https://docs.renovatebot.com/configuration-options/#updateinternaldeps
 */
export type UpdateInternalDeps = boolean;
/**
 * Whether to update branches when not scheduled. Renovate will not create branches outside of the schedule.
 * See also: https://docs.renovatebot.com/configuration-options/#updatenotscheduled
 */
export type UpdateNotScheduled = boolean;
/**
 * Whether to update pinned (single version) dependencies or not.
 * See also: https://docs.renovatebot.com/configuration-options/#updatepinneddependencies
 */
export type UpdatePinnedDependencies = boolean;
/**
 * Whether to read configuration from base branches instead of only the default branch.
 * See also: https://docs.renovatebot.com/configuration-options/#usebasebranchconfig
 */
export type UseBaseBranchConfig = 'merge' | 'none';
/**
 * If `false`, Renovate does not try to access cloud metadata services.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#usecloudmetadataservices
 */
export type UseCloudMetadataServices = boolean;
/**
 * Sets the `user-agent` header to be sent with HTTP requests. Supports `{{renovateVersion}}` as a template variable for the current Renovate version.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#useragent
 */
export type UserAgent = string;
/**
 * Username for authentication.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#username
 */
export type Username = string;
/**
 * Configuration object for the velaci manager
 * See also: https://docs.renovatebot.com/configuration-options/#velaci
 */
export type Velaci = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the vendir manager
 * See also: https://docs.renovatebot.com/configuration-options/#vendir
 */
export type Vendir = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * A regex (`re2`) with named capture groups to show how version and compatibility are split from a raw version string.
 * See also: https://docs.renovatebot.com/configuration-options/#versioncompatibility
 */
export type VersionCompatibility = string;
/**
 * Versioning to use for filtering and comparisons.
 * See also: https://docs.renovatebot.com/configuration-options/#versioning
 */
export type Versioning =
  | 'apk'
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
  | 'deno'
  | 'devbox'
  | 'docker'
  | 'elm'
  | 'exact'
  | 'git'
  | 'github-actions'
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
  | 'paket'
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
  | 'rust-release-channel'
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
 * See also: https://docs.renovatebot.com/configuration-options/#vulnerabilityalerts
 */
export type VulnerabilityAlerts = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Configuration object for the woodpecker manager
 * See also: https://docs.renovatebot.com/configuration-options/#woodpecker
 */
export type Woodpecker = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};
/**
 * Writes discovered repositories to a JSON file and then exit.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#writediscoveredrepos
 */
export type WriteDiscoveredRepos = string;
/**
 * Configuration object for the xcodegen manager
 * See also: https://docs.renovatebot.com/configuration-options/#xcodegen
 */
export type Xcodegen = JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom & {
  [k: string]: unknown | undefined;
};

export interface JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom {
  /**
   * @default null
   */
  abandonmentThreshold?: AbandonmentThreshold;
  addLabels?: AddLabels;
  /**
   * @default ""
   */
  additionalBranchPrefix?: AdditionalBranchPrefix;
  additionalReviewers?: AdditionalReviewers;
  /**
   * @default false
   */
  allowCustomCrateRegistries?: AllowCustomCrateRegistries;
  /**
   * @default false
   */
  allowPlugins?: AllowPlugins;
  /**
   * @default false
   */
  allowScripts?: AllowScripts;
  /**
   * @default false
   */
  allowShellExecutorForPostUpgradeCommands?: AllowShellExecutorForPostUpgradeCommands;
  /**
   * @default []
   */
  allowedCommands?: AllowedCommands;
  /**
   * @default []
   */
  allowedEnv?: AllowedEnv;
  /**
   * @default ["X-*"]
   */
  allowedHeaders?: AllowedHeaders;
  /**
   * @default []
   */
  allowedUnsafeExecutions?: AllowedUnsafeExecutions;
  /**
   * @default {"managerFilePatterns":["/(^|/)tasks/[^/]+\\.ya?ml$/"]}
   */
  ansible?: Ansible;
  /**
   * @default {"managerFilePatterns":["/(^|/)(galaxy|requirements)(\\.ansible)?\\.ya?ml$/"]}
   */
  'ansible-galaxy'?: AnsibleGalaxy;
  /**
   * @default {"managerFilePatterns":["**\/build.xml"]}
   */
  ant?: Ant;
  /**
   * @default {"managerFilePatterns":[]}
   */
  argocd?: Argocd;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.tool-versions$/"]}
   */
  asdf?: Asdf;
  /**
   * @default false
   */
  assignAutomerge?: AssignAutomerge;
  assignees?: Assignees;
  /**
   * @default false
   */
  assigneesFromCodeOwners?: AssigneesFromCodeOwners;
  /**
   * @default null
   */
  assigneesSampleSize?: AssigneesSampleSize;
  /**
   * @default false
   */
  autoApprove?: AutoApprove;
  /**
   * @default true
   */
  autoReplaceGlobalMatch?: AutoReplaceGlobalMatch;
  /**
   * @default false
   */
  autodiscover?: Autodiscover;
  /**
   * @default null
   */
  autodiscoverFilter?: AutodiscoverFilter;
  /**
   * @default null
   */
  autodiscoverNamespaces?: AutodiscoverNamespaces;
  /**
   * @default null
   */
  autodiscoverProjects?: AutodiscoverProjects;
  /**
   * @default null
   */
  autodiscoverRepoOrder?: AutodiscoverRepoOrder;
  /**
   * @default null
   */
  autodiscoverRepoSort?: AutodiscoverRepoSort;
  /**
   * @default null
   */
  autodiscoverTopics?: AutodiscoverTopics;
  /**
   * @default false
   */
  automerge?: Automerge;
  /**
   * @default "automergeComment"
   */
  automergeComment?: AutomergeComment;
  /**
   * @default ["at any time"]
   */
  automergeSchedule?: AutomergeSchedule;
  /**
   * @default "auto"
   */
  automergeStrategy?: AutomergeStrategy;
  /**
   * @default "pr"
   */
  automergeType?: AutomergeType;
  'azure-pipelines'?: AzurePipelines;
  /**
   * @default 0
   */
  azureWorkItemId?: AzureWorkItemId;
  /**
   * @default "Issue"
   */
  azureWorkItemType?: AzureWorkItemType;
  baseBranchPatterns?: BaseBranchPatterns;
  baseDir?: BaseDir;
  /**
   * @default {"managerFilePatterns":["/(^|/)batect(-bundle)?\\.ya?ml$/"]}
   */
  batect?: Batect;
  /**
   * @default {"managerFilePatterns":["/(^|/)batect$/"],"versioning":"semver"}
   */
  'batect-wrapper'?: BatectWrapper;
  bazel?: Bazel;
  /**
   * @default {"managerFilePatterns":["/(^|/|\\.)MODULE\\.bazel$/"]}
   */
  'bazel-module'?: BazelModule;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.bazelversion$/"],"pinDigests":false,"versioning":"semver"}
   */
  bazelisk?: Bazelisk;
  /**
   * @default false
   */
  bbAutoResolvePrTasks?: BbAutoResolvePrTasks;
  /**
   * @default true
   */
  bbUseDefaultReviewers?: BbUseDefaultReviewers;
  /**
   * @default false
   */
  bbUseDevelopmentBranch?: BbUseDevelopmentBranch;
  /**
   * @default {"managerFilePatterns":["/\\.bicep$/"]}
   */
  bicep?: Bicep;
  /**
   * @default "install"
   */
  binarySource?: BinarySource;
  /**
   * @default {"managerFilePatterns":["**\/*-pipelines.yml"]}
   */
  'bitbucket-pipelines'?: BitbucketPipelines;
  /**
   * @default {"managerFilePatterns":["/(^|/)bitrise\\.ya?ml$/"]}
   */
  bitrise?: Bitrise;
  /**
   * @default null
   */
  branchConcurrentLimit?: BranchConcurrentLimit;
  /**
   * @default "{{{branchPrefix}}}{{{additionalBranchPrefix}}}{{{branchTopic}}}"
   */
  branchName?: BranchName;
  /**
   * @default false
   */
  branchNameStrict?: BranchNameStrict;
  /**
   * @default "renovate/"
   */
  branchPrefix?: BranchPrefix;
  /**
   * @default "renovate/"
   */
  branchPrefixOld?: BranchPrefixOld;
  branchTopic?: BranchTopic;
  buildkite?: Buildkite;
  buildpacks?: Buildpacks;
  bumpVersion?: BumpVersion;
  /**
   * @default []
   */
  bumpVersions?: BumpVersions;
  bun?: Bun;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.bun-version$/"],"versioning":"npm"}
   */
  'bun-version'?: BunVersion;
  /**
   * @default {"managerFilePatterns":["/(^|/)Gemfile$/"],"versioning":"ruby"}
   */
  bundler?: Bundler;
  cacheDir?: CacheDir;
  /**
   * @default 10080
   */
  cacheHardTtlMinutes?: CacheHardTtlMinutes;
  /**
   * @default false
   */
  cachePrivatePackages?: CachePrivatePackages;
  /**
   * An object that contains cache namespace TTL override values.
   * See also: https://docs.renovatebot.com/self-hosted-configuration/#cachettloverride
   *
   * @default {}
   */
  cacheTtlOverride?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * @default {"managerFilePatterns":["/\\.cake$/"]}
   */
  cake?: Cake;
  /**
   * @default {"commitMessageTopic":"Rust crate {{depName}}","managerFilePatterns":["/(^|/)Cargo\\.toml$/"]}
   */
  cargo?: Cargo;
  /**
   * @default {"managerFilePatterns":[],"versioning":"semver"}
   */
  cdnurl?: Cdnurl;
  /**
   * @default []
   */
  checkedBranches?: CheckedBranches;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.circleci/.+\\.ya?ml$/"]}
   */
  circleci?: Circleci;
  /**
   * @default false
   */
  cloneSubmodules?: CloneSubmodules;
  /**
   * @default ["*"]
   */
  cloneSubmodulesFilter?: CloneSubmodulesFilter;
  /**
   * @default {"managerFilePatterns":["/(^|/)cloudbuild\\.ya?ml/"]}
   */
  cloudbuild?: Cloudbuild;
  /**
   * @default {"managerFilePatterns":["/(^|/)Podfile$/"],"versioning":"ruby"}
   */
  cocoapods?: Cocoapods;
  commitBody?: CommitBody;
  /**
   * @default false
   */
  commitBodyTable?: CommitBodyTable;
  /**
   * @default 0
   */
  commitHourlyLimit?: CommitHourlyLimit;
  commitMessage?: CommitMessage;
  /**
   * @default "Update"
   */
  commitMessageAction?: CommitMessageAction;
  commitMessageExtra?: CommitMessageExtra;
  /**
   * @default "auto"
   */
  commitMessageLowerCase?: CommitMessageLowerCase;
  commitMessagePrefix?: CommitMessagePrefix;
  commitMessageSuffix?: CommitMessageSuffix;
  /**
   * @default "dependency {{depName}}"
   */
  commitMessageTopic?: CommitMessageTopic;
  /**
   * @default null
   */
  commitTrailers?: CommitTrailers;
  /**
   * @default {"managerFilePatterns":["/(^|/)([\\w-]*)composer\\.json$/"],"versioning":"composer"}
   */
  composer?: Composer;
  /**
   * @default []
   */
  composerIgnorePlatformReqs?: ComposerIgnorePlatformReqs;
  /**
   * @default {"managerFilePatterns":["/(^|/)conanfile\\.(txt|py)$/"],"datasource":"conan","versioning":"conan"}
   */
  conan?: Conan;
  /**
   * @default false
   */
  confidential?: Confidential;
  /**
   * @default null
   */
  configFileNames?: ConfigFileNames;
  /**
   * @default false
   */
  configMigration?: ConfigMigration;
  /**
   * @default false
   */
  configValidationError?: ConfigValidationError;
  /**
   * @default false
   */
  configWarningReuseIssue?: ConfigWarningReuseIssue;
  /**
   * @default {}
   */
  constraints?: Constraints;
  /**
   * @default "none"
   */
  constraintsFiltering?: ConstraintsFiltering;
  /**
   * @default {}
   */
  constraintsVersioning?: ConstraintsVersioning;
  containerbaseDir?: ContainerbaseDir;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.copier-answers(\\..+)?\\.ya?ml/"],"versioning":"pep440"}
   */
  copier?: Copier;
  /**
   * @default {"managerFilePatterns":["/(^|/)cpanfile$/"]}
   */
  cpanfile?: Cpanfile;
  /**
   * @default {"managerFilePatterns":[]}
   */
  crossplane?: Crossplane;
  /**
   * @default {"managerFilePatterns":["/^\\.crow(?:/[^/]+)?\\.ya?ml$/"]}
   */
  crow?: Crow;
  /**
   * @default {}
   */
  customDatasources?: CustomDatasources;
  /**
   * Custom environment variables for child processes and sidecar Docker containers.
   * See also: https://docs.renovatebot.com/self-hosted-configuration/#customenvvariables
   *
   * @default {}
   */
  customEnvVariables?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * @default []
   */
  customManagers?: CustomManagers;
  /**
   * @default {}
   */
  customizeDashboard?: CustomizeDashboard;
  /**
   * @default null
   */
  defaultRegistryUrls?: DefaultRegistryUrls;
  /**
   * @default false
   */
  deleteAdditionalConfigFile?: DeleteAdditionalConfigFile;
  /**
   * @default false
   */
  deleteConfigFile?: DeleteConfigFile;
  deno?: Deno;
  /**
   * @default false
   */
  dependencyDashboard?: DependencyDashboard;
  /**
   * @default false
   */
  dependencyDashboardApproval?: DependencyDashboardApproval;
  /**
   * @default false
   */
  dependencyDashboardAutoclose?: DependencyDashboardAutoclose;
  /**
   * @default null
   */
  dependencyDashboardCategory?: DependencyDashboardCategory;
  dependencyDashboardFooter?: DependencyDashboardFooter;
  dependencyDashboardHeader?: DependencyDashboardHeader;
  /**
   * @default null
   */
  dependencyDashboardLabels?: DependencyDashboardLabels;
  /**
   * @default "none"
   */
  dependencyDashboardOSVVulnerabilitySummary?: DependencyDashboardOSVVulnerabilitySummary;
  /**
   * @default true
   */
  dependencyDashboardReportAbandonment?: DependencyDashboardReportAbandonment;
  /**
   * @default "Dependency Dashboard"
   */
  dependencyDashboardTitle?: DependencyDashboardTitle;
  /**
   * @default {"managerFilePatterns":["/(^|/)(?:deps|bb)\\.edn$/"],"versioning":"maven"}
   */
  'deps-edn'?: DepsEdn;
  description?: Description;
  /**
   * @default false
   */
  detectGlobalManagerConfig?: DetectGlobalManagerConfig;
  /**
   * @default false
   */
  detectHostRulesFromEnv?: DetectHostRulesFromEnv;
  /**
   * @default {"managerFilePatterns":["/(^|/)devbox\\.json$/"]}
   */
  devbox?: Devbox;
  /**
   * @default {"managerFilePatterns":["/^.devcontainer/devcontainer.json$/","/^.devcontainer.json$/"]}
   */
  devcontainer?: Devcontainer;
  digest?: Digest;
  /**
   * @default {"managerFilePatterns":["/(^|/)(?:docker-)?compose[^/]*\\.ya?ml$/"]}
   */
  'docker-compose'?: DockerCompose;
  /**
   * @default "renovate_"
   */
  dockerChildPrefix?: DockerChildPrefix;
  dockerCliOptions?: DockerCliOptions;
  /**
   * @default 20
   */
  dockerMaxPages?: DockerMaxPages;
  /**
   * @default "ghcr.io/renovatebot/base-image:13.78.1"
   */
  dockerSidecarImage?: DockerSidecarImage;
  /**
   * @default "12021"
   */
  dockerUser?: DockerUser;
  dockerfile?: Dockerfile;
  /**
   * @default false
   */
  draftPR?: DraftPR;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.drone\\.yml$/"]}
   */
  droneci?: Droneci;
  /**
   * @default null
   */
  dryRun?: DryRun;
  /**
   * @default true
   */
  enabled?: Enabled;
  enabledManagers?: EnabledManagers;
  /**
   * @default null
   */
  encrypted?: Encrypted;
  encryptedWarning?: EncryptedWarning;
  /**
   * @default null
   */
  endpoint?: Endpoint;
  /**
   * Environment variables that Renovate uses when executing package manager commands.
   * See also: https://docs.renovatebot.com/configuration-options/#env
   *
   * @default {}
   */
  env?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * @default []
   */
  excludeCommitPaths?: ExcludeCommitPaths;
  /**
   * @default 15
   */
  executionTimeout?: ExecutionTimeout;
  /**
   * @default false
   */
  expandCodeOwnersGroups?: ExpandCodeOwnersGroups;
  /**
   * @default false
   */
  exposeAllEnv?: ExposeAllEnv;
  extends?: Extends;
  extractVersion?: ExtractVersion;
  /**
   * @default "pr"
   */
  fetchChangeLogs?: FetchChangeLogs;
  /**
   * @default false
   */
  filterUnavailableUsers?: FilterUnavailableUsers;
  /**
   * @default {"managerFilePatterns":["/(^|/)fleet\\.ya?ml/"]}
   */
  fleet?: Fleet;
  /**
   * @default {"managerFilePatterns":["/(?:^|/)gotk-components\\.ya?ml$/"]}
   */
  flux?: Flux;
  followTag?: FollowTag;
  /**
   * Any configuration set in this object will force override existing settings.
   * See also: https://docs.renovatebot.com/self-hosted-configuration/#force
   */
  force?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * @default true
   */
  forceCli?: ForceCli;
  /**
   * @default true
   */
  forkCreation?: ForkCreation;
  /**
   * @default false
   */
  forkModeDisallowMaintainerEdits?: ForkModeDisallowMaintainerEdits;
  forkOrg?: ForkOrg;
  /**
   * @default "auto"
   */
  forkProcessing?: ForkProcessing;
  forkToken?: ForkToken;
  fvm?: Fvm;
  /**
   * @default {"enabled":false,"versioning":"git","managerFilePatterns":["/(^|/)\\.gitmodules$/"]}
   */
  'git-submodules'?: GitSubmodules;
  gitAuthor?: GitAuthor;
  gitIgnoredAuthors?: GitIgnoredAuthors;
  /**
   * @default false
   */
  gitLabIgnoreApprovals?: GitLabIgnoreApprovals;
  /**
   * @default ["commit","push"]
   */
  gitNoVerify?: GitNoVerify;
  gitPrivateKey?: GitPrivateKey;
  gitPrivateKeyPassphrase?: GitPrivateKeyPassphrase;
  /**
   * @default 0
   */
  gitTimeout?: GitTimeout;
  /**
   * @default "default"
   */
  gitUrl?: GitUrl;
  'github-actions'?: GithubActions;
  /**
   * @default true
   */
  githubTokenWarn?: GithubTokenWarn;
  /**
   * @default {"managerFilePatterns":["/\\.gitlab-ci\\.ya?ml$/"]}
   */
  gitlabci?: Gitlabci;
  /**
   * @default {"managerFilePatterns":["/\\.gitlab-ci\\.ya?ml$/"]}
   */
  'gitlabci-include'?: GitlabciInclude;
  /**
   * @default {"managerFilePatterns":[]}
   */
  glasskube?: Glasskube;
  /**
   * @default {"managerFilePatterns":["/(^|/)gleam.toml$/"],"versioning":"hex"}
   */
  gleam?: Gleam;
  globalExtends?: GlobalExtends;
  /**
   * @default ["./..."]
   */
  goGetDirs?: GoGetDirs;
  /**
   * @default {"managerFilePatterns":["/(^|/)go\\.mod$/"],"pinDigests":false}
   */
  gomod?: Gomod;
  gradle?: Gradle;
  /**
   * @default {"managerFilePatterns":["/(^|/)gradle/wrapper/gradle-wrapper\\.properties$/"],"versioning":"gradle"}
   */
  'gradle-wrapper'?: GradleWrapper;
  /**
   * Config if `groupName` is enabled.
   * See also: https://docs.renovatebot.com/configuration-options/#group
   *
   * @default {"branchTopic":"{{{groupSlug}}}","commitMessageTopic":"{{{groupName}}}"}
   */
  group?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * @default null
   */
  groupName?: GroupName;
  /**
   * @default false
   */
  groupSingleUpdates?: GroupSingleUpdates;
  /**
   * @default null
   */
  groupSlug?: GroupSlug;
  /**
   * @default null
   */
  hashedBranchLength?: HashedBranchLength;
  /**
   * @default {"managerFilePatterns":["/\\.cabal$/"],"pinDigests":false}
   */
  'haskell-cabal'?: HaskellCabal;
  'helm-requirements'?: HelmRequirements;
  'helm-values'?: HelmValues;
  helmfile?: Helmfile;
  /**
   * @default {"managerFilePatterns":[]}
   */
  helmsman?: Helmsman;
  helmv3?: Helmv3;
  hermit?: Hermit;
  /**
   * @default {"managerFilePatterns":["/(^|/)manifest\\.json$/"]}
   */
  'homeassistant-manifest'?: HomeassistantManifest;
  homebrew?: Homebrew;
  hostRules?: HostRules;
  html?: Html;
  /**
   * @default 90
   */
  httpCacheTtlDays?: HttpCacheTtlDays;
  /**
   * @default true
   */
  ignoreDeprecated?: IgnoreDeprecated;
  ignoreDeps?: IgnoreDeps;
  /**
   * @default ["**\/node_modules/**","**\/bower_components/**"]
   */
  ignorePaths?: IgnorePaths;
  /**
   * @default false
   */
  ignorePlugins?: IgnorePlugins;
  /**
   * @default false
   */
  ignorePrAuthor?: IgnorePrAuthor;
  ignorePresets?: IgnorePresets;
  ignoreReviewers?: IgnoreReviewers;
  /**
   * @default true
   */
  ignoreScripts?: IgnoreScripts;
  /**
   * @default false
   */
  ignoreTests?: IgnoreTests;
  /**
   * @default true
   */
  ignoreUnstable?: IgnoreUnstable;
  /**
   * @default false
   */
  includeMirrors?: IncludeMirrors;
  /**
   * @default []
   */
  includePaths?: IncludePaths;
  /**
   * @default false
   */
  inheritConfig?: InheritConfig;
  /**
   * @default "org-inherited-config.json"
   */
  inheritConfigFileName?: InheritConfigFileName;
  /**
   * @default "{{parentOrg}}/renovate-config"
   */
  inheritConfigRepoName?: InheritConfigRepoName;
  /**
   * @default false
   */
  inheritConfigStrict?: InheritConfigStrict;
  /**
   * @default false
   */
  internalChecksAsSuccess?: InternalChecksAsSuccess;
  /**
   * @default "strict"
   */
  internalChecksFilter?: InternalChecksFilter;
  /**
   * @default {"managerFilePatterns":["/(^|/)plugins\\.(txt|ya?ml)$/"]}
   */
  jenkins?: Jenkins;
  /**
   * Configuration object for the jsonata manager
   * See also: https://docs.renovatebot.com/configuration-options/#jsonata
   *
   * @default {"pinDigests":false}
   */
  jsonata?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * @default {"managerFilePatterns":["/(^|/)jsonnetfile\\.json$/"],"datasource":"git-tags"}
   */
  'jsonnet-bundler'?: JsonnetBundler;
  keepUpdatedLabel?: KeepUpdatedLabel;
  /**
   * @default {"managerFilePatterns":["/^.+\\.main\\.kts$/"]}
   */
  'kotlin-script'?: KotlinScript;
  /**
   * @default {"managerFilePatterns":[]}
   */
  kubernetes?: Kubernetes;
  /**
   * @default {"managerFilePatterns":["/(^|/)kustomization\\.ya?ml$/"],"pinDigests":false}
   */
  kustomize?: Kustomize;
  labels?: Labels;
  /**
   * @default {"managerFilePatterns":["/(^|/)project\\.clj$/"],"versioning":"maven"}
   */
  leiningen?: Leiningen;
  lockFileMaintenance?: LockFileMaintenance;
  /**
   * @default null
   */
  logContext?: LogContext;
  logLevelRemap?: LogLevelRemap;
  /**
   * @default {}
   */
  major?: Major;
  maven?: Maven;
  /**
   * @default {"managerFilePatterns":["/(^|\\/).mvn/wrapper/maven-wrapper.properties$/","/(^|\\/)mvnw(.cmd)?$/"]}
   */
  'maven-wrapper'?: MavenWrapper;
  /**
   * @default 500
   */
  maxMajorIncrement?: MaxMajorIncrement;
  /**
   * @default ["go","maven","npm","nuget","packagist","pypi","rubygems"]
   */
  mergeConfidenceDatasources?: MergeConfidenceDatasources;
  /**
   * @default "https://developer.mend.io/"
   */
  mergeConfidenceEndpoint?: MergeConfidenceEndpoint;
  /**
   * @default {"managerFilePatterns":["/(^|/)package\\.js$/"]}
   */
  meteor?: Meteor;
  /**
   * @default {}
   */
  migratePresets?: MigratePresets;
  /**
   * @default null
   */
  milestone?: Milestone;
  /**
   * @default 1
   */
  minimumGroupSize?: MinimumGroupSize;
  /**
   * @default null
   */
  minimumReleaseAge?: MinimumReleaseAge;
  /**
   * @default "timestamp-required"
   */
  minimumReleaseAgeBehaviour?: MinimumReleaseAgeBehaviour;
  /**
   * @default {}
   */
  minor?: Minor;
  /**
   * @default {"managerFilePatterns":["/(^|/)Mintfile$/"]}
   */
  mint?: Mint;
  mise?: Mise;
  /**
   * @default {"managerFilePatterns":["/(^|/)mix\\.exs$/"]}
   */
  mix?: Mix;
  /**
   * @default "full"
   */
  mode?: Mode;
  nix?: Nix;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.node-version$/"],"versioning":"node"}
   */
  nodenv?: Nodenv;
  npm?: Npm;
  npmToken?: NpmToken;
  npmrc?: Npmrc;
  /**
   * @default false
   */
  npmrcMerge?: NpmrcMerge;
  nuget?: Nuget;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.nvmrc$/"],"versioning":"node","pinDigests":false}
   */
  nvm?: Nvm;
  /**
   * @default {"managerFilePatterns":[]}
   */
  ocb?: Ocb;
  onboarding?: Onboarding;
  /**
   * @default null
   */
  onboardingAutoCloseAge?: OnboardingAutoCloseAge;
  /**
   * @default "renovate/configure"
   */
  onboardingBranch?: OnboardingBranch;
  /**
   * @default null
   */
  onboardingCommitMessage?: OnboardingCommitMessage;
  /**
   * Configuration to use for onboarding PRs.
   * See also: https://docs.renovatebot.com/self-hosted-configuration/#onboardingconfig
   *
   * @default {"$schema":"https://docs.renovatebot.com/renovate-schema.json"}
   */
  onboardingConfig?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * @default "renovate.json"
   */
  onboardingConfigFileName?: OnboardingConfigFileName;
  /**
   * @default "auto"
   */
  onboardingNoDeps?: OnboardingNoDeps;
  /**
   * @default "Configure Renovate"
   */
  onboardingPrTitle?: OnboardingPrTitle;
  /**
   * @default false
   */
  onboardingRebaseCheckbox?: OnboardingRebaseCheckbox;
  /**
   * @default false
   */
  optimizeForDisabled?: OptimizeForDisabled;
  /**
   * @default {"managerFilePatterns":["/(^|/)src/main/features/.+\\.json$/"]}
   */
  osgi?: Osgi;
  /**
   * @default false
   */
  osvVulnerabilityAlerts?: OsvVulnerabilityAlerts;
  packageRules?: PackageRules;
  password?: Password;
  /**
   * @default {}
   */
  patch?: Patch;
  /**
   * @default {"managerFilePatterns":["/(^|/)pyproject\\.toml$/"]}
   */
  pep621?: Pep621;
  /**
   * @default {"managerFilePatterns":[]}
   */
  pep723?: Pep723;
  /**
   * @default false
   */
  persistRepoData?: PersistRepoData;
  pin?: Pin;
  pinDigest?: PinDigest;
  /**
   * @default false
   */
  pinDigests?: PinDigests;
  'pip-compile'?: PipCompile;
  /**
   * @default {"managerFilePatterns":["/(^|/)[\\w-]*requirements([-._]\\w+)?\\.(txt|pip)$/"]}
   */
  pip_requirements?: PipRequirements;
  /**
   * @default {"managerFilePatterns":["/(^|/)setup\\.py$/"]}
   */
  pip_setup?: PipSetup;
  /**
   * @default {"managerFilePatterns":["/(^|/)Pipfile$/"]}
   */
  pipenv?: Pipenv;
  /**
   * @default {"managerFilePatterns":["/(^|/)pyproject\\.toml$/","/(^|/)pixi\\.toml$/"]}
   */
  pixi?: Pixi;
  /**
   * @default "github"
   */
  platform?: Platform;
  /**
   * @default true
   */
  platformAutomerge?: PlatformAutomerge;
  /**
   * @default "auto"
   */
  platformCommit?: PlatformCommit;
  /**
   * @default {"managerFilePatterns":["/(^|/)pyproject\\.toml$/"]}
   */
  poetry?: Poetry;
  /**
   * @default []
   */
  postUpdateOptions?: PostUpdateOptions;
  /**
   * @default {"commands":[],"fileFilters":[],"executionMode":"update","installTools":{}}
   */
  postUpgradeTasks?: PostUpgradeTasks;
  /**
   * @default ["Package","Type","Update","Change","Pending"]
   */
  prBodyColumns?: PrBodyColumns;
  prBodyDefinitions?: PrBodyDefinitions;
  prBodyHeadingDefinitions?: PrBodyHeadingDefinitions;
  /**
   * @default []
   */
  prBodyNotes?: PrBodyNotes;
  prBodyTemplate?: PrBodyTemplate;
  /**
   * @default 100
   */
  prCacheSyncMaxPages?: PrCacheSyncMaxPages;
  /**
   * @default 0
   */
  prCommitsPerRunLimit?: PrCommitsPerRunLimit;
  /**
   * @default 10
   */
  prConcurrentLimit?: PrConcurrentLimit;
  /**
   * @default "immediate"
   */
  prCreation?: PrCreation;
  /**
   * @default "This PR has been generated by [Mend Renovate](https://github.com/renovatebot/renovate)."
   */
  prFooter?: PrFooter;
  prHeader?: PrHeader;
  /**
   * @default 2
   */
  prHourlyLimit?: PrHourlyLimit;
  /**
   * @default 25
   */
  prNotPendingHours?: PrNotPendingHours;
  /**
   * @default null
   */
  prTitle?: PrTitle;
  /**
   * @default false
   */
  prTitleStrict?: PrTitleStrict;
  'pre-commit'?: PreCommit;
  /**
   * @default false
   */
  presetCachePersistence?: PresetCachePersistence;
  /**
   * @default false
   */
  printConfig?: PrintConfig;
  privateKey?: PrivateKey;
  privateKeyOld?: PrivateKeyOld;
  privateKeyPath?: PrivateKeyPath;
  privateKeyPathOld?: PrivateKeyPathOld;
  /**
   * Environment variables to be used in global config only.
   * See also: https://docs.renovatebot.com/self-hosted-configuration/#processenv
   *
   * @default {}
   */
  processEnv?: MigratePresets;
  /**
   * Links which are used in PRs, issues and comments.
   * See also: https://docs.renovatebot.com/self-hosted-configuration/#productlinks
   */
  productLinks?: MigratePresets;
  /**
   * @default {"managerFilePatterns":["**\/.prototools"]}
   */
  proto?: Proto;
  /**
   * @default true
   */
  pruneBranchAfterAutomerge?: PruneBranchAfterAutomerge;
  /**
   * @default true
   */
  pruneStaleBranches?: PruneStaleBranches;
  /**
   * @default {"managerFilePatterns":["/(^|/)pubspec\\.ya?ml$/"]}
   */
  pub?: Pub;
  /**
   * @default {"managerFilePatterns":["/(^|/)Puppetfile$/"]}
   */
  puppet?: Puppet;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.python-version$/"],"versioning":"docker","pinDigests":false}
   */
  pyenv?: Pyenv;
  /**
   * @default {"managerFilePatterns":["/.+\\.container$/","/.+\\.image$/","/.+\\.volume$/"]}
   */
  quadlet?: Quadlet;
  /**
   * @default "auto"
   */
  rangeStrategy?: RangeStrategy;
  /**
   * @default false
   */
  rebaseAllOpenBranches?: RebaseAllOpenBranches;
  /**
   * @default "rebase"
   */
  rebaseLabel?: RebaseLabel;
  /**
   * @default "auto"
   */
  rebaseWhen?: RebaseWhen;
  /**
   * @default "auto"
   */
  recreateWhen?: RecreateWhen;
  redisPrefix?: RedisPrefix;
  redisUrl?: RedisUrl;
  /**
   * Configuration object for the regex manager
   * See also: https://docs.renovatebot.com/configuration-options/#regex
   *
   * @default {"pinDigests":false}
   */
  regex?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Aliases for registries.
   * See also: https://docs.renovatebot.com/configuration-options/#registryaliases
   *
   * @default {}
   */
  registryAliases?: MigratePresets;
  /**
   * @default null
   */
  registryUrls?: RegistryUrls;
  'renovate-config'?: RenovateConfig;
  replacement?: Replacement;
  /**
   * @default "replace"
   */
  replacementApproach?: ReplacementApproach;
  /**
   * @default false
   */
  reportFormatting?: ReportFormatting;
  /**
   * @default null
   */
  reportPath?: ReportPath;
  /**
   * @default null
   */
  reportType?: ReportType;
  repositories?: Repositories;
  /**
   * @default "disabled"
   */
  repositoryCache?: RepositoryCache;
  /**
   * @default false
   */
  repositoryCacheForceLocal?: RepositoryCacheForceLocal;
  /**
   * @default "local"
   */
  repositoryCacheType?: RepositoryCacheType;
  /**
   * @default "required"
   */
  requireConfig?: RequireConfig;
  /**
   * @default true
   */
  respectLatest?: RespectLatest;
  reviewers?: Reviewers;
  /**
   * @default false
   */
  reviewersFromCodeOwners?: ReviewersFromCodeOwners;
  /**
   * @default null
   */
  reviewersSampleSize?: ReviewersSampleSize;
  rollback?: Rollback;
  /**
   * @default false
   */
  rollbackPrs?: RollbackPrs;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.ruby-version$/"],"versioning":"ruby"}
   */
  'ruby-version'?: RubyVersion;
  /**
   * @default {"managerFilePatterns":["/(^|/)runtime.txt$/"],"pinDigests":false}
   */
  'runtime-version'?: RuntimeVersion;
  /**
   * @default {"commitMessageTopic":"Rust","managerFilePatterns":["/(^|/)rust-toolchain(\\.toml)?$/"]}
   */
  'rust-toolchain'?: RustToolchain;
  s3Endpoint?: S3Endpoint;
  /**
   * @default false
   */
  s3PathStyle?: S3PathStyle;
  sbt?: Sbt;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.scalafmt.conf$/"]}
   */
  scalafmt?: Scalafmt;
  /**
   * @default ["at any time"]
   */
  schedule?: Schedule;
  /**
   * Object which holds secret name/value pairs.
   * See also: https://docs.renovatebot.com/self-hosted-configuration/#secrets
   *
   * @default {}
   */
  secrets?: MigratePresets;
  /**
   * @default "deps"
   */
  semanticCommitScope?: SemanticCommitScope;
  /**
   * @default "chore"
   */
  semanticCommitType?: SemanticCommitType;
  /**
   * @default "auto"
   */
  semanticCommits?: SemanticCommits;
  /**
   * @default true
   */
  separateMajorMinor?: SeparateMajorMinor;
  /**
   * @default false
   */
  separateMinorPatch?: SeparateMinorPatch;
  /**
   * @default false
   */
  separateMultipleMajor?: SeparateMultipleMajor;
  /**
   * @default false
   */
  separateMultipleMinor?: SeparateMultipleMinor;
  /**
   * @default {"managerFilePatterns":["/(^|/)setup\\.cfg$/"],"versioning":"pep440"}
   */
  'setup-cfg'?: SetupCfg;
  /**
   * @default false
   */
  skipArtifactsUpdate?: SkipArtifactsUpdate;
  /**
   * @default null
   */
  skipInstalls?: SkipInstalls;
  /**
   * @default {"managerFilePatterns":["/(^|/)smithy-build\\.json$/"]}
   */
  smithy?: Smithy;
  /**
   * Custom strings to use as status check names.
   * See also: https://docs.renovatebot.com/configuration-options/#statuschecknames
   */
  statusCheckNames?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Control when each Renovate status check is set on branches. Keys match `statusCheckNames`.
   * See also: https://docs.renovatebot.com/configuration-options/#statuscheckwhen
   */
  statusCheckWhen?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * @default "stop-updating"
   */
  stopUpdatingLabel?: StopUpdatingLabel;
  /**
   * @default []
   */
  suppressNotifications?: SuppressNotifications;
  /**
   * @default {"managerFilePatterns":[]}
   */
  sveltos?: Sveltos;
  /**
   * @default {"managerFilePatterns":["/(^|/)Package\\.swift/"],"versioning":"swift","pinDigests":false}
   */
  swift?: Swift;
  /**
   * @default {"managerFilePatterns":[]}
   */
  tekton?: Tekton;
  terraform?: Terraform;
  'terraform-version'?: TerraformVersion;
  terragrunt?: Terragrunt;
  'terragrunt-version'?: TerragruntVersion;
  'tflint-plugin'?: TflintPlugin;
  timezone?: Timezone;
  token?: Token;
  /**
   * @default {"jvmMaxMemory":512,"jvmMemory":512}
   */
  toolSettings?: ToolSettings;
  /**
   * @default {"managerFilePatterns":["/^\\.travis\\.ya?ml$/"],"major":{"enabled":false},"versioning":"node"}
   */
  travis?: Travis;
  /**
   * @default {"managerFilePatterns":["/\\.typ$/"]}
   */
  typst?: Typst;
  /**
   * @default true
   */
  unicodeEmoji?: UnicodeEmoji;
  /**
   * @default {"managerFilePatterns":["**\/ProjectSettings/ProjectVersion.txt"]}
   */
  unity3d?: Unity3D;
  /**
   * @default false
   */
  updateInternalDeps?: UpdateInternalDeps;
  /**
   * @default true
   */
  updateNotScheduled?: UpdateNotScheduled;
  /**
   * @default true
   */
  updatePinnedDependencies?: UpdatePinnedDependencies;
  /**
   * @default "none"
   */
  useBaseBranchConfig?: UseBaseBranchConfig;
  /**
   * @default true
   */
  useCloudMetadataServices?: UseCloudMetadataServices;
  /**
   * @default "Renovate/{{renovateVersion}} (https://github.com/renovatebot/renovate)"
   */
  userAgent?: UserAgent;
  userStrings?: UserStrings;
  username?: Username;
  /**
   * Object which holds variable name/value pairs.
   * See also: https://docs.renovatebot.com/self-hosted-configuration/#variables
   *
   * @default {}
   */
  variables?: MigratePresets;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.vela\\.ya?ml$/"]}
   */
  velaci?: Velaci;
  /**
   * @default {"commitMessageTopic":"vendir {{depName}}","managerFilePatterns":["/(^|/)vendir\\.yml$/"]}
   */
  vendir?: Vendir;
  versionCompatibility?: VersionCompatibility;
  versioning?: Versioning;
  vulnerabilityAlerts?: VulnerabilityAlerts;
  /**
   * @default {"managerFilePatterns":["/^\\.woodpecker(?:/[^/]+)?\\.ya?ml$/"]}
   */
  woodpecker?: Woodpecker;
  writeDiscoveredRepos?: WriteDiscoveredRepos;
  /**
   * @default {"managerFilePatterns":["**\/project.yml"],"pinDigests":false}
   */
  xcodegen?: Xcodegen;
  [k: string]: unknown | undefined;
}
/**
 * Configuration object to define language or manager version constraints.
 * See also: https://docs.renovatebot.com/configuration-options/#constraints
 */
export interface Constraints {
  /**
   * A constraint for the `bazelisk` Containerbase tool
   */
  bazelisk?: string;
  /**
   * A constraint for the `bun` Containerbase tool
   */
  bun?: string;
  /**
   * A constraint for the `bundler` Containerbase tool
   */
  bundler?: string;
  /**
   * A constraint for the `cocoapods` Containerbase tool
   */
  cocoapods?: string;
  /**
   * A constraint for the `composer` Containerbase tool
   */
  composer?: string;
  /**
   * A constraint for the `conan` Containerbase tool
   */
  conan?: string;
  /**
   * A constraint for the `copier` Containerbase tool
   */
  copier?: string;
  /**
   * A constraint for the `corepack` Containerbase tool
   */
  corepack?: string;
  /**
   * A constraint for the `deno` Containerbase tool
   */
  deno?: string;
  /**
   * A constraint for the `devbox` Containerbase tool
   */
  devbox?: string;
  /**
   * A constraint for the `dotnet` Containerbase tool
   */
  dotnet?: string;
  /**
   * A constraint for the `erlang` Containerbase tool
   */
  erlang?: string;
  /**
   * A constraint for the `elixir` Containerbase tool
   */
  elixir?: string;
  /**
   * A constraint for the `flux` Containerbase tool
   */
  flux?: string;
  /**
   * A constraint for the `gleam` Containerbase tool
   */
  gleam?: string;
  /**
   * A constraint for the `golang` Containerbase tool
   */
  golang?: string;
  /**
   * A constraint for the `gradle` Containerbase tool
   */
  gradle?: string;
  /**
   * A constraint for the `hashin` Containerbase tool
   */
  hashin?: string;
  /**
   * A constraint for the `helm` Containerbase tool
   */
  helm?: string;
  /**
   * A constraint for the `helmfile` Containerbase tool
   */
  helmfile?: string;
  /**
   * A constraint for the `java` Containerbase tool
   */
  java?: string;
  /**
   * A constraint for the `java-maven` Containerbase tool
   */
  'java-maven'?: string;
  /**
   * A constraint for the `jb` Containerbase tool
   */
  jb?: string;
  /**
   * A constraint for the `kustomize` Containerbase tool
   */
  kustomize?: string;
  /**
   * A constraint for the `maven` Containerbase tool
   */
  maven?: string;
  /**
   * A constraint for the `mise` Containerbase tool
   */
  mise?: string;
  /**
   * A constraint for the `nix` Containerbase tool
   */
  nix?: string;
  /**
   * A constraint for the `node` Containerbase tool
   */
  node?: string;
  /**
   * A constraint for the `npm` Containerbase tool
   */
  npm?: string;
  /**
   * A constraint for the `pdm` Containerbase tool
   */
  pdm?: string;
  /**
   * A constraint for the `php` Containerbase tool
   */
  php?: string;
  /**
   * A constraint for the `pip-tools` Containerbase tool
   */
  'pip-tools'?: string;
  /**
   * A constraint for the `pipenv` Containerbase tool
   */
  pipenv?: string;
  /**
   * A constraint for the `pnpm` Containerbase tool
   */
  pnpm?: string;
  /**
   * A constraint for the `pixi` Containerbase tool
   */
  pixi?: string;
  /**
   * A constraint for the `poetry` Containerbase tool
   */
  poetry?: string;
  /**
   * A constraint for the `python` Containerbase tool
   */
  python?: string;
  /**
   * A constraint for the `ruby` Containerbase tool. Also used in the `rubygems` Datasource
   */
  ruby?: string;
  /**
   * A constraint for the `rust` Containerbase tool
   */
  rust?: string;
  /**
   * A constraint for the `uv` Containerbase tool
   */
  uv?: string;
  /**
   * A constraint for the `yarn` Containerbase tool
   */
  yarn?: string;
  /**
   * A constraint for the `yarn-slim` Containerbase tool
   */
  'yarn-slim'?: string;
  /**
   * A constraint for the `dart` Containerbase tool
   */
  dart?: string;
  /**
   * A constraint for the `flutter` Containerbase tool
   */
  flutter?: string;
  /**
   * A constraint for the `vendir` Containerbase tool
   */
  vendir?: string;
  /**
   * Used in the `gomod` manager to specify the version of the Go toolchain to use.
   *
   * In precedence order:
   *
   * 1. config: `constraints.go`
   * 1. `go.mod`: `toolchain` directive
   * 1. `go.mod`: `go` directive
   *
   * NOTE that the `constraints.golang` is not used (https://github.com/renovatebot/renovate/issues/42601)
   *
   */
  go?: string;
  /**
   * Used in the `gomod` manager to specify a tag for [`github.com/marwan-at-work/mod`](https://github.com/marwan-at-work/mod).
   *
   * Must be prefixed with `v`.
   */
  gomodMod?: string;
  /**
   * Used in the `jenkins-plugins` datasource to specify a minimum version of Jenkins that a plugin must support.
   */
  jenkins?: string;
  /**
   * Used in the `pip-compile` manager to specify a version of `pip-tools` to use. @deprecated TODO remove in #42599
   */
  pipTools?: string;
  /**
   * Used in the `rubygems` datasource to specify the `platform` that the Gem dependency supports.
   */
  platform?: string;
  /**
   * Used in the `rubygems` datasource to specify the version of the `rubygems` tool that is needed to use this Gem.
   */
  rubygems?: string;
  /**
   * Used in the `npm` manager to track the version of VSCode that the package is compatible with.
   */
  vscode?: string;
  /**
   * Used in the `nuget` manager to track .NET SDK version required.
   */
  'dotnet-sdk'?: string;
  /**
   * Used in the `cpanfile` manager to track Perl version required.
   */
  perl?: string;
  /**
   * Used in the `gomod` manager to determine the [minimum version of Go required to use this module](https://go.dev/ref/mod#go-mod-file-go).
   *
   * Note that this is prefixed with a `%` to explicilty note that this is not a tool that Containerbase knows.
   */
  '%goMod'?: string;
}
/**
 * Override the versioning scheme used when filtering releases by specific constraint names. Does not apply to tools.
 * See also: https://docs.renovatebot.com/configuration-options/#constraintsversioning
 */
export interface ConstraintsVersioning {
  /**
   * Used in the `gomod` manager to specify the version of the Go toolchain to use.
   *
   * In precedence order:
   *
   * 1. config: `constraints.go`
   * 1. `go.mod`: `toolchain` directive
   * 1. `go.mod`: `go` directive
   *
   * NOTE that the `constraints.golang` is not used (https://github.com/renovatebot/renovate/issues/42601)
   *
   */
  go?: string;
  /**
   * Used in the `gomod` manager to specify a tag for [`github.com/marwan-at-work/mod`](https://github.com/marwan-at-work/mod).
   *
   * Must be prefixed with `v`.
   */
  gomodMod?: string;
  /**
   * Used in the `jenkins-plugins` datasource to specify a minimum version of Jenkins that a plugin must support.
   */
  jenkins?: string;
  /**
   * Used in the `pip-compile` manager to specify a version of `pip-tools` to use. @deprecated TODO remove in #42599
   */
  pipTools?: string;
  /**
   * Used in the `rubygems` datasource to specify the `platform` that the Gem dependency supports.
   */
  platform?: string;
  /**
   * Used in the `rubygems` datasource to specify the version of the `rubygems` tool that is needed to use this Gem.
   */
  rubygems?: string;
  /**
   * Used in the `npm` manager to track the version of VSCode that the package is compatible with.
   */
  vscode?: string;
  /**
   * Used in the `nuget` manager to track .NET SDK version required.
   */
  'dotnet-sdk'?: string;
  /**
   * Used in the `cpanfile` manager to track Perl version required.
   */
  perl?: string;
  /**
   * Used in the `gomod` manager to determine the [minimum version of Go required to use this module](https://go.dev/ref/mod#go-mod-file-go).
   *
   * Note that this is prefixed with a `%` to explicilty note that this is not a tool that Containerbase knows.
   */
  '%goMod'?: string;
}
/**
 * Customize sections in the Dependency Dashboard issue.
 * See also: https://docs.renovatebot.com/configuration-options/#customizedashboard
 */
export interface CustomizeDashboard {
  [k: string]: string | undefined;
}
/**
 * Define presets here which have been removed or renamed and should be migrated automatically.
 * See also: https://docs.renovatebot.com/self-hosted-configuration/#migratepresets
 */
export interface MigratePresets {
  /**
   * @default null
   */
  abandonmentThreshold?: AbandonmentThreshold;
  addLabels?: AddLabels;
  /**
   * @default ""
   */
  additionalBranchPrefix?: AdditionalBranchPrefix;
  additionalReviewers?: AdditionalReviewers;
  /**
   * @default false
   */
  allowCustomCrateRegistries?: AllowCustomCrateRegistries;
  /**
   * @default false
   */
  allowPlugins?: AllowPlugins;
  /**
   * @default false
   */
  allowScripts?: AllowScripts;
  /**
   * @default false
   */
  allowShellExecutorForPostUpgradeCommands?: AllowShellExecutorForPostUpgradeCommands;
  /**
   * @default []
   */
  allowedCommands?: AllowedCommands;
  /**
   * @default []
   */
  allowedEnv?: AllowedEnv;
  /**
   * @default ["X-*"]
   */
  allowedHeaders?: AllowedHeaders;
  /**
   * @default []
   */
  allowedUnsafeExecutions?: AllowedUnsafeExecutions;
  /**
   * @default {"managerFilePatterns":["/(^|/)tasks/[^/]+\\.ya?ml$/"]}
   */
  ansible?: Ansible;
  /**
   * @default {"managerFilePatterns":["/(^|/)(galaxy|requirements)(\\.ansible)?\\.ya?ml$/"]}
   */
  'ansible-galaxy'?: AnsibleGalaxy;
  /**
   * @default {"managerFilePatterns":["**\/build.xml"]}
   */
  ant?: Ant;
  /**
   * @default {"managerFilePatterns":[]}
   */
  argocd?: Argocd;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.tool-versions$/"]}
   */
  asdf?: Asdf;
  /**
   * @default false
   */
  assignAutomerge?: AssignAutomerge;
  assignees?: Assignees;
  /**
   * @default false
   */
  assigneesFromCodeOwners?: AssigneesFromCodeOwners;
  /**
   * @default null
   */
  assigneesSampleSize?: AssigneesSampleSize;
  /**
   * @default false
   */
  autoApprove?: AutoApprove;
  /**
   * @default true
   */
  autoReplaceGlobalMatch?: AutoReplaceGlobalMatch;
  /**
   * @default false
   */
  autodiscover?: Autodiscover;
  /**
   * @default null
   */
  autodiscoverFilter?: AutodiscoverFilter;
  /**
   * @default null
   */
  autodiscoverNamespaces?: AutodiscoverNamespaces;
  /**
   * @default null
   */
  autodiscoverProjects?: AutodiscoverProjects;
  /**
   * @default null
   */
  autodiscoverRepoOrder?: AutodiscoverRepoOrder;
  /**
   * @default null
   */
  autodiscoverRepoSort?: AutodiscoverRepoSort;
  /**
   * @default null
   */
  autodiscoverTopics?: AutodiscoverTopics;
  /**
   * @default false
   */
  automerge?: Automerge;
  /**
   * @default "automergeComment"
   */
  automergeComment?: AutomergeComment;
  /**
   * @default ["at any time"]
   */
  automergeSchedule?: AutomergeSchedule;
  /**
   * @default "auto"
   */
  automergeStrategy?: AutomergeStrategy;
  /**
   * @default "pr"
   */
  automergeType?: AutomergeType;
  'azure-pipelines'?: AzurePipelines;
  /**
   * @default 0
   */
  azureWorkItemId?: AzureWorkItemId;
  /**
   * @default "Issue"
   */
  azureWorkItemType?: AzureWorkItemType;
  baseBranchPatterns?: BaseBranchPatterns;
  baseDir?: BaseDir;
  /**
   * @default {"managerFilePatterns":["/(^|/)batect(-bundle)?\\.ya?ml$/"]}
   */
  batect?: Batect;
  /**
   * @default {"managerFilePatterns":["/(^|/)batect$/"],"versioning":"semver"}
   */
  'batect-wrapper'?: BatectWrapper;
  bazel?: Bazel;
  /**
   * @default {"managerFilePatterns":["/(^|/|\\.)MODULE\\.bazel$/"]}
   */
  'bazel-module'?: BazelModule;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.bazelversion$/"],"pinDigests":false,"versioning":"semver"}
   */
  bazelisk?: Bazelisk;
  /**
   * @default false
   */
  bbAutoResolvePrTasks?: BbAutoResolvePrTasks;
  /**
   * @default true
   */
  bbUseDefaultReviewers?: BbUseDefaultReviewers;
  /**
   * @default false
   */
  bbUseDevelopmentBranch?: BbUseDevelopmentBranch;
  /**
   * @default {"managerFilePatterns":["/\\.bicep$/"]}
   */
  bicep?: Bicep;
  /**
   * @default "install"
   */
  binarySource?: BinarySource;
  /**
   * @default {"managerFilePatterns":["**\/*-pipelines.yml"]}
   */
  'bitbucket-pipelines'?: BitbucketPipelines;
  /**
   * @default {"managerFilePatterns":["/(^|/)bitrise\\.ya?ml$/"]}
   */
  bitrise?: Bitrise;
  /**
   * @default null
   */
  branchConcurrentLimit?: BranchConcurrentLimit;
  /**
   * @default "{{{branchPrefix}}}{{{additionalBranchPrefix}}}{{{branchTopic}}}"
   */
  branchName?: BranchName;
  /**
   * @default false
   */
  branchNameStrict?: BranchNameStrict;
  /**
   * @default "renovate/"
   */
  branchPrefix?: BranchPrefix;
  /**
   * @default "renovate/"
   */
  branchPrefixOld?: BranchPrefixOld;
  branchTopic?: BranchTopic;
  buildkite?: Buildkite;
  buildpacks?: Buildpacks;
  bumpVersion?: BumpVersion;
  /**
   * @default []
   */
  bumpVersions?: BumpVersions;
  bun?: Bun;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.bun-version$/"],"versioning":"npm"}
   */
  'bun-version'?: BunVersion;
  /**
   * @default {"managerFilePatterns":["/(^|/)Gemfile$/"],"versioning":"ruby"}
   */
  bundler?: Bundler;
  cacheDir?: CacheDir;
  /**
   * @default 10080
   */
  cacheHardTtlMinutes?: CacheHardTtlMinutes;
  /**
   * @default false
   */
  cachePrivatePackages?: CachePrivatePackages;
  /**
   * An object that contains cache namespace TTL override values.
   * See also: https://docs.renovatebot.com/self-hosted-configuration/#cachettloverride
   *
   * @default {}
   */
  cacheTtlOverride?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * @default {"managerFilePatterns":["/\\.cake$/"]}
   */
  cake?: Cake;
  /**
   * @default {"commitMessageTopic":"Rust crate {{depName}}","managerFilePatterns":["/(^|/)Cargo\\.toml$/"]}
   */
  cargo?: Cargo;
  /**
   * @default {"managerFilePatterns":[],"versioning":"semver"}
   */
  cdnurl?: Cdnurl;
  /**
   * @default []
   */
  checkedBranches?: CheckedBranches;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.circleci/.+\\.ya?ml$/"]}
   */
  circleci?: Circleci;
  /**
   * @default false
   */
  cloneSubmodules?: CloneSubmodules;
  /**
   * @default ["*"]
   */
  cloneSubmodulesFilter?: CloneSubmodulesFilter;
  /**
   * @default {"managerFilePatterns":["/(^|/)cloudbuild\\.ya?ml/"]}
   */
  cloudbuild?: Cloudbuild;
  /**
   * @default {"managerFilePatterns":["/(^|/)Podfile$/"],"versioning":"ruby"}
   */
  cocoapods?: Cocoapods;
  commitBody?: CommitBody;
  /**
   * @default false
   */
  commitBodyTable?: CommitBodyTable;
  /**
   * @default 0
   */
  commitHourlyLimit?: CommitHourlyLimit;
  commitMessage?: CommitMessage;
  /**
   * @default "Update"
   */
  commitMessageAction?: CommitMessageAction;
  commitMessageExtra?: CommitMessageExtra;
  /**
   * @default "auto"
   */
  commitMessageLowerCase?: CommitMessageLowerCase;
  commitMessagePrefix?: CommitMessagePrefix;
  commitMessageSuffix?: CommitMessageSuffix;
  /**
   * @default "dependency {{depName}}"
   */
  commitMessageTopic?: CommitMessageTopic;
  /**
   * @default null
   */
  commitTrailers?: CommitTrailers;
  /**
   * @default {"managerFilePatterns":["/(^|/)([\\w-]*)composer\\.json$/"],"versioning":"composer"}
   */
  composer?: Composer;
  /**
   * @default []
   */
  composerIgnorePlatformReqs?: ComposerIgnorePlatformReqs;
  /**
   * @default {"managerFilePatterns":["/(^|/)conanfile\\.(txt|py)$/"],"datasource":"conan","versioning":"conan"}
   */
  conan?: Conan;
  /**
   * @default false
   */
  confidential?: Confidential;
  /**
   * @default null
   */
  configFileNames?: ConfigFileNames;
  /**
   * @default false
   */
  configMigration?: ConfigMigration;
  /**
   * @default false
   */
  configValidationError?: ConfigValidationError;
  /**
   * @default false
   */
  configWarningReuseIssue?: ConfigWarningReuseIssue;
  /**
   * @default {}
   */
  constraints?: Constraints;
  /**
   * @default "none"
   */
  constraintsFiltering?: ConstraintsFiltering;
  /**
   * @default {}
   */
  constraintsVersioning?: ConstraintsVersioning;
  containerbaseDir?: ContainerbaseDir;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.copier-answers(\\..+)?\\.ya?ml/"],"versioning":"pep440"}
   */
  copier?: Copier;
  /**
   * @default {"managerFilePatterns":["/(^|/)cpanfile$/"]}
   */
  cpanfile?: Cpanfile;
  /**
   * @default {"managerFilePatterns":[]}
   */
  crossplane?: Crossplane;
  /**
   * @default {"managerFilePatterns":["/^\\.crow(?:/[^/]+)?\\.ya?ml$/"]}
   */
  crow?: Crow;
  /**
   * @default {}
   */
  customDatasources?: CustomDatasources;
  /**
   * Custom environment variables for child processes and sidecar Docker containers.
   * See also: https://docs.renovatebot.com/self-hosted-configuration/#customenvvariables
   *
   * @default {}
   */
  customEnvVariables?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * @default []
   */
  customManagers?: CustomManagers;
  /**
   * @default {}
   */
  customizeDashboard?: CustomizeDashboard;
  /**
   * @default null
   */
  defaultRegistryUrls?: DefaultRegistryUrls;
  /**
   * @default false
   */
  deleteAdditionalConfigFile?: DeleteAdditionalConfigFile;
  /**
   * @default false
   */
  deleteConfigFile?: DeleteConfigFile;
  deno?: Deno;
  /**
   * @default false
   */
  dependencyDashboard?: DependencyDashboard;
  /**
   * @default false
   */
  dependencyDashboardApproval?: DependencyDashboardApproval;
  /**
   * @default false
   */
  dependencyDashboardAutoclose?: DependencyDashboardAutoclose;
  /**
   * @default null
   */
  dependencyDashboardCategory?: DependencyDashboardCategory;
  dependencyDashboardFooter?: DependencyDashboardFooter;
  dependencyDashboardHeader?: DependencyDashboardHeader;
  /**
   * @default null
   */
  dependencyDashboardLabels?: DependencyDashboardLabels;
  /**
   * @default "none"
   */
  dependencyDashboardOSVVulnerabilitySummary?: DependencyDashboardOSVVulnerabilitySummary;
  /**
   * @default true
   */
  dependencyDashboardReportAbandonment?: DependencyDashboardReportAbandonment;
  /**
   * @default "Dependency Dashboard"
   */
  dependencyDashboardTitle?: DependencyDashboardTitle;
  /**
   * @default {"managerFilePatterns":["/(^|/)(?:deps|bb)\\.edn$/"],"versioning":"maven"}
   */
  'deps-edn'?: DepsEdn;
  description?: Description;
  /**
   * @default false
   */
  detectGlobalManagerConfig?: DetectGlobalManagerConfig;
  /**
   * @default false
   */
  detectHostRulesFromEnv?: DetectHostRulesFromEnv;
  /**
   * @default {"managerFilePatterns":["/(^|/)devbox\\.json$/"]}
   */
  devbox?: Devbox;
  /**
   * @default {"managerFilePatterns":["/^.devcontainer/devcontainer.json$/","/^.devcontainer.json$/"]}
   */
  devcontainer?: Devcontainer;
  digest?: Digest;
  /**
   * @default {"managerFilePatterns":["/(^|/)(?:docker-)?compose[^/]*\\.ya?ml$/"]}
   */
  'docker-compose'?: DockerCompose;
  /**
   * @default "renovate_"
   */
  dockerChildPrefix?: DockerChildPrefix;
  dockerCliOptions?: DockerCliOptions;
  /**
   * @default 20
   */
  dockerMaxPages?: DockerMaxPages;
  /**
   * @default "ghcr.io/renovatebot/base-image:13.78.1"
   */
  dockerSidecarImage?: DockerSidecarImage;
  /**
   * @default "12021"
   */
  dockerUser?: DockerUser;
  dockerfile?: Dockerfile;
  /**
   * @default false
   */
  draftPR?: DraftPR;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.drone\\.yml$/"]}
   */
  droneci?: Droneci;
  /**
   * @default null
   */
  dryRun?: DryRun;
  /**
   * @default true
   */
  enabled?: Enabled;
  enabledManagers?: EnabledManagers;
  /**
   * @default null
   */
  encrypted?: Encrypted;
  encryptedWarning?: EncryptedWarning;
  /**
   * @default null
   */
  endpoint?: Endpoint;
  /**
   * Environment variables that Renovate uses when executing package manager commands.
   * See also: https://docs.renovatebot.com/configuration-options/#env
   *
   * @default {}
   */
  env?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * @default []
   */
  excludeCommitPaths?: ExcludeCommitPaths;
  /**
   * @default 15
   */
  executionTimeout?: ExecutionTimeout;
  /**
   * @default false
   */
  expandCodeOwnersGroups?: ExpandCodeOwnersGroups;
  /**
   * @default false
   */
  exposeAllEnv?: ExposeAllEnv;
  extends?: Extends;
  extractVersion?: ExtractVersion;
  /**
   * @default "pr"
   */
  fetchChangeLogs?: FetchChangeLogs;
  /**
   * @default false
   */
  filterUnavailableUsers?: FilterUnavailableUsers;
  /**
   * @default {"managerFilePatterns":["/(^|/)fleet\\.ya?ml/"]}
   */
  fleet?: Fleet;
  /**
   * @default {"managerFilePatterns":["/(?:^|/)gotk-components\\.ya?ml$/"]}
   */
  flux?: Flux;
  followTag?: FollowTag;
  /**
   * Any configuration set in this object will force override existing settings.
   * See also: https://docs.renovatebot.com/self-hosted-configuration/#force
   */
  force?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * @default true
   */
  forceCli?: ForceCli;
  /**
   * @default true
   */
  forkCreation?: ForkCreation;
  /**
   * @default false
   */
  forkModeDisallowMaintainerEdits?: ForkModeDisallowMaintainerEdits;
  forkOrg?: ForkOrg;
  /**
   * @default "auto"
   */
  forkProcessing?: ForkProcessing;
  forkToken?: ForkToken;
  fvm?: Fvm;
  /**
   * @default {"enabled":false,"versioning":"git","managerFilePatterns":["/(^|/)\\.gitmodules$/"]}
   */
  'git-submodules'?: GitSubmodules;
  gitAuthor?: GitAuthor;
  gitIgnoredAuthors?: GitIgnoredAuthors;
  /**
   * @default false
   */
  gitLabIgnoreApprovals?: GitLabIgnoreApprovals;
  /**
   * @default ["commit","push"]
   */
  gitNoVerify?: GitNoVerify;
  gitPrivateKey?: GitPrivateKey;
  gitPrivateKeyPassphrase?: GitPrivateKeyPassphrase;
  /**
   * @default 0
   */
  gitTimeout?: GitTimeout;
  /**
   * @default "default"
   */
  gitUrl?: GitUrl;
  'github-actions'?: GithubActions;
  /**
   * @default true
   */
  githubTokenWarn?: GithubTokenWarn;
  /**
   * @default {"managerFilePatterns":["/\\.gitlab-ci\\.ya?ml$/"]}
   */
  gitlabci?: Gitlabci;
  /**
   * @default {"managerFilePatterns":["/\\.gitlab-ci\\.ya?ml$/"]}
   */
  'gitlabci-include'?: GitlabciInclude;
  /**
   * @default {"managerFilePatterns":[]}
   */
  glasskube?: Glasskube;
  /**
   * @default {"managerFilePatterns":["/(^|/)gleam.toml$/"],"versioning":"hex"}
   */
  gleam?: Gleam;
  globalExtends?: GlobalExtends;
  /**
   * @default ["./..."]
   */
  goGetDirs?: GoGetDirs;
  /**
   * @default {"managerFilePatterns":["/(^|/)go\\.mod$/"],"pinDigests":false}
   */
  gomod?: Gomod;
  gradle?: Gradle;
  /**
   * @default {"managerFilePatterns":["/(^|/)gradle/wrapper/gradle-wrapper\\.properties$/"],"versioning":"gradle"}
   */
  'gradle-wrapper'?: GradleWrapper;
  /**
   * Config if `groupName` is enabled.
   * See also: https://docs.renovatebot.com/configuration-options/#group
   *
   * @default {"branchTopic":"{{{groupSlug}}}","commitMessageTopic":"{{{groupName}}}"}
   */
  group?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * @default null
   */
  groupName?: GroupName;
  /**
   * @default false
   */
  groupSingleUpdates?: GroupSingleUpdates;
  /**
   * @default null
   */
  groupSlug?: GroupSlug;
  /**
   * @default null
   */
  hashedBranchLength?: HashedBranchLength;
  /**
   * @default {"managerFilePatterns":["/\\.cabal$/"],"pinDigests":false}
   */
  'haskell-cabal'?: HaskellCabal;
  'helm-requirements'?: HelmRequirements;
  'helm-values'?: HelmValues;
  helmfile?: Helmfile;
  /**
   * @default {"managerFilePatterns":[]}
   */
  helmsman?: Helmsman;
  helmv3?: Helmv3;
  hermit?: Hermit;
  /**
   * @default {"managerFilePatterns":["/(^|/)manifest\\.json$/"]}
   */
  'homeassistant-manifest'?: HomeassistantManifest;
  homebrew?: Homebrew;
  hostRules?: HostRules;
  html?: Html;
  /**
   * @default 90
   */
  httpCacheTtlDays?: HttpCacheTtlDays;
  /**
   * @default true
   */
  ignoreDeprecated?: IgnoreDeprecated;
  ignoreDeps?: IgnoreDeps;
  /**
   * @default ["**\/node_modules/**","**\/bower_components/**"]
   */
  ignorePaths?: IgnorePaths;
  /**
   * @default false
   */
  ignorePlugins?: IgnorePlugins;
  /**
   * @default false
   */
  ignorePrAuthor?: IgnorePrAuthor;
  ignorePresets?: IgnorePresets;
  ignoreReviewers?: IgnoreReviewers;
  /**
   * @default true
   */
  ignoreScripts?: IgnoreScripts;
  /**
   * @default false
   */
  ignoreTests?: IgnoreTests;
  /**
   * @default true
   */
  ignoreUnstable?: IgnoreUnstable;
  /**
   * @default false
   */
  includeMirrors?: IncludeMirrors;
  /**
   * @default []
   */
  includePaths?: IncludePaths;
  /**
   * @default false
   */
  inheritConfig?: InheritConfig;
  /**
   * @default "org-inherited-config.json"
   */
  inheritConfigFileName?: InheritConfigFileName;
  /**
   * @default "{{parentOrg}}/renovate-config"
   */
  inheritConfigRepoName?: InheritConfigRepoName;
  /**
   * @default false
   */
  inheritConfigStrict?: InheritConfigStrict;
  /**
   * @default false
   */
  internalChecksAsSuccess?: InternalChecksAsSuccess;
  /**
   * @default "strict"
   */
  internalChecksFilter?: InternalChecksFilter;
  /**
   * @default {"managerFilePatterns":["/(^|/)plugins\\.(txt|ya?ml)$/"]}
   */
  jenkins?: Jenkins;
  /**
   * Configuration object for the jsonata manager
   * See also: https://docs.renovatebot.com/configuration-options/#jsonata
   *
   * @default {"pinDigests":false}
   */
  jsonata?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * @default {"managerFilePatterns":["/(^|/)jsonnetfile\\.json$/"],"datasource":"git-tags"}
   */
  'jsonnet-bundler'?: JsonnetBundler;
  keepUpdatedLabel?: KeepUpdatedLabel;
  /**
   * @default {"managerFilePatterns":["/^.+\\.main\\.kts$/"]}
   */
  'kotlin-script'?: KotlinScript;
  /**
   * @default {"managerFilePatterns":[]}
   */
  kubernetes?: Kubernetes;
  /**
   * @default {"managerFilePatterns":["/(^|/)kustomization\\.ya?ml$/"],"pinDigests":false}
   */
  kustomize?: Kustomize;
  labels?: Labels;
  /**
   * @default {"managerFilePatterns":["/(^|/)project\\.clj$/"],"versioning":"maven"}
   */
  leiningen?: Leiningen;
  lockFileMaintenance?: LockFileMaintenance;
  /**
   * @default null
   */
  logContext?: LogContext;
  logLevelRemap?: LogLevelRemap;
  /**
   * @default {}
   */
  major?: Major;
  maven?: Maven;
  /**
   * @default {"managerFilePatterns":["/(^|\\/).mvn/wrapper/maven-wrapper.properties$/","/(^|\\/)mvnw(.cmd)?$/"]}
   */
  'maven-wrapper'?: MavenWrapper;
  /**
   * @default 500
   */
  maxMajorIncrement?: MaxMajorIncrement;
  /**
   * @default ["go","maven","npm","nuget","packagist","pypi","rubygems"]
   */
  mergeConfidenceDatasources?: MergeConfidenceDatasources;
  /**
   * @default "https://developer.mend.io/"
   */
  mergeConfidenceEndpoint?: MergeConfidenceEndpoint;
  /**
   * @default {"managerFilePatterns":["/(^|/)package\\.js$/"]}
   */
  meteor?: Meteor;
  /**
   * @default {}
   */
  migratePresets?: MigratePresets;
  /**
   * @default null
   */
  milestone?: Milestone;
  /**
   * @default 1
   */
  minimumGroupSize?: MinimumGroupSize;
  /**
   * @default null
   */
  minimumReleaseAge?: MinimumReleaseAge;
  /**
   * @default "timestamp-required"
   */
  minimumReleaseAgeBehaviour?: MinimumReleaseAgeBehaviour;
  /**
   * @default {}
   */
  minor?: Minor;
  /**
   * @default {"managerFilePatterns":["/(^|/)Mintfile$/"]}
   */
  mint?: Mint;
  mise?: Mise;
  /**
   * @default {"managerFilePatterns":["/(^|/)mix\\.exs$/"]}
   */
  mix?: Mix;
  /**
   * @default "full"
   */
  mode?: Mode;
  nix?: Nix;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.node-version$/"],"versioning":"node"}
   */
  nodenv?: Nodenv;
  npm?: Npm;
  npmToken?: NpmToken;
  npmrc?: Npmrc;
  /**
   * @default false
   */
  npmrcMerge?: NpmrcMerge;
  nuget?: Nuget;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.nvmrc$/"],"versioning":"node","pinDigests":false}
   */
  nvm?: Nvm;
  /**
   * @default {"managerFilePatterns":[]}
   */
  ocb?: Ocb;
  onboarding?: Onboarding;
  /**
   * @default null
   */
  onboardingAutoCloseAge?: OnboardingAutoCloseAge;
  /**
   * @default "renovate/configure"
   */
  onboardingBranch?: OnboardingBranch;
  /**
   * @default null
   */
  onboardingCommitMessage?: OnboardingCommitMessage;
  /**
   * Configuration to use for onboarding PRs.
   * See also: https://docs.renovatebot.com/self-hosted-configuration/#onboardingconfig
   *
   * @default {"$schema":"https://docs.renovatebot.com/renovate-schema.json"}
   */
  onboardingConfig?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * @default "renovate.json"
   */
  onboardingConfigFileName?: OnboardingConfigFileName;
  /**
   * @default "auto"
   */
  onboardingNoDeps?: OnboardingNoDeps;
  /**
   * @default "Configure Renovate"
   */
  onboardingPrTitle?: OnboardingPrTitle;
  /**
   * @default false
   */
  onboardingRebaseCheckbox?: OnboardingRebaseCheckbox;
  /**
   * @default false
   */
  optimizeForDisabled?: OptimizeForDisabled;
  /**
   * @default {"managerFilePatterns":["/(^|/)src/main/features/.+\\.json$/"]}
   */
  osgi?: Osgi;
  /**
   * @default false
   */
  osvVulnerabilityAlerts?: OsvVulnerabilityAlerts;
  packageRules?: PackageRules;
  password?: Password;
  /**
   * @default {}
   */
  patch?: Patch;
  /**
   * @default {"managerFilePatterns":["/(^|/)pyproject\\.toml$/"]}
   */
  pep621?: Pep621;
  /**
   * @default {"managerFilePatterns":[]}
   */
  pep723?: Pep723;
  /**
   * @default false
   */
  persistRepoData?: PersistRepoData;
  pin?: Pin;
  pinDigest?: PinDigest;
  /**
   * @default false
   */
  pinDigests?: PinDigests;
  'pip-compile'?: PipCompile;
  /**
   * @default {"managerFilePatterns":["/(^|/)[\\w-]*requirements([-._]\\w+)?\\.(txt|pip)$/"]}
   */
  pip_requirements?: PipRequirements;
  /**
   * @default {"managerFilePatterns":["/(^|/)setup\\.py$/"]}
   */
  pip_setup?: PipSetup;
  /**
   * @default {"managerFilePatterns":["/(^|/)Pipfile$/"]}
   */
  pipenv?: Pipenv;
  /**
   * @default {"managerFilePatterns":["/(^|/)pyproject\\.toml$/","/(^|/)pixi\\.toml$/"]}
   */
  pixi?: Pixi;
  /**
   * @default "github"
   */
  platform?: Platform;
  /**
   * @default true
   */
  platformAutomerge?: PlatformAutomerge;
  /**
   * @default "auto"
   */
  platformCommit?: PlatformCommit;
  /**
   * @default {"managerFilePatterns":["/(^|/)pyproject\\.toml$/"]}
   */
  poetry?: Poetry;
  /**
   * @default []
   */
  postUpdateOptions?: PostUpdateOptions;
  /**
   * @default {"commands":[],"fileFilters":[],"executionMode":"update","installTools":{}}
   */
  postUpgradeTasks?: PostUpgradeTasks;
  /**
   * @default ["Package","Type","Update","Change","Pending"]
   */
  prBodyColumns?: PrBodyColumns;
  prBodyDefinitions?: PrBodyDefinitions;
  prBodyHeadingDefinitions?: PrBodyHeadingDefinitions;
  /**
   * @default []
   */
  prBodyNotes?: PrBodyNotes;
  prBodyTemplate?: PrBodyTemplate;
  /**
   * @default 100
   */
  prCacheSyncMaxPages?: PrCacheSyncMaxPages;
  /**
   * @default 0
   */
  prCommitsPerRunLimit?: PrCommitsPerRunLimit;
  /**
   * @default 10
   */
  prConcurrentLimit?: PrConcurrentLimit;
  /**
   * @default "immediate"
   */
  prCreation?: PrCreation;
  /**
   * @default "This PR has been generated by [Mend Renovate](https://github.com/renovatebot/renovate)."
   */
  prFooter?: PrFooter;
  prHeader?: PrHeader;
  /**
   * @default 2
   */
  prHourlyLimit?: PrHourlyLimit;
  /**
   * @default 25
   */
  prNotPendingHours?: PrNotPendingHours;
  /**
   * @default null
   */
  prTitle?: PrTitle;
  /**
   * @default false
   */
  prTitleStrict?: PrTitleStrict;
  'pre-commit'?: PreCommit;
  /**
   * @default false
   */
  presetCachePersistence?: PresetCachePersistence;
  /**
   * @default false
   */
  printConfig?: PrintConfig;
  privateKey?: PrivateKey;
  privateKeyOld?: PrivateKeyOld;
  privateKeyPath?: PrivateKeyPath;
  privateKeyPathOld?: PrivateKeyPathOld;
  /**
   * Environment variables to be used in global config only.
   * See also: https://docs.renovatebot.com/self-hosted-configuration/#processenv
   *
   * @default {}
   */
  processEnv?: MigratePresets;
  /**
   * Links which are used in PRs, issues and comments.
   * See also: https://docs.renovatebot.com/self-hosted-configuration/#productlinks
   */
  productLinks?: MigratePresets;
  /**
   * @default {"managerFilePatterns":["**\/.prototools"]}
   */
  proto?: Proto;
  /**
   * @default true
   */
  pruneBranchAfterAutomerge?: PruneBranchAfterAutomerge;
  /**
   * @default true
   */
  pruneStaleBranches?: PruneStaleBranches;
  /**
   * @default {"managerFilePatterns":["/(^|/)pubspec\\.ya?ml$/"]}
   */
  pub?: Pub;
  /**
   * @default {"managerFilePatterns":["/(^|/)Puppetfile$/"]}
   */
  puppet?: Puppet;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.python-version$/"],"versioning":"docker","pinDigests":false}
   */
  pyenv?: Pyenv;
  /**
   * @default {"managerFilePatterns":["/.+\\.container$/","/.+\\.image$/","/.+\\.volume$/"]}
   */
  quadlet?: Quadlet;
  /**
   * @default "auto"
   */
  rangeStrategy?: RangeStrategy;
  /**
   * @default false
   */
  rebaseAllOpenBranches?: RebaseAllOpenBranches;
  /**
   * @default "rebase"
   */
  rebaseLabel?: RebaseLabel;
  /**
   * @default "auto"
   */
  rebaseWhen?: RebaseWhen;
  /**
   * @default "auto"
   */
  recreateWhen?: RecreateWhen;
  redisPrefix?: RedisPrefix;
  redisUrl?: RedisUrl;
  /**
   * Configuration object for the regex manager
   * See also: https://docs.renovatebot.com/configuration-options/#regex
   *
   * @default {"pinDigests":false}
   */
  regex?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Aliases for registries.
   * See also: https://docs.renovatebot.com/configuration-options/#registryaliases
   *
   * @default {}
   */
  registryAliases?: MigratePresets;
  /**
   * @default null
   */
  registryUrls?: RegistryUrls;
  'renovate-config'?: RenovateConfig;
  replacement?: Replacement;
  /**
   * @default "replace"
   */
  replacementApproach?: ReplacementApproach;
  /**
   * @default false
   */
  reportFormatting?: ReportFormatting;
  /**
   * @default null
   */
  reportPath?: ReportPath;
  /**
   * @default null
   */
  reportType?: ReportType;
  repositories?: Repositories;
  /**
   * @default "disabled"
   */
  repositoryCache?: RepositoryCache;
  /**
   * @default false
   */
  repositoryCacheForceLocal?: RepositoryCacheForceLocal;
  /**
   * @default "local"
   */
  repositoryCacheType?: RepositoryCacheType;
  /**
   * @default "required"
   */
  requireConfig?: RequireConfig;
  /**
   * @default true
   */
  respectLatest?: RespectLatest;
  reviewers?: Reviewers;
  /**
   * @default false
   */
  reviewersFromCodeOwners?: ReviewersFromCodeOwners;
  /**
   * @default null
   */
  reviewersSampleSize?: ReviewersSampleSize;
  rollback?: Rollback;
  /**
   * @default false
   */
  rollbackPrs?: RollbackPrs;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.ruby-version$/"],"versioning":"ruby"}
   */
  'ruby-version'?: RubyVersion;
  /**
   * @default {"managerFilePatterns":["/(^|/)runtime.txt$/"],"pinDigests":false}
   */
  'runtime-version'?: RuntimeVersion;
  /**
   * @default {"commitMessageTopic":"Rust","managerFilePatterns":["/(^|/)rust-toolchain(\\.toml)?$/"]}
   */
  'rust-toolchain'?: RustToolchain;
  s3Endpoint?: S3Endpoint;
  /**
   * @default false
   */
  s3PathStyle?: S3PathStyle;
  sbt?: Sbt;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.scalafmt.conf$/"]}
   */
  scalafmt?: Scalafmt;
  /**
   * @default ["at any time"]
   */
  schedule?: Schedule;
  /**
   * Object which holds secret name/value pairs.
   * See also: https://docs.renovatebot.com/self-hosted-configuration/#secrets
   *
   * @default {}
   */
  secrets?: MigratePresets;
  /**
   * @default "deps"
   */
  semanticCommitScope?: SemanticCommitScope;
  /**
   * @default "chore"
   */
  semanticCommitType?: SemanticCommitType;
  /**
   * @default "auto"
   */
  semanticCommits?: SemanticCommits;
  /**
   * @default true
   */
  separateMajorMinor?: SeparateMajorMinor;
  /**
   * @default false
   */
  separateMinorPatch?: SeparateMinorPatch;
  /**
   * @default false
   */
  separateMultipleMajor?: SeparateMultipleMajor;
  /**
   * @default false
   */
  separateMultipleMinor?: SeparateMultipleMinor;
  /**
   * @default {"managerFilePatterns":["/(^|/)setup\\.cfg$/"],"versioning":"pep440"}
   */
  'setup-cfg'?: SetupCfg;
  /**
   * @default false
   */
  skipArtifactsUpdate?: SkipArtifactsUpdate;
  /**
   * @default null
   */
  skipInstalls?: SkipInstalls;
  /**
   * @default {"managerFilePatterns":["/(^|/)smithy-build\\.json$/"]}
   */
  smithy?: Smithy;
  /**
   * Custom strings to use as status check names.
   * See also: https://docs.renovatebot.com/configuration-options/#statuschecknames
   */
  statusCheckNames?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * Control when each Renovate status check is set on branches. Keys match `statusCheckNames`.
   * See also: https://docs.renovatebot.com/configuration-options/#statuscheckwhen
   */
  statusCheckWhen?: JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom;
  /**
   * @default "stop-updating"
   */
  stopUpdatingLabel?: StopUpdatingLabel;
  /**
   * @default []
   */
  suppressNotifications?: SuppressNotifications;
  /**
   * @default {"managerFilePatterns":[]}
   */
  sveltos?: Sveltos;
  /**
   * @default {"managerFilePatterns":["/(^|/)Package\\.swift/"],"versioning":"swift","pinDigests":false}
   */
  swift?: Swift;
  /**
   * @default {"managerFilePatterns":[]}
   */
  tekton?: Tekton;
  terraform?: Terraform;
  'terraform-version'?: TerraformVersion;
  terragrunt?: Terragrunt;
  'terragrunt-version'?: TerragruntVersion;
  'tflint-plugin'?: TflintPlugin;
  timezone?: Timezone;
  token?: Token;
  /**
   * @default {"jvmMaxMemory":512,"jvmMemory":512}
   */
  toolSettings?: ToolSettings;
  /**
   * @default {"managerFilePatterns":["/^\\.travis\\.ya?ml$/"],"major":{"enabled":false},"versioning":"node"}
   */
  travis?: Travis;
  /**
   * @default {"managerFilePatterns":["/\\.typ$/"]}
   */
  typst?: Typst;
  /**
   * @default true
   */
  unicodeEmoji?: UnicodeEmoji;
  /**
   * @default {"managerFilePatterns":["**\/ProjectSettings/ProjectVersion.txt"]}
   */
  unity3d?: Unity3D;
  /**
   * @default false
   */
  updateInternalDeps?: UpdateInternalDeps;
  /**
   * @default true
   */
  updateNotScheduled?: UpdateNotScheduled;
  /**
   * @default true
   */
  updatePinnedDependencies?: UpdatePinnedDependencies;
  /**
   * @default "none"
   */
  useBaseBranchConfig?: UseBaseBranchConfig;
  /**
   * @default true
   */
  useCloudMetadataServices?: UseCloudMetadataServices;
  /**
   * @default "Renovate/{{renovateVersion}} (https://github.com/renovatebot/renovate)"
   */
  userAgent?: UserAgent;
  userStrings?: UserStrings;
  username?: Username;
  /**
   * Object which holds variable name/value pairs.
   * See also: https://docs.renovatebot.com/self-hosted-configuration/#variables
   *
   * @default {}
   */
  variables?: MigratePresets;
  /**
   * @default {"managerFilePatterns":["/(^|/)\\.vela\\.ya?ml$/"]}
   */
  velaci?: Velaci;
  /**
   * @default {"commitMessageTopic":"vendir {{depName}}","managerFilePatterns":["/(^|/)vendir\\.yml$/"]}
   */
  vendir?: Vendir;
  versionCompatibility?: VersionCompatibility;
  versioning?: Versioning;
  vulnerabilityAlerts?: VulnerabilityAlerts;
  /**
   * @default {"managerFilePatterns":["/^\\.woodpecker(?:/[^/]+)?\\.ya?ml$/"]}
   */
  woodpecker?: Woodpecker;
  writeDiscoveredRepos?: WriteDiscoveredRepos;
  /**
   * @default {"managerFilePatterns":["**\/project.yml"],"pinDigests":false}
   */
  xcodegen?: Xcodegen;
  [k: string]:
    | string
    | AbandonmentThreshold
    | AddLabels
    | AdditionalReviewers
    | AllowCustomCrateRegistries
    | AllowedCommands
    | AllowedEnv
    | AllowedHeaders
    | AllowedUnsafeExecutions
    | Ansible
    | AnsibleGalaxy
    | Ant
    | Argocd
    | Asdf
    | Assignees
    | AssigneesSampleSize
    | AutodiscoverFilter
    | AutodiscoverNamespaces
    | AutodiscoverProjects
    | AutodiscoverRepoOrder
    | AutodiscoverRepoSort
    | AutodiscoverTopics
    | AutomergeSchedule
    | AutomergeStrategy
    | AutomergeType
    | AzurePipelines
    | AzureWorkItemId
    | BaseBranchPatterns
    | Batect
    | BatectWrapper
    | Bazel
    | BazelModule
    | Bazelisk
    | Bicep
    | BinarySource
    | BitbucketPipelines
    | Bitrise
    | BranchConcurrentLimit
    | Buildkite
    | Buildpacks
    | BumpVersion
    | BumpVersions
    | Bun
    | BunVersion
    | Bundler
    | JSONSchemaForRenovate432880GlobalSelfHostingConfigurationHttpsRenovatebotCom
    | Cake
    | Cargo
    | Cdnurl
    | CheckedBranches
    | Circleci
    | CloneSubmodulesFilter
    | Cloudbuild
    | Cocoapods
    | CommitMessageLowerCase
    | CommitTrailers
    | Composer
    | ComposerIgnorePlatformReqs
    | Conan
    | ConfigFileNames
    | Constraints
    | ConstraintsFiltering
    | ConstraintsVersioning
    | Copier
    | Cpanfile
    | Crossplane
    | Crow
    | CustomDatasources
    | CustomManagers
    | CustomizeDashboard
    | DefaultRegistryUrls
    | Deno
    | DependencyDashboardCategory
    | DependencyDashboardLabels
    | DependencyDashboardOSVVulnerabilitySummary
    | DepsEdn
    | Description
    | Devbox
    | Devcontainer
    | Digest
    | DockerCompose
    | Dockerfile
    | Droneci
    | DryRun
    | EnabledManagers
    | Encrypted
    | Endpoint
    | ExcludeCommitPaths
    | Extends
    | FetchChangeLogs
    | Fleet
    | Flux
    | ForkProcessing
    | Fvm
    | GitSubmodules
    | GitIgnoredAuthors
    | GitNoVerify
    | GitUrl
    | GithubActions
    | Gitlabci
    | GitlabciInclude
    | Glasskube
    | Gleam
    | GlobalExtends
    | GoGetDirs
    | Gomod
    | Gradle
    | GradleWrapper
    | GroupName
    | GroupSlug
    | HashedBranchLength
    | HaskellCabal
    | HelmRequirements
    | HelmValues
    | Helmfile
    | Helmsman
    | Helmv3
    | Hermit
    | HomeassistantManifest
    | Homebrew
    | HostRules
    | Html
    | IgnoreDeps
    | IgnorePaths
    | IgnorePresets
    | IgnoreReviewers
    | IncludePaths
    | InternalChecksFilter
    | Jenkins
    | JsonnetBundler
    | KotlinScript
    | Kubernetes
    | Kustomize
    | Labels
    | Leiningen
    | LockFileMaintenance
    | LogContext
    | LogLevelRemap
    | Major
    | Maven
    | MavenWrapper
    | MergeConfidenceDatasources
    | Meteor
    | MigratePresets
    | Milestone
    | MinimumReleaseAge
    | MinimumReleaseAgeBehaviour
    | Minor
    | Mint
    | Mise
    | Mix
    | Mode
    | Nix
    | Nodenv
    | Npm
    | Nuget
    | Nvm
    | Ocb
    | OnboardingAutoCloseAge
    | OnboardingCommitMessage
    | OnboardingNoDeps
    | Osgi
    | PackageRules
    | Patch
    | Pep621
    | Pep723
    | Pin
    | PinDigest
    | PipCompile
    | PipRequirements
    | PipSetup
    | Pipenv
    | Pixi
    | Platform
    | PlatformCommit
    | Poetry
    | PostUpdateOptions
    | PostUpgradeTasks
    | PrBodyColumns
    | PrBodyDefinitions
    | PrBodyHeadingDefinitions
    | PrBodyNotes
    | PrCreation
    | PrTitle
    | PreCommit
    | Proto
    | Pub
    | Puppet
    | Pyenv
    | Quadlet
    | RangeStrategy
    | RebaseWhen
    | RecreateWhen
    | RegistryUrls
    | RenovateConfig
    | Replacement
    | ReplacementApproach
    | ReportPath
    | ReportType
    | Repositories
    | RepositoryCache
    | RequireConfig
    | Reviewers
    | ReviewersSampleSize
    | Rollback
    | RubyVersion
    | RuntimeVersion
    | RustToolchain
    | Sbt
    | Scalafmt
    | Schedule
    | SemanticCommits
    | SetupCfg
    | SkipInstalls
    | Smithy
    | SuppressNotifications
    | Sveltos
    | Swift
    | Tekton
    | Terraform
    | TerraformVersion
    | Terragrunt
    | TerragruntVersion
    | TflintPlugin
    | ToolSettings
    | Travis
    | Typst
    | Unity3D
    | UseBaseBranchConfig
    | UserStrings
    | Velaci
    | Vendir
    | Versioning
    | VulnerabilityAlerts
    | Woodpecker
    | Xcodegen
    | undefined;
}
/**
 * Table column definitions to use in PR tables.
 * See also: https://docs.renovatebot.com/configuration-options/#prbodydefinitions
 */
export interface PrBodyDefinitions {
  [k: string]: unknown | undefined;
}
/**
 * Table header definitions to use in PR tables.
 * See also: https://docs.renovatebot.com/configuration-options/#prbodyheadingdefinitions
 */
export interface PrBodyHeadingDefinitions {
  [k: string]: unknown | undefined;
}
/**
 * User-facing strings for the Renovate comment when a PR is closed.
 * See also: https://docs.renovatebot.com/configuration-options/#userstrings
 */
export interface UserStrings {
  [k: string]: unknown | undefined;
}
