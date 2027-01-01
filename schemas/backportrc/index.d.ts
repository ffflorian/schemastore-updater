/* eslint-disable */

/**
 * A Backport config schema
 */
export interface Backportrc {
  /**
   * Name of the repository. Defaults to the name from the git remote
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#reponame-required
   */
  repoName?: string;
  /**
   * Owner of the repository (organization or user). Defaults to the owner from the git remote
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#repoowner-required
   */
  repoOwner?: string;
  /**
   * Target branches to choose from in the interactive prompt
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#targetbranchchoices
   *
   * Items: A target branch to choose from
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#targetbranchchoices
   */
  targetBranchChoices?: (string | TargetBranch)[];
  /**
   * Users to add as assignees to the target pull request
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#assignees
   */
  assignees?: string[];
  /**
   * GitHub username to filter commits by. Defaults to the authenticated user; `null` shows commits from all users
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#author
   */
  author?: string | null;
  /**
   * Whether to add the current user as assignee to the target pull request
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#autoassign
   *
   * @default false
   */
  autoAssign?: boolean;
  /**
   * Whether to merge the target pull request automatically
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#automerge
   *
   * @default false
   */
  autoMerge?: boolean;
  /**
   * Merge method to use when `autoMerge` is enabled
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#automergemethod
   *
   * @default "merge"
   */
  autoMergeMethod?: 'merge' | 'rebase' | 'squash';
  /**
   * Command to show in GitHub status comments, for a custom wrapper script
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#backportbinary
   *
   * @default "backport"
   */
  backportBinary?: string;
  /**
   * Template for the branch name of the target pull request. Variables: `{{targetBranch}}`, `{{sourcePullRequest}}`, `{{refValues}}`
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#backportbranchname
   */
  backportBranchName?: string;
  /**
   * Maps regular expressions for source pull request labels to target branches. Capture groups can be used in the branch name
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#branchlabelmapping
   */
  branchLabelMapping?: {
    [k: string]: string | undefined;
  };
  /**
   * Whether to append "(cherry picked from commit ...)" to the commit message
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#cherrypickref
   *
   * @default true
   */
  cherryPickRef?: boolean;
  /**
   * Value for `git clone --filter` when the repository is first cloned
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#clonefilter
   */
  cloneFilter?: string;
  /**
   * Only list commits that touch files under these paths
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#commitpaths
   */
  commitPaths?: string[];
  /**
   * What to do on merge conflicts in non-interactive mode
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#conflictresolution
   *
   * @default "abort"
   */
  conflictResolution?: 'abort' | 'commit' | 'theirs';
  /**
   * Copy labels from the source pull request to the target pull request: `true` for all, or regular expressions for the labels to copy
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#copysourceprlabels
   *
   * @default false
   */
  copySourcePRLabels?: boolean | string | string[];
  /**
   * Whether to copy reviewers from the source pull request to the target pull request
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#copysourceprreviewers
   *
   * @default false
   */
  copySourcePRReviewers?: boolean;
  /**
   * Whether to open the target pull request as a draft
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#draft
   *
   * @default false
   */
  draft?: boolean;
  /**
   * Whether to run the backport locally without pushing or opening a pull request
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#dryrun
   */
  dryRun?: boolean;
  /**
   * Editor to open for resolving conflicts
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#editor
   */
  editor?: string;
  /**
   * Whether to push the backport branch to the user's fork (`true`) or to the origin repository (`false`)
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#fork
   *
   * @default true
   */
  fork?: boolean;
  /**
   * Commit author email for the backported commits
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#gitauthorname--gitauthoremail
   */
  gitAuthorEmail?: string;
  /**
   * Commit author name for the backported commits
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#gitauthorname--gitauthoremail
   */
  gitAuthorName?: string;
  /**
   * Hostname for Git
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#githostname
   *
   * @default "github.com"
   */
  gitHostname?: string;
  /**
   * Base URL of the GitHub REST API
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#githubapibaseurlv3--githubapibaseurlv4
   */
  githubApiBaseUrlV3?: string;
  /**
   * Base URL of the GitHub GraphQL API
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#githubapibaseurlv3--githubapibaseurlv4
   */
  githubApiBaseUrlV4?: string;
  /**
   * Whether to show interactive prompts
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#interactive
   *
   * @default true
   */
  interactive?: boolean;
  /**
   * Whether to list commits instead of backporting them
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#ls
   */
  ls?: boolean;
  /**
   * Parent number of a merge commit to backport
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#mainline
   */
  mainline?: number;
  /**
   * Number of commits to choose from in the interactive prompt
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#maxcount
   *
   * @default 10
   */
  maxCount?: number;
  /**
   * Whether multiple target branches can be selected
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#multiplebranches
   *
   * @default true
   */
  multipleBranches?: boolean;
  /**
   * Whether multiple commits can be selected
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#multiplecommits
   *
   * @default false
   */
  multipleCommits?: boolean;
  /**
   * Whether to bypass the pre-commit and commit-msg hooks
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#noverify
   *
   * @default true
   */
  noVerify?: boolean;
  /**
   * Whether to only list commits with missing or unmerged backports
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#onlymissing
   */
  onlyMissing?: boolean;
  /**
   * Handlebars template for the description of the target pull request
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#prdescription
   */
  prDescription?: string;
  /**
   * GitHub search query to filter source pull requests
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#prquery
   */
  prQuery?: string;
  /**
   * Handlebars template for the title of the target pull request
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#prtitle
   */
  prTitle?: string;
  /**
   * Whether to comment on the source pull request when the backport is aborted
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#publishstatuscommentonabort--publishstatuscommentonfailure--publishstatuscommentonsuccess
   *
   * @default false
   */
  publishStatusCommentOnAbort?: boolean;
  /**
   * Whether to comment on the source pull request when the backport fails
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#publishstatuscommentonabort--publishstatuscommentonfailure--publishstatuscommentonsuccess
   *
   * @default false
   */
  publishStatusCommentOnFailure?: boolean;
  /**
   * Whether to comment on the source pull request when the backport succeeds
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#publishstatuscommentonabort--publishstatuscommentonfailure--publishstatuscommentonsuccess
   *
   * @default true
   */
  publishStatusCommentOnSuccess?: boolean;
  /**
   * Number of the pull request to backport
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#pullnumber
   */
  pullNumber?: number | number[];
  /**
   * Owner of the fork the backport branch is pushed to. Defaults to the authenticated user
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#repoforkowner
   */
  repoForkOwner?: string;
  /**
   * Whether to set the current user as author of the backported commits
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#resetauthor
   *
   * @default false
   */
  resetAuthor?: boolean;
  /**
   * Users to request a review of the target pull request from
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#reviewers
   */
  reviewers?: string[];
  /**
   * Sha of the commit to backport
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#sha
   */
  sha?: string | string[];
  /**
   * Whether to pass `--signoff` to `git cherry-pick`
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#signoff
   *
   * @default false
   */
  signoff?: boolean;
  /**
   * Only list commits newer than this ISO-8601 date
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#since--until
   */
  since?: string | null;
  /**
   * Whether to use the local `.backportrc.json` instead of the one on the repository's default branch
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#skipremoteconfig
   */
  skipRemoteConfig?: boolean;
  /**
   * Branch to backport commits from, if not the default branch
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#sourcebranch
   */
  sourceBranch?: string;
  /**
   * Labels to add to the source pull request after backporting
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#sourceprlabels
   */
  sourcePRLabels?: string[];
  /**
   * Branches to backport to, without asking
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#targetbranches
   */
  targetBranches?: string[];
  /**
   * Labels to add to the target pull request
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#targetprlabels
   */
  targetPRLabels?: string[];
  /**
   * Only list commits older than this ISO-8601 date
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#since--until
   */
  until?: string | null;
  /**
   * Whether to show more details about each commit in the interactive prompt
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#verbose
   *
   * @default false
   */
  verbose?: boolean;
  /**
   * Directory where backport clones the repository
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#workdir
   */
  workdir?: string;
  /**
   * DEPRECATED. Identifier for the GitHub project as `{owner}/{repoName}`. Use `repoOwner` and `repoName` instead.
   */
  upstream?: string;
  /**
   * DEPRECATED. Branches to backport to. Use `targetBranchChoices` instead.
   */
  branches?: (
    | string
    | {
        name: string;
        checked?: boolean;
        [k: string]: unknown | undefined;
      }
  )[];
  /**
   * DEPRECATED. Labels that will be added to the pull request. Use `targetPRLabels` instead.
   */
  labels?: string[];
  /**
   * DEPRECATED. Whether to show commits from anyone instead of only the current user. Use `author: null` instead.
   */
  all?: boolean;
  /**
   * DEPRECATED. Copy reviewers from the source pull request. Use `copySourcePRReviewers` instead.
   */
  addOriginalReviewers?: boolean;
  /**
   * DEPRECATED. Resolve conflicts with the version of the target branch. Use `conflictResolution: "theirs"` instead.
   */
  autoResolveConflictsWithTheirs?: boolean;
  /**
   * DEPRECATED. Append "(cherry picked from commit ...)" to the commit message. Use `cherryPickRef` instead.
   */
  cherrypickRef?: boolean;
  /**
   * DEPRECATED. Commit conflicting files. Use `conflictResolution: "commit"` instead.
   */
  commitConflicts?: boolean;
  /**
   * DEPRECATED. Only list commits newer than this date. Use `since` instead.
   */
  dateSince?: string;
  /**
   * DEPRECATED. Only list commits older than this date. Use `until` instead.
   */
  dateUntil?: string;
  /**
   * DEPRECATED. Show more details about each commit. Use `verbose` instead.
   */
  details?: boolean;
  /**
   * DEPRECATED. Directory where backport clones the repository. Use `workdir` instead.
   */
  dir?: string;
  /**
   * DEPRECATED. Number of commits to choose from. Use `maxCount` instead.
   */
  maxNumber?: number;
  /**
   * DEPRECATED. GitHub search query to filter source pull requests. Use `prQuery` instead.
   */
  prFilter?: string;
}
export interface TargetBranch {
  /**
   * Name of the target branch
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#targetbranchchoices
   */
  name: string;
  /**
   * Branch to backport to. Defaults to `name`
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#targetbranchchoices
   */
  value?: string;
  /**
   * Whether the target branch is selected by default
   * https://github.com/sorenlouv/backport/blob/main/docs/configuration.md#targetbranchchoices
   */
  checked?: boolean;
}
