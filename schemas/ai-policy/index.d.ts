/* eslint-disable */

/**
 * Machine-readable AI contribution policy for a software repository, usually at .github/ai-policy.yml. Two formats share this filename and this schema accepts both: the declared format (version: 1, enforced by the declared GitHub Action and CLI, npm: declared-ai) and the ai-policy-kit format (version: "0.1").
 */
export type AIContributionPolicy =
  | (DeclaredAIContributionPolicy & {
      accountability?: never;
      bots?: never;
      categories?: never;
      disclosure?: never;
      level?: never;
      policy_path?: never;
      policy_url?: never;
    })
  | (AiPolicyKitAIContributionPolicy & {
      'allowed-levels'?: never;
      comment?: never;
      consistency?: never;
      drafts?: never;
      enforcement?: never;
      exempt?: never;
      'extra-signatures'?: never;
      'first-time-contributors'?: never;
      labels?: never;
      media?: never;
      notes?: never;
      'policy-url'?: never;
      preset?: never;
      project?: never;
      require?: never;
    });
/**
 * A disclosure level, aligned with the W3C AI Content Disclosure levels used by the ai-disclosure convention (SPDX-AI-Disclosure).
 */
export type DeclaredDisclosureLevel = 'none' | 'ai-assisted' | 'ai-generated' | 'autonomous';
export type DeclaredStringList = string[];
export type AiPolicyKitPosture = 'forbidden' | 'restricted' | 'permissive';

/**
 * AI contribution policy as code, read by the declared GitHub Action and CLI (npm: declared-ai). One config drives the project's AI_POLICY.md, the AI-disclosure section of the PR template, and a check that runs on every pull request.
 * https://github.com/portolanbe/declared
 */
export interface DeclaredAIContributionPolicy {
  /**
   * Config format version. The declared tool understands version 1.
   *
   * @default 1
   */
  version?: 1;
  /**
   * Named baseline the rest of the file overrides. open: AI welcome, disclosure requested and labelled but never blocks a PR. disclose: AI welcome with disclosure, naming the tool and confirming human review. strict: disclosure with tool, scope and commit trailers, no AI media, small first PRs. human-only: no AI-generated contributions.
   *
   * @default "disclose"
   */
  preset?: 'open' | 'disclose' | 'strict' | 'human-only';
  /**
   * Project name used in the generated AI_POLICY.md and PR comments.
   */
  project?: string;
  /**
   * Path or URL of the plain-language policy document that PR comments link to.
   *
   * @default "AI_POLICY.md"
   */
  'policy-url'?: string;
  /**
   * Disclosure levels this project accepts in pull requests. Must list at least one level.
   *
   * @default ["none","ai-assisted","ai-generated"]
   */
  'allowed-levels'?: [DeclaredDisclosureLevel, ...DeclaredDisclosureLevel[]];
  /**
   * Which parts of the declaration are required on a pull request.
   */
  require?: {
    /**
     * The PR description declares a disclosure level (AI-Disclosure: ...).
     *
     * @default true
     */
    disclosure?: boolean;
    /**
     * AI-assisted PRs name the tool, e.g. "Assisted-by: Tool:model".
     *
     * @default true
     */
    tool?: boolean;
    /**
     * AI-assisted PRs say what the AI did, e.g. "AI-Scope: ...".
     *
     * @default false
     */
    scope?: boolean;
    /**
     * The contributor confirms a human reviewed the changes and understands them.
     *
     * @default true
     */
    attestation?: boolean;
    /**
     * Each AI-assisted commit carries an Assisted-by trailer.
     *
     * @default false
     */
    'commit-trailers'?: boolean;
  };
  /**
   * Compare the PR's declaration with AI trailers found in its commits and flag mismatches.
   *
   * @default true
   */
  consistency?: boolean;
  /**
   * Rules for pull requests that add images, audio or video.
   */
  media?: {
    /**
     * PRs adding media files must confirm the media is not AI-generated.
     *
     * @default false
     */
    'forbid-ai-generated'?: boolean;
    /**
     * File extensions (without the dot) treated as media files.
     */
    extensions?: DeclaredStringList;
  };
  /**
   * Extra rules for a contributor's first pull request to the repository.
   */
  'first-time-contributors'?: {
    /**
     * Size cap for AI-assisted first PRs, in changed lines. 0 means no limit.
     *
     * @default 0
     */
    'max-changed-lines'?: number;
  };
  /**
   * Pull requests the policy does not apply to.
   */
  exempt?: {
    /**
     * PR authors exempt from the policy, e.g. bots.
     *
     * @default ["dependabot[bot]","renovate[bot]","github-actions[bot]"]
     */
    authors?: DeclaredStringList;
    /**
     * GitHub author associations exempt from the policy, e.g. OWNER, MEMBER, COLLABORATOR.
     */
    associations?: DeclaredStringList;
    /**
     * PR labels that skip the policy check.
     *
     * @default ["skip-ai-policy"]
     */
    labels?: DeclaredStringList;
  };
  /**
   * How to treat draft pull requests: warn (comment only), enforce (same as ready PRs), or skip.
   *
   * @default "warn"
   */
  drafts?: 'warn' | 'enforce' | 'skip';
  /**
   * fail: a failing check blocks the PR. warn: comment and labels only.
   *
   * @default "fail"
   */
  enforcement?: 'fail' | 'warn';
  /**
   * Keep one updated status comment on each checked pull request.
   *
   * @default true
   */
  comment?: boolean;
  /**
   * Labels applied per disclosure outcome. An empty string applies no label.
   */
  labels?: {
    /**
     * Label for PRs declared with no AI use.
     *
     * @default ""
     */
    none?: string;
    /**
     * Label for PRs declared ai-assisted.
     *
     * @default "ai-assisted"
     */
    'ai-assisted'?: string;
    /**
     * Label for PRs declared ai-generated.
     *
     * @default "ai-generated"
     */
    'ai-generated'?: string;
    /**
     * Label for PRs declared autonomous.
     *
     * @default "ai-autonomous"
     */
    autonomous?: string;
    /**
     * Label for PRs with no or incomplete disclosure.
     *
     * @default "needs-ai-disclosure"
     */
    missing?: string;
  };
  /**
   * Additional case-insensitive regular expressions treated as AI trailers when checking commits for consistency.
   */
  'extra-signatures'?: string[];
  /**
   * Free-text notes appended to the generated AI_POLICY.md.
   */
  notes?: string;
}
/**
 * AI contribution policy in the ai-policy-kit v0.1 format.
 * https://github.com/thanhtrieunguyen/ai-policy-kit
 */
export interface AiPolicyKitAIContributionPolicy {
  /**
   * Schema specification version. For v0.1, must be '0.1' or '0.1.x'.
   */
  version: string;
  /**
   * Overall repository policy posture towards AI-generated or AI-assisted contributions.
   */
  level: AiPolicyKitPosture;
  /**
   * Canonical URL pointing to the human-readable policy documentation.
   */
  policy_url?: string;
  /**
   * Repository-relative file path to the human-readable policy document (e.g. 'docs/ai-policy.md').
   */
  policy_path?: string;
  /**
   * Granular contribution category permissions.
   */
  categories: {
    /**
     * Rules for source code generated or assisted by AI models.
     */
    code: AiPolicyKitPosture;
    /**
     * Rules for documentation, spell-checking, translations, and comments.
     */
    docs?: AiPolicyKitPosture;
    /**
     * Rules for automated test cases and test suites.
     */
    tests?: AiPolicyKitPosture;
    /**
     * Rules for peer review feedback generated by AI tools.
     */
    reviews?: AiPolicyKitPosture;
    /**
     * Rules for issue descriptions, bug reports, or automated issue filing.
     */
    issues?: AiPolicyKitPosture;
  };
  /**
   * Requirements for disclosing the use of generative AI tools in contributions.
   */
  disclosure: {
    /**
     * Whether contributors are mandated to explicitly disclose AI tool usage.
     */
    required: boolean;
    /**
     * Allowed or mandated disclosure channels.
     */
    methods?: ('commit_trailer' | 'pr_checklist' | 'pr_description' | 'issue_template')[];
    commit_trailer?: {
      /**
       * Git commit trailer key name (e.g. 'AI-Assisted').
       *
       * @default "AI-Assisted"
       */
      key: string;
      /**
       * Whether this commit trailer must be present on commits containing AI contributions.
       *
       * @default false
       */
      required?: boolean;
      /**
       * Regular expression pattern the trailer value must satisfy.
       */
      pattern?: string;
    };
    /**
     * Whether the specific tool or model name (e.g. Copilot, Claude, ChatGPT) must be stated.
     *
     * @default false
     */
    tool_name_required?: boolean;
    /**
     * Expectation for publishing prompts used during artifact generation.
     *
     * @default "optional"
     */
    prompt_disclosure?: 'forbidden' | 'optional' | 'required';
  };
  /**
   * Requirements regarding human contributor comprehension and legal/technical responsibility.
   */
  accountability: {
    /**
     * Whether the contributor must attest to fully understanding all submitted code.
     */
    author_understands_code?: boolean;
    /**
     * Whether the contributor assumes full technical and legal liability for the contribution.
     */
    author_takes_responsibility: boolean;
    /**
     * Whether a Developer Certificate of Origin (Signed-off-by trailer) is required.
     *
     * @default false
     */
    dco_signoff?: boolean;
  };
  /**
   * Governance policies for automated bots, autonomous PRs, and AI scrapers.
   */
  bots: {
    /**
     * Policy on autonomous or bot-initiated pull requests without maintainer sponsorship.
     */
    automated_prs: AiPolicyKitPosture;
    /**
     * Policy on unsolicited automated AI review comments on pull requests.
     */
    automated_reviews?: AiPolicyKitPosture;
    /**
     * Policy on automated AI-filed bug reports and issues.
     */
    automated_issues?: AiPolicyKitPosture;
    /**
     * Authorized bot usernames exempt from automated bot restrictions (e.g. dependabot[bot]).
     */
    bot_allowlist?: string[];
  };
}
