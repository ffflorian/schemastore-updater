/* eslint-disable */

/**
 * Configuration for commit-check, a commit message, branch naming, and push linter
 * https://commit-check.com/configuration/
 */
export interface CommitCheck {
  /**
   * Inherit configuration from a parent file, whose settings this file overrides. Supports github: shorthand (e.g., github:owner/repo:path/to/cchk.toml or github:owner/repo@ref:path/to/cchk.toml), an HTTPS URL, or a local file path. Only one level is followed.
   * https://commit-check.com/configuration/#inheriting-a-shared-config
   */
  inherit_from?: string;
  /**
   * Checks or rule IDs (in any case) to report without failing the run, e.g. ["branch", "CC003"]. A name that matches no rule is a configuration error.
   * https://commit-check.com/configuration/#report-a-rule-without-enforcing-it
   *
   * @default []
   */
  warn?: string[] | string;
  commit?: CommitRules;
  branch?: BranchRules;
  push?: PushRules;
  tag?: TagRules;
  files?: FileRules;
  pull_request?: PullRequestRules;
  jira?: JiraRules;
  [k: string]: unknown | undefined;
}
/**
 * Settings for commit message validation.
 * https://commit-check.com/configuration/#commit
 */
export interface CommitRules {
  /**
   * Enforce Conventional Commits specification.
   * https://www.conventionalcommits.org
   *
   * @default true
   */
  conventional_commits?: boolean;
  /**
   * Custom regex pattern for commit message validation. When set (non-empty), this replaces the auto-generated Conventional Commits regex entirely. Useful for enforcing custom formats such as JIRA smart commits (e.g., ^PROJ-\d+: .+).
   * https://commit-check.com/rules/#cc001
   *
   * @default ""
   */
  message_pattern?: string;
  /**
   * Subject must start with a capital letter.
   * https://commit-check.com/rules/#cc002
   *
   * @default false
   */
  subject_capitalized?: boolean;
  /**
   * Subject must be in imperative mood.
   * https://commit-check.com/rules/#cc003
   *
   * @default false
   */
  subject_imperative?: boolean;
  /**
   * Maximum length of the subject line, not counting the " (#123)" a GitHub squash merge adds. Commits by dependabot[bot] and renovate[bot] skip it. 0 turns the check off.
   * https://commit-check.com/rules/#cc004
   *
   * @default 80
   */
  subject_max_length?: number;
  /**
   * Minimum length of the subject line, not counting the " (#123)" a GitHub squash merge adds. Commits by dependabot[bot] and renovate[bot] skip it. 0 turns the check off.
   * https://commit-check.com/rules/#cc005
   *
   * @default 5
   */
  subject_min_length?: number;
  /**
   * Allowed commit types when conventional_commits is true.
   * https://commit-check.com/rules/#cc001
   *
   * @default ["feat","fix","docs","style","refactor","test","chore","perf","build","ci","revert"]
   */
  allow_commit_types?: string[] | string;
  /**
   * Allow merge commits.
   * https://commit-check.com/rules/#cc006
   *
   * @default true
   */
  allow_merge_commits?: boolean;
  /**
   * Allow the Revert "..." and Reapply "..." commits git revert writes.
   * https://commit-check.com/rules/#cc007
   *
   * @default true
   */
  allow_revert_commits?: boolean;
  /**
   * Allow empty commits.
   * https://commit-check.com/rules/#cc008
   *
   * @default true
   */
  allow_empty_commits?: boolean;
  /**
   * Allow fixup commits: fixup!, squash! and amend! subjects.
   * https://commit-check.com/rules/#cc009
   *
   * @default true
   */
  allow_fixup_commits?: boolean;
  /**
   * Allow work-in-progress commits (e.g., WIP: <commit message>).
   * https://commit-check.com/rules/#cc010
   *
   * @default true
   */
  allow_wip_commits?: boolean;
  /**
   * Require a body in the commit message.
   * https://commit-check.com/rules/#cc011
   *
   * @default false
   */
  require_body?: boolean;
  /**
   * Maximum length of a body line. Lines with a URL, a single word with no space (a path, a hash) and the trailer block are not counted, and commits by dependabot[bot] and renovate[bot] skip it. 0 turns the check off.
   * https://commit-check.com/rules/#cc018
   *
   * @default 0
   */
  body_max_line_length?: number;
  /**
   * Require Signed-off-by line in the commit message footer.
   * https://commit-check.com/rules/#cc012
   *
   * @default false
   */
  require_signed_off_by?: boolean;
  /**
   * List of commit authors or co-authors (Co-authored-by: lines) to bypass all commit checks. Useful for bots (e.g., dependabot[bot], coderabbitai[bot]).
   * https://commit-check.com/configuration/#commit
   *
   * @default []
   */
  ignore_authors?: string[] | string;
  /**
   * Custom regex for the author email check (--author-email).
   * https://commit-check.com/rules/#cc102
   *
   * @default "^.+@.+$"
   */
  author_email_pattern?: string;
  /**
   * Custom regex for the author name check (--author-name). When empty, the built-in default pattern is used.
   * https://commit-check.com/rules/#cc101
   *
   * @default ""
   */
  author_name_pattern?: string;
  /**
   * AI attribution policy. "forbid" rejects any commit carrying AI attribution (CC013). "disclose" accepts AI assistance disclosed with one of ai_disclosure_trailers (CC014) and rejects the tool as a co-author (CC015) or sign-off (CC016). "ignore" disables the check.
   * https://commit-check.com/guides/policies/#ai-attribution
   *
   * @default "ignore"
   */
  ai_attribution?: 'ignore' | 'forbid' | 'disclose';
  /**
   * The trailers that disclose AI assistance when ai_attribution is "disclose". The first one is what a correction is written with. Signed-off-by is refused.
   * https://commit-check.com/rules/#cc014
   *
   * @default ["Assisted-by","Generated-by"]
   */
  ai_disclosure_trailers?: string[];
  /**
   * A regex the disclosure trailer's value must match when ai_attribution is "disclose", e.g. ^\S+/\S+$ for an agent/model format. Empty accepts any value.
   * https://commit-check.com/rules/#cc014
   *
   * @default ""
   */
  ai_disclosure_pattern?: string;
  /**
   * GitHub App only. Every commit has to show Verified on GitHub. The CLI and the Action do not check signatures.
   * https://commit-check.com/guides/github-app/#verified-commits
   *
   * @default false
   */
  require_verified?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Settings for branch naming validation.
 * https://commit-check.com/configuration/#branch
 */
export interface BranchRules {
  /**
   * Enforce Conventional Branch specification.
   * https://conventional-branch.github.io/
   *
   * @default true
   */
  conventional_branch?: boolean;
  /**
   * Also hold the description after <type>/ to the Conventional Branch grammar: lowercase letters and digits, words joined by single hyphens, dots only inside a word.
   * https://commit-check.com/rules/#cc201
   *
   * @default false
   */
  require_description_grammar?: boolean;
  /**
   * Allowed branch types when conventional_branch is true. The default is a superset of the Conventional Branch spec's types.
   * https://commit-check.com/rules/#cc201
   */
  allow_branch_types?: string[] | string;
  /**
   * Additional standalone branch names allowed when conventional_branch is true (e.g., ["staging", "production"]). main, master, develop, HEAD, PR-* and gh-readonly-queue/* are always allowed.
   * https://commit-check.com/rules/#cc201
   *
   * @default []
   */
  allow_branch_names?: string[] | string;
  /**
   * Target branch for rebase requirement. If not set, no rebase validation is performed.
   * https://commit-check.com/rules/#cc202
   *
   * @default ""
   */
  require_rebase_target?: string;
  /**
   * List of authors to bypass branch checks.
   * https://commit-check.com/configuration/#branch
   *
   * @default []
   */
  ignore_authors?: string[] | string;
  [k: string]: unknown | undefined;
}
/**
 * Settings for push validation (pre-push hook).
 * https://commit-check.com/configuration/#push
 */
export interface PushRules {
  /**
   * Allow force pushes. Set to false to block force pushes when used as a pre-push hook or with --no-force-push.
   * https://commit-check.com/rules/#cc301
   *
   * @default true
   */
  allow_force_push?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Settings for tag name validation.
 * https://commit-check.com/configuration/#tag
 */
export interface TagRules {
  /**
   * Pattern a tag name must match. The default is the official SemVer pattern with an optional leading v. An empty value disables the pattern match.
   * https://commit-check.com/rules/#cc401
   */
  regex?: string;
  [k: string]: unknown | undefined;
}
/**
 * Settings for the committed files checks.
 * https://commit-check.com/configuration/#files
 */
export interface FileRules {
  /**
   * Largest a committed file may be, in bytes or with a B, KB, MB or GB suffix (binary units, so 5MB is 5 x 1024^2). Empty disables the rule.
   * https://commit-check.com/rules/#cc302
   *
   * @default ""
   */
  max_size?: string | number;
  /**
   * fnmatch patterns a committed path may not match, e.g. ["*.pem", ".env", "id_rsa*"]. A bare pattern also matches the file name at any depth. Empty disables the rule.
   * https://commit-check.com/rules/#cc303
   *
   * @default []
   */
  prohibited_patterns?: string[];
  /**
   * Longest a committed file path may be, in characters. 0 disables the rule.
   * https://commit-check.com/rules/#cc304
   *
   * @default 0
   */
  max_path_length?: number;
  [k: string]: unknown | undefined;
}
/**
 * Settings for pull requests, read by the GitHub App and, for ai_declaration_checkboxes, by the CLI and the Action.
 * https://commit-check.com/configuration/#pull_request
 */
export interface PullRequestRules {
  /**
   * GitHub App only. "commits" checks every commit of a pull request on its own; "squash" checks the one message a squash merge would land.
   * https://commit-check.com/configuration/#pull-requests-every-commit-or-the-squash-message
   *
   * @default "commits"
   */
  check?: 'commits' | 'squash';
  /**
   * The texts of the AI declaration boxes in the pull request template, one per box. When set, a pull request description must tick exactly one of them.
   * https://commit-check.com/rules/#cc501
   *
   * @default []
   */
  ai_declaration_checkboxes?: string[] | string;
  /**
   * GitHub App only. Check the pull request description against the AI rules (CC013 to CC016), and its AI declaration boxes when ai_declaration_checkboxes is set.
   * https://commit-check.com/guides/github-app/#ai-written-pull-requests
   *
   * @default false
   */
  body_ai_attribution?: boolean;
  /**
   * GitHub App only. Label a pull request an AI tool wrote any of: true for the ai-assisted label, or the label's name. Labels are only added, never removed.
   * https://commit-check.com/guides/github-app/#ai-written-pull-requests
   *
   * @default false
   */
  ai_label?: boolean | string;
  [k: string]: unknown | undefined;
}
/**
 * GitHub App only; the CLI and the Action ignore this section.
 * https://commit-check.com/guides/github-app/#jira-ticket-references
 */
export interface JiraRules {
  /**
   * Every commit message, or the squash message, has to reference a Jira ticket.
   * https://commit-check.com/guides/github-app/#jira-ticket-references
   *
   * @default false
   */
  required?: boolean;
  /**
   * Regex for a ticket reference, e.g. PROJ-\d+ for one project.
   * https://commit-check.com/guides/github-app/#jira-ticket-references
   *
   * @default "[A-Z]+-\\d+"
   */
  pattern?: string;
  /**
   * The fix shown when the reference is missing. Empty uses the built-in text.
   * https://commit-check.com/guides/github-app/#jira-ticket-references
   *
   * @default ""
   */
  suggestion?: string;
  [k: string]: unknown | undefined;
}
