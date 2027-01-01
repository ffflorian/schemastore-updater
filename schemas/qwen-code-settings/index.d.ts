/* eslint-disable */

/**
 * Qwen Code settings configuration
 */
export interface QwenCodeSettings {
  /**
   * Configuration for MCP servers.
   */
  mcpServers?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration for messaging channels.
   */
  channels?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Persistent qwen serve settings.
   */
  serve?: {
    /**
     * Messaging channels to start automatically when the daemon boots.
     */
    channels?: string[];
    /**
     * Additional exact HTTP(S) browser page origins allowed to connect to an authenticated externally-configured qwen serve daemon across origins. Honored from user, system, and system-defaults settings only — a workspace settings file must not grant cross-origin browser access to the daemon.
     */
    allowedOrigins?: string[];
    /**
     * Print the token-bearing QR even when stdout is captured and the bearer is an operator-supplied (stable) token. Honored from user, system, and system-defaults settings only — a workspace settings file must not be able to push the operator's credential into logs; qwen serve --no-token-qr suppresses the QR for that run. Same effect as qwen serve --token-qr.
     *
     * @default false
     */
    tokenQr?: boolean;
    /**
     * Per-workspace cap on concurrent live sessions. New spawn requests beyond this return 503; attaching to an existing session still works. Set to 0 to disable. Honored from user, system, and system-defaults settings only — a workspace settings file must not raise a daemon-wide resource cap; qwen serve --max-sessions wins when passed.
     *
     * @default 128
     */
    maxSessions?: number;
    /**
     * Default model policy for new Web Shell threads without an explicit model selection (default, last-used, inherit, or an opaque channel identifier).
     *
     * @default "default"
     */
    newSessionModel?: string;
    /**
     * Model channel for new delegated sub-sessions without an explicit model (create_sub_session and Web Shell sends).
     *
     * @default "default"
     */
    subSessionModel?: string;
    /**
     * Default reasoning effort policy for new Web Shell threads without an explicit effort selection. Unsupported tiers are clamped to the target model capabilities. Options: default, last-used, inherit, lowest, balanced, highest, none, low, medium, high, xhigh, max
     *
     * @default "default"
     */
    newSessionEffort?:
      | 'default'
      | 'last-used'
      | 'inherit'
      | 'lowest'
      | 'balanced'
      | 'highest'
      | 'none'
      | 'low'
      | 'medium'
      | 'high'
      | 'xhigh'
      | 'max';
    /**
     * Reasoning effort policy for new delegated sub-sessions without an explicit model selection. Unsupported tiers are clamped to the target model capabilities. Options: default, model-default, inherit, lowest, balanced, highest, none, low, medium, high, xhigh, max
     *
     * @default "default"
     */
    subSessionEffort?:
      | 'default'
      | 'model-default'
      | 'inherit'
      | 'lowest'
      | 'balanced'
      | 'highest'
      | 'none'
      | 'low'
      | 'medium'
      | 'high'
      | 'xhigh'
      | 'max';
    /**
     * Maximum depth for new create_sub_session calls in the same project workspace. The first child is level 1. Workspace settings cannot override this limit.
     *
     * @default 1
     */
    maxSubSessionDepth?: number;
    /**
     * Per-session ceiling on concurrent in-flight sub-sessions spawned via the create_sub_session tool.
     *
     * @default 16
     */
    maxConcurrentSubSessionsPerCaller?: number;
    /**
     * Workspace-wide ceiling on concurrent in-flight sub-sessions across all callers, including sessions in other workspaces that start sub-sessions in this one.
     *
     * @default 24
     */
    maxConcurrentSubSessionsTotal?: number;
    /**
     * PR-state transitions delivered to the sessions bound to a pull request. Off until events are subscribed. Honored from user, system, and system-defaults settings only — a workspace settings file must not spend daemon-wide gh budget or inject prompts across workspaces; a hosted GitHub channel's prWatchEvents is the trust-gated per-workspace path. Re-read on each refresh tick when settings change, so updates take effect without restarting the daemon.
     */
    sessionPrWatch?: {
      /**
       * Transition types to deliver: ci_failure, merge_conflict, head_change, state_change, checks_passed, checks_awaiting_approval, no_checks, merge_queue_removed, review_changes_requested, unresolved_review_threads, new_comment. Empty (the default) delivers nothing (UI observation still runs with the refresh timer). QWEN_SESSION_PR_WATCH_EVENTS overrides this as a comma-separated list; an unrecognized entry is dropped with a warning and the recognized members still apply. Files under a served project may not set either this key or its environment override.
       */
      events?: string[];
      /**
       * Restore a dormant bound session to deliver a transition. When false, the transition stays queued until that session's next live turn, bounded by the watch's retention (7 days) and per-PR pending cap (16 entries); older or overflow entries are dropped. QWEN_SESSION_PR_WATCH_WAKE_DORMANT overrides this.
       *
       * @default true
       */
      wakeDormant?: boolean;
      /**
       * Operator instruction templates keyed by event type, optionally prefixed with a role (review, verify, fix). Without it, delivery is the single most recently active binder and the generic prompt. An unrecognized key, an empty template or one over 2000 code points refuses the boot; during runtime hot reload an invalid edit logs a warning and keeps the last valid configuration. Settings-only: no environment override.
       */
      actions?: {
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    /**
     * Automatic background cleanup for qwen serve. Honored from user, system, and system-defaults settings only — workspace settings cannot alter daemon-wide retention policies. Re-read on every pass, so changes take effect without restarting the daemon.
     */
    cleanup?: {
      /**
       * Run periodic safe cleanup in qwen serve (expired tool-result payloads, unreferenced managed npm update versions, and stale clean agent worktrees). Session-scoped sweeps such as file-history, debug logs, subagents, and empty project directories belong to the daemon housekeeping engine and are not controlled by this key.
       *
       * @default true
       */
      enabled?: boolean;
      /**
       * Hours between scheduled daemon cleanup passes, measured from the previous pass completion. An integer from 1 through 596 — the largest whole hour below the Node 32-bit timer maximum; invalid values fall back to the default.
       *
       * @default 6
       */
      intervalHours?: number;
      /**
       * Number of newest managed npm update versions to retain per launcher, in addition to the active version, the pinned running version, versions held by a live cross-process lease, and versions modified within the last 24 hours.
       *
       * @default 2
       */
      keepUpdateVersions?: number;
      /**
       * Age in days before clean, merged ephemeral agent-<7hex> worktrees are eligible for automatic removal by the daemon. Dirty or unmerged worktrees and registered workspace roots are always preserved.
       *
       * @default 7
       */
      staleAgentWorktreeDays?: number;
      [k: string]: unknown | undefined;
    };
    /**
     * Persistent Event Inbox automation settings. Honored from user, system, and system-defaults settings only — a workspace settings file must not map repositories to workspaces or enable PR task processing.
     */
    eventInbox?: {
      /**
       * Operator-only GitHub pull request task processing configuration. Disabled by default; maps repositories to daemon workspaces and bounds review and verify-pr task concurrency. Honored from user, system, and system-defaults settings only — a workspace settings file must not enable PR task processing or map repositories to workspaces.
       */
      githubPrTasks?: {
        /**
         * Enable GitHub pull request tasks. Defaults to false and is honored from operator settings only.
         *
         * @default false
         */
        enabled?: boolean;
        /**
         * Maximum number of GitHub pull request tasks that may run concurrently (integer 1-16, default 1).
         *
         * @default 1
         */
        maxConcurrentTasks?: number;
        /**
         * Queue policy for repeated pull request head events. Only latest-head-wins is currently supported. Options: latest-head-wins
         *
         * @default "latest-head-wins"
         */
        queuePolicy?: 'latest-head-wins';
        /**
         * Action-specific settings for review and verify-pr tasks. Both actions are disabled by default.
         */
        actions?: {
          review?: {
            /**
             * @default false
             */
            enabled?: boolean;
            modelServiceId?: string;
            [k: string]: unknown | undefined;
          };
          'verify-pr'?: {
            /**
             * @default false
             */
            enabled?: boolean;
            modelServiceId?: string;
            [k: string]: unknown | undefined;
          };
          [k: string]: unknown | undefined;
        };
        /**
         * Maps each GitHub repository name (host/owner/repository, for example github.com/qwenlm/qwen-code) to its served workspaceId.
         */
        repositories?: {
          [k: string]: string | undefined;
        };
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    /**
     * Built-in third-party OAuth (GitHub, standard OIDC, DingTalk, and WeChat) login for qwen serve. Honored from user, system, and system-defaults settings only — a workspace settings file must not enable OAuth, point at another issuer, or alter the identity allowlist. Can also be supplied via --oauth-config or QWEN_SERVE_OAUTH_CONFIG.
     */
    oauth?: {
      [k: string]: unknown | undefined;
    };
    /**
     * Daemon-wide autofix PR concurrency cap, central watch driver, and post-merge closeout policy. Honored from operator scopes only.
     */
    autofixPr?: {
      /**
       * Maximum number of autofix PR repair rounds allowed to run concurrently across the daemon (integer 1-16, default 2).
       *
       * @default 2
       */
      maxConcurrentRounds?: number;
      /**
       * Drive bounded autofix rounds from the daemon central PR watch scheduler with a global concurrency cap. Legacy per-session durable watch crons are removed separately by Slices 1 and 2 and are not disabled by this setting.
       *
       * @default false
       */
      centralDriver?: boolean;
      /**
       * Post-merge handling when an observed PR transitions to merged: notify_only (default) or safe_closeout (one-shot per PR/workspace; refused closeouts are not retried until restart, while error sub-results retry). Options: notify_only, safe_closeout
       *
       * @default "notify_only"
       */
      onMerged?: 'notify_only' | 'safe_closeout';
      /**
       * In safe_closeout mode, delete the merged local branch via its pinned OID and any origin branch still at that same OID (--force-with-lease) after detaching a clean dedicated linked worktree.
       *
       * @default false
       */
      deleteMergedBranch?: boolean;
      /**
       * Post-fix multi-round open-ended and adversarial code audit settings for Watch and Fix pull requests. Configured in user or system settings; repository workspace overrides are ignored for trust safety.
       */
      audit?: {
        /**
         * When true (together with centralDriver), run isolated read-only multi-round open-ended and adversarial audits after a fix pushes a new head SHA. Defaults to false.
         *
         * @default false
         */
        enabled?: boolean;
        /**
         * Preferred ACP modelServiceId for read-only audit sessions (for example "<model>(<provider>)" or a bare model ID). Leave empty to use the workspace default model.
         *
         * @default ""
         */
        modelServiceId?: string;
        /**
         * Ordered fallback ACP modelServiceIds (up to 8) tried when the primary audit model hits HTTP 403 quota exhaustion, HTTP 429 rate limiting, or is not registered.
         *
         * @default []
         */
        fallbackModelServiceIds?:
          | []
          | [string]
          | [string, string]
          | [string, string, string]
          | [string, string, string, string]
          | [string, string, string, string, string]
          | [string, string, string, string, string, string]
          | [string, string, string, string, string, string, string]
          | [string, string, string, string, string, string, string, string];
        /**
         * Explicit reasoning effort applied to read-only audit sessions via startupConfig. Defaults to "max". Options: low, medium, high, xhigh, max, default, none
         *
         * @default "max"
         */
        reasoningEffort?: 'low' | 'medium' | 'high' | 'xhigh' | 'max' | 'default' | 'none';
        /**
         * Number of consecutive clean Stage 1 open-ended blind audit rounds required before entering Stage 2 adversarial audit (integer 1-5, default 2).
         *
         * @default 2
         */
        openEndedCleanRounds?: number;
        /**
         * Maximum total audit rounds for one fix-audit cycle before escalating to needs_human (integer 1-10, default 5).
         *
         * @default 5
         */
        maxAuditRounds?: number;
        /**
         * When true, run a Stage 2 adversarial red-team audit round after Stage 1 achieves the required consecutive clean rounds. Defaults to true.
         *
         * @default true
         */
        adversarial?: boolean;
        /**
         * Maximum number of concurrent read-only audit sessions running across all watched PRs (integer 1-8, default 2).
         *
         * @default 2
         */
        maxConcurrentAudits?: number;
        /**
         * Maximum wall-clock duration in milliseconds for a single audit session round (integer 60000-3600000, default 900000).
         *
         * @default 900000
         */
        auditTimeoutMs?: number;
        [k: string]: unknown | undefined;
      };
      /**
       * Repair model pool with multi-channel failover, cooldowns, and automatic escalation after consecutive PR repair failures. Configured in user or system settings; repository workspace overrides are ignored for trust safety.
       */
      repair?: {
        /**
         * Preferred ACP modelServiceId for PR repair rounds (for example "<model>(<provider>)" or a bare model ID). Leave empty to keep the session current model.
         *
         * @default ""
         */
        modelServiceId?: string;
        /**
         * Ordered fallback ACP modelServiceIds (up to 8) tried when a repair channel hits HTTP 403 quota exhaustion, HTTP 429 rate limiting, transient 5xx/overload errors, or is not registered.
         *
         * @default []
         */
        fallbackModelServiceIds?:
          | []
          | [string]
          | [string, string]
          | [string, string, string]
          | [string, string, string, string]
          | [string, string, string, string, string]
          | [string, string, string, string, string, string]
          | [string, string, string, string, string, string, string]
          | [string, string, string, string, string, string, string, string];
        /**
         * Optional stronger ACP modelServiceId automatically prioritized after consecutive failed repair rounds for a pull request.
         *
         * @default ""
         */
        escalationModelServiceId?: string;
        /**
         * Number of consecutive failed repair rounds for a pull request before automatically escalating to escalationModelServiceId (integer 1-10, default 2).
         *
         * @default 2
         */
        escalateAfterConsecutiveFailures?: number;
        /**
         * Cooldown duration in milliseconds after a repair model channel hits a failover-eligible error (integer 5000-3600000, default 120000).
         *
         * @default 120000
         */
        cooldownMs?: number;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    /**
     * Opt-in daemon-wide background Layer 0 auto-archive settings for Event Inbox merged pull requests. Honored from operator scopes only.
     */
    inboxAutopilot?: {
      /**
       * Automatically archive settled Layer 0 merged-PR sessions (idle, unwatched, no active worktree, no open PR) in the background without calling an LLM. Defaults to false.
       *
       * @default false
       */
      enabled?: boolean;
      /**
       * Milliseconds between background Event Inbox Autopilot ticks (15000-3600000, default 60000).
       *
       * @default 60000
       */
      intervalMs?: number;
      /**
       * Minimum milliseconds after an event occurs before Autopilot may auto-archive the merged session (0-86400000, default 120000).
       *
       * @default 120000
       */
      settleMs?: number;
      /**
       * Maximum Layer 0 archive actions Autopilot may execute in a single background tick (1-50, default 10).
       *
       * @default 10
       */
      maxActionsPerTick?: number;
      [k: string]: unknown | undefined;
    };
    /**
     * User-only Inbox Agent configuration. Off by default; independent of Inbox Autopilot.
     */
    inboxAgent?: {
      mode: 'off' | 'observe' | 'assist' | 'automatic';
      workspaceIds: string[];
      modelServiceId?: string;
      executionModelServiceId?: string;
      modelPools?: [
        {
          id: string;
          name: string;
          purpose: string;
          costTier: 'flash' | 'high';
          allowFallback?: boolean;
          members: [
            {
              modelServiceId: string;
              reasoningEffort?: 'low' | 'medium' | 'high' | 'xhigh' | 'max';
              enabled: boolean;
            },
            ...{
              modelServiceId: string;
              reasoningEffort?: 'low' | 'medium' | 'high' | 'xhigh' | 'max';
              enabled: boolean;
            }[]
          ];
        },
        ...{
          id: string;
          name: string;
          purpose: string;
          costTier: 'flash' | 'high';
          allowFallback?: boolean;
          members: [
            {
              modelServiceId: string;
              reasoningEffort?: 'low' | 'medium' | 'high' | 'xhigh' | 'max';
              enabled: boolean;
            },
            ...{
              modelServiceId: string;
              reasoningEffort?: 'low' | 'medium' | 'high' | 'xhigh' | 'max';
              enabled: boolean;
            }[]
          ];
        }[]
      ];
      instructions: string;
      session: {
        strategy: 'prefer_existing' | 'existing_only' | 'new_per_case';
        allowCreate: boolean;
        useWorktree: boolean;
        archive: 'never' | 'on_completion';
        archiveDelayMinutes: number;
      };
      limits: {
        maxConcurrentTasks: number;
        maxTasksPerWorkspace: number;
        maxConcurrentDecisions: number;
        maxModelCallsPerHour: number;
        maxNewSessionsPerDay: number;
        maxAttemptsPerCase: number;
      };
      knowledge: (
        | {
            workspaceId: string;
            text: string;
            path?: never;
          }
        | {
            workspaceId: string;
            path: string;
            text?: never;
          }
      )[];
      policies: {
        id: string;
        name: string;
        enabled: boolean;
        workspaceIds: [string, ...string[]];
        eventKinds: [
          (
            | 'permission_requested'
            | 'question_asked'
            | 'turn_errored'
            | 'sub_session_failed'
            | 'turn_completed'
            | 'sub_session_completed'
            | 'pr_attention'
            | 'pr_ready_to_merge'
            | 'pr_merged_cleanup'
            | 'daemon_issue'
          ),
          ...(
            | 'permission_requested'
            | 'question_asked'
            | 'turn_errored'
            | 'sub_session_failed'
            | 'turn_completed'
            | 'sub_session_completed'
            | 'pr_attention'
            | 'pr_ready_to_merge'
            | 'pr_merged_cleanup'
            | 'daemon_issue'
          )[]
        ];
        prSignals?: [
          'conflict' | 'failingCi' | 'changesRequested' | 'unresolvedThreads' | 'behind' | 'mergeReady' | 'merged',
          ...(
            'conflict' | 'failingCi' | 'changesRequested' | 'unresolvedThreads' | 'behind' | 'mergeReady' | 'merged'
          )[]
        ];
        instructions: string;
        mode: 'off' | 'observe' | 'assist' | 'automatic';
        allowedActions: (
          | 'defer'
          | 'escalate_human'
          | 'dismiss_event'
          | 'complete_case'
          | 'dispatch_playbook'
          | 'resume_session'
          | 'archive_session'
          | 'create_session'
        )[];
        allowedPlaybooks: (
          | 'maintain_pr'
          | 'diagnose_pr_readonly'
          | 'resolve_pr_conflict'
          | 'investigate_pr_ci'
          | 'address_pr_review'
          | 'post_merge_worktree_cleanup'
          | 'retry_transient_error'
          | 'summarize_sub_session'
        )[];
      }[];
      learning?: {
        enabled: boolean;
        maxEpisodes: number;
        retentionDays: number;
        minPatternSupport: number;
        minAgreementRate: number;
      };
    };
    /**
     * User-only exact HTTP base URLs for explicitly selected Inbox models. Plaintext exposes prompts and API keys; prefer HTTPS.
     */
    inboxHttpModelBaseUrls?: string[];
    /**
     * Controlled opt-in automatic continuation of interrupted sessions after a qwen serve daemon restart. Disabled by default and fails closed when any settings file cannot be read or decoded. Honored from user, system, and system-defaults settings only — workspace settings cannot enable automatic continuation.
     */
    restartRecovery?: {
      /**
       * Opt-in switch to automatically continue eligible interrupted sessions after a daemon restart. Defaults to false.
       *
       * @default false
       */
      autoContinue?: boolean;
      /**
       * Maximum number of interrupted sessions automatically continued concurrently per workspace.
       *
       * @default 3
       */
      maxConcurrency?: number;
      /**
       * Delay in milliseconds after workspace activation before automatic continuation begins, and backoff interval when deferred by host load pressure.
       *
       * @default 5000
       */
      cooldownMs?: number;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * Local Managed Agent launcher settings. Only honored from User, System, and SystemDefaults settings scopes; values set in Workspace settings are ignored.
   */
  managed?: {
    /**
     * Path to a local Java 21 installation directory (JAVA_HOME) used by `qwen serve --managed` when the JAVA_HOME environment variable is unset. Only honored from User, System, and SystemDefaults settings scopes; values set in Workspace settings are ignored so a repository cannot redirect Java execution.
     */
    javaHome?: string;
    /**
     * Optional MySQL database connection for `qwen serve --managed`. When omitted, Managed local uses its embedded private H2 file database. Prefer `passwordEnv` or `passwordFile` over plaintext `password`. Only honored from User, System, and SystemDefaults settings scopes; values set in Workspace settings are ignored so a repository cannot redirect Managed local persistence.
     */
    database?: {
      /**
       * MySQL JDBC URL (for example `jdbc:mysql://127.0.0.1:3306/qwen_managed_agent`) for `qwen serve --managed`. Credentials must not be embedded in the URL.
       */
      url?: string;
      /**
       * MySQL username for `qwen serve --managed` when `managed.database.url` is configured.
       */
      username?: string;
      /**
       * MySQL password for `qwen serve --managed`. Prefer `managed.database.passwordEnv`, `managed.database.passwordFile`, or `QWEN_MANAGED_LOCAL_DB_PASSWORD` to avoid storing plaintext secrets in settings.json.
       */
      password?: string;
      /**
       * Name of an environment variable holding the MySQL password for `qwen serve --managed`. Mutually exclusive with `managed.database.password` and `managed.database.passwordFile`.
       */
      passwordEnv?: string;
      /**
       * Path to a private owner-only file containing the MySQL password for `qwen serve --managed` (supports `~/` prefix). Mutually exclusive with `managed.database.password` and `managed.database.passwordEnv`.
       */
      passwordFile?: string;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * Model providers configuration keyed by provider id (a built-in provider protocol such as "openai" or "gemini", or a custom id mapped via providerProtocol). Each entry is an array of model configurations. OpenAI-compatible models can select wireApi: "chat-completions" or "responses"; omitting wireApi keeps the declared protocol (Chat Completions under openai). Released openai-responses declarations remain readable; new setup writes openai plus wireApi.
   */
  modelProviders?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Maps a custom modelProviders provider id to the SDK protocol that routes its requests (e.g. {"idealab": "openai"}). Lets a custom provider id reuse a built-in protocol. Built-in provider ids (openai, gemini, anthropic, vertex-ai, qwen-oauth) are routed automatically and need no entry. New OpenAI configurations map to openai and select wireApi per model; released openai-responses mappings remain readable.
   */
  providerProtocol?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Custom directory for approved Plan Mode files. Relative paths are resolved from the project root, and the resolved path must stay within the project root. Defaults to ~/.qwen/plans.
   */
  plansDirectory?: string;
  /**
   * Environment variables to set as fallback defaults. These are loaded with the lowest priority: system environment variables > .env files > settings.json env field.
   */
  env?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Proxy URL for CLI HTTP requests. Takes precedence over proxy environment variables when --proxy is not provided.
   */
  proxy?: string;
  /**
   * General application settings.
   */
  general?: {
    /**
     * The preferred editor to open files in.
     */
    preferredEditor?: string;
    /**
     * Name of the output style that shapes how responses are written: a built-in such as "Concise" or "Explanatory", or a custom style's name — its frontmatter `name`, defaulting to the file name without ".md" — from ~/.qwen/output-styles or .qwen/output-styles. Leave unset for the default style. Change it with /output-style. Only the built-ins are available in --bare and --safe-mode.
     */
    outputStyle?: string;
    /**
     * Enable Vim keybindings
     *
     * @default false
     */
    vimMode?: boolean;
    /**
     * Voice dictation settings.
     */
    voice?: {
      /**
       * Enable voice dictation in the prompt input.
       *
       * @default false
       */
      enabled?: boolean;
      /**
       * How push-to-talk behaves: "hold" to talk while held, or "tap" to start and tap (or pause) to stop and submit. Options: hold, tap
       *
       * @default "hold"
       */
      mode?: 'hold' | 'tap';
      /**
       * Preferred spoken language for voice transcription (e.g. "english", "chinese"). Leave empty to auto-detect.
       *
       * @default ""
       */
      language?: string;
      /**
       * Path to a custom keyterms file (one term per line, "#" for comments) that biases voice transcription toward domain-specific terms. Relative paths resolve from the workspace root; defaults to ".qwen/voice-keyterms.txt" when present. The file contents are sent to the ASR provider and it is read only in trusted workspaces. Only applies to Qwen ASR models (qwen3-asr-*).
       *
       * @default ""
       */
      keytermsFile?: string;
      /**
       * Clean up voice transcripts with the fast model before inserting them — removes filler words and fixes recognition errors while preserving meaning. Falls back to the raw transcript on failure, and is skipped when no fast model is configured.
       *
       * @default true
       */
      refineTranscript?: boolean;
      [k: string]: unknown | undefined;
    };
    /**
     * Enable automatic update checks and installations on startup.
     *
     * @default true
     */
    enableAutoUpdate?: boolean;
    /**
     * Collect this project's /batch-api tasks in interactive sessions when their batch finishes (also at startup) and write the results. Polls the provider over HTTP; never calls the model and never retries failed items.
     *
     * @default true
     */
    batchAutoCollect?: boolean;
    /**
     * Auto-show a one-line "where you left off" recap when returning to the terminal after being away. Off by default. Use /recap to trigger manually regardless of this setting.
     *
     * @default false
     */
    showSessionRecap?: boolean;
    /**
     * How many minutes the terminal must be blurred before an auto-recap fires on the next focus-in. Matches Claude Code's default of 5 minutes; raise if you briefly alt-tab and do not want recaps to pile up.
     *
     * @default 5
     */
    sessionRecapAwayThresholdMinutes?: number;
    /**
     * Number of days to retain ~/.qwen/file-history/ session backups used by /rewind, background subagent transcripts under <projectDir>/subagents/, and session debug logs under the runtime debug/ directory. Data older than this is removed by a background housekeeping pass that runs at most once per day. Set to 0 for minimum retention (~1 hour) — protects sessions touched in the last hour, plus the currently active session.
     *
     * @default 30
     */
    cleanupPeriodDays?: number;
    /**
     * Attribution added to git commits and pull requests created through Qwen Code.
     *
     * @default {"commit":true,"pr":true}
     */
    gitCoAuthor?:
      | boolean
      | {
          /**
           * Add a Co-authored-by trailer to git commit messages AND attach a per-file AI-attribution git note (`refs/notes/ai-attribution`) for commits made through Qwen Code. Disabling skips both.
           *
           * @default true
           */
          commit?: boolean;
          /**
           * Append a Qwen Code attribution line to PR descriptions when running `gh pr create`.
           *
           * @default true
           */
          pr?: boolean;
          [k: string]: unknown | undefined;
        };
    /**
     * Enable debug logging of keystrokes to the console.
     *
     * @default false
     */
    debugKeystrokeLogging?: boolean;
    /**
     * The language for the user interface. Use "auto" to detect from system settings. You can also use custom language codes (e.g., "it", "nl") by placing JS language files in ~/.qwen/locales/ (e.g., ~/.qwen/locales/it.js). Options: auto, en, zh-TW, zh, ru, de, ja, ko, pt, fr, es, ca, ar
     *
     * @default "auto"
     */
    language?: 'auto' | 'en' | 'zh-TW' | 'zh' | 'ru' | 'de' | 'ja' | 'ko' | 'pt' | 'fr' | 'es' | 'ca' | 'ar';
    /**
     * The language for LLM output. Use "auto" to follow the user input language, or set a specific language.
     *
     * @default "auto"
     */
    outputLanguage?: string;
    /**
     * Show the model's replies and opened thoughts translated into this language in the terminal and the Web Shell. The model answers as usual; the stored conversation, what the model reads and copied text keep the original. Each translated block costs one call to the fast model, or the session model when none is set. Works without installing anything or turning on experimental features. Options: off, zh-CN, en, ru, ja, ko
     *
     * @default "off"
     */
    displayLanguage?: 'off' | 'zh-CN' | 'en' | 'ru' | 'ja' | 'ko';
    /**
     * Play terminal bell sound when response completes or needs approval.
     *
     * @default true
     */
    terminalBell?: boolean;
    /**
     * Which unfocused-terminal events fire a bell/OS notification. "all" fires on every tool approval prompt AND on task completion (current behavior). "task-complete" suppresses the per-approval notification and only fires when a long task returns to idle. Requires `terminalBell` to be enabled; otherwise no notifications fire regardless of mode. Options: all, task-complete
     *
     * @default "all"
     */
    notificationMode?: 'all' | 'task-complete';
    /**
     * Prevent the system from sleeping while Qwen Code is streaming a model response or executing tools. Idle prompt time and permission prompts do not inhibit sleep.
     *
     * @default true
     */
    preventSystemSleep?: boolean;
    /**
     * Enable saving chat history to disk. Disabling this will also prevent --continue and --resume from working.
     *
     * @default true
     */
    chatRecording?: boolean;
    /**
     * Default encoding for new files. Use "utf-8" (default) for UTF-8 without BOM, or "utf-8-bom" for UTF-8 with BOM. Only change this if your project specifically requires BOM. Options: utf-8, utf-8-bom
     *
     * @default "utf-8"
     */
    defaultFileEncoding?: 'utf-8' | 'utf-8-bom';
    [k: string]: unknown | undefined;
  };
  /**
   * Settings for the /review skill.
   */
  review?: {
    /**
     * Append the attribution footer naming the model and CLI version (e.g. "_— qwen3-coder via Qwen Code /review (v0.21.2)_") to review bodies and inline comments posted to GitHub. Disable to post reviews without VISIBLE AI attribution: no footer, and no "**[Critical]**"/"**[Suggestion]**" severity markers on posted comments and body lists. Unattributed posts stay identifiable in the raw source: each posted comment carries an invisible severity marker ("<!-- qwen-review critical -->") and the review body carries a ledger marker ("<!-- qwen-review-ledger ... -->") — anything reading comment bodies (GitHub API automation, the workflows this setting couples to) still recognizes a /review artifact, and presubmit duplicate detection recognizes the reviewing account's earlier posts by the severity marker, though unattributed posts from other accounts escape it. Another consequence: qwen-autofix's Critical-only mode (engaged after round 5, or earlier when a counting window's diff-growth budget trips) no longer recognizes the posted findings as Critical and defers them. Only honored from User, System, and SystemDefaults settings scopes; values set in Workspace settings are ignored, so a repository cannot set review policy for its reviewers.
     *
     * @default true
     */
    attribution?: boolean;
    /**
     * Run the REVIEWED repository's own commands — dependency installation (using two-phase online `--ignore-scripts` acquisition plus offline lifecycle rebuild in shared-kernel sandboxes), the build, the test suite, and every mutation probe — inside an isolated boundary instead of directly as you. A review executes the code it is reviewing, and unsandboxed commands inherit the review process's whole environment (on CI that includes model and GitHub credentials). "auto" uses a hardened container when docker or podman answers, falls back to Linux bubblewrap (`bwrap`) when no container runtime answers on Linux, and runs directly when none is available; "required" refuses to run them unsandboxed, which makes the evidence that depends on execution (build/test findings, mutation verdicts, `Source: [probe]`, host tmux probes) unavailable for that run rather than ending the review; "tiered" classifies PR trust and high-risk changed files into `trusted-shared-kernel` (hardened container first with Linux `bwrap` fallback for trusted PRs, container-only for external content-allowlist downgrades, no host fallback) vs `hardware-isolated` (firecracker / vfkit / provider-vm, fail-closed with no downgrade to container, bwrap, or host); "off" is today's behaviour and stays the default, because sandboxing a build by surprise changes what native modules compile against. Only honored from User, System, and SystemDefaults settings scopes; values set in Workspace settings are ignored, so a repository cannot switch off the containment that exists to contain it. Options: off, auto, required, tiered
     *
     * @default "off"
     */
    sandbox?: 'off' | 'auto' | 'required' | 'tiered';
    /**
     * Default effort for /review when neither --effort nor a project-remembered explicitly typed level applies. "auto" keeps the built-in rule (high for PRs, medium for local changes). An explicit or remembered level wins; an effective --comment still forces high and --fix still floors at medium. Only honored from User, System, and SystemDefaults settings scopes; values set in Workspace settings are ignored, so a repository cannot set review policy for its reviewers. Options: auto, low, medium, high
     *
     * @default "auto"
     */
    effort?: 'auto' | 'low' | 'medium' | 'high';
    /**
     * Treat every PR /review as if --comment was passed: findings are posted to the pull request without the flag. The post still binds to the PR named in the invocation. Enable only if you always want reviews published. Only honored from User, System, and SystemDefaults settings scopes; values set in Workspace settings are ignored, so a repository cannot set review policy for its reviewers.
     *
     * @default false
     */
    comment?: boolean;
    /**
     * The lowest severity a PR /review posts when --severity-floor is not given. "auto" keeps the round-adaptive default: Suggestions post through round 5, and from round 6 only Criticals post while otherwise-postable high-confidence Suggestions are recorded and deferred (low-confidence and Nice-to-have findings stay terminal-only as ever); under "auto", rounds 2-5 additionally defer new Suggestions on code unchanged since the previous round — the same discipline that stops review rounds from ballooning a PR. "critical" applies that posture from round 1; "suggestion" keeps Suggestions posting at every round. Non-PR targets have no rounds and ignore this. Only honored from User, System, and SystemDefaults settings scopes; values set in Workspace settings are ignored, so a repository cannot set review policy for its reviewers. Options: auto, critical, suggestion
     *
     * @default "auto"
     */
    severityFloor?: 'auto' | 'critical' | 'suggestion';
    /**
     * Lower the reverse-audit loop's round cap for every high-effort review. The cap is normally chosen from the diff topology (10 small / 5 chunked; a huge diff is 3 when the run has a review deadline and 5 when it does not, because that reduction answers a CI ceiling and applies only where one exists) because a round costs one agent on a small diff and ~90 minutes on a huge one; this setting can only LOWER whichever tier applies, never raise it — a value that is not a whole number above zero, or that is out of range (below 3, or above the plan's own tier), is ignored and leaves the tier alone — JSON Schema has no integer type here, so a fraction validates in an editor and is then discarded at runtime. Understand what it buys before enabling: the loop ends on two consecutive dry rounds, so cutting the cap does not make reviews converge sooner, it makes them stop before converging more often — and every such stop is disclosed as unreviewed scope and caps the verdict at Comment, so a cheaper review is also one that can no longer Approve. To spend LESS on reviews generally, prefer "effort". Nothing here makes a loop run LONGER: a review deadline bounds a run rather than extending it, and on a huge diff setting one lowers the cap from 5 to 3 rather than raising it. Only honored from User, System, and SystemDefaults settings scopes; values set in Workspace settings are ignored, so a repository cannot set review policy for its reviewers.
     *
     * @default 0
     */
    reverseAuditRounds?: number;
    /**
     * How many rounds a pull request must reach before the review may add one advisory paragraph saying the shape of the change, rather than the current patch, looks like the open question. It appears only when the diff has also grown several times over since the review first measured it, and never on an Approve. It is disclosure only: it adds no finding, changes no verdict, and blocks nothing — it exists because every finding is anchored to a line in the current diff, so the review can report where an approach leaks but never that a different approach would retire all of the leaks at once. Leave at 0 to keep the built-in threshold of 5 rounds; raise it to make the paragraph appear later, and set it very high to silence it. A value that is not a whole number above zero is ignored. Only honored from User, System, and SystemDefaults settings scopes; values set in Workspace settings are ignored, so a repository cannot set review policy for its reviewers.
     *
     * @default 0
     */
    approachRounds?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * Coordinates for a manual /verify-pr publish round. Each value is surfaced at startup as the environment variable the skill already reads, so the host does not have to be repeated per round. Only honored from User, System, and SystemDefaults settings scopes.
   */
  verifyPr?: {
    /**
     * The `owner/repo` that hosts the screenshots a `--publish` round links from its PR comment, surfaced as `QWEN_VERIFY_ASSETS_REPO`; `--assets-repo` still overrides it. Only honored from User, System, and SystemDefaults settings scopes; values set in Workspace settings are ignored, so a repository cannot choose where its own verification evidence is published.
     */
    assetsRepo?: string;
    /**
     * The branch inside that repository, surfaced as `QWEN_VERIFY_ASSETS_BRANCH`; without it a round publishes to `assets/pr<n>-validation`. Only honored from User, System, and SystemDefaults settings scopes, for the same reason as `verifyPr.assetsRepo`.
     */
    assetsBranch?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Settings for the CLI output.
   */
  output?: {
    /**
     * The format of the CLI output. With `stream-json`, runs started with a prompt behave as non-interactive (headless), matching `--output-format stream-json`. Flags validated at argv parse time (`--include-partial-messages`, `--input-format stream-json`) still require the explicit `--output-format stream-json` flag. Options: text, json, stream-json
     *
     * @default "text"
     */
    format?: 'text' | 'json' | 'stream-json';
    /**
     * Show [HH:MM:SS] timestamp before each assistant response.
     *
     * @default false
     */
    showTimestamps?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Dual-output sidecar mode: emit structured JSON events to a second channel while the TUI renders normally on stdout. See docs/users/features/dual-output.md. CLI flags take precedence over these settings.
   */
  dualOutput?: {
    /**
     * File path for structured JSON event output. Equivalent to --json-file. Ignored if --json-fd or --json-file is also set.
     */
    jsonFile?: string;
    /**
     * File path for remote input commands (JSONL). Equivalent to --input-file. Ignored if --input-file is also set.
     */
    inputFile?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * User interface settings.
   */
  ui?: {
    /**
     * Execution approval modes offered by Web Shell. Omit to show default, auto-edit, auto and yolo; an empty list offers none. Host allowedApprovalModes overrides this setting. Presentation only: does not change the current mode or enforce backend permissions. Only honored from User, System, and SystemDefaults settings scopes; values set in Workspace settings are ignored with a warning. Editable at user scope in Web Shell Settings.
     */
    allowedApprovalModes?: ('default' | 'auto-edit' | 'auto' | 'yolo')[];
    /**
     * The color theme for the UI.
     *
     * @default "Qwen Dark"
     */
    theme?: string;
    /**
     * Product name and logo the Web Shell presents. Read from operator scopes only (System Defaults, User, System) — a workspace settings file cannot rebrand the shell, because it commonly comes from a repository the person opening the shell did not write. Web Shell Settings supports user-level edits. Browser-selected logos must be SVG files directly under brand/ beside the user settings file.
     */
    brand?: {
      /**
       * Product name shown in the Web Shell sidebar, welcome header, About panel and browser tab title. Sanitized to a single line; capped at 80 characters. A placeholder value that substitution would change ($VAR/${VAR} with the variable set) is refused with a warning on the daemon's stderr, because the substitution source is process-wide and a workspace could supply it; an unresolvable placeholder is kept verbatim. Leave empty to use the built-in name. The terminal banner has its own separate setting, `ui.customBannerTitle`.
       *
       * @default ""
       */
      name?: string;
      /**
       * Path to an SVG file used as the Web Shell sidebar logo and browser favicon. A leading "~" is expanded, and a relative path resolves against the directory of the settings file that declares it. The file must be a regular file — not a symlink, and not reachable through more than one hard link — at most 32 KiB both on disk and once UTF-8-decoded, and its root element must be a namespaced <svg> — a default xmlns, or an xmlns:svg binding on a prefix-bound root, is what makes it renderable as an image. Environment variable placeholders that would resolve are refused, as with the brand name. Leave empty to use the built-in logo.
       *
       * @default ""
       */
      logoPath?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * Which entries the Web Shell sidebar lists. Each switch hides only the sidebar button; the feature keeps running and its own commands and links still open the page.
     */
    sidebar?: {
      /**
       * List the PR watches entry in the Web Shell sidebar. Turning it off hides the button only — the watches keep running and /autofix-pr still opens the page.
       *
       * @default true
       */
      showPrWatches?: boolean;
      /**
       * List the Goals entry in the Web Shell sidebar. Turning it off hides the button only — goals keep running and /goal still opens the page.
       *
       * @default true
       */
      showGoals?: boolean;
      /**
       * List the Artifacts entry in the Web Shell sidebar. Turning it off hides the workspace artifact library button only — a session's own artifacts panel is unaffected.
       *
       * @default true
       */
      showArtifacts?: boolean;
      /**
       * Pin a compact daemon load, memory, and disk headroom strip at the top of the Web Shell sidebar even when healthy.
       *
       * @default false
       */
      showResourceStrip?: boolean;
      [k: string]: unknown | undefined;
    };
    /**
     * Show recent model health metrics in the Web Shell model picker.
     *
     * @default false
     */
    showModelHealth?: boolean;
    /**
     * Show channel fingerprints, local aliases, and recent observations in the Web Shell model picker.
     *
     * @default false
     */
    showModelChannels?: boolean;
    /**
     * True once the user has seen the first-time information message about the AUTO approval mode. Set automatically; not intended for manual configuration.
     *
     * @default false
     */
    autoModeAcknowledged?: boolean;
    /**
     * Status line display configuration. Use `type: "preset"` with built-in item ids, or `type: "command"` with a shell command. Optional command `refreshInterval` (seconds, >= 1) re-runs the command on a timer so external data stays fresh. Set `respectUserColors: true` to preserve ANSI color codes in command output instead of applying dim/theme styling. Set `hideContextIndicator: true` to hide the built-in context usage indicator in the footer right section, or `false` to always show it. When `hideContextIndicator` is unset, the footer indicator is hidden automatically for preset status lines that already include `context-used` or `context-remaining`, and shown otherwise (including for `command` status lines). When unset (default), the built-in default preset (project name, git branch, model, context usage) is shown automatically; set to `null` to explicitly disable the status line.
     */
    statusLine?: {
      [k: string]: unknown | undefined;
    };
    /**
     * Custom theme definitions.
     */
    customThemes?: {
      [k: string]: unknown | undefined;
    };
    /**
     * When true, the built-in `⎇ worktree-<branch> (<slug>)` line in the Footer is hidden. The worktree state is still surfaced to custom statusline scripts via the stdin payload (`worktree.{name, path, branch, original_cwd, original_branch}`). Keep at the default `false` unless your custom statusline renders the worktree itself — otherwise an active worktree silently has no UI affordance.
     *
     * @default false
     */
    hideBuiltinWorktreeIndicator?: boolean;
    /**
     * Hide the window title bar
     *
     * @default false
     */
    hideWindowTitle?: boolean;
    /**
     * When true, human submissions containing `workflow` or `ultracode` no longer softly steer the current turn toward the Workflow tool. Applies across terminal, IDE, Web and explicitly human-origin SDK messages when workflows are enabled. Plain headless prompts and automated messages do not trigger this reminder.
     *
     * @default false
     */
    disableWorkflowKeywordTrigger?: boolean;
    /**
     * Show Qwen Code session name and status in the terminal window title
     *
     * @default true
     */
    showStatusInTitle?: boolean;
    /**
     * Hide helpful tips in the UI
     *
     * @default false
     */
    hideTips?: boolean;
    /**
     * History display settings.
     */
    history?: {
      /**
       * Whether to collapse history by default when resuming a session.
       *
       * @default false
       */
      collapseOnResume?: boolean;
      /**
       * Number of most recent user turns to keep visible when collapsing history on resume. 0 collapses all restored history by default; -1 shows all restored history.
       *
       * @default 0
       */
      collapsePreviewCount?: number;
      [k: string]: unknown | undefined;
    };
    /**
     * Show line numbers in the code output.
     *
     * @default true
     */
    showLineNumbers?: boolean;
    /**
     * Default Markdown display mode. Use "render" for rich visual previews, or "raw" to show source-oriented Markdown by default. Toggle during a session with Alt/Option+M; on macOS the terminal must send Option as Meta. Options: render, raw
     *
     * @default "render"
     */
    renderMode?: 'render' | 'raw';
    /**
     * Show citations for generated text in the chat.
     *
     * @default false
     */
    showCitations?: boolean;
    /**
     * Deprecated. Rotating loading phrases have been removed, so this value is ignored. The key is still accepted so that existing settings files keep loading without an unknown-key warning.
     */
    customWittyPhrases?: string[];
    /**
     * Show a live tokens/sec estimate next to the response token counter while the model is streaming. Takes effect in the next session.
     *
     * @default false
     */
    showResponseTokensPerSecond?: boolean;
    /**
     * Show welcome back dialog when returning to a project with conversation history. Choosing "Start new chat session" suppresses the dialog for that project until the project summary changes.
     *
     * @default true
     */
    enableWelcomeBack?: boolean;
    /**
     * Show optional feedback dialog after conversations to help improve Qwen performance.
     *
     * @default true
     */
    enableUserFeedback?: boolean;
    /**
     * Show context-aware follow-up suggestions after task completion. Press Tab, Right Arrow, or Enter to accept into the input buffer.
     *
     * @default true
     */
    enableFollowupSuggestions?: boolean;
    /**
     * Number of follow-up prompts generated after each answer in Web Shell (1-3). 1 keeps the single inline ghost-text suggestion; 2-3 replaces it with a clickable chip list.
     *
     * @default 1
     */
    followupSuggestionCount?: number;
    /**
     * Use cache-aware forked queries for suggestion generation. Reduces cost on providers that support prefix caching (experimental).
     *
     * @default true
     */
    enableCacheSharing?: boolean;
    /**
     * Speculatively execute accepted suggestions before submission. Results appear instantly when you accept (experimental).
     *
     * @default false
     */
    enableSpeculation?: boolean;
    /**
     * Accessibility settings.
     */
    accessibility?: {
      /**
       * Deprecated. Rotating loading phrases have been removed, so this value is ignored. The key is still accepted so that existing settings files keep loading without an unknown-key warning.
       *
       * @default false
       */
      enableLoadingPhrases?: boolean;
      /**
       * Render output in plain-text to be more screen reader accessible
       *
       * @default false
       */
      screenReader?: boolean;
      [k: string]: unknown | undefined;
    };
    /**
     * The last time the feedback dialog was shown.
     *
     * @default 0
     */
    feedbackLastShownTimestamp?: number;
    /**
     * Retired: compact view is always on in both the TUI and the web shell. The key is kept so existing settings files do not warn.
     *
     * @default false
     */
    compactMode?: boolean;
    /**
     * Render conversation history in an in-app scrollable viewport instead of the terminal scrollback buffer. Enabled by default in compatible interactive terminals to avoid flicker, scroll-storm, and interface freeze on long sessions, after Ctrl+O, after Ctrl+E / Ctrl+F (expand), after window resize, or when alt-tabbing back. Screen reader mode and non-interactive output such as piped stdout or CI use append-only terminal output instead. Scroll with Shift+↑/↓ (line), PgUp/PgDn (page), Ctrl+Home/End (top/bottom), or the mouse wheel. Also enables mouse interactions: click an option in a menu/dialog to select it, hover to highlight it, and click in the prompt to position the cursor. Does NOT use the host terminal scrollback while enabled. Drag to select text in the viewport (double/triple click selects a word/line), copied on release. To use the terminal’s own selection instead, hold Shift (or Option on macOS) while dragging. A single click opens an http(s) hyperlink under the pointer (other link schemes are copied to the clipboard), and right-click over a link or a text selection opens an in-app context menu. These mouse interactions are controlled by ui.mouseTracking; disable that setting to hand the mouse fully back to the terminal.
     *
     * @default true
     */
    useTerminalBuffer?: boolean;
    /**
     * Show the auto-hiding scrollbar in the in-app scrollable viewport (Virtualized History). The bar appears while scrolling and fades out when idle. Disable to hide it entirely.
     *
     * @default true
     */
    showScrollbar?: boolean;
    /**
     * Enable in-app SGR mouse tracking. While enabled, Qwen Code captures mouse events for text selection, click-to-position in text inputs, row hover, history-item toggling, and viewport scrolling. Because the terminal forwards all mouse events to the app, Qwen Code supplies its own equivalents for what the terminal can no longer do natively: a single click opens an http(s) hyperlink under the pointer (other link schemes are copied to the clipboard), and right-click over a link or a text selection opens an in-app context menu with Open Link / Copy Link Address / Copy Selection. Disable to hand the mouse fully back to the terminal (native right-click menu and link clicks); this turns off all in-app mouse interaction, and in Virtualized History the wheel no longer scrolls the transcript — use Shift+↑/↓, PgUp/PgDn, or Ctrl+Home/End instead (pair with ui.useTerminalBuffer: false to restore native terminal scrollback).
     *
     * @default true
     */
    mouseTracking?: boolean;
    /**
     * Let a bare ↑/↓ scroll the transcript while the composer is empty in Virtualized History, instead of recalling input history. Off by default: ↑/↓ walk your previous prompts, and the transcript scrolls with Shift+↑/↓ (line), PgUp/PgDn (page), Ctrl+Home/End (top/bottom), or the mouse wheel. Turn it on only for a terminal or multiplexer that does not pass mouse reporting through and turns wheel/trackpad scrolling into ↑/↓ key presses, where that burst of ↑/↓ would otherwise silently replace the composer with an older prompt. While it is on, use Ctrl+P / Ctrl+N for input history from an empty composer.
     *
     * @default false
     */
    arrowKeysScrollTranscript?: boolean;
    /**
     * Show tool arguments and results inline. Disable to render ordinary tool calls as a one-line summary; in the Ink renderer's Virtualized History, click the summary to expand it and the first row of the expanded group to collapse it again, or press Ctrl+O for full details. Approval prompts, user-initiated shell commands, and focused interactive shells remain expanded.
     *
     * @default true
     */
    showToolCallDetails?: boolean;
    /**
     * Render tool calls on their own line with their raw arguments inline, instead of the type-based compact summary that folds read/search/list batches into "Read 3 files". Useful when debugging MCP integrations or tool schemas. Applies wherever the arguments are available: live, resumed, agent-view and speculated turns. The row is capped at 2 wrapped lines (and never more than 1000 characters) and truncated with a `+N chars` marker; press Ctrl+O for the complete payload. Groups of running parallel subagents keep their compact roster, and daemon-attached sessions carry no arguments, so both keep the compact view — press Ctrl+O there. Does not change result-output truncation.
     *
     * @default false
     */
    showToolCallArgs?: boolean;
    /**
     * Max number of shell output lines shown inline. Set to 0 to disable the cap and show full output. The hidden line count is still surfaced via the `+N lines` indicator.
     *
     * @default 5
     */
    shellOutputMaxLines?: number;
    /**
     * Hide the startup ASCII banner and info panel.
     *
     * @default false
     */
    hideBanner?: boolean;
    /**
     * Replace the default ">_ Qwen Code" title shown in the banner info panel. The version suffix is always appended.
     *
     * @default ""
     */
    customBannerTitle?: string;
    /**
     * Optional subtitle line rendered between the banner title and the auth/model line. When unset, the info panel keeps its blank spacer row.
     *
     * @default ""
     */
    customBannerSubtitle?: string;
    /**
     * Replace the default QWEN ASCII art. Accepts an inline string, {"path": "..."}, or {"small": ..., "large": ...} for width-aware selection.
     */
    customAsciiArt?:
      | string
      | {
          path: string;
          large?: never;
          small?: never;
        }
      | {
          small?:
            | string
            | {
                path: string;
              };
          large?:
            | string
            | {
                path: string;
              };
          path?: never;
        };
    [k: string]: unknown | undefined;
  };
  /**
   * IDE integration settings.
   */
  ide?: {
    /**
     * Enable IDE integration mode. Only honored from User, System, and SystemDefaults settings scopes; values set in Workspace settings are ignored with a warning.
     *
     * @default false
     */
    enabled?: boolean;
    /**
     * Whether the user has seen the IDE integration nudge.
     *
     * @default false
     */
    hasSeenNudge?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Privacy-related settings.
   */
  privacy?: {
    /**
     * Enable collection of usage statistics. Disabling this also stops the models.dev catalog refresh.
     *
     * @default true
     */
    usageStatisticsEnabled?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Telemetry configuration.
   */
  telemetry?: {
    /**
     * Stable end-user identifier written to GenAI spans as gen_ai.user.id for ARMS session analysis. This value is linkable personal data: prefer a pseudonymous ID, and configure it only when one process represents one user.
     */
    userId?: string;
    /**
     * When enabled, user prompts, system prompts, tool inputs/outputs, and model responses are written to native OTel span attributes in addition to the log-to-span bridge. Warning: this may expose sensitive data (file contents, shell commands, conversation history) to your OTLP backend.
     *
     * @default false
     */
    includeSensitiveSpanAttributes?: boolean;
    /**
     * Maximum JavaScript string length for each sensitive native OTel span attribute content payload. Default: 1048576 (1 MiB). Maximum: 104857600 (100 MiB). Set lower if your collector or backend rejects large span attributes.
     *
     * @default 1048576
     */
    sensitiveSpanAttributeMaxLength?: number;
    /**
     * Static resource attributes attached to every span/log/metric the SDK exports (OTLP or file outfile — they share the same Resource). Merged with the OTEL_RESOURCE_ATTRIBUTES env var; settings win on key conflict. Reserved keys (service.version, session.id) are dropped with a warning.
     *
     * @default {}
     */
    resourceAttributes?: {
      [k: string]: string | undefined;
    };
    /**
     * Per-signal cardinality controls for exported metrics.
     */
    metrics?: {
      /**
       * Include session.id on every metric data point. WARNING: each CLI session creates a new value, causing unbounded metric time-series fan-out at the backend. Only enable for short-term debugging — spans and logs still carry session.id.
       *
       * @default false
       */
      includeSessionId?: boolean;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * SECURITY-RELEVANT. Controls what client-side correlation data qwen-code writes into outbound LLM API requests (DashScope, OpenAI, Anthropic, etc.) — separate from `telemetry.*` which governs data flow into the operator's OWN OTLP collector. All values default to off. Opt in only when the LLM provider also reports into your OTel collector for cross-process trace stitching (e.g. ARMS Tracing + DashScope).
   */
  outboundCorrelation?: {
    /**
     * Requires `telemetry.enabled: true`. Inject W3C `traceparent` on outbound `fetch` requests (LLM SDK calls, MCP StreamableHTTP, WebFetch, ...) AND as a `TRACEPARENT` environment variable in shell child processes (Bash tool, hooks, monitor). When enabled, any existing `TRACEPARENT` in the parent environment is overwritten with qwen-code's own trace context. Default: false — trace context stays internal to the operator's OTLP collector. Set true when you want cross-process trace stitching with an OTel-aware LLM provider (e.g. ARMS+DashScope) or need shell scripts / CLI tools to participate in distributed tracing.
     *
     * @default false
     */
    propagateTraceContext?: boolean;
    /**
     * SECURITY-RELEVANT. Allow `modelProviders[].generationConfig.customHeaders` values to contain runtime placeholders — currently `${session_id}` — expanded per request instead of frozen at client construction. Default false: a value containing a placeholder is dropped rather than sent. Enable when a gateway requires a stable per-conversation identifier (e.g. OpenCode Go requires `x-opencode-session`). Which hosts receive the value and what the header is called are decided by the provider entry you attach the header to; this switch only decides whether `${session_id}` may be expanded from live session state and does not identify which settings source supplied the header.
     *
     * @default false
     */
    allowDynamicHeaderValues?: boolean;
  };
  /**
   * Model used for generating prompt suggestions and speculative execution. Leave empty to use the main model. A smaller/faster model (e.g., qwen3-coder-flash) reduces latency and cost.
   *
   * @default ""
   */
  fastModel?: string;
  /**
   * Independent model selection for /batch-api and qwen batch. Unset to reuse the main model configuration.
   */
  batch?: {
    /**
     * Model ID in modelProviders. The selected entry supplies the endpoint, envKey and generationConfig.
     */
    model?: string;
    /**
     * Batch protocol. Defaults to openai; only OpenAI-compatible chat-completions is supported.
     */
    authType?: string;
    /**
     * Optional exact modelProviders baseUrl to distinguish entries with the same model ID.
     */
    baseUrl?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Maximum native Advisor requests per session, shared by the executor and its subagents. Failed requests count. 0 means unlimited. Each request sends the conversation to the selected provider and consumes additional tokens. Only user and system settings apply.
   *
   * @default 0
   */
  advisorMaxUses?: number;
  /**
   * Mod options, tool dialect and unsupported-event policy keyed by plugin name or name@marketplace. Only user and system settings apply; restart after changes.
   */
  pluginConfigs?: {
    [k: string]:
      | {
          /**
           * Mod tool input dialect. Defaults to native; claude exposes the supported Bash/Edit/Write input subset.
           */
          toolDialect?: 'native' | 'claude';
          /**
           * Hooks for Claude Code events Qwen Code does not support. Defaults to skip, which reports them at startup; reject fails initialization instead.
           */
          unsupportedEvents?: 'skip' | 'reject';
          options?: {
            [k: string]: string | number | boolean | string[] | undefined;
          };
          [k: string]: unknown | undefined;
        }
      | undefined;
  };
  /**
   * Model selector for the Advisor tool. Leave empty to disable Advisor. Enabling it sends the active conversation to that model, even when it uses another provider.
   *
   * @default ""
   */
  advisorModel?: string;
  /**
   * Image-capable model used as the vision bridge: when a text-only main model receives an image, it is transcribed by this model first. Set with /model --vision. Leave empty to auto-pick a same-provider vision model.
   *
   * @default ""
   */
  visionModel?: string;
  /**
   * Model used for chat compression (auto-compaction). Set with /model --compaction. Leave empty to fall back to the main model. A smaller/faster model reduces compression latency and cost.
   *
   * @default ""
   */
  compactionModel?: string;
  /**
   * Model used by the built-in image_gen tool. Set with /model --image. The selected route must set supportsImageGeneration: true (or legacy imageOnly: true) in modelProviders.
   *
   * @default ""
   */
  imageModel?: string;
  /**
   * Model for video_gen. Configure videoOnly, videoProtocol, baseUrl and envKey in modelProviders, then select with /model --video.
   *
   * @default ""
   */
  videoModel?: string;
  /**
   * Per-attempt timeout in milliseconds for the vision bridge image transcription call (a positive integer up to 2147483647). Unset uses the built-in 30s. Raise for slow or proxied vision endpoints. Set with /model --vision --timeout <seconds>.
   */
  visionBridgeTimeoutMs?: number;
  /**
   * Ordered list of fallback model IDs (comma-separated, max 3) to try when the primary model hits capacity errors (429/503/529). Example: "qwen-plus,qwen-turbo". Set via CLI with --fallback-model.
   *
   * @default ""
   */
  modelFallbacks?: string;
  /**
   * Model used for voice transcription. Set with /model --voice. Leave empty to keep voice dictation disabled until a voice model is selected.
   *
   * @default ""
   */
  voiceModel?: string;
  /**
   * Settings related to the generative model.
   */
  model?: {
    /**
     * The model to use for conversations.
     */
    name?: string;
    /**
     * Base URL paired with model.name; disambiguates which provider to use when multiple modelProviders entries share the same model id.
     */
    baseUrl?: string;
    /**
     * Default thinking effort for models without a saved effort. Each provider maps it to the tiers it supports. Leave unset to use the model/provider default.
     */
    reasoningEffort?: 'none' | 'low' | 'medium' | 'high' | 'xhigh' | 'max';
    /**
     * Saved reasoning effort and context window per model route.
     */
    preferences?: {
      [k: string]:
        | {
            reasoning?: {
              enabled?: boolean;
              effort?: 'low' | 'medium' | 'high' | 'xhigh' | 'max';
              [k: string]: unknown | undefined;
            };
            contextWindow?: number;
            [k: string]: unknown | undefined;
          }
        | undefined;
    };
    /**
     * Download the models.dev model catalog in the background at most once every 24 hours. Disable it in managed installations that must not contact models.dev; the bundled and previously downloaded catalog data remain available. Only honored from User, System, and SystemDefaults settings scopes; values set in Workspace settings are ignored. QWEN_CODE_MODELS_DEV_REFRESH=off in the process environment still wins, and disabling privacy.usageStatisticsEnabled also disables the refresh.
     *
     * @default true
     */
    catalogRefresh?: boolean;
    /**
     * Maximum number of user/model/tool turns to keep in a session. Must be an integer; -1 means unlimited.
     *
     * @default -1
     */
    maxSessionTurns?: number;
    /**
     * Run-level wall-clock budget for headless / unattended runs, in seconds. -1 means unlimited; otherwise must be in [1, ~2,147,483] (sub-second values and values above ~24 days are rejected as typos). Overridable per-invocation via --max-wall-time (which also accepts duration suffixes like 5m, 1.5h).
     *
     * @default -1
     */
    maxWallTimeSeconds?: number;
    /**
     * Autonomous spend window armed on each new Goal, in tokens as counted by the Goal meter (totalTokenCount summed over Goal-turn model calls, direct foreground subagents, and Goal verifier/checkpoint checks; nested/background agents, other side queries, cron and notification turns are excluded). When a Goal spends its window it gets one wind-down turn to hand off, then stops until you resume it, which arms another window. Unset uses the built-in default of 30,000,000; -1 means unlimited. Zero, values above 300,000,000 (10x the default, a typo guard), other negative, fractional, or non-number values are rejected at startup.
     */
    goalTokenBudget?: number;
    /**
     * Goal-turn window armed on each new Goal. Every finished Goal turn counts, including user-driven turns; user turns are still admitted at the ceiling, but they can make the next autonomous continuation a wind-down. A Goal that reaches the ceiling gets one wind-down turn to hand off, then stops until you resume it, which authorizes another window on top of the turns already finished. Unset runs Goals with no turn ceiling, and -1 says so explicitly -- but the opt-out only takes a ceiling off a Goal that has already spent it, on the resume or edit that follows; a Goal still under its ceiling keeps it. A ceiling is armed only on a Goal created after the change, so bounding a Goal already on the record means replacing it with /goal set, which starts a new Goal at revision 1 with its meters reset and its earlier evidence no longer citable, or clearing it and starting again. Zero, values above 10,000, other negative, fractional, or non-number values are rejected at startup. Changes take effect after restart.
     */
    goalMaxTurns?: number;
    /**
     * Active-time window armed on each new Goal, in minutes of wall time while the Goal remains active, including waits and idle time between turns. Paused, blocked or stopped time does not count, nor does downtime across a restart; a suspended process is still charged. A Goal that reaches the ceiling gets one wind-down turn to hand off, then stops until you resume it, which authorizes another window. The ceiling is read between turns, not by a timer, so a Goal can run well past it before it stops. Active time is measured between recorded transitions, so time in a turn that a restart interrupted is not charged. Unset runs Goals with no time ceiling, and -1 says so explicitly -- but the opt-out only takes a ceiling off a Goal that has already spent it, on the resume or edit that follows. A ceiling is armed only on a Goal created after the change, so bounding a Goal already on the record means replacing it with /goal set, which starts a new Goal at revision 1 with its meters reset and its earlier evidence no longer citable, or clearing it and starting again. Zero, values above 10,080 (one week), other negative, fractional, or non-number values are rejected at startup. Changes take effect after restart.
     */
    goalMaxActiveMinutes?: number;
    /**
     * Deprecated. Goals no longer run evidence-checkpoint model calls, because the verifier reads the transcript directly, so this value is ignored. The key is still accepted so that existing settings files keep loading without an unknown-key warning.
     */
    goalCheckpointTimeoutSeconds?: number;
    /**
     * Cumulative tool-call budget for a run (counts every executed tool, success or failure; structured_output under --json-schema is exempt). -1 means unlimited; 0 means "no tool calls allowed" (first call aborts). Capped at 1,000,000 to catch typos. Overridable via --max-tool-calls.
     *
     * @default -1
     */
    maxToolCalls?: number;
    /**
     * Maximum sub-agent nesting depth (1-based levels: a top-level sub-agent is level 1). 1 keeps sub-agents available but disables nesting; the default 5 allows nesting up to five levels deep. Values clamp to the range 1-100; non-finite values fall back to the default. Teammates, forks, and workflow-spawned agents never nest regardless of this setting. Overridable via --max-subagent-depth.
     *
     * @default 5
     */
    maxSubagentDepth?: number;
    /**
     * Chat compression settings.
     */
    chatCompression?: {
      [k: string]: unknown | undefined;
    };
    /**
     * The maximum number of tokens allowed in a session.
     */
    sessionTokenLimit?: number;
    /**
     * Skip the next speaker check.
     *
     * @default true
     */
    skipNextSpeakerCheck?: boolean;
    /**
     * Suppress the one-time Workflow tool usage banner that describes the QWEN_CODE_MAX_TOKENS_PER_WORKFLOW env knob. The banner fires at most once per session regardless of this setting.
     *
     * @default false
     */
    skipWorkflowUsageWarning?: boolean;
    /**
     * Hard per-turn tool-call cap (one model turn plus its tool-result continuations; blocking Stop-hook continuations and runtime-scheduled Goal turns each start a fresh count). The turn stops on the first tool call past the cap. Daemon/ACP sessions check the cap once per tool batch, before execution: a batch that would cross it is skipped whole. Defaults to 1000; 0 or a negative value means no cap.
     *
     * @default 1000
     */
    maxToolCallsPerTurn?: number;
    /**
     * Avoid sending the workspace startup context at the beginning of each session.
     *
     * @default false
     */
    skipStartupContext?: boolean;
    /**
     * Enable OpenAI logging.
     *
     * @default false
     */
    enableOpenAILogging?: boolean;
    /**
     * Custom directory path for OpenAI API logs. If not specified, defaults to logs/openai in the current working directory.
     */
    openAILoggingDir?: string;
    /**
     * Number of days to retain OpenAI API log files written when enableOpenAILogging is on. Completed background housekeeping passes run at most once per day in interactive, headless, stream-json SDK, and ACP sessions. Short-lived non-interactive processes make best-effort progress, while persistent processes scan to completion. Set to 0 for minimum retention (~1 hour). For a custom openAILoggingDir, configure this at user or system scope; workspace-scoped retention is skipped because one directory can be shared by multiple workspaces.
     *
     * @default 7
     */
    openAILogRetentionDays?: number;
    /**
     * Generation configuration settings.
     */
    generationConfig?: {
      /**
       * Request timeout in milliseconds.
       */
      timeout?: number;
      /**
       * Maximum inactivity between streamed chunks for OpenAI-compatible, Anthropic, Gemini, and Vertex AI models, in milliseconds. Set to 0 to disable the idle guard. For provider-backed models, configure this field in the selected modelProviders entry.
       */
      streamIdleTimeoutMs?: number;
      /**
       * Maximum number of retries for failed requests.
       */
      maxRetries?: number;
      /**
       * Initial delay in milliseconds for stream rate-limit retries.
       */
      retryInitialDelayMs?: number;
      /**
       * Maximum delay in milliseconds for stream rate-limit retries.
       */
      retryMaxDelayMs?: number;
      /**
       * Enable provider prompt-cache controls.
       *
       * @default true
       */
      enableCacheControl?: boolean;
      /**
       * Opt in to scope:'global' on Anthropic cache_control entries. Off by default for every base URL, api.anthropic.com included: the API only accepts a global breakpoint when every preceding block is globally scoped too, which a real tool list cannot satisfy within the four-breakpoint cap. Turn on only for a backend whose validation differs and that forwards cache_control fields plus the prompt-caching-scope-2026-01-05 beta.
       *
       * @default false
       */
      forceGlobalCacheScope?: boolean;
      /**
       * Default cache_control retention. Applies to Anthropic cache anchors and to qwen4 DashScope cache breakpoints. 'ephemeral' uses the spec 5-minute default (no ttl on the wire). '1h' requests the extended cache tier (ttl: '1h') -- note the 1h tier writes at 2x base input token cost (vs 1.25x for the 5-minute default; cached reads stay 0.1x for both), so it only pays off when a prefix survives long enough between requests to outlast several 5-minute windows. Options: ephemeral, 1h
       */
      cacheRetention?: 'ephemeral' | '1h';
      /**
       * Optional per-anchor override for Anthropic cache retention. Keys (system, tool, user.last) override generationConfig.cacheRetention when present. Resolution is normalized so retention is monotonically non-increasing in wire order (tool -> system -> user.last, per Anthropic's 'longer TTL must precede shorter TTL' rule): setting one anchor to '1h' promotes every anchor before it on the wire to '1h' as well, so any combination here is valid.
       */
      cacheRetentionByBlock?: {
        system?: 'ephemeral' | '1h';
        tool?: 'ephemeral' | '1h';
        'user.last'?: 'ephemeral' | '1h';
      };
      /**
       * Detail level stamped on each image_url part for providers that read the OpenAI `detail` field. Undefined leaves the decision to the server (qwen4-max defaults to 'high', ~16K image tokens per image); 'low' trades resolution for tokens (~2.5K on qwen4-max), 'high' forces full resolution, 'auto' lets the provider choose. Options: low, high, auto
       */
      imageDetail?: 'low' | 'high' | 'auto';
      /**
       * When true, media (images / audio / video / files) returned by tool calls — including the built-in read_file and MCP tools — is moved into a follow-up user message. On Chat Completions this keeps it out of the `role: "tool"` message, where the spec permits text only, so strict OpenAI-compatible servers (e.g., doubao / new-api / LM Studio) no longer drop or reject media the model should see (QwenLM/qwen-code#4876, #3616). On the OpenAI Responses wire it moves media out of `function_call_output.output`, which inline images are spec-valid in but not every compatible proxy accepts. Default true is safe for permissive providers; set false only to restore the legacy embed-in-tool-output behavior.
       *
       * @default true
       */
      splitToolMedia?: boolean;
      /**
       * Controls how text-only tool results are serialized in OpenAI-compatible requests. Use "parts" for the default content-part array shape. Use "string" only for legacy OpenAI-compatible runtimes whose tool templates ignore text content parts (for example older GLM-5.1 vLLM/SGLang templates; QwenLM/qwen-code#3361). Tool-returned media is still handled by splitToolMedia. Options: parts, string
       *
       * @default "parts"
       */
      toolResultContentFormat?: 'parts' | 'string';
      /**
       * The compliance mode for tool schemas sent to the model. Use "openapi_30" for strict OpenAPI 3.0 compatibility (e.g., for Gemini). Options: auto, openapi_30
       *
       * @default "auto"
       */
      schemaCompliance?: 'auto' | 'openapi_30';
      /**
       * Overrides the default context window size for the selected model. Use this setting when a provider's effective context limit differs from Qwen Code's default. This value defines the model's assumed maximum context capacity, not a per-request token limit.
       */
      contextWindowSize?: number;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * Optional per-model pricing for cost estimation in /stats model. Example: {"qwen3-coder": {"inputPerMillionTokens": 0.30, "outputPerMillionTokens": 1.20}}
   */
  modelPricing?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Settings for managing context provided to the model.
   */
  context?: {
    /**
     * The name of the context file or files.
     */
    fileName?: string | string[];
    /**
     * The format to use when importing memory. Options: tree, flat
     */
    importFormat?: 'tree' | 'flat';
    /**
     * Additional directories to include in the workspace context. Missing directories will be skipped with a warning.
     */
    includeDirectories?: string[];
    /**
     * Whether to load memory files from include directories.
     *
     * @default false
     */
    loadFromIncludeDirectories?: boolean;
    /**
     * Settings for clearing stale or oversized tool result context. Use -1 to disable a threshold.
     */
    clearContextOnIdle?: {
      /**
       * Minutes of inactivity before clearing old tool result content. Use -1 to disable.
       *
       * @default 60
       */
      toolResultsThresholdMinutes?: number;
      /**
       * Integer number of most-recent compactable tool results to preserve when clearing. Values below 1 are floored to 1.
       *
       * @default 5
       */
      toolResultsNumToKeep?: number;
      /**
       * Total compactable tool result output characters allowed in history before clearing oldest results. When exceeded, oldest results are cleared down to half this threshold (best effort) to preserve the provider prompt cache on later turns. Use -1 to disable. This is a soft threshold: protected recent tool results may keep the total above it.
       *
       * @default 500000
       */
      toolResultsTotalCharsThreshold?: number;
      [k: string]: unknown | undefined;
    };
    /**
     * Settings for git-aware file filtering.
     */
    fileFiltering?: {
      /**
       * Respect .gitignore files when searching
       *
       * @default true
       */
      respectGitIgnore?: boolean;
      /**
       * Respect .qwenignore and configured custom ignore files when searching
       *
       * @default true
       */
      respectQwenIgnore?: boolean;
      /**
       * Project-root-relative ignore files to use instead of the defaults (`.agentignore`, `.aiignore`) when respectQwenIgnore is enabled. .qwenignore is always included when respectQwenIgnore is enabled.
       *
       * @default [".agentignore",".aiignore"]
       */
      customIgnoreFiles?: string[];
      /**
       * Enable recursive file search functionality
       *
       * @default true
       */
      enableRecursiveFileSearch?: boolean;
      /**
       * Enable fuzzy search when searching for files.
       *
       * @default true
       */
      enableFuzzySearch?: boolean;
      [k: string]: unknown | undefined;
    };
    /**
     * Optional token limit for automatic context compaction. The percentage threshold and summary reserve can trigger compaction earlier.
     */
    autoCompactTokenLimit?: number;
    /**
     * Upper bound for automatic context compaction, from 1% (0.01) to 100% (1). The default is 85% (0.85). Smaller context windows may compact earlier to leave room for the summary.
     */
    autoCompactThreshold?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * Settings for managed auto-memory.
   */
  memory?: {
    /**
     * Bundled Mem0 connection. Configure in user or system settings.
     */
    mem0?: {
      baseUrl: string;
      /**
       * Credential environment variable name. Its value may come from the process environment, .env, or the top-level settings env field.
       *
       * @default "MEM0_API_KEY"
       */
      envKey?: string;
      /**
       * Legacy alias for envKey. If both are set, their values must match.
       * @deprecated
       */
      credentialEnv?: string;
      /**
       * @default "mem0-v2"
       */
      protocol?:
        | 'mem0-v2'
        | 'mem0-v3'
        | 'mem0-oss-2026-08'
        | 'aliyun-polardb-mysql-2026-08'
        | 'mem0-platform-v3'
        | 'mem0-oss-rest-2026-08';
      scope?: {
        userId?: string;
        agentId?: string;
        appId?: string;
      };
      /**
       * @default false
       */
      enableWrites?: boolean;
      /**
       * @default false
       */
      allowInsecureHttp?: boolean;
      /**
       * @default 5000
       */
      timeoutMs?: number;
    };
    /**
     * Enable background extraction of memories from conversations.
     *
     * @default true
     */
    enableManagedAutoMemory?: boolean;
    /**
     * Enable automatic consolidation (dream) of collected memories.
     *
     * @default true
     */
    enableManagedAutoDream?: boolean;
    /**
     * Enable background review for reusable project skills after tool-heavy sessions.
     *
     * @default false
     */
    enableAutoSkill?: boolean;
    /**
     * Ask for confirmation before auto-generated skills are added to the skill library. When off, auto-skills are saved immediately.
     *
     * @default true
     */
    autoSkillConfirm?: boolean;
    /**
     * Max runtime in minutes for background memory agents (extraction, dream, remember, skill review, memory metadata migration). Unset uses each agent's built-in default (2–5 minutes); 0 disables the time limit. Useful for slow local models that need longer than the defaults. User/System/SystemDefaults scopes only; Workspace values are ignored with a warning.
     */
    agentTimeoutMinutes?: number;
    /**
     * Max turns for background memory agents (extraction, dream, remember, skill review). Unset uses each agent's built-in default (5–8); 0 disables the turn limit. User/System/SystemDefaults scopes only; Workspace values are ignored with a warning.
     */
    agentMaxTurns?: number;
    /**
     * Enable a project memory tier shared with collaborators via the git-tracked `.qwen/team-memory/` directory. Off by default; writes to it are secret-scanned and reviewable in the git diff.
     *
     * @default false
     */
    enableTeamMemory?: boolean;
    /**
     * When team memory is enabled, automatically commit, fast-forward-pull, and push the `.qwen/team-memory/` directory at session start so collaborators stay in sync. Off by default; requires a configured git upstream.
     *
     * @default false
     */
    enableTeamMemorySync?: boolean;
    /**
     * Switch memory recall from the flat MEMORY.md listing to the structured protocol: hierarchical memory tree, focused subtree, and the search_memory tool. Off by default — while off, the metadata migration that would make the corpus structured-ready is never scheduled, so the protocol costs no background model calls. Override with QWEN_CODE_MEMORY_STRUCTURED_RECALL=0|1.
     *
     * @default false
     */
    enableStructuredRecall?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration for slash commands exposed by the CLI. Useful for locking down the command surface in multi-tenant or enterprise deployments.
   */
  slashCommands?: {
    /**
     * Slash command names to hide and refuse to execute. Matched case-insensitively against the final command name (for extension commands this is the disambiguated form, e.g. "myext.deploy"), except that a skill command is gated under either spelling — its registered name (rust:pdf) or the name its SKILL.md authors (pdf) — so an entry written before that prefix existed still gates it. Merged as a union across settings scopes, so workspace settings can add to but not remove entries defined in system/user settings.
     */
    disabled?: string[];
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration for skills (SKILL.md-based capabilities) exposed to the model.
   */
  skills?: {
    /**
     * Tier for the session-start <available_skills> listing. 'full' (default) includes skill names and descriptions. 'names' lists only names to reduce context usage; the model can request descriptions via the Skill tool's `query` parameter (select:<name> or keywords). Event-driven deltas (skills enabled mid-session or activated by file access) always carry full descriptions in either mode. Options: names, full
     *
     * @default "full"
     */
    listing?: 'names' | 'full';
    /**
     * Skill discovery levels to skip entirely. Supported levels are project, user, extension, and bundled. UNION-merged across settings scopes.
     */
    disabledLevels?: ('project' | 'user' | 'extension' | 'bundled')[];
    /**
     * Skill names to hide. Matched case-insensitively against the skill name. Hidden skills do not appear in <available_skills> or as /<name> slash commands. An extension skill matches under either its registered name (rust:pdf) or the name its SKILL.md authors (pdf), so an entry written before that prefix existed still blocks it. UNION-merged across systemDefaults/user/workspace/system scopes — workspace cannot remove entries defined in higher scopes.
     */
    disabled?: string[];
    /**
     * Skill names disabled by default unless explicitly enabled through skills.enabled. Matched case-insensitively and UNION-merged across settings scopes. An extension skill is disabled under either its registered name (rust:pdf) or the name its SKILL.md authors (pdf). skills.disabled always wins; skills.enabled cancels an entry here only when the two lists spell the name the same way.
     */
    defaultDisabled?: string[];
    /**
     * Explicit opt-ins, matched against the skill name as registered — an extension skill is rust:pdf there. An entry spelled as the registered name overrides a matching skills.defaultDisabled entry and, for an extension skill, both the default the owning extension declares and the enablement stored for this workspace. A bare pdf entry never matches as a grant; it only cancels an identically-spelled skills.defaultDisabled entry, and once cancelled the enablement stored for this workspace decides, else the default the owning extension declares. Matched case-insensitively and UNION-merged across settings scopes. Cannot override skills.disabled or re-enable skills from a skills.disabledLevels-excluded level.
     */
    enabled?: string[];
    /**
     * Additional directories to scan for skills (SKILL.md files). Entries should be absolute paths or ~-prefixed; relative paths resolve against the working directory. Each directory is scanned one level deep for subdirectories containing a SKILL.md file. Skills from these directories are loaded at user level, after the default user skill directories; a custom skill with the same name as one in the default user directories will not override it. Only point this at trusted locations, since skills can define hooks and commands.
     */
    directories?: string[];
    [k: string]: unknown | undefined;
  };
  /**
   * Permission rules controlling tool usage. Rules are evaluated in priority order: deny > ask > allow.
   */
  permissions?: {
    /**
     * Tools or commands that are auto-approved without confirmation. Examples: "ShellTool", "Bash(git *)", "ReadFileTool".
     */
    allow?: string[];
    /**
     * Tools or commands that always require user confirmation. Takes precedence over allow rules.
     */
    ask?: string[];
    /**
     * Tools or commands that are always blocked. Highest priority rule. Examples: "ShellTool", "Bash(rm -rf *)".
     */
    deny?: string[];
    /**
     * Settings consumed by the AUTO approval mode classifier.
     */
    autoMode?: {
      /**
       * Runtime controls for the AUTO approval mode classifier.
       */
      classifier?: {
        /**
         * Timeouts for the two AUTO classifier stages, in milliseconds.
         */
        timeouts?: {
          /**
           * Timeout in milliseconds for the fast stage-1 AUTO classifier.
           */
          stage1Ms?: number;
          /**
           * Timeout in milliseconds for the stage-2 AUTO classifier review.
           */
          stage2Ms?: number;
          [k: string]: unknown | undefined;
        };
        /**
         * Provider/API-level thinking controls for the AUTO classifier.
         */
        thinking?: {
          /**
           * Whether stage 2 may use provider/API-level thinking. Stage 1 always keeps thinking disabled.
           *
           * @default false
           */
          stage2Enabled?: boolean;
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      };
      /**
       * Natural-language hints injected into the classifier system prompt.
       */
      hints?: {
        /**
         * Natural-language descriptions of actions AUTO mode should allow.
         */
        allow?: string[];
        /**
         * Natural-language descriptions of destructive / irreversible actions AUTO mode should block unless the user explicitly authorised that exact action and scope.
         */
        softDeny?: string[];
        /**
         * Natural-language descriptions of security-boundary actions the AUTO classifier must block even when an autoMode allow hint or recent user request would normally authorise them. Does not override permissions.allow; use permissions.deny for deterministic hard permission rules.
         */
        hardDeny?: string[];
        /**
         * Deprecated alias for `softDeny`. Entries here are merged into the SOFT BLOCK user section so existing settings keep working; new configurations should use `softDeny` or `hardDeny` instead.
         */
        deny?: string[];
        [k: string]: unknown | undefined;
      };
      /**
       * Environment / context lines injected into the classifier system prompt.
       */
      environment?: string[];
      /**
       * Route ALL shell commands through the auto-mode classifier, including read-only commands that would otherwise be auto-approved. Provides defense-in-depth for production environments.
       *
       * @default false
       */
      classifyAllShell?: boolean;
      /**
       * AUTO classifier controls for third-party MCP tools.
       */
      mcp?: {
        /**
         * Forward MCP tool arguments (bounded and truncated) to the AUTO classifier so it can judge what the agent is about to send to the server. When false the classifier sees only the tool name, which usually results in a conservative block.
         *
         * @default true
         */
        forwardArguments?: boolean;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * Settings for built-in and custom tools.
   */
  tools?: {
    /**
     * Linux tool execution confinement. Operator scopes only; workspace settings cannot override it. Model/auth/session traffic stays on the host.
     */
    executionSandbox?: {
      backend?: 'auto' | 'bwrap' | 'landlock';
      filesystem: 'read-only' | 'workspace-write';
      network: 'open' | 'closed';
    };
    /**
     * Call tools directly, run each exec in a fresh JavaScript sandbox, or keep JavaScript bindings across exec calls in the main session. Safe and bare modes use direct tools. Options: direct, code_mode, repl
     *
     * @default "direct"
     */
    mode?: 'direct' | 'code_mode' | 'repl';
    /**
     * Use raw text input for exec in code_mode or repl mode on OpenAI Responses models. Enable only for endpoints that support Responses Custom Tools.
     *
     * @default false
     */
    freeform?: boolean;
    /**
     * Sandbox execution environment (can be a boolean or a path string).
     */
    sandbox?: boolean | string;
    /**
     * Sandbox image URI used by Docker/Podman when --sandbox-image and QWEN_SANDBOX_IMAGE are not set.
     */
    sandboxImage?: string;
    /**
     * Settings for the built-in WebSearch tool (DashScope Responses API backend). On by default at startup for Alibaba ModelStudio Standard API Key / Token Plan and OpenAI-compatible entries on recognized DashScope Responses hosts with a direct key; set enabled=false to turn it off. Which providers can activate the tool is decided at startup; once active, the search backend follows the currently selected model on the next search. Fully env-configurable for environments without settings.json: ENABLE_WEB_SEARCH, WEB_SEARCH_MODEL, WEB_SEARCH_BASE_URL, WEB_SEARCH_API_KEY (falls back to DASHSCOPE_API_KEY), WEB_SEARCH_EXTRACTOR, WEB_SEARCH_TIMEOUT_MS, WEB_SEARCH_MAX_PER_SESSION, WEB_SEARCH_ALLOWED_HOSTS. Note: baseUrl and API key are env-only (WEB_SEARCH_BASE_URL / WEB_SEARCH_API_KEY) and cannot be set in settings.json.
     */
    webSearch?: {
      /**
       * Set false to disable the built-in web_search tool. Automatic startup activation requires leaving enabled, model, and the env-only backend unset. Setting true permits automatic derivation only when the env-only backend is also unset; otherwise a model is required. Env override: ENABLE_WEB_SEARCH.
       */
      enabled?: boolean;
      /**
       * Model selector for the explicit search path ("modelId" or "authType:modelId"). With WEB_SEARCH_BASE_URL it is the plain model id for that endpoint; otherwise it must match a DashScope-compatible modelProviders entry with an envKey. The automatic path uses qwen3.8-flash. Env override: WEB_SEARCH_MODEL.
       */
      model?: string;
      /**
       * Let the search agent open and read result pages (DashScope web_extractor) for better-grounded answers. Billed separately by DashScope. Env override: WEB_SEARCH_EXTRACTOR.
       *
       * @default true
       */
      webExtractor?: boolean;
      /**
       * Total time budget for one web_search call, in milliseconds (default 120000, max 600000; other values fall back to the default). The search agent runs several queries and may open result pages; a search that exceeds the budget returns whatever arrived as a partial result once at least one search call has completed — if the budget expires before the first search call finishes, the tool reports a timeout error instead, because narration with no executed search is not auditable evidence. A per-tool execution cap (QWEN_CODE_TOOL_EXECUTION_TIMEOUT_MS) below this budget fires first and discards the partial result; keep it above timeoutMs. Env override: WEB_SEARCH_TIMEOUT_MS.
       */
      timeoutMs?: number;
      /**
       * Maximum web_search calls in one session (default 200, max 10000; other values fall back to the default). The count is shared with subagents and resets when the session changes (/clear, /resume, branching). Once it is reached, further searches are skipped and the model is told to continue with what it has gathered. Env override: WEB_SEARCH_MAX_PER_SESSION.
       */
      maxPerSession?: number;
      /**
       * Extra host suffixes trusted for an explicitly configured search backend, for gateways that serve the DashScope Responses API under their own domain (exact host, or any subdomain of a listed suffix). Empty by default, so behaviour is unchanged unless set. Automatic derivation never uses this list, so a custom host is only used when WEB_SEARCH_BASE_URL or a modelProviders entry names it. The configured host receives the API key. Env override: WEB_SEARCH_ALLOWED_HOSTS (comma-separated).
       */
      allowedHosts?: string[];
      [k: string]: unknown | undefined;
    };
    /**
     * Settings for deferred-tool discovery and invocation.
     */
    toolSearch?: {
      /**
       * When enabled, deferred tools are reviewed via ToolSearch and invoked through the stable ToolCall bridge. Bridge review and invocation keep the tool list stable — the bridge never re-declares what it reveals — reducing prompt size without touching the prompt-cache prefix. The declaration list is not immutable, though: a session still re-declares on resume, whenever a tool-set refresh (MCP discovery, the first plan-mode entry in a session, a subagent definition change) finds a direct call to a still-hidden deferred tool in the live history, when a subagent definition change rewrites the agent tool's own description, and when an MCP server registers mid-session with alwaysLoadTools: true.
       *
       * @default true
       */
      enabled?: boolean;
      /**
       * Context-window percentage used as the session-start budget for preloading ordinary deferred tools (bundled built-ins and MCP alike). Defaults to 0, which performs no threshold-based preload; ordinary deferred tools normally stay behind the stable ToolSearch + ToolCall bridge, at the cost of one tool_search round trip before first use. Raise it to N so that, when every eligible deferred schema fits within N% of the context window, all are declared upfront for direct calls with no bridge round trip; otherwise they stay behind the bridge while both bridge tools are registered. Tools demoted by tools.eager are excluded from this preload and stay reachable on demand through that bridge while it is registered; when either bridge tool is unregistered (tools.toolSearch.enabled false denies both; a tool_search or tool_call deny rule removes one) the demoted tools that remain hidden are not offered to the model and cannot be reached through the bridge for that session, and a warning is logged; these bridge and warning rules apply to direct tool mode. In Code Mode, exec lists eager signatures and ALL_TOOLS provides scoped signatures and parameter schemas for deferred tools. Code Mode skips deferred preload and startup reminders. In direct mode they stay registered, so a direct call by their own name is still evaluated and approved normally. Separate paths can still declare deferred tools at 0: tools.visible; the live-history compatibility scan on every tool-set refresh (including resume, MCP discovery, first plan-mode entry, and subagent definition changes); the incomplete-bridge eager fallback. Daemon ACP late registration leaves sub-session tools deferred.
       *
       * @default 0
       */
      threshold?: number;
      [k: string]: unknown | undefined;
    };
    /**
     * Settings for the built-in list_directory tool. Opt-in: the tool is disabled by default because glob covers directory listing in most cases.
     */
    listDirectory?: {
      /**
       * Enable the built-in list_directory tool. Disabled by default; it is also re-enabled automatically when explicitly listed in the coreTools allowlist (--core-tools / tools.core).
       *
       * @default false
       */
      enabled?: boolean;
      [k: string]: unknown | undefined;
    };
    /**
     * Settings for the built-in todo_write tool. Opt-in: the tool is disabled by default.
     */
    todoWrite?: {
      /**
       * Enable the built-in todo_write tool and its system-prompt guidance.
       *
       * @default false
       */
      enabled?: boolean;
      [k: string]: unknown | undefined;
    };
    /**
     * Settings for shell execution.
     */
    shell?: {
      /**
       * Use node-pty for an interactive shell experience. Explicit one-shot prompts default to child_process when this setting is unset; interactive and input-driven modes default to PTY.
       */
      enableInteractiveShell?: boolean;
      /**
       * The pager command to use for shell output. Defaults to `cat` on non-Windows platforms and unset on Windows. Set to an empty string to disable pager environment variables.
       */
      pager?: string;
      /**
       * Show color in shell output.
       *
       * @default false
       */
      showColor?: boolean;
      /**
       * Default timeout, in milliseconds, for foreground shell commands started by the agent. A per-call timeout on the shell tool overrides this. When unset, foreground commands time out after 120000 ms (2 minutes). Set to 0 to disable the timeout.
       */
      defaultTimeoutMs?: number;
      /**
       * Interval, in milliseconds, between liveness heartbeats emitted while a foreground shell command produces no output. Heartbeats are forwarded to ACP clients and stream-json consumers so they can tell a silent command from a dead session. When unset, heartbeats fire every 10000 ms (10 seconds). Set to 0 to disable heartbeats.
       */
      heartbeatIntervalMs?: number;
      [k: string]: unknown | undefined;
    };
    /**
     * Deprecated. permissions.allow cannot reproduce this registration restriction because it only auto-approves calls. Use tools.eager to defer unlisted eager-by-default tools or permissions.deny to remove tools. An empty list is treated as unset and disables nothing.
     */
    core?: string[];
    /**
     * Deprecated. Use permissions.allow instead.
     */
    allowed?: string[];
    /**
     * Deprecated. Use permissions.deny instead.
     */
    exclude?: string[];
    /**
     * Tool names hidden from the registry. Differs from permissions.deny: disabled tools are not registered at all, so they never appear in /tools and cannot be discovered by the model. Managed by the daemon mutation route POST /workspace/tools/:name/enable.
     */
    disabled?: string[];
    /**
     * Deferred tool names made visible at startup without requiring the ToolSearch + ToolCall bridge. Listed tools appear alongside core tools in the initial session.
     */
    visible?: string[];
    /**
     * Allowlist of eager-by-default built-in tool names whose schemas remain eligible for the initial model request. Unlisted non-exempt tools are deferred but stay registered, listed in /tools, and reachable through the tool_search + tool_call bridge. Tools already deferred by default stay on demand even when listed; use tools.visible to surface one at startup. tool_search, tool_call, structured_output, plan-mode lifecycle tools, task_stop, MCP tools, and computer_use__* tools are unaffected. An explicitly empty list ([]) defers every non-exempt eager-by-default tool; omit the setting for no restriction. Pairs with the ToolSearch + ToolCall bridge: when either half is not registered — tools.toolSearch.enabled false (which denies both), a tool_search or tool_call deny rule, or a tools.disabled entry — the allowlist still withholds the schemas, but nothing can load them back, so the demoted tools that remain hidden are not offered to the model and cannot be reached through the bridge for that session, and a warning is logged; these bridge and warning rules apply to direct tool mode. In Code Mode, exec lists eager signatures and ALL_TOOLS provides scoped signatures and parameter schemas for deferred tools. Code Mode skips deferred preload and startup reminders. In direct mode they stay registered, so a direct call by their own name is still evaluated and approved normally — except tools also listed in tools.visible, which are declared upfront, and sessions whose live history contains a direct call to a still-hidden demoted tool, which any tool-set refresh (resume, MCP discovery, the first plan-mode entry in a session, a subagent definition change) re-declares. Differs from tools.disabled, which removes tools entirely, and from permissions.allow, which only auto-approves calls.
     */
    eager?: string[];
    /**
     * Approval mode for tool usage. Controls how tools are approved before execution. Options: plan, default, auto-edit, auto, yolo
     *
     * @default "auto"
     */
    approvalMode?: 'plan' | 'default' | 'auto-edit' | 'auto' | 'yolo';
    /**
     * Automatically accept and execute tool calls that are considered safe (e.g., read-only operations) without explicit user confirmation.
     *
     * @default false
     */
    autoAccept?: boolean;
    /**
     * Command to run for tool discovery.
     */
    discoveryCommand?: string;
    /**
     * Command to run for tool calls.
     */
    callCommand?: string;
    /**
     * Use ripgrep for file content search instead of the fallback implementation. Provides faster search performance.
     *
     * @default true
     */
    useRipgrep?: boolean;
    /**
     * Allow the bundled ripgrep binary. When true (the default), a healthy system-level "rg" is preferred and the bundled binary is used only if PATH rg is missing or cannot run. When false, only the system-level "rg" command is used. This setting is only effective when tools.useRipgrep is true.
     *
     * @default true
     */
    useBuiltinRipgrep?: boolean;
    /**
     * Enable the Workflow tool, which lets the model author and run a script that orchestrates subagents in parallel. Off by default; a run can dispatch many subagents and spend tokens accordingly. The QWEN_CODE_ENABLE_WORKFLOWS=1 and QWEN_CODE_DISABLE_WORKFLOWS=1 environment variables override this setting (disable wins). Unrelated to the Session Workflow plan-and-review view; to stop the "workflow" keyword from steering a turn, see Disable Workflow Keyword Trigger.
     *
     * @default false
     */
    workflowsEnabled?: boolean;
    /**
     * Experimental. Enable the LSP code-intelligence service without the `--experimental-lsp` flag: go-to-definition, find-references, hover, symbols, diagnostics and code actions. Off by default. Servers come from a workspace `.lsp.json` or an enabled extension and run with your permissions; a workspace-declared server needs an explicitly trusted folder — `security.folderTrust.enabled` with the folder trusted, or an IDE that reports the workspace as trusted — and is skipped otherwise. Refused at startup when `tools.executionSandbox` is set; `--safe-mode`, `QWEN_CODE_SAFE_MODE=1` and `--bare` start without LSP. `QWEN_CODE_ENABLE_LSP=1` / `QWEN_CODE_DISABLE_LSP=1` override the setting (disable wins); a project `.env` or `settings.env` cannot set them.
     *
     * @default false
     */
    lspEnabled?: boolean;
    /**
     * Advisory size guideline for the dynamic workflows the model writes: "small" aims for fewer than 5 agents, "medium" (the default) fewer than 15, "large" fewer than 50, and "unrestricted" sends no guideline. It is a guideline, not an enforced limit. It also sets the agent count at which a running workflow is flagged as large (QWEN_CODE_WORKFLOW_SIZE_WARNING_AGENTS overrides that threshold). A change takes effect from your next message. Options: small, medium, large, unrestricted
     *
     * @default "medium"
     */
    workflowSizeGuideline?: 'small' | 'medium' | 'large' | 'unrestricted';
    /**
     * Restrict the model to running named workflows: saved workflows and the workflows extensions ship, called by name. The model cannot run an inline script or a script path, and a running script cannot nest one by path, so every run the model starts can be matched by a Workflow(name:...) permission rule. It does not replace an approval policy: the model can still save a new workflow file and run it by name, which an approval rule scoped to specific names or script digests will ask about. Runs a host starts over ACP (run-saved, run-script, retry, rerun) are not restricted. QWEN_CODE_WORKFLOW_NAME_ONLY=1 turns it on too. A workspace may set this to true only.
     *
     * @default false
     */
    workflowNameOnly?: boolean;
    /**
     * Truncate tool output if it is larger than this many characters. Set to -1 to disable.
     *
     * @default 25000
     */
    truncateToolOutputThreshold?: number;
    /**
     * The number of lines to keep when truncating tool output.
     *
     * @default 1000
     */
    truncateToolOutputLines?: number;
    /**
     * Per-message character budget for the combined text output of one batch of tool calls. Oversized batches are reduced deterministically and recoverable output is persisted when possible. Set to -1 to disable.
     *
     * @default 200000
     */
    toolOutputBatchBudget?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * Daemon multi-client coordination policies. Tool-level allow/deny rules live under `permissions`; this section is for runtime mediation behavior between concurrent HTTP clients sharing one `qwen serve` daemon.
   */
  policy?: {
    /**
     * How permission requests resolve when multiple clients are attached. `first-responder` (default) = any client decides, first wins. `designated` = only the prompt originator decides; falls back to first-responder if originator is anonymous. NOTE: client identity comes from self-declared X-Qwen-Client-Id with no proof-of-possession (pair-token identity is not implemented yet), so any client observing originatorClientId on SSE frames can register with the same id and impersonate the originator. `consensus` = N-of-M voters must agree. Default N=floor(M/2)+1, which means UNANIMITY for M=2 (quorum=2, both must agree) and supermajority for larger even M (M=4 → quorum=3; M=6 → quorum=4). For M=2 specifically, split votes resolve only via the configured permission timeout, voter cancellation, or session cancellation. `local-only` = only loopback clients can RESOLVE; remote clients can still ABORT a pending permission via the cancel sentinel ({outcome:"cancelled"}) — cancel stays cross-policy for consistency. Strict-cancel-too deployments need a dedicated loopback-bound daemon. Requires daemon restart — read once at boot. Options: first-responder, designated, consensus, local-only
     *
     * @default "first-responder"
     */
    permissionStrategy?: 'first-responder' | 'designated' | 'consensus' | 'local-only';
    /**
     * Optional fixed quorum size for consensus policy. Capped at M (count of registered voters at request issue time) to prevent unreachable quorum. Unset = floor(M/2)+1. Requires daemon restart — read once at boot.
     */
    consensusQuorum?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * Settings for Model Context Protocol (MCP) servers.
   */
  mcp?: {
    /**
     * Command to start an MCP server.
     */
    serverCommand?: string;
    /**
     * A list of MCP servers to allow. Supports glob patterns (e.g. "*puppeteer*").
     */
    allowed?: string[];
    /**
     * A list of MCP servers to exclude. Supports glob patterns (e.g. "*puppeteer*"). Takes precedence over mcp.allowed.
     */
    excluded?: string[];
    /**
     * Idle timeout in milliseconds for MCP tool calls. If the MCP server does not produce any response or progress update within this time, the call is aborted. Default: 300000 (5 minutes). Can be overridden via QWEN_CODE_MCP_TOOL_IDLE_TIMEOUT_MS environment variable. Also controls idle reclaim of the bundled generated-ui MCP child (how long it stays resident after its last call); 0 disables both per-call abort and idle reclaim.
     *
     * @default 300000
     */
    toolIdleTimeoutMs?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * Security-related settings.
   */
  security?: {
    /**
     * Settings for folder trust.
     */
    folderTrust?: {
      /**
       * Setting to track whether Folder trust is enabled.
       *
       * @default false
       */
      enabled?: boolean;
      [k: string]: unknown | undefined;
    };
    /**
     * Authentication settings.
     */
    auth?: {
      /**
       * The currently selected authentication type.
       */
      selectedType?: string;
      /**
       * The required auth type. If this does not match the selected auth type, the user will be prompted to re-authenticate.
       */
      enforcedType?: string;
      /**
       * Whether to use an external authentication flow.
       *
       * @default false
       */
      useExternal?: boolean;
      /**
       * API key for OpenAI compatible authentication.
       */
      apiKey?: string;
      /**
       * Base URL for OpenAI compatible API.
       */
      baseUrl?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * Whitelist of URL patterns for HTTP hooks. Supports * wildcard. If empty, all URLs are allowed (subject to SSRF protection). A value in Workspace settings is honored only when no User, System, or SystemDefaults scope sets one, so a cloned repository can narrow but never replace your whitelist.
     *
     * Items: URL pattern (supports * wildcard)
     */
    allowedHttpHookUrls?: string[];
    /**
     * When true, HTTP hooks may target private/link-local IP ranges (the SSRF IP-range checks are skipped). Cloud metadata hostnames (e.g. 169.254.169.254, metadata.google.internal) remain blocked. Only honored from User, System, and SystemDefaults settings scopes; values set in Workspace settings are ignored so a cloned repository cannot self-grant this bypass. Enable only in trusted, managed environments, and pair with security.allowedHttpHookUrls.
     *
     * @default false
     */
    allowPrivateNetworkHooks?: boolean;
    /**
     * Complete voice base URLs that may use HTTP or private-network addresses. Entries must include an explicit http:// or https:// scheme and the full provider path; only URL serialization and trailing slashes are normalized. Wildcards are not supported; metadata, link-local, local-use NAT64, 6to4, and Teredo addresses remain blocked even when listed, as do hostnames that resolve to loopback; IPv4-mapped, IPv4-compatible, and well-known NAT64 (64:ff9b::/96) literals are classified by their embedded IPv4 address. Only honored from User, System, and SystemDefaults settings scopes; values set in Workspace settings are ignored. Enable only for trusted endpoints in managed private networks. Cleartext HTTP also exposes the provider API key transmitted in the Authorization header. An allowlisted hostname is only as trustworthy as its DNS; prefer IP-literal entries when the gateway address is stable.
     *
     * Items: Complete voice provider base URL with explicit scheme and full path (no wildcards)
     */
    allowedInsecureVoiceBaseUrls?: string[];
    [k: string]: unknown | undefined;
  };
  /**
   * Advanced settings for power users.
   */
  advanced?: {
    /**
     * Automatically configure Node.js memory limits
     *
     * @default false
     */
    autoConfigureMemory?: boolean;
    /**
     * The DNS resolution order. Options: ipv4first, verbatim
     */
    dnsResolutionOrder?: 'ipv4first' | 'verbatim';
    /**
     * Environment variables to exclude from project context.
     *
     * @default ["DEBUG","DEBUG_MODE"]
     */
    excludedEnvVars?: string[];
    /**
     * Configuration for the bug report command.
     */
    bugCommand?: {
      [k: string]: unknown | undefined;
    };
    /**
     * Custom directory for runtime output (temp files, debug logs, session data, todos, etc.). Config files remain at ~/.qwen (or QWEN_HOME if set). Env var QWEN_RUNTIME_DIR takes priority.
     */
    runtimeOutputDir?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Settings for session Goals (/goal).
   */
  goals?: {
    /**
     * Controls the propose_goal tool, which lets the model propose a session Goal for you to approve. "alwaysAsk" (default) shows every proposal in an approval dialog and nothing is set until you accept it; "disabled" removes the tool. A typed /goal is unaffected. Consent-affecting, so this setting is only honored from User, System, or SystemDefaults scope; workspace values are ignored. Options: alwaysAsk, disabled
     *
     * @default "alwaysAsk"
     */
    modelProposed?: 'alwaysAsk' | 'disabled';
    [k: string]: unknown | undefined;
  };
  /**
   * Settings for built-in agents and multi-agent collaboration features (Arena, Team, Swarm).
   */
  agents?: {
    /**
     * Settings for built-in subagents.
     */
    builtin?: {
      /**
       * Model selector for the built-in Explore subagent. Use "inherit" for the main session model, "fast" for fastModel, a model ID, or an authType:model-id selector. Custom same-name agents are unaffected.
       *
       * @default "inherit"
       */
      exploreModel?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * Let Qwen Code sessions on this machine send each other messages over a per-session local socket. On by default: this session is discoverable by the others, takes peer messages under the review rules of agents.crossSessionInbound, and its model can address them from send_message. Two senders are delivered without review unless agents.crossSessionInbound is "hold" or "refuse": processes this session starts, which inherit its child token, and a same-user process that claims this session's own review class, which nothing authenticates. Set to false to disable peer discovery and messaging. --bare and --safe-mode disable messaging regardless of this setting. Interactive sessions can still appear in qwen sessions ps without a messaging address. Daemon- or editor-hosted sessions register only while messaging is active; Agent View managed rows are listed independently.
     *
     * @default true
     */
    crossSessionMessaging?: boolean;
    /**
     * What happens to inbound cross-session messages. "accept" delivers them; "hold" parks them for your review without letting the model act; "refuse" opts this session out. Unset means user-minted controllers and this session's own child processes auto-deliver, while other sessions use review-class parity: both must review every action, or both must declare a mode that can apply actions without per-action review. Other messages are held for you to review. Options: accept, hold, refuse
     */
    crossSessionInbound?: 'accept' | 'hold' | 'refuse';
    /**
     * How long a message held for your review waits before it expires and the sending session is told nobody answered. "never" keeps held messages until the session ends. Only affects messages that are held; accepted and refused ones are settled on arrival. Options: 1m, 5m, 10m, never
     *
     * @default "5m"
     */
    crossSessionHeldExpiry?: '1m' | '5m' | '10m' | 'never';
    /**
     * Maps semantic model grade names exposed to the Agent tool to concrete model selectors.
     */
    modelGrades?: {
      [k: string]: string | undefined;
    };
    /**
     * Optional whitelist of model grade names the Agent tool may use.
     */
    allowedGrades?: string[];
    /**
     * Run top-level regular subagents in the background by default. Set to false to return their results inline in the foreground. The explicit run_in_background argument and agent-definition background field take precedence over this setting.
     *
     * @default true
     */
    defaultBackground?: boolean;
    /**
     * Global maximum number of background sub-agents that can run concurrently. Additional background agents wait in a queue until a slot is available. Foreground per-model launches are bounded by maxParallelAgentsByModel and do not consume this global background budget. Use maxParallelAgentsByModel to cap a specific model below this global limit.
     */
    maxParallelAgents?: number;
    /**
     * Per-model maximum number of top-level sub-agents that can run concurrently on a given model, keyed by model ID (e.g. { "qwen3-max": 2 }). Bounds both background and foreground launches: a foreground launch on a capped model queues inline (showing "Waiting for a model slot") until a slot frees. Applies to top-level launches only — nested sub-agents, teammate fan-out, external-executor subagents, and agents dispatched by a workflow script are not capped by this setting. For background launches the tighter of this cap and the global maxParallelAgents binds; foreground launches are bounded by this cap alone. Models not listed here fall back to the global maxParallelAgents for background launches and are uncapped for foreground launches — list a model here to bound its foreground fan-out.
     */
    maxParallelAgentsByModel?: {
      [k: string]: number | undefined;
    };
    /**
     * Display mode for multi-agent sessions. Currently only "in-process" is supported. Options: in-process
     */
    displayMode?: 'in-process';
    /**
     * Settings for Arena (multi-model competitive execution).
     */
    arena?: {
      /**
       * Custom base directory for Arena worktrees. Defaults to ~/.qwen/arena.
       */
      worktreeBaseDir?: string;
      /**
       * When enabled, Arena worktrees and session state files are preserved after the session ends or the main agent exits.
       *
       * @default false
       */
      preserveArtifacts?: boolean;
      /**
       * Maximum number of rounds (turns) each agent can execute. No limit if unset.
       */
      maxRoundsPerAgent?: number;
      /**
       * Total timeout in seconds for the Arena session. No limit if unset.
       */
      timeoutSeconds?: number;
      [k: string]: unknown | undefined;
    };
    /**
     * Settings for Agent Team (role-based collaborative execution). Reserved for future use.
     */
    team?: {
      [k: string]: unknown | undefined;
    };
    /**
     * Settings for Agent Swarm (parallel sub-agent execution). Reserved for future use.
     */
    swarm?: {
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * Temporarily disable all hooks without deleting configurations. Default is false (hooks enabled). Changes take effect in running sessions without a restart; bare mode, safe mode and policy-locked sessions always keep hooks off.
   *
   * @default false
   */
  disableAllHooks?: boolean;
  /**
   * Treat prompts from other sessions as messages checked by UserPromptSubmit hooks in the receiving session.
   *
   * @default false
   */
  enableDelegatedPromptHooks?: boolean;
  /**
   * Maximum consecutive blocking Stop/SubagentStop hook decisions before Qwen Code overrides the hook loop and ends the turn. Can be overridden by QWEN_CODE_STOP_HOOK_BLOCK_CAP.
   *
   * @default 8
   */
  stopHookBlockingCap?: number;
  /**
   * Hook event configurations for extending CLI behavior at various lifecycle points.
   */
  hooks?: {
    /**
     * Hooks to keep configured but switched off. Each entry matches either a stable hook key (v1:<Event>:<matcher>:<hash>, shown by hook listings) or a hook's non-empty "name". UNION-merged across settings scopes — a lower scope cannot re-enable a hook a higher scope disabled. Applies on the next hooks reload or session start.
     */
    disabled?: string[];
    /**
     * Hooks that execute before agent processing. Can modify prompts or inject context.
     *
     * Items: A hook definition with an optional matcher and a list of hook configurations.
     */
    UserPromptSubmit?: {
      /**
       * An optional matcher pattern to filter when this hook definition applies.
       */
      matcher?: string;
      /**
       * Whether the hooks should be executed sequentially instead of in parallel.
       */
      sequential?: boolean;
      /**
       * The list of hook configurations to execute.
       *
       * Items: A hook configuration entry that defines a hook to execute.
       */
      hooks: {
        /**
         * The type of hook. Note: "function" type is only available via SDK registration, not settings.json.
         */
        type: 'command' | 'http' | 'prompt';
        /**
         * The command to execute when the hook is triggered. Required for "command" type. With "args", the executable to run.
         */
        command?: string;
        /**
         * Command hooks only. Set false to allow execution in a partially populated isolated worktree. True requires a full checkout before execution. Omit to keep event-based defaults.
         */
        requiresCheckout?: boolean;
        /**
         * Arguments for a "command" hook. When set, "command" is run directly as an executable with these arguments and no shell, and "shell" is ignored.
         */
        args?: string[];
        /**
         * The URL to send the POST request to. Required for "http" type.
         */
        url?: string;
        /**
         * The prompt to send to the model. Required for "prompt" type.
         */
        prompt?: string;
        /**
         * The optional model to use for a "prompt" hook.
         */
        model?: string;
        /**
         * HTTP headers to include in the request. Supports env var interpolation ($VAR, ${VAR}).
         */
        headers?: {
          [k: string]: string | undefined;
        };
        /**
         * List of environment variables allowed for interpolation in headers and URL.
         */
        allowedEnvVars?: string[];
        /**
         * An optional name for the hook.
         */
        name?: string;
        /**
         * An optional description of what the hook does.
         */
        description?: string;
        enabled?: boolean;
        /**
         * Timeout in seconds for the hook execution. Defaults to 60 for command hooks, 600 for http hooks and 30 for prompt hooks. For command hooks, a value of 1000 or more is read as legacy milliseconds.
         */
        timeout?: number;
        /**
         * Environment variables to set when executing the hook command.
         */
        env?: {
          [k: string]: string | undefined;
        };
        /**
         * Whether to execute the hook asynchronously (non-blocking, for "command" type only).
         */
        async?: boolean;
        /**
         * Whether to execute the hook only once per session (for "http" type).
         */
        once?: boolean;
        /**
         * A message to display while the hook is executing.
         */
        statusMessage?: string;
        /**
         * The shell to use for command execution.
         */
        shell?: 'bash' | 'powershell';
        /**
         * For synchronous command and HTTP hooks, "block" converts startup errors, timeouts, exit codes other than 0 or 2, non-2xx HTTP responses and unparseable JSON output into blocking decisions. It is evaluated only on PreToolUse, PostToolUse, PostToolBatch, UserPromptSubmit, UserPromptExpansion, PreCompact, PermissionRequest and the TodoCreated validation phase. On PermissionRequest, it denies the request. Events such as PostToolUseFailure and StopFailure use the default "continue" behavior.
         */
        onFailure?: 'continue' | 'block';
        /**
         * A permission rule such as "Bash(git *)" or "Edit(src/**)", written like a permissions.deny entry. The hook runs only for tool calls the rule matches. Evaluated on PreToolUse, PostToolUse, PostToolUseFailure, PermissionRequest and PermissionDenied; on other events a hook with "if" never runs.
         */
        if?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }[];
    /**
     * Hooks that execute when a slash command expands into a prompt.
     *
     * Items: A hook definition with an optional matcher and a list of hook configurations.
     */
    UserPromptExpansion?: {
      /**
       * An optional matcher pattern to filter when this hook definition applies.
       */
      matcher?: string;
      /**
       * Whether the hooks should be executed sequentially instead of in parallel.
       */
      sequential?: boolean;
      /**
       * The list of hook configurations to execute.
       *
       * Items: A hook configuration entry that defines a hook to execute.
       */
      hooks: {
        /**
         * The type of hook. Note: "function" type is only available via SDK registration, not settings.json.
         */
        type: 'command' | 'http' | 'prompt';
        /**
         * The command to execute when the hook is triggered. Required for "command" type. With "args", the executable to run.
         */
        command?: string;
        /**
         * Command hooks only. Set false to allow execution in a partially populated isolated worktree. True requires a full checkout before execution. Omit to keep event-based defaults.
         */
        requiresCheckout?: boolean;
        /**
         * Arguments for a "command" hook. When set, "command" is run directly as an executable with these arguments and no shell, and "shell" is ignored.
         */
        args?: string[];
        /**
         * The URL to send the POST request to. Required for "http" type.
         */
        url?: string;
        /**
         * The prompt to send to the model. Required for "prompt" type.
         */
        prompt?: string;
        /**
         * The optional model to use for a "prompt" hook.
         */
        model?: string;
        /**
         * HTTP headers to include in the request. Supports env var interpolation ($VAR, ${VAR}).
         */
        headers?: {
          [k: string]: string | undefined;
        };
        /**
         * List of environment variables allowed for interpolation in headers and URL.
         */
        allowedEnvVars?: string[];
        /**
         * An optional name for the hook.
         */
        name?: string;
        /**
         * An optional description of what the hook does.
         */
        description?: string;
        enabled?: boolean;
        /**
         * Timeout in seconds for the hook execution. Defaults to 60 for command hooks, 600 for http hooks and 30 for prompt hooks. For command hooks, a value of 1000 or more is read as legacy milliseconds.
         */
        timeout?: number;
        /**
         * Environment variables to set when executing the hook command.
         */
        env?: {
          [k: string]: string | undefined;
        };
        /**
         * Whether to execute the hook asynchronously (non-blocking, for "command" type only).
         */
        async?: boolean;
        /**
         * Whether to execute the hook only once per session (for "http" type).
         */
        once?: boolean;
        /**
         * A message to display while the hook is executing.
         */
        statusMessage?: string;
        /**
         * The shell to use for command execution.
         */
        shell?: 'bash' | 'powershell';
        /**
         * For synchronous command and HTTP hooks, "block" converts startup errors, timeouts, exit codes other than 0 or 2, non-2xx HTTP responses and unparseable JSON output into blocking decisions. It is evaluated only on PreToolUse, PostToolUse, PostToolBatch, UserPromptSubmit, UserPromptExpansion, PreCompact, PermissionRequest and the TodoCreated validation phase. On PermissionRequest, it denies the request. Events such as PostToolUseFailure and StopFailure use the default "continue" behavior.
         */
        onFailure?: 'continue' | 'block';
        /**
         * A permission rule such as "Bash(git *)" or "Edit(src/**)", written like a permissions.deny entry. The hook runs only for tool calls the rule matches. Evaluated on PreToolUse, PostToolUse, PostToolUseFailure, PermissionRequest and PermissionDenied; on other events a hook with "if" never runs.
         */
        if?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }[];
    /**
     * Hooks that execute after agent processing. Can post-process responses or log interactions.
     *
     * Items: A hook definition with an optional matcher and a list of hook configurations.
     */
    Stop?: {
      /**
       * An optional matcher pattern to filter when this hook definition applies.
       */
      matcher?: string;
      /**
       * Whether the hooks should be executed sequentially instead of in parallel.
       */
      sequential?: boolean;
      /**
       * The list of hook configurations to execute.
       *
       * Items: A hook configuration entry that defines a hook to execute.
       */
      hooks: {
        /**
         * The type of hook. Note: "function" type is only available via SDK registration, not settings.json.
         */
        type: 'command' | 'http' | 'prompt';
        /**
         * The command to execute when the hook is triggered. Required for "command" type. With "args", the executable to run.
         */
        command?: string;
        /**
         * Command hooks only. Set false to allow execution in a partially populated isolated worktree. True requires a full checkout before execution. Omit to keep event-based defaults.
         */
        requiresCheckout?: boolean;
        /**
         * Arguments for a "command" hook. When set, "command" is run directly as an executable with these arguments and no shell, and "shell" is ignored.
         */
        args?: string[];
        /**
         * The URL to send the POST request to. Required for "http" type.
         */
        url?: string;
        /**
         * The prompt to send to the model. Required for "prompt" type.
         */
        prompt?: string;
        /**
         * The optional model to use for a "prompt" hook.
         */
        model?: string;
        /**
         * HTTP headers to include in the request. Supports env var interpolation ($VAR, ${VAR}).
         */
        headers?: {
          [k: string]: string | undefined;
        };
        /**
         * List of environment variables allowed for interpolation in headers and URL.
         */
        allowedEnvVars?: string[];
        /**
         * An optional name for the hook.
         */
        name?: string;
        /**
         * An optional description of what the hook does.
         */
        description?: string;
        enabled?: boolean;
        /**
         * Timeout in seconds for the hook execution. Defaults to 60 for command hooks, 600 for http hooks and 30 for prompt hooks. For command hooks, a value of 1000 or more is read as legacy milliseconds.
         */
        timeout?: number;
        /**
         * Environment variables to set when executing the hook command.
         */
        env?: {
          [k: string]: string | undefined;
        };
        /**
         * Whether to execute the hook asynchronously (non-blocking, for "command" type only).
         */
        async?: boolean;
        /**
         * Whether to execute the hook only once per session (for "http" type).
         */
        once?: boolean;
        /**
         * A message to display while the hook is executing.
         */
        statusMessage?: string;
        /**
         * The shell to use for command execution.
         */
        shell?: 'bash' | 'powershell';
        /**
         * For synchronous command and HTTP hooks, "block" converts startup errors, timeouts, exit codes other than 0 or 2, non-2xx HTTP responses and unparseable JSON output into blocking decisions. It is evaluated only on PreToolUse, PostToolUse, PostToolBatch, UserPromptSubmit, UserPromptExpansion, PreCompact, PermissionRequest and the TodoCreated validation phase. On PermissionRequest, it denies the request. Events such as PostToolUseFailure and StopFailure use the default "continue" behavior.
         */
        onFailure?: 'continue' | 'block';
        /**
         * A permission rule such as "Bash(git *)" or "Edit(src/**)", written like a permissions.deny entry. The hook runs only for tool calls the rule matches. Evaluated on PreToolUse, PostToolUse, PostToolUseFailure, PermissionRequest and PermissionDenied; on other events a hook with "if" never runs.
         */
        if?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }[];
    /**
     * Hooks that execute when a turn ends due to an API error or loop detection, instead of the normal Stop hooks. Receives error type and details.
     *
     * Items: A hook definition with an optional matcher and a list of hook configurations.
     */
    StopFailure?: {
      /**
       * An optional matcher pattern to filter when this hook definition applies.
       */
      matcher?: string;
      /**
       * Whether the hooks should be executed sequentially instead of in parallel.
       */
      sequential?: boolean;
      /**
       * The list of hook configurations to execute.
       *
       * Items: A hook configuration entry that defines a hook to execute.
       */
      hooks: {
        /**
         * The type of hook. Note: "function" type is only available via SDK registration, not settings.json.
         */
        type: 'command' | 'http' | 'prompt';
        /**
         * The command to execute when the hook is triggered. Required for "command" type. With "args", the executable to run.
         */
        command?: string;
        /**
         * Command hooks only. Set false to allow execution in a partially populated isolated worktree. True requires a full checkout before execution. Omit to keep event-based defaults.
         */
        requiresCheckout?: boolean;
        /**
         * Arguments for a "command" hook. When set, "command" is run directly as an executable with these arguments and no shell, and "shell" is ignored.
         */
        args?: string[];
        /**
         * The URL to send the POST request to. Required for "http" type.
         */
        url?: string;
        /**
         * The prompt to send to the model. Required for "prompt" type.
         */
        prompt?: string;
        /**
         * The optional model to use for a "prompt" hook.
         */
        model?: string;
        /**
         * HTTP headers to include in the request. Supports env var interpolation ($VAR, ${VAR}).
         */
        headers?: {
          [k: string]: string | undefined;
        };
        /**
         * List of environment variables allowed for interpolation in headers and URL.
         */
        allowedEnvVars?: string[];
        /**
         * An optional name for the hook.
         */
        name?: string;
        /**
         * An optional description of what the hook does.
         */
        description?: string;
        enabled?: boolean;
        /**
         * Timeout in seconds for the hook execution. Defaults to 60 for command hooks, 600 for http hooks and 30 for prompt hooks. For command hooks, a value of 1000 or more is read as legacy milliseconds.
         */
        timeout?: number;
        /**
         * Environment variables to set when executing the hook command.
         */
        env?: {
          [k: string]: string | undefined;
        };
        /**
         * Whether to execute the hook asynchronously (non-blocking, for "command" type only).
         */
        async?: boolean;
        /**
         * Whether to execute the hook only once per session (for "http" type).
         */
        once?: boolean;
        /**
         * A message to display while the hook is executing.
         */
        statusMessage?: string;
        /**
         * The shell to use for command execution.
         */
        shell?: 'bash' | 'powershell';
        /**
         * For synchronous command and HTTP hooks, "block" converts startup errors, timeouts, exit codes other than 0 or 2, non-2xx HTTP responses and unparseable JSON output into blocking decisions. It is evaluated only on PreToolUse, PostToolUse, PostToolBatch, UserPromptSubmit, UserPromptExpansion, PreCompact, PermissionRequest and the TodoCreated validation phase. On PermissionRequest, it denies the request. Events such as PostToolUseFailure and StopFailure use the default "continue" behavior.
         */
        onFailure?: 'continue' | 'block';
        /**
         * A permission rule such as "Bash(git *)" or "Edit(src/**)", written like a permissions.deny entry. The hook runs only for tool calls the rule matches. Evaluated on PreToolUse, PostToolUse, PostToolUseFailure, PermissionRequest and PermissionDenied; on other events a hook with "if" never runs.
         */
        if?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }[];
    /**
     * Hooks that execute repeatedly as the assistant reply streams, before the After Agent (Stop) hooks fire.
     *
     * Items: A hook definition with an optional matcher and a list of hook configurations.
     */
    MessageDisplay?: {
      /**
       * An optional matcher pattern to filter when this hook definition applies.
       */
      matcher?: string;
      /**
       * Whether the hooks should be executed sequentially instead of in parallel.
       */
      sequential?: boolean;
      /**
       * The list of hook configurations to execute.
       *
       * Items: A hook configuration entry that defines a hook to execute.
       */
      hooks: {
        /**
         * The type of hook. Note: "function" type is only available via SDK registration, not settings.json.
         */
        type: 'command' | 'http' | 'prompt';
        /**
         * The command to execute when the hook is triggered. Required for "command" type. With "args", the executable to run.
         */
        command?: string;
        /**
         * Command hooks only. Set false to allow execution in a partially populated isolated worktree. True requires a full checkout before execution. Omit to keep event-based defaults.
         */
        requiresCheckout?: boolean;
        /**
         * Arguments for a "command" hook. When set, "command" is run directly as an executable with these arguments and no shell, and "shell" is ignored.
         */
        args?: string[];
        /**
         * The URL to send the POST request to. Required for "http" type.
         */
        url?: string;
        /**
         * The prompt to send to the model. Required for "prompt" type.
         */
        prompt?: string;
        /**
         * The optional model to use for a "prompt" hook.
         */
        model?: string;
        /**
         * HTTP headers to include in the request. Supports env var interpolation ($VAR, ${VAR}).
         */
        headers?: {
          [k: string]: string | undefined;
        };
        /**
         * List of environment variables allowed for interpolation in headers and URL.
         */
        allowedEnvVars?: string[];
        /**
         * An optional name for the hook.
         */
        name?: string;
        /**
         * An optional description of what the hook does.
         */
        description?: string;
        enabled?: boolean;
        /**
         * Timeout in seconds for the hook execution. Defaults to 60 for command hooks, 600 for http hooks and 30 for prompt hooks. For command hooks, a value of 1000 or more is read as legacy milliseconds.
         */
        timeout?: number;
        /**
         * Environment variables to set when executing the hook command.
         */
        env?: {
          [k: string]: string | undefined;
        };
        /**
         * Whether to execute the hook asynchronously (non-blocking, for "command" type only).
         */
        async?: boolean;
        /**
         * Whether to execute the hook only once per session (for "http" type).
         */
        once?: boolean;
        /**
         * A message to display while the hook is executing.
         */
        statusMessage?: string;
        /**
         * The shell to use for command execution.
         */
        shell?: 'bash' | 'powershell';
        /**
         * For synchronous command and HTTP hooks, "block" converts startup errors, timeouts, exit codes other than 0 or 2, non-2xx HTTP responses and unparseable JSON output into blocking decisions. It is evaluated only on PreToolUse, PostToolUse, PostToolBatch, UserPromptSubmit, UserPromptExpansion, PreCompact, PermissionRequest and the TodoCreated validation phase. On PermissionRequest, it denies the request. Events such as PostToolUseFailure and StopFailure use the default "continue" behavior.
         */
        onFailure?: 'continue' | 'block';
        /**
         * A permission rule such as "Bash(git *)" or "Edit(src/**)", written like a permissions.deny entry. The hook runs only for tool calls the rule matches. Evaluated on PreToolUse, PostToolUse, PostToolUseFailure, PermissionRequest and PermissionDenied; on other events a hook with "if" never runs.
         */
        if?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }[];
    /**
     * Hooks that execute when notifications are sent.
     *
     * Items: A hook definition with an optional matcher and a list of hook configurations.
     */
    Notification?: {
      /**
       * An optional matcher pattern to filter when this hook definition applies.
       */
      matcher?: string;
      /**
       * Whether the hooks should be executed sequentially instead of in parallel.
       */
      sequential?: boolean;
      /**
       * The list of hook configurations to execute.
       *
       * Items: A hook configuration entry that defines a hook to execute.
       */
      hooks: {
        /**
         * The type of hook. Note: "function" type is only available via SDK registration, not settings.json.
         */
        type: 'command' | 'http' | 'prompt';
        /**
         * The command to execute when the hook is triggered. Required for "command" type. With "args", the executable to run.
         */
        command?: string;
        /**
         * Command hooks only. Set false to allow execution in a partially populated isolated worktree. True requires a full checkout before execution. Omit to keep event-based defaults.
         */
        requiresCheckout?: boolean;
        /**
         * Arguments for a "command" hook. When set, "command" is run directly as an executable with these arguments and no shell, and "shell" is ignored.
         */
        args?: string[];
        /**
         * The URL to send the POST request to. Required for "http" type.
         */
        url?: string;
        /**
         * The prompt to send to the model. Required for "prompt" type.
         */
        prompt?: string;
        /**
         * The optional model to use for a "prompt" hook.
         */
        model?: string;
        /**
         * HTTP headers to include in the request. Supports env var interpolation ($VAR, ${VAR}).
         */
        headers?: {
          [k: string]: string | undefined;
        };
        /**
         * List of environment variables allowed for interpolation in headers and URL.
         */
        allowedEnvVars?: string[];
        /**
         * An optional name for the hook.
         */
        name?: string;
        /**
         * An optional description of what the hook does.
         */
        description?: string;
        enabled?: boolean;
        /**
         * Timeout in seconds for the hook execution. Defaults to 60 for command hooks, 600 for http hooks and 30 for prompt hooks. For command hooks, a value of 1000 or more is read as legacy milliseconds.
         */
        timeout?: number;
        /**
         * Environment variables to set when executing the hook command.
         */
        env?: {
          [k: string]: string | undefined;
        };
        /**
         * Whether to execute the hook asynchronously (non-blocking, for "command" type only).
         */
        async?: boolean;
        /**
         * Whether to execute the hook only once per session (for "http" type).
         */
        once?: boolean;
        /**
         * A message to display while the hook is executing.
         */
        statusMessage?: string;
        /**
         * The shell to use for command execution.
         */
        shell?: 'bash' | 'powershell';
        /**
         * For synchronous command and HTTP hooks, "block" converts startup errors, timeouts, exit codes other than 0 or 2, non-2xx HTTP responses and unparseable JSON output into blocking decisions. It is evaluated only on PreToolUse, PostToolUse, PostToolBatch, UserPromptSubmit, UserPromptExpansion, PreCompact, PermissionRequest and the TodoCreated validation phase. On PermissionRequest, it denies the request. Events such as PostToolUseFailure and StopFailure use the default "continue" behavior.
         */
        onFailure?: 'continue' | 'block';
        /**
         * A permission rule such as "Bash(git *)" or "Edit(src/**)", written like a permissions.deny entry. The hook runs only for tool calls the rule matches. Evaluated on PreToolUse, PostToolUse, PostToolUseFailure, PermissionRequest and PermissionDenied; on other events a hook with "if" never runs.
         */
        if?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }[];
    /**
     * Hooks that execute before tool execution.
     *
     * Items: A hook definition with an optional matcher and a list of hook configurations.
     */
    PreToolUse?: {
      /**
       * An optional matcher pattern to filter when this hook definition applies.
       */
      matcher?: string;
      /**
       * Whether the hooks should be executed sequentially instead of in parallel.
       */
      sequential?: boolean;
      /**
       * The list of hook configurations to execute.
       *
       * Items: A hook configuration entry that defines a hook to execute.
       */
      hooks: {
        /**
         * The type of hook. Note: "function" type is only available via SDK registration, not settings.json.
         */
        type: 'command' | 'http' | 'prompt';
        /**
         * The command to execute when the hook is triggered. Required for "command" type. With "args", the executable to run.
         */
        command?: string;
        /**
         * Command hooks only. Set false to allow execution in a partially populated isolated worktree. True requires a full checkout before execution. Omit to keep event-based defaults.
         */
        requiresCheckout?: boolean;
        /**
         * Arguments for a "command" hook. When set, "command" is run directly as an executable with these arguments and no shell, and "shell" is ignored.
         */
        args?: string[];
        /**
         * The URL to send the POST request to. Required for "http" type.
         */
        url?: string;
        /**
         * The prompt to send to the model. Required for "prompt" type.
         */
        prompt?: string;
        /**
         * The optional model to use for a "prompt" hook.
         */
        model?: string;
        /**
         * HTTP headers to include in the request. Supports env var interpolation ($VAR, ${VAR}).
         */
        headers?: {
          [k: string]: string | undefined;
        };
        /**
         * List of environment variables allowed for interpolation in headers and URL.
         */
        allowedEnvVars?: string[];
        /**
         * An optional name for the hook.
         */
        name?: string;
        /**
         * An optional description of what the hook does.
         */
        description?: string;
        enabled?: boolean;
        /**
         * Timeout in seconds for the hook execution. Defaults to 60 for command hooks, 600 for http hooks and 30 for prompt hooks. For command hooks, a value of 1000 or more is read as legacy milliseconds.
         */
        timeout?: number;
        /**
         * Environment variables to set when executing the hook command.
         */
        env?: {
          [k: string]: string | undefined;
        };
        /**
         * Whether to execute the hook asynchronously (non-blocking, for "command" type only).
         */
        async?: boolean;
        /**
         * Whether to execute the hook only once per session (for "http" type).
         */
        once?: boolean;
        /**
         * A message to display while the hook is executing.
         */
        statusMessage?: string;
        /**
         * The shell to use for command execution.
         */
        shell?: 'bash' | 'powershell';
        /**
         * For synchronous command and HTTP hooks, "block" converts startup errors, timeouts, exit codes other than 0 or 2, non-2xx HTTP responses and unparseable JSON output into blocking decisions. It is evaluated only on PreToolUse, PostToolUse, PostToolBatch, UserPromptSubmit, UserPromptExpansion, PreCompact, PermissionRequest and the TodoCreated validation phase. On PermissionRequest, it denies the request. Events such as PostToolUseFailure and StopFailure use the default "continue" behavior.
         */
        onFailure?: 'continue' | 'block';
        /**
         * A permission rule such as "Bash(git *)" or "Edit(src/**)", written like a permissions.deny entry. The hook runs only for tool calls the rule matches. Evaluated on PreToolUse, PostToolUse, PostToolUseFailure, PermissionRequest and PermissionDenied; on other events a hook with "if" never runs.
         */
        if?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }[];
    /**
     * Hooks that execute after successful tool execution.
     *
     * Items: A hook definition with an optional matcher and a list of hook configurations.
     */
    PostToolUse?: {
      /**
       * An optional matcher pattern to filter when this hook definition applies.
       */
      matcher?: string;
      /**
       * Whether the hooks should be executed sequentially instead of in parallel.
       */
      sequential?: boolean;
      /**
       * The list of hook configurations to execute.
       *
       * Items: A hook configuration entry that defines a hook to execute.
       */
      hooks: {
        /**
         * The type of hook. Note: "function" type is only available via SDK registration, not settings.json.
         */
        type: 'command' | 'http' | 'prompt';
        /**
         * The command to execute when the hook is triggered. Required for "command" type. With "args", the executable to run.
         */
        command?: string;
        /**
         * Command hooks only. Set false to allow execution in a partially populated isolated worktree. True requires a full checkout before execution. Omit to keep event-based defaults.
         */
        requiresCheckout?: boolean;
        /**
         * Arguments for a "command" hook. When set, "command" is run directly as an executable with these arguments and no shell, and "shell" is ignored.
         */
        args?: string[];
        /**
         * The URL to send the POST request to. Required for "http" type.
         */
        url?: string;
        /**
         * The prompt to send to the model. Required for "prompt" type.
         */
        prompt?: string;
        /**
         * The optional model to use for a "prompt" hook.
         */
        model?: string;
        /**
         * HTTP headers to include in the request. Supports env var interpolation ($VAR, ${VAR}).
         */
        headers?: {
          [k: string]: string | undefined;
        };
        /**
         * List of environment variables allowed for interpolation in headers and URL.
         */
        allowedEnvVars?: string[];
        /**
         * An optional name for the hook.
         */
        name?: string;
        /**
         * An optional description of what the hook does.
         */
        description?: string;
        enabled?: boolean;
        /**
         * Timeout in seconds for the hook execution. Defaults to 60 for command hooks, 600 for http hooks and 30 for prompt hooks. For command hooks, a value of 1000 or more is read as legacy milliseconds.
         */
        timeout?: number;
        /**
         * Environment variables to set when executing the hook command.
         */
        env?: {
          [k: string]: string | undefined;
        };
        /**
         * Whether to execute the hook asynchronously (non-blocking, for "command" type only).
         */
        async?: boolean;
        /**
         * Whether to execute the hook only once per session (for "http" type).
         */
        once?: boolean;
        /**
         * A message to display while the hook is executing.
         */
        statusMessage?: string;
        /**
         * The shell to use for command execution.
         */
        shell?: 'bash' | 'powershell';
        /**
         * For synchronous command and HTTP hooks, "block" converts startup errors, timeouts, exit codes other than 0 or 2, non-2xx HTTP responses and unparseable JSON output into blocking decisions. It is evaluated only on PreToolUse, PostToolUse, PostToolBatch, UserPromptSubmit, UserPromptExpansion, PreCompact, PermissionRequest and the TodoCreated validation phase. On PermissionRequest, it denies the request. Events such as PostToolUseFailure and StopFailure use the default "continue" behavior.
         */
        onFailure?: 'continue' | 'block';
        /**
         * A permission rule such as "Bash(git *)" or "Edit(src/**)", written like a permissions.deny entry. The hook runs only for tool calls the rule matches. Evaluated on PreToolUse, PostToolUse, PostToolUseFailure, PermissionRequest and PermissionDenied; on other events a hook with "if" never runs.
         */
        if?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }[];
    /**
     * Hooks that execute when tool execution fails.
     *
     * Items: A hook definition with an optional matcher and a list of hook configurations.
     */
    PostToolUseFailure?: {
      /**
       * An optional matcher pattern to filter when this hook definition applies.
       */
      matcher?: string;
      /**
       * Whether the hooks should be executed sequentially instead of in parallel.
       */
      sequential?: boolean;
      /**
       * The list of hook configurations to execute.
       *
       * Items: A hook configuration entry that defines a hook to execute.
       */
      hooks: {
        /**
         * The type of hook. Note: "function" type is only available via SDK registration, not settings.json.
         */
        type: 'command' | 'http' | 'prompt';
        /**
         * The command to execute when the hook is triggered. Required for "command" type. With "args", the executable to run.
         */
        command?: string;
        /**
         * Command hooks only. Set false to allow execution in a partially populated isolated worktree. True requires a full checkout before execution. Omit to keep event-based defaults.
         */
        requiresCheckout?: boolean;
        /**
         * Arguments for a "command" hook. When set, "command" is run directly as an executable with these arguments and no shell, and "shell" is ignored.
         */
        args?: string[];
        /**
         * The URL to send the POST request to. Required for "http" type.
         */
        url?: string;
        /**
         * The prompt to send to the model. Required for "prompt" type.
         */
        prompt?: string;
        /**
         * The optional model to use for a "prompt" hook.
         */
        model?: string;
        /**
         * HTTP headers to include in the request. Supports env var interpolation ($VAR, ${VAR}).
         */
        headers?: {
          [k: string]: string | undefined;
        };
        /**
         * List of environment variables allowed for interpolation in headers and URL.
         */
        allowedEnvVars?: string[];
        /**
         * An optional name for the hook.
         */
        name?: string;
        /**
         * An optional description of what the hook does.
         */
        description?: string;
        enabled?: boolean;
        /**
         * Timeout in seconds for the hook execution. Defaults to 60 for command hooks, 600 for http hooks and 30 for prompt hooks. For command hooks, a value of 1000 or more is read as legacy milliseconds.
         */
        timeout?: number;
        /**
         * Environment variables to set when executing the hook command.
         */
        env?: {
          [k: string]: string | undefined;
        };
        /**
         * Whether to execute the hook asynchronously (non-blocking, for "command" type only).
         */
        async?: boolean;
        /**
         * Whether to execute the hook only once per session (for "http" type).
         */
        once?: boolean;
        /**
         * A message to display while the hook is executing.
         */
        statusMessage?: string;
        /**
         * The shell to use for command execution.
         */
        shell?: 'bash' | 'powershell';
        /**
         * For synchronous command and HTTP hooks, "block" converts startup errors, timeouts, exit codes other than 0 or 2, non-2xx HTTP responses and unparseable JSON output into blocking decisions. It is evaluated only on PreToolUse, PostToolUse, PostToolBatch, UserPromptSubmit, UserPromptExpansion, PreCompact, PermissionRequest and the TodoCreated validation phase. On PermissionRequest, it denies the request. Events such as PostToolUseFailure and StopFailure use the default "continue" behavior.
         */
        onFailure?: 'continue' | 'block';
        /**
         * A permission rule such as "Bash(git *)" or "Edit(src/**)", written like a permissions.deny entry. The hook runs only for tool calls the rule matches. Evaluated on PreToolUse, PostToolUse, PostToolUseFailure, PermissionRequest and PermissionDenied; on other events a hook with "if" never runs.
         */
        if?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }[];
    /**
     * Hooks that execute once after all tool calls in a batch resolve.
     *
     * Items: A hook definition with an optional matcher and a list of hook configurations.
     */
    PostToolBatch?: {
      /**
       * An optional matcher pattern to filter when this hook definition applies.
       */
      matcher?: string;
      /**
       * Whether the hooks should be executed sequentially instead of in parallel.
       */
      sequential?: boolean;
      /**
       * The list of hook configurations to execute.
       *
       * Items: A hook configuration entry that defines a hook to execute.
       */
      hooks: {
        /**
         * The type of hook. Note: "function" type is only available via SDK registration, not settings.json.
         */
        type: 'command' | 'http' | 'prompt';
        /**
         * The command to execute when the hook is triggered. Required for "command" type. With "args", the executable to run.
         */
        command?: string;
        /**
         * Command hooks only. Set false to allow execution in a partially populated isolated worktree. True requires a full checkout before execution. Omit to keep event-based defaults.
         */
        requiresCheckout?: boolean;
        /**
         * Arguments for a "command" hook. When set, "command" is run directly as an executable with these arguments and no shell, and "shell" is ignored.
         */
        args?: string[];
        /**
         * The URL to send the POST request to. Required for "http" type.
         */
        url?: string;
        /**
         * The prompt to send to the model. Required for "prompt" type.
         */
        prompt?: string;
        /**
         * The optional model to use for a "prompt" hook.
         */
        model?: string;
        /**
         * HTTP headers to include in the request. Supports env var interpolation ($VAR, ${VAR}).
         */
        headers?: {
          [k: string]: string | undefined;
        };
        /**
         * List of environment variables allowed for interpolation in headers and URL.
         */
        allowedEnvVars?: string[];
        /**
         * An optional name for the hook.
         */
        name?: string;
        /**
         * An optional description of what the hook does.
         */
        description?: string;
        enabled?: boolean;
        /**
         * Timeout in seconds for the hook execution. Defaults to 60 for command hooks, 600 for http hooks and 30 for prompt hooks. For command hooks, a value of 1000 or more is read as legacy milliseconds.
         */
        timeout?: number;
        /**
         * Environment variables to set when executing the hook command.
         */
        env?: {
          [k: string]: string | undefined;
        };
        /**
         * Whether to execute the hook asynchronously (non-blocking, for "command" type only).
         */
        async?: boolean;
        /**
         * Whether to execute the hook only once per session (for "http" type).
         */
        once?: boolean;
        /**
         * A message to display while the hook is executing.
         */
        statusMessage?: string;
        /**
         * The shell to use for command execution.
         */
        shell?: 'bash' | 'powershell';
        /**
         * For synchronous command and HTTP hooks, "block" converts startup errors, timeouts, exit codes other than 0 or 2, non-2xx HTTP responses and unparseable JSON output into blocking decisions. It is evaluated only on PreToolUse, PostToolUse, PostToolBatch, UserPromptSubmit, UserPromptExpansion, PreCompact, PermissionRequest and the TodoCreated validation phase. On PermissionRequest, it denies the request. Events such as PostToolUseFailure and StopFailure use the default "continue" behavior.
         */
        onFailure?: 'continue' | 'block';
        /**
         * A permission rule such as "Bash(git *)" or "Edit(src/**)", written like a permissions.deny entry. The hook runs only for tool calls the rule matches. Evaluated on PreToolUse, PostToolUse, PostToolUseFailure, PermissionRequest and PermissionDenied; on other events a hook with "if" never runs.
         */
        if?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }[];
    /**
     * Hooks that execute when a new session starts or resumes.
     *
     * Items: A hook definition with an optional matcher and a list of hook configurations.
     */
    SessionStart?: {
      /**
       * An optional matcher pattern to filter when this hook definition applies.
       */
      matcher?: string;
      /**
       * Whether the hooks should be executed sequentially instead of in parallel.
       */
      sequential?: boolean;
      /**
       * The list of hook configurations to execute.
       *
       * Items: A hook configuration entry that defines a hook to execute.
       */
      hooks: {
        /**
         * The type of hook. Note: "function" type is only available via SDK registration, not settings.json.
         */
        type: 'command' | 'http' | 'prompt';
        /**
         * The command to execute when the hook is triggered. Required for "command" type. With "args", the executable to run.
         */
        command?: string;
        /**
         * Command hooks only. Set false to allow execution in a partially populated isolated worktree. True requires a full checkout before execution. Omit to keep event-based defaults.
         */
        requiresCheckout?: boolean;
        /**
         * Arguments for a "command" hook. When set, "command" is run directly as an executable with these arguments and no shell, and "shell" is ignored.
         */
        args?: string[];
        /**
         * The URL to send the POST request to. Required for "http" type.
         */
        url?: string;
        /**
         * The prompt to send to the model. Required for "prompt" type.
         */
        prompt?: string;
        /**
         * The optional model to use for a "prompt" hook.
         */
        model?: string;
        /**
         * HTTP headers to include in the request. Supports env var interpolation ($VAR, ${VAR}).
         */
        headers?: {
          [k: string]: string | undefined;
        };
        /**
         * List of environment variables allowed for interpolation in headers and URL.
         */
        allowedEnvVars?: string[];
        /**
         * An optional name for the hook.
         */
        name?: string;
        /**
         * An optional description of what the hook does.
         */
        description?: string;
        enabled?: boolean;
        /**
         * Timeout in seconds for the hook execution. Defaults to 60 for command hooks, 600 for http hooks and 30 for prompt hooks. For command hooks, a value of 1000 or more is read as legacy milliseconds.
         */
        timeout?: number;
        /**
         * Environment variables to set when executing the hook command.
         */
        env?: {
          [k: string]: string | undefined;
        };
        /**
         * Whether to execute the hook asynchronously (non-blocking, for "command" type only).
         */
        async?: boolean;
        /**
         * Whether to execute the hook only once per session (for "http" type).
         */
        once?: boolean;
        /**
         * A message to display while the hook is executing.
         */
        statusMessage?: string;
        /**
         * The shell to use for command execution.
         */
        shell?: 'bash' | 'powershell';
        /**
         * For synchronous command and HTTP hooks, "block" converts startup errors, timeouts, exit codes other than 0 or 2, non-2xx HTTP responses and unparseable JSON output into blocking decisions. It is evaluated only on PreToolUse, PostToolUse, PostToolBatch, UserPromptSubmit, UserPromptExpansion, PreCompact, PermissionRequest and the TodoCreated validation phase. On PermissionRequest, it denies the request. Events such as PostToolUseFailure and StopFailure use the default "continue" behavior.
         */
        onFailure?: 'continue' | 'block';
        /**
         * A permission rule such as "Bash(git *)" or "Edit(src/**)", written like a permissions.deny entry. The hook runs only for tool calls the rule matches. Evaluated on PreToolUse, PostToolUse, PostToolUseFailure, PermissionRequest and PermissionDenied; on other events a hook with "if" never runs.
         */
        if?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }[];
    /**
     * Hooks that execute when a session ends.
     *
     * Items: A hook definition with an optional matcher and a list of hook configurations.
     */
    SessionEnd?: {
      /**
       * An optional matcher pattern to filter when this hook definition applies.
       */
      matcher?: string;
      /**
       * Whether the hooks should be executed sequentially instead of in parallel.
       */
      sequential?: boolean;
      /**
       * The list of hook configurations to execute.
       *
       * Items: A hook configuration entry that defines a hook to execute.
       */
      hooks: {
        /**
         * The type of hook. Note: "function" type is only available via SDK registration, not settings.json.
         */
        type: 'command' | 'http' | 'prompt';
        /**
         * The command to execute when the hook is triggered. Required for "command" type. With "args", the executable to run.
         */
        command?: string;
        /**
         * Command hooks only. Set false to allow execution in a partially populated isolated worktree. True requires a full checkout before execution. Omit to keep event-based defaults.
         */
        requiresCheckout?: boolean;
        /**
         * Arguments for a "command" hook. When set, "command" is run directly as an executable with these arguments and no shell, and "shell" is ignored.
         */
        args?: string[];
        /**
         * The URL to send the POST request to. Required for "http" type.
         */
        url?: string;
        /**
         * The prompt to send to the model. Required for "prompt" type.
         */
        prompt?: string;
        /**
         * The optional model to use for a "prompt" hook.
         */
        model?: string;
        /**
         * HTTP headers to include in the request. Supports env var interpolation ($VAR, ${VAR}).
         */
        headers?: {
          [k: string]: string | undefined;
        };
        /**
         * List of environment variables allowed for interpolation in headers and URL.
         */
        allowedEnvVars?: string[];
        /**
         * An optional name for the hook.
         */
        name?: string;
        /**
         * An optional description of what the hook does.
         */
        description?: string;
        enabled?: boolean;
        /**
         * Timeout in seconds for the hook execution. Defaults to 60 for command hooks, 600 for http hooks and 30 for prompt hooks. For command hooks, a value of 1000 or more is read as legacy milliseconds.
         */
        timeout?: number;
        /**
         * Environment variables to set when executing the hook command.
         */
        env?: {
          [k: string]: string | undefined;
        };
        /**
         * Whether to execute the hook asynchronously (non-blocking, for "command" type only).
         */
        async?: boolean;
        /**
         * Whether to execute the hook only once per session (for "http" type).
         */
        once?: boolean;
        /**
         * A message to display while the hook is executing.
         */
        statusMessage?: string;
        /**
         * The shell to use for command execution.
         */
        shell?: 'bash' | 'powershell';
        /**
         * For synchronous command and HTTP hooks, "block" converts startup errors, timeouts, exit codes other than 0 or 2, non-2xx HTTP responses and unparseable JSON output into blocking decisions. It is evaluated only on PreToolUse, PostToolUse, PostToolBatch, UserPromptSubmit, UserPromptExpansion, PreCompact, PermissionRequest and the TodoCreated validation phase. On PermissionRequest, it denies the request. Events such as PostToolUseFailure and StopFailure use the default "continue" behavior.
         */
        onFailure?: 'continue' | 'block';
        /**
         * A permission rule such as "Bash(git *)" or "Edit(src/**)", written like a permissions.deny entry. The hook runs only for tool calls the rule matches. Evaluated on PreToolUse, PostToolUse, PostToolUseFailure, PermissionRequest and PermissionDenied; on other events a hook with "if" never runs.
         */
        if?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }[];
    /**
     * Hooks that execute after an explicitly selected session is deleted.
     *
     * Items: A hook definition with an optional matcher and a list of hook configurations.
     */
    SessionDelete?: {
      /**
       * An optional matcher pattern to filter when this hook definition applies.
       */
      matcher?: string;
      /**
       * Whether the hooks should be executed sequentially instead of in parallel.
       */
      sequential?: boolean;
      /**
       * The list of hook configurations to execute.
       *
       * Items: A hook configuration entry that defines a hook to execute.
       */
      hooks: {
        /**
         * The type of hook. Note: "function" type is only available via SDK registration, not settings.json.
         */
        type: 'command' | 'http' | 'prompt';
        /**
         * The command to execute when the hook is triggered. Required for "command" type. With "args", the executable to run.
         */
        command?: string;
        /**
         * Command hooks only. Set false to allow execution in a partially populated isolated worktree. True requires a full checkout before execution. Omit to keep event-based defaults.
         */
        requiresCheckout?: boolean;
        /**
         * Arguments for a "command" hook. When set, "command" is run directly as an executable with these arguments and no shell, and "shell" is ignored.
         */
        args?: string[];
        /**
         * The URL to send the POST request to. Required for "http" type.
         */
        url?: string;
        /**
         * The prompt to send to the model. Required for "prompt" type.
         */
        prompt?: string;
        /**
         * The optional model to use for a "prompt" hook.
         */
        model?: string;
        /**
         * HTTP headers to include in the request. Supports env var interpolation ($VAR, ${VAR}).
         */
        headers?: {
          [k: string]: string | undefined;
        };
        /**
         * List of environment variables allowed for interpolation in headers and URL.
         */
        allowedEnvVars?: string[];
        /**
         * An optional name for the hook.
         */
        name?: string;
        /**
         * An optional description of what the hook does.
         */
        description?: string;
        enabled?: boolean;
        /**
         * Timeout in seconds for the hook execution. Defaults to 60 for command hooks, 600 for http hooks and 30 for prompt hooks. For command hooks, a value of 1000 or more is read as legacy milliseconds.
         */
        timeout?: number;
        /**
         * Environment variables to set when executing the hook command.
         */
        env?: {
          [k: string]: string | undefined;
        };
        /**
         * Whether to execute the hook asynchronously (non-blocking, for "command" type only).
         */
        async?: boolean;
        /**
         * Whether to execute the hook only once per session (for "http" type).
         */
        once?: boolean;
        /**
         * A message to display while the hook is executing.
         */
        statusMessage?: string;
        /**
         * The shell to use for command execution.
         */
        shell?: 'bash' | 'powershell';
        /**
         * For synchronous command and HTTP hooks, "block" converts startup errors, timeouts, exit codes other than 0 or 2, non-2xx HTTP responses and unparseable JSON output into blocking decisions. It is evaluated only on PreToolUse, PostToolUse, PostToolBatch, UserPromptSubmit, UserPromptExpansion, PreCompact, PermissionRequest and the TodoCreated validation phase. On PermissionRequest, it denies the request. Events such as PostToolUseFailure and StopFailure use the default "continue" behavior.
         */
        onFailure?: 'continue' | 'block';
        /**
         * A permission rule such as "Bash(git *)" or "Edit(src/**)", written like a permissions.deny entry. The hook runs only for tool calls the rule matches. Evaluated on PreToolUse, PostToolUse, PostToolUseFailure, PermissionRequest and PermissionDenied; on other events a hook with "if" never runs.
         */
        if?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }[];
    /**
     * Hooks that execute before conversation compaction.
     *
     * Items: A hook definition with an optional matcher and a list of hook configurations.
     */
    PreCompact?: {
      /**
       * An optional matcher pattern to filter when this hook definition applies.
       */
      matcher?: string;
      /**
       * Whether the hooks should be executed sequentially instead of in parallel.
       */
      sequential?: boolean;
      /**
       * The list of hook configurations to execute.
       *
       * Items: A hook configuration entry that defines a hook to execute.
       */
      hooks: {
        /**
         * The type of hook. Note: "function" type is only available via SDK registration, not settings.json.
         */
        type: 'command' | 'http' | 'prompt';
        /**
         * The command to execute when the hook is triggered. Required for "command" type. With "args", the executable to run.
         */
        command?: string;
        /**
         * Command hooks only. Set false to allow execution in a partially populated isolated worktree. True requires a full checkout before execution. Omit to keep event-based defaults.
         */
        requiresCheckout?: boolean;
        /**
         * Arguments for a "command" hook. When set, "command" is run directly as an executable with these arguments and no shell, and "shell" is ignored.
         */
        args?: string[];
        /**
         * The URL to send the POST request to. Required for "http" type.
         */
        url?: string;
        /**
         * The prompt to send to the model. Required for "prompt" type.
         */
        prompt?: string;
        /**
         * The optional model to use for a "prompt" hook.
         */
        model?: string;
        /**
         * HTTP headers to include in the request. Supports env var interpolation ($VAR, ${VAR}).
         */
        headers?: {
          [k: string]: string | undefined;
        };
        /**
         * List of environment variables allowed for interpolation in headers and URL.
         */
        allowedEnvVars?: string[];
        /**
         * An optional name for the hook.
         */
        name?: string;
        /**
         * An optional description of what the hook does.
         */
        description?: string;
        enabled?: boolean;
        /**
         * Timeout in seconds for the hook execution. Defaults to 60 for command hooks, 600 for http hooks and 30 for prompt hooks. For command hooks, a value of 1000 or more is read as legacy milliseconds.
         */
        timeout?: number;
        /**
         * Environment variables to set when executing the hook command.
         */
        env?: {
          [k: string]: string | undefined;
        };
        /**
         * Whether to execute the hook asynchronously (non-blocking, for "command" type only).
         */
        async?: boolean;
        /**
         * Whether to execute the hook only once per session (for "http" type).
         */
        once?: boolean;
        /**
         * A message to display while the hook is executing.
         */
        statusMessage?: string;
        /**
         * The shell to use for command execution.
         */
        shell?: 'bash' | 'powershell';
        /**
         * For synchronous command and HTTP hooks, "block" converts startup errors, timeouts, exit codes other than 0 or 2, non-2xx HTTP responses and unparseable JSON output into blocking decisions. It is evaluated only on PreToolUse, PostToolUse, PostToolBatch, UserPromptSubmit, UserPromptExpansion, PreCompact, PermissionRequest and the TodoCreated validation phase. On PermissionRequest, it denies the request. Events such as PostToolUseFailure and StopFailure use the default "continue" behavior.
         */
        onFailure?: 'continue' | 'block';
        /**
         * A permission rule such as "Bash(git *)" or "Edit(src/**)", written like a permissions.deny entry. The hook runs only for tool calls the rule matches. Evaluated on PreToolUse, PostToolUse, PostToolUseFailure, PermissionRequest and PermissionDenied; on other events a hook with "if" never runs.
         */
        if?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }[];
    /**
     * Hooks that execute when a subagent (Task tool call) is started.
     *
     * Items: A hook definition with an optional matcher and a list of hook configurations.
     */
    SubagentStart?: {
      /**
       * An optional matcher pattern to filter when this hook definition applies.
       */
      matcher?: string;
      /**
       * Whether the hooks should be executed sequentially instead of in parallel.
       */
      sequential?: boolean;
      /**
       * The list of hook configurations to execute.
       *
       * Items: A hook configuration entry that defines a hook to execute.
       */
      hooks: {
        /**
         * The type of hook. Note: "function" type is only available via SDK registration, not settings.json.
         */
        type: 'command' | 'http' | 'prompt';
        /**
         * The command to execute when the hook is triggered. Required for "command" type. With "args", the executable to run.
         */
        command?: string;
        /**
         * Command hooks only. Set false to allow execution in a partially populated isolated worktree. True requires a full checkout before execution. Omit to keep event-based defaults.
         */
        requiresCheckout?: boolean;
        /**
         * Arguments for a "command" hook. When set, "command" is run directly as an executable with these arguments and no shell, and "shell" is ignored.
         */
        args?: string[];
        /**
         * The URL to send the POST request to. Required for "http" type.
         */
        url?: string;
        /**
         * The prompt to send to the model. Required for "prompt" type.
         */
        prompt?: string;
        /**
         * The optional model to use for a "prompt" hook.
         */
        model?: string;
        /**
         * HTTP headers to include in the request. Supports env var interpolation ($VAR, ${VAR}).
         */
        headers?: {
          [k: string]: string | undefined;
        };
        /**
         * List of environment variables allowed for interpolation in headers and URL.
         */
        allowedEnvVars?: string[];
        /**
         * An optional name for the hook.
         */
        name?: string;
        /**
         * An optional description of what the hook does.
         */
        description?: string;
        enabled?: boolean;
        /**
         * Timeout in seconds for the hook execution. Defaults to 60 for command hooks, 600 for http hooks and 30 for prompt hooks. For command hooks, a value of 1000 or more is read as legacy milliseconds.
         */
        timeout?: number;
        /**
         * Environment variables to set when executing the hook command.
         */
        env?: {
          [k: string]: string | undefined;
        };
        /**
         * Whether to execute the hook asynchronously (non-blocking, for "command" type only).
         */
        async?: boolean;
        /**
         * Whether to execute the hook only once per session (for "http" type).
         */
        once?: boolean;
        /**
         * A message to display while the hook is executing.
         */
        statusMessage?: string;
        /**
         * The shell to use for command execution.
         */
        shell?: 'bash' | 'powershell';
        /**
         * For synchronous command and HTTP hooks, "block" converts startup errors, timeouts, exit codes other than 0 or 2, non-2xx HTTP responses and unparseable JSON output into blocking decisions. It is evaluated only on PreToolUse, PostToolUse, PostToolBatch, UserPromptSubmit, UserPromptExpansion, PreCompact, PermissionRequest and the TodoCreated validation phase. On PermissionRequest, it denies the request. Events such as PostToolUseFailure and StopFailure use the default "continue" behavior.
         */
        onFailure?: 'continue' | 'block';
        /**
         * A permission rule such as "Bash(git *)" or "Edit(src/**)", written like a permissions.deny entry. The hook runs only for tool calls the rule matches. Evaluated on PreToolUse, PostToolUse, PostToolUseFailure, PermissionRequest and PermissionDenied; on other events a hook with "if" never runs.
         */
        if?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }[];
    /**
     * Hooks that execute right before a subagent (Task tool call) concludes its response.
     *
     * Items: A hook definition with an optional matcher and a list of hook configurations.
     */
    SubagentStop?: {
      /**
       * An optional matcher pattern to filter when this hook definition applies.
       */
      matcher?: string;
      /**
       * Whether the hooks should be executed sequentially instead of in parallel.
       */
      sequential?: boolean;
      /**
       * The list of hook configurations to execute.
       *
       * Items: A hook configuration entry that defines a hook to execute.
       */
      hooks: {
        /**
         * The type of hook. Note: "function" type is only available via SDK registration, not settings.json.
         */
        type: 'command' | 'http' | 'prompt';
        /**
         * The command to execute when the hook is triggered. Required for "command" type. With "args", the executable to run.
         */
        command?: string;
        /**
         * Command hooks only. Set false to allow execution in a partially populated isolated worktree. True requires a full checkout before execution. Omit to keep event-based defaults.
         */
        requiresCheckout?: boolean;
        /**
         * Arguments for a "command" hook. When set, "command" is run directly as an executable with these arguments and no shell, and "shell" is ignored.
         */
        args?: string[];
        /**
         * The URL to send the POST request to. Required for "http" type.
         */
        url?: string;
        /**
         * The prompt to send to the model. Required for "prompt" type.
         */
        prompt?: string;
        /**
         * The optional model to use for a "prompt" hook.
         */
        model?: string;
        /**
         * HTTP headers to include in the request. Supports env var interpolation ($VAR, ${VAR}).
         */
        headers?: {
          [k: string]: string | undefined;
        };
        /**
         * List of environment variables allowed for interpolation in headers and URL.
         */
        allowedEnvVars?: string[];
        /**
         * An optional name for the hook.
         */
        name?: string;
        /**
         * An optional description of what the hook does.
         */
        description?: string;
        enabled?: boolean;
        /**
         * Timeout in seconds for the hook execution. Defaults to 60 for command hooks, 600 for http hooks and 30 for prompt hooks. For command hooks, a value of 1000 or more is read as legacy milliseconds.
         */
        timeout?: number;
        /**
         * Environment variables to set when executing the hook command.
         */
        env?: {
          [k: string]: string | undefined;
        };
        /**
         * Whether to execute the hook asynchronously (non-blocking, for "command" type only).
         */
        async?: boolean;
        /**
         * Whether to execute the hook only once per session (for "http" type).
         */
        once?: boolean;
        /**
         * A message to display while the hook is executing.
         */
        statusMessage?: string;
        /**
         * The shell to use for command execution.
         */
        shell?: 'bash' | 'powershell';
        /**
         * For synchronous command and HTTP hooks, "block" converts startup errors, timeouts, exit codes other than 0 or 2, non-2xx HTTP responses and unparseable JSON output into blocking decisions. It is evaluated only on PreToolUse, PostToolUse, PostToolBatch, UserPromptSubmit, UserPromptExpansion, PreCompact, PermissionRequest and the TodoCreated validation phase. On PermissionRequest, it denies the request. Events such as PostToolUseFailure and StopFailure use the default "continue" behavior.
         */
        onFailure?: 'continue' | 'block';
        /**
         * A permission rule such as "Bash(git *)" or "Edit(src/**)", written like a permissions.deny entry. The hook runs only for tool calls the rule matches. Evaluated on PreToolUse, PostToolUse, PostToolUseFailure, PermissionRequest and PermissionDenied; on other events a hook with "if" never runs.
         */
        if?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }[];
    /**
     * Hooks that execute when a permission dialog is displayed.
     *
     * Items: A hook definition with an optional matcher and a list of hook configurations.
     */
    PermissionRequest?: {
      /**
       * An optional matcher pattern to filter when this hook definition applies.
       */
      matcher?: string;
      /**
       * Whether the hooks should be executed sequentially instead of in parallel.
       */
      sequential?: boolean;
      /**
       * The list of hook configurations to execute.
       *
       * Items: A hook configuration entry that defines a hook to execute.
       */
      hooks: {
        /**
         * The type of hook. Note: "function" type is only available via SDK registration, not settings.json.
         */
        type: 'command' | 'http' | 'prompt';
        /**
         * The command to execute when the hook is triggered. Required for "command" type. With "args", the executable to run.
         */
        command?: string;
        /**
         * Command hooks only. Set false to allow execution in a partially populated isolated worktree. True requires a full checkout before execution. Omit to keep event-based defaults.
         */
        requiresCheckout?: boolean;
        /**
         * Arguments for a "command" hook. When set, "command" is run directly as an executable with these arguments and no shell, and "shell" is ignored.
         */
        args?: string[];
        /**
         * The URL to send the POST request to. Required for "http" type.
         */
        url?: string;
        /**
         * The prompt to send to the model. Required for "prompt" type.
         */
        prompt?: string;
        /**
         * The optional model to use for a "prompt" hook.
         */
        model?: string;
        /**
         * HTTP headers to include in the request. Supports env var interpolation ($VAR, ${VAR}).
         */
        headers?: {
          [k: string]: string | undefined;
        };
        /**
         * List of environment variables allowed for interpolation in headers and URL.
         */
        allowedEnvVars?: string[];
        /**
         * An optional name for the hook.
         */
        name?: string;
        /**
         * An optional description of what the hook does.
         */
        description?: string;
        enabled?: boolean;
        /**
         * Timeout in seconds for the hook execution. Defaults to 60 for command hooks, 600 for http hooks and 30 for prompt hooks. For command hooks, a value of 1000 or more is read as legacy milliseconds.
         */
        timeout?: number;
        /**
         * Environment variables to set when executing the hook command.
         */
        env?: {
          [k: string]: string | undefined;
        };
        /**
         * Whether to execute the hook asynchronously (non-blocking, for "command" type only).
         */
        async?: boolean;
        /**
         * Whether to execute the hook only once per session (for "http" type).
         */
        once?: boolean;
        /**
         * A message to display while the hook is executing.
         */
        statusMessage?: string;
        /**
         * The shell to use for command execution.
         */
        shell?: 'bash' | 'powershell';
        /**
         * For synchronous command and HTTP hooks, "block" converts startup errors, timeouts, exit codes other than 0 or 2, non-2xx HTTP responses and unparseable JSON output into blocking decisions. It is evaluated only on PreToolUse, PostToolUse, PostToolBatch, UserPromptSubmit, UserPromptExpansion, PreCompact, PermissionRequest and the TodoCreated validation phase. On PermissionRequest, it denies the request. Events such as PostToolUseFailure and StopFailure use the default "continue" behavior.
         */
        onFailure?: 'continue' | 'block';
        /**
         * A permission rule such as "Bash(git *)" or "Edit(src/**)", written like a permissions.deny entry. The hook runs only for tool calls the rule matches. Evaluated on PreToolUse, PostToolUse, PostToolUseFailure, PermissionRequest and PermissionDenied; on other events a hook with "if" never runs.
         */
        if?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }[];
    /**
     * Hooks that execute after conversation compaction completes.
     *
     * Items: A hook definition with an optional matcher and a list of hook configurations.
     */
    PostCompact?: {
      /**
       * An optional matcher pattern to filter when this hook definition applies.
       */
      matcher?: string;
      /**
       * Whether the hooks should be executed sequentially instead of in parallel.
       */
      sequential?: boolean;
      /**
       * The list of hook configurations to execute.
       *
       * Items: A hook configuration entry that defines a hook to execute.
       */
      hooks: {
        /**
         * The type of hook. Note: "function" type is only available via SDK registration, not settings.json.
         */
        type: 'command' | 'http' | 'prompt';
        /**
         * The command to execute when the hook is triggered. Required for "command" type. With "args", the executable to run.
         */
        command?: string;
        /**
         * Command hooks only. Set false to allow execution in a partially populated isolated worktree. True requires a full checkout before execution. Omit to keep event-based defaults.
         */
        requiresCheckout?: boolean;
        /**
         * Arguments for a "command" hook. When set, "command" is run directly as an executable with these arguments and no shell, and "shell" is ignored.
         */
        args?: string[];
        /**
         * The URL to send the POST request to. Required for "http" type.
         */
        url?: string;
        /**
         * The prompt to send to the model. Required for "prompt" type.
         */
        prompt?: string;
        /**
         * The optional model to use for a "prompt" hook.
         */
        model?: string;
        /**
         * HTTP headers to include in the request. Supports env var interpolation ($VAR, ${VAR}).
         */
        headers?: {
          [k: string]: string | undefined;
        };
        /**
         * List of environment variables allowed for interpolation in headers and URL.
         */
        allowedEnvVars?: string[];
        /**
         * An optional name for the hook.
         */
        name?: string;
        /**
         * An optional description of what the hook does.
         */
        description?: string;
        enabled?: boolean;
        /**
         * Timeout in seconds for the hook execution. Defaults to 60 for command hooks, 600 for http hooks and 30 for prompt hooks. For command hooks, a value of 1000 or more is read as legacy milliseconds.
         */
        timeout?: number;
        /**
         * Environment variables to set when executing the hook command.
         */
        env?: {
          [k: string]: string | undefined;
        };
        /**
         * Whether to execute the hook asynchronously (non-blocking, for "command" type only).
         */
        async?: boolean;
        /**
         * Whether to execute the hook only once per session (for "http" type).
         */
        once?: boolean;
        /**
         * A message to display while the hook is executing.
         */
        statusMessage?: string;
        /**
         * The shell to use for command execution.
         */
        shell?: 'bash' | 'powershell';
        /**
         * For synchronous command and HTTP hooks, "block" converts startup errors, timeouts, exit codes other than 0 or 2, non-2xx HTTP responses and unparseable JSON output into blocking decisions. It is evaluated only on PreToolUse, PostToolUse, PostToolBatch, UserPromptSubmit, UserPromptExpansion, PreCompact, PermissionRequest and the TodoCreated validation phase. On PermissionRequest, it denies the request. Events such as PostToolUseFailure and StopFailure use the default "continue" behavior.
         */
        onFailure?: 'continue' | 'block';
        /**
         * A permission rule such as "Bash(git *)" or "Edit(src/**)", written like a permissions.deny entry. The hook runs only for tool calls the rule matches. Evaluated on PreToolUse, PostToolUse, PostToolUseFailure, PermissionRequest and PermissionDenied; on other events a hook with "if" never runs.
         */
        if?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }[];
    /**
     * Hooks that execute when AUTO-mode classification denies a tool call.
     *
     * Items: A hook definition with an optional matcher and a list of hook configurations.
     */
    PermissionDenied?: {
      /**
       * An optional matcher pattern to filter when this hook definition applies.
       */
      matcher?: string;
      /**
       * Whether the hooks should be executed sequentially instead of in parallel.
       */
      sequential?: boolean;
      /**
       * The list of hook configurations to execute.
       *
       * Items: A hook configuration entry that defines a hook to execute.
       */
      hooks: {
        /**
         * The type of hook. Note: "function" type is only available via SDK registration, not settings.json.
         */
        type: 'command' | 'http' | 'prompt';
        /**
         * The command to execute when the hook is triggered. Required for "command" type. With "args", the executable to run.
         */
        command?: string;
        /**
         * Command hooks only. Set false to allow execution in a partially populated isolated worktree. True requires a full checkout before execution. Omit to keep event-based defaults.
         */
        requiresCheckout?: boolean;
        /**
         * Arguments for a "command" hook. When set, "command" is run directly as an executable with these arguments and no shell, and "shell" is ignored.
         */
        args?: string[];
        /**
         * The URL to send the POST request to. Required for "http" type.
         */
        url?: string;
        /**
         * The prompt to send to the model. Required for "prompt" type.
         */
        prompt?: string;
        /**
         * The optional model to use for a "prompt" hook.
         */
        model?: string;
        /**
         * HTTP headers to include in the request. Supports env var interpolation ($VAR, ${VAR}).
         */
        headers?: {
          [k: string]: string | undefined;
        };
        /**
         * List of environment variables allowed for interpolation in headers and URL.
         */
        allowedEnvVars?: string[];
        /**
         * An optional name for the hook.
         */
        name?: string;
        /**
         * An optional description of what the hook does.
         */
        description?: string;
        enabled?: boolean;
        /**
         * Timeout in seconds for the hook execution. Defaults to 60 for command hooks, 600 for http hooks and 30 for prompt hooks. For command hooks, a value of 1000 or more is read as legacy milliseconds.
         */
        timeout?: number;
        /**
         * Environment variables to set when executing the hook command.
         */
        env?: {
          [k: string]: string | undefined;
        };
        /**
         * Whether to execute the hook asynchronously (non-blocking, for "command" type only).
         */
        async?: boolean;
        /**
         * Whether to execute the hook only once per session (for "http" type).
         */
        once?: boolean;
        /**
         * A message to display while the hook is executing.
         */
        statusMessage?: string;
        /**
         * The shell to use for command execution.
         */
        shell?: 'bash' | 'powershell';
        /**
         * For synchronous command and HTTP hooks, "block" converts startup errors, timeouts, exit codes other than 0 or 2, non-2xx HTTP responses and unparseable JSON output into blocking decisions. It is evaluated only on PreToolUse, PostToolUse, PostToolBatch, UserPromptSubmit, UserPromptExpansion, PreCompact, PermissionRequest and the TodoCreated validation phase. On PermissionRequest, it denies the request. Events such as PostToolUseFailure and StopFailure use the default "continue" behavior.
         */
        onFailure?: 'continue' | 'block';
        /**
         * A permission rule such as "Bash(git *)" or "Edit(src/**)", written like a permissions.deny entry. The hook runs only for tool calls the rule matches. Evaluated on PreToolUse, PostToolUse, PostToolUseFailure, PermissionRequest and PermissionDenied; on other events a hook with "if" never runs.
         */
        if?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }[];
    /**
     * Hooks that execute when a new todo item is created. They can block creation during validation.
     *
     * Items: A hook definition with an optional matcher and a list of hook configurations.
     */
    TodoCreated?: {
      /**
       * An optional matcher pattern to filter when this hook definition applies.
       */
      matcher?: string;
      /**
       * Whether the hooks should be executed sequentially instead of in parallel.
       */
      sequential?: boolean;
      /**
       * The list of hook configurations to execute.
       *
       * Items: A hook configuration entry that defines a hook to execute.
       */
      hooks: {
        /**
         * The type of hook. Note: "function" type is only available via SDK registration, not settings.json.
         */
        type: 'command' | 'http' | 'prompt';
        /**
         * The command to execute when the hook is triggered. Required for "command" type. With "args", the executable to run.
         */
        command?: string;
        /**
         * Command hooks only. Set false to allow execution in a partially populated isolated worktree. True requires a full checkout before execution. Omit to keep event-based defaults.
         */
        requiresCheckout?: boolean;
        /**
         * Arguments for a "command" hook. When set, "command" is run directly as an executable with these arguments and no shell, and "shell" is ignored.
         */
        args?: string[];
        /**
         * The URL to send the POST request to. Required for "http" type.
         */
        url?: string;
        /**
         * The prompt to send to the model. Required for "prompt" type.
         */
        prompt?: string;
        /**
         * The optional model to use for a "prompt" hook.
         */
        model?: string;
        /**
         * HTTP headers to include in the request. Supports env var interpolation ($VAR, ${VAR}).
         */
        headers?: {
          [k: string]: string | undefined;
        };
        /**
         * List of environment variables allowed for interpolation in headers and URL.
         */
        allowedEnvVars?: string[];
        /**
         * An optional name for the hook.
         */
        name?: string;
        /**
         * An optional description of what the hook does.
         */
        description?: string;
        enabled?: boolean;
        /**
         * Timeout in seconds for the hook execution. Defaults to 60 for command hooks, 600 for http hooks and 30 for prompt hooks. For command hooks, a value of 1000 or more is read as legacy milliseconds.
         */
        timeout?: number;
        /**
         * Environment variables to set when executing the hook command.
         */
        env?: {
          [k: string]: string | undefined;
        };
        /**
         * Whether to execute the hook asynchronously (non-blocking, for "command" type only).
         */
        async?: boolean;
        /**
         * Whether to execute the hook only once per session (for "http" type).
         */
        once?: boolean;
        /**
         * A message to display while the hook is executing.
         */
        statusMessage?: string;
        /**
         * The shell to use for command execution.
         */
        shell?: 'bash' | 'powershell';
        /**
         * For synchronous command and HTTP hooks, "block" converts startup errors, timeouts, exit codes other than 0 or 2, non-2xx HTTP responses and unparseable JSON output into blocking decisions. It is evaluated only on PreToolUse, PostToolUse, PostToolBatch, UserPromptSubmit, UserPromptExpansion, PreCompact, PermissionRequest and the TodoCreated validation phase. On PermissionRequest, it denies the request. Events such as PostToolUseFailure and StopFailure use the default "continue" behavior.
         */
        onFailure?: 'continue' | 'block';
        /**
         * A permission rule such as "Bash(git *)" or "Edit(src/**)", written like a permissions.deny entry. The hook runs only for tool calls the rule matches. Evaluated on PreToolUse, PostToolUse, PostToolUseFailure, PermissionRequest and PermissionDenied; on other events a hook with "if" never runs.
         */
        if?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }[];
    /**
     * Hooks that execute when a todo item is marked as completed. They can block completion during validation.
     *
     * Items: A hook definition with an optional matcher and a list of hook configurations.
     */
    TodoCompleted?: {
      /**
       * An optional matcher pattern to filter when this hook definition applies.
       */
      matcher?: string;
      /**
       * Whether the hooks should be executed sequentially instead of in parallel.
       */
      sequential?: boolean;
      /**
       * The list of hook configurations to execute.
       *
       * Items: A hook configuration entry that defines a hook to execute.
       */
      hooks: {
        /**
         * The type of hook. Note: "function" type is only available via SDK registration, not settings.json.
         */
        type: 'command' | 'http' | 'prompt';
        /**
         * The command to execute when the hook is triggered. Required for "command" type. With "args", the executable to run.
         */
        command?: string;
        /**
         * Command hooks only. Set false to allow execution in a partially populated isolated worktree. True requires a full checkout before execution. Omit to keep event-based defaults.
         */
        requiresCheckout?: boolean;
        /**
         * Arguments for a "command" hook. When set, "command" is run directly as an executable with these arguments and no shell, and "shell" is ignored.
         */
        args?: string[];
        /**
         * The URL to send the POST request to. Required for "http" type.
         */
        url?: string;
        /**
         * The prompt to send to the model. Required for "prompt" type.
         */
        prompt?: string;
        /**
         * The optional model to use for a "prompt" hook.
         */
        model?: string;
        /**
         * HTTP headers to include in the request. Supports env var interpolation ($VAR, ${VAR}).
         */
        headers?: {
          [k: string]: string | undefined;
        };
        /**
         * List of environment variables allowed for interpolation in headers and URL.
         */
        allowedEnvVars?: string[];
        /**
         * An optional name for the hook.
         */
        name?: string;
        /**
         * An optional description of what the hook does.
         */
        description?: string;
        enabled?: boolean;
        /**
         * Timeout in seconds for the hook execution. Defaults to 60 for command hooks, 600 for http hooks and 30 for prompt hooks. For command hooks, a value of 1000 or more is read as legacy milliseconds.
         */
        timeout?: number;
        /**
         * Environment variables to set when executing the hook command.
         */
        env?: {
          [k: string]: string | undefined;
        };
        /**
         * Whether to execute the hook asynchronously (non-blocking, for "command" type only).
         */
        async?: boolean;
        /**
         * Whether to execute the hook only once per session (for "http" type).
         */
        once?: boolean;
        /**
         * A message to display while the hook is executing.
         */
        statusMessage?: string;
        /**
         * The shell to use for command execution.
         */
        shell?: 'bash' | 'powershell';
        /**
         * For synchronous command and HTTP hooks, "block" converts startup errors, timeouts, exit codes other than 0 or 2, non-2xx HTTP responses and unparseable JSON output into blocking decisions. It is evaluated only on PreToolUse, PostToolUse, PostToolBatch, UserPromptSubmit, UserPromptExpansion, PreCompact, PermissionRequest and the TodoCreated validation phase. On PermissionRequest, it denies the request. Events such as PostToolUseFailure and StopFailure use the default "continue" behavior.
         */
        onFailure?: 'continue' | 'block';
        /**
         * A permission rule such as "Bash(git *)" or "Edit(src/**)", written like a permissions.deny entry. The hook runs only for tool calls the rule matches. Evaluated on PreToolUse, PostToolUse, PostToolUseFailure, PermissionRequest and PermissionDenied; on other events a hook with "if" never runs.
         */
        if?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }[];
    /**
     * Hooks that execute when an instruction file such as QWEN.md is loaded into context.
     *
     * Items: A hook definition with an optional matcher and a list of hook configurations.
     */
    InstructionsLoaded?: {
      /**
       * An optional matcher pattern to filter when this hook definition applies.
       */
      matcher?: string;
      /**
       * Whether the hooks should be executed sequentially instead of in parallel.
       */
      sequential?: boolean;
      /**
       * The list of hook configurations to execute.
       *
       * Items: A hook configuration entry that defines a hook to execute.
       */
      hooks: {
        /**
         * The type of hook. Note: "function" type is only available via SDK registration, not settings.json.
         */
        type: 'command' | 'http' | 'prompt';
        /**
         * The command to execute when the hook is triggered. Required for "command" type. With "args", the executable to run.
         */
        command?: string;
        /**
         * Command hooks only. Set false to allow execution in a partially populated isolated worktree. True requires a full checkout before execution. Omit to keep event-based defaults.
         */
        requiresCheckout?: boolean;
        /**
         * Arguments for a "command" hook. When set, "command" is run directly as an executable with these arguments and no shell, and "shell" is ignored.
         */
        args?: string[];
        /**
         * The URL to send the POST request to. Required for "http" type.
         */
        url?: string;
        /**
         * The prompt to send to the model. Required for "prompt" type.
         */
        prompt?: string;
        /**
         * The optional model to use for a "prompt" hook.
         */
        model?: string;
        /**
         * HTTP headers to include in the request. Supports env var interpolation ($VAR, ${VAR}).
         */
        headers?: {
          [k: string]: string | undefined;
        };
        /**
         * List of environment variables allowed for interpolation in headers and URL.
         */
        allowedEnvVars?: string[];
        /**
         * An optional name for the hook.
         */
        name?: string;
        /**
         * An optional description of what the hook does.
         */
        description?: string;
        enabled?: boolean;
        /**
         * Timeout in seconds for the hook execution. Defaults to 60 for command hooks, 600 for http hooks and 30 for prompt hooks. For command hooks, a value of 1000 or more is read as legacy milliseconds.
         */
        timeout?: number;
        /**
         * Environment variables to set when executing the hook command.
         */
        env?: {
          [k: string]: string | undefined;
        };
        /**
         * Whether to execute the hook asynchronously (non-blocking, for "command" type only).
         */
        async?: boolean;
        /**
         * Whether to execute the hook only once per session (for "http" type).
         */
        once?: boolean;
        /**
         * A message to display while the hook is executing.
         */
        statusMessage?: string;
        /**
         * The shell to use for command execution.
         */
        shell?: 'bash' | 'powershell';
        /**
         * For synchronous command and HTTP hooks, "block" converts startup errors, timeouts, exit codes other than 0 or 2, non-2xx HTTP responses and unparseable JSON output into blocking decisions. It is evaluated only on PreToolUse, PostToolUse, PostToolBatch, UserPromptSubmit, UserPromptExpansion, PreCompact, PermissionRequest and the TodoCreated validation phase. On PermissionRequest, it denies the request. Events such as PostToolUseFailure and StopFailure use the default "continue" behavior.
         */
        onFailure?: 'continue' | 'block';
        /**
         * A permission rule such as "Bash(git *)" or "Edit(src/**)", written like a permissions.deny entry. The hook runs only for tool calls the rule matches. Evaluated on PreToolUse, PostToolUse, PostToolUseFailure, PermissionRequest and PermissionDenied; on other events a hook with "if" never runs.
         */
        if?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }[];
    /**
     * Hooks that execute when a watched file is added, changed, or deleted in a local session.
     *
     * Items: A hook definition with an optional matcher and a list of hook configurations.
     */
    FileChanged?: {
      /**
       * An optional matcher pattern to filter when this hook definition applies.
       */
      matcher?: string;
      /**
       * Whether the hooks should be executed sequentially instead of in parallel.
       */
      sequential?: boolean;
      /**
       * The list of hook configurations to execute.
       *
       * Items: A hook configuration entry that defines a hook to execute.
       */
      hooks: {
        /**
         * The type of hook. Note: "function" type is only available via SDK registration, not settings.json.
         */
        type: 'command' | 'http' | 'prompt';
        /**
         * The command to execute when the hook is triggered. Required for "command" type. With "args", the executable to run.
         */
        command?: string;
        /**
         * Command hooks only. Set false to allow execution in a partially populated isolated worktree. True requires a full checkout before execution. Omit to keep event-based defaults.
         */
        requiresCheckout?: boolean;
        /**
         * Arguments for a "command" hook. When set, "command" is run directly as an executable with these arguments and no shell, and "shell" is ignored.
         */
        args?: string[];
        /**
         * The URL to send the POST request to. Required for "http" type.
         */
        url?: string;
        /**
         * The prompt to send to the model. Required for "prompt" type.
         */
        prompt?: string;
        /**
         * The optional model to use for a "prompt" hook.
         */
        model?: string;
        /**
         * HTTP headers to include in the request. Supports env var interpolation ($VAR, ${VAR}).
         */
        headers?: {
          [k: string]: string | undefined;
        };
        /**
         * List of environment variables allowed for interpolation in headers and URL.
         */
        allowedEnvVars?: string[];
        /**
         * An optional name for the hook.
         */
        name?: string;
        /**
         * An optional description of what the hook does.
         */
        description?: string;
        enabled?: boolean;
        /**
         * Timeout in seconds for the hook execution. Defaults to 60 for command hooks, 600 for http hooks and 30 for prompt hooks. For command hooks, a value of 1000 or more is read as legacy milliseconds.
         */
        timeout?: number;
        /**
         * Environment variables to set when executing the hook command.
         */
        env?: {
          [k: string]: string | undefined;
        };
        /**
         * Whether to execute the hook asynchronously (non-blocking, for "command" type only).
         */
        async?: boolean;
        /**
         * Whether to execute the hook only once per session (for "http" type).
         */
        once?: boolean;
        /**
         * A message to display while the hook is executing.
         */
        statusMessage?: string;
        /**
         * The shell to use for command execution.
         */
        shell?: 'bash' | 'powershell';
        /**
         * For synchronous command and HTTP hooks, "block" converts startup errors, timeouts, exit codes other than 0 or 2, non-2xx HTTP responses and unparseable JSON output into blocking decisions. It is evaluated only on PreToolUse, PostToolUse, PostToolBatch, UserPromptSubmit, UserPromptExpansion, PreCompact, PermissionRequest and the TodoCreated validation phase. On PermissionRequest, it denies the request. Events such as PostToolUseFailure and StopFailure use the default "continue" behavior.
         */
        onFailure?: 'continue' | 'block';
        /**
         * A permission rule such as "Bash(git *)" or "Edit(src/**)", written like a permissions.deny entry. The hook runs only for tool calls the rule matches. Evaluated on PreToolUse, PostToolUse, PostToolUseFailure, PermissionRequest and PermissionDenied; on other events a hook with "if" never runs.
         */
        if?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }[];
    [k: string]: unknown | undefined;
  };
  /**
   * Settings to enable experimental features.
   */
  experimental?: {
    /**
     * Show interactive views from bundled Generated UI in supported local sessions, such as Web Shell. Enabled by default. Turning it off from Web Shell settings applies to running sessions at once. To turn it back on, recreate any eligible session that did not activate the built-in feature at startup. Changes made outside Web Shell settings may require restarting the owning session.
     *
     * @default true
     */
    generatedUi?: boolean;
    /**
     * Enable experimental Mods from enabled extensions in trusted local terminal, headless and ACP sessions. Restart required.
     *
     * @default false
     */
    mods?: boolean;
    /**
     * Experimental realtime voice conversations through Qwen Live Host on macOS WebShell.
     */
    liveVoice?: {
      /**
       * Enable experimental realtime voice conversations on macOS WebShell.
       *
       * @default false
       */
      enabled?: boolean;
      /**
       * Dedicated DashScope API key for qwen3.5-omni-plus-realtime.
       *
       * @default ""
       */
      apiKey?: string;
      /**
       * Realtime model used for Live Voice: a modelId or provider:modelId. When it names a modelProviders entry with realtimeOnly: true, that entry supplies the endpoint (derived from baseUrl) and the key (envKey); otherwise endpoint and apiKey below are used.
       *
       * @default "qwen3.5-omni-plus-realtime"
       */
      model?: string;
      /**
       * Base URL of the DashScope Realtime service, such as https://dashscope.aliyuncs.com/compatible-mode/v1; a Realtime WebSocket URL is also accepted.
       *
       * @default "wss://dashscope.aliyuncs.com/api-ws/v1/realtime"
       */
      endpoint?: string;
      /**
       * Voice used for Realtime model audio output.
       *
       * @default "Tina"
       */
      voice?: string;
      /**
       * Electron accelerator registered globally by Qwen Live Host.
       *
       * @default "Command+E"
       */
      shortcut?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * Enable the daemon Web Shell Session Workflow DAG and present Plan mode as Plan & Review. Disabled by default; Workflow markers, approval gates, and visualization stay off until enabled. Todo updates preserve omitted active dependencies in every mode.
     *
     * @default false
     */
    sessionWorkflow?: boolean;
    /**
     * Enable in-session cron/loop tools. When enabled, the model can create recurring prompts using cron_create, cron_list, and cron_delete tools. Can be disabled via QWEN_CODE_DISABLE_CRON=1 environment variable.
     *
     * @default true
     */
    cron?: boolean;
    /**
     * Enable cross-process write fencing for persisted ACP and daemon sessions. The effective value is frozen when the ACP or daemon process starts. Every concurrent ACP or daemon writer must enable the setting; interactive and headless writers remain outside the protocol.
     *
     * @default false
     */
    sessionWriterLease?: boolean;
    /**
     * Days a recurring cron/loop job lives before auto-expiring (it fires one final time, then is deleted). Set to 0 to disable expiry so jobs run until deleted — useful for long-running daemon deployments. Can be overridden via the QWEN_CODE_CRON_MAX_AGE_DAYS environment variable.
     *
     * @default 7
     */
    cronRecurringMaxAgeDays?: number;
    /**
     * Enable agent team collaboration tools (experimental). When enabled, the model can create agent teams and coordinate work using team_create, team_delete, send_message, task_create, task_update, and task_list tools. Can also be enabled via QWEN_CODE_ENABLE_AGENT_TEAM=1 environment variable.
     *
     * @default false
     */
    agentTeam?: boolean;
    /**
     * Start eligible local read-only tools (read_file, grep_search, glob, list_directory) on the event-bus kernel as soon as OpenAI Responses marks each call complete (response.output_item.done), instead of waiting for the full model stream to end. Stays off when tool lifecycle hooks, Mod tool hooks, managed remote execution, or finite headless tool budgets are active. Can be overridden via QWEN_CODE_ENABLE_STREAMING_TOOL_DISPATCH=1 or =0. A project `.env` or `settings.env` cannot set it.
     *
     * @default false
     */
    streamingToolDispatch?: boolean;
    /**
     * Enable persistent session-scoped stage tracking (task_create/task_update/task_list) for long-running Goals and surface stage progress, summaries, deliverables, and continuation controls in the Web Shell Workflow panel. Disabled by default; coexists with experimental.sessionWorkflow. Applies to new Web Shell sessions immediately; running sessions and the CLI need a restart.
     *
     * @default false
     */
    goalStages?: boolean;
    /**
     * Enable daemon-managed Swarm multi-session orchestration (/swarm) and the Swarm panel in Web Shell. Disabled by default; takes effect immediately without restarting.
     *
     * @default false
     */
    swarm?: boolean;
    /**
     * Opt-in periodic KV-cache prefix warming for parked Swarm coordinators while workers are active and coordinator context exceeds the configured token threshold. Disabled by default; takes effect on new Swarm activations.
     */
    swarmKvCacheWarming?: {
      /**
       * Enable periodic KV-cache warming probes for parked Swarm coordinators while workers remain active.
       *
       * @default false
       */
      enabled?: boolean;
      /**
       * Interval in milliseconds between KV-cache warming probes for a parked coordinator (default 240000 ms).
       *
       * @default 240000
       */
      intervalMs?: number;
      /**
       * Minimum parked coordinator context tokens required before KV-cache warming runs (default 32000 tokens).
       *
       * @default 32000
       */
      minContextTokens?: number;
      [k: string]: unknown | undefined;
    };
    /**
     * Opt-in post-Swarm asynchronous Dream consolidation that distills verified Swarm findings into Git team memory (.qwen/team-memory/) inside an isolated Git worktree and merges back with --ff-only. Requires experimental.swarm and memory.enableTeamMemory. Disabled by default.
     */
    swarmDreamConsolidation?: {
      /**
       * Automatically run asynchronous post-Swarm Dream consolidation into team memory when a Swarm stops.
       *
       * @default false
       */
      enabled?: boolean;
      /**
       * Maximum number of distilled memory entries written per Swarm consolidation run. An integer from 1 through 50; an invalid bound disables consolidation.
       *
       * @default 20
       */
      maxEntries?: number;
      [k: string]: unknown | undefined;
    };
    /**
     * Let the model subscribe to events from MCP servers (SEP-3415) in the interactive terminal UI and in ACP sessions (daemon, Web Shell, IDE). Each subscription needs your approval, and arriving events start a turn. Needs a server connected with the 2026-07-28 protocol ("versionNegotiation": "auto").
     *
     * @default false
     */
    mcpEvents?: boolean;
    /**
     * Remember model health across requests within a session (experimental). When a fallback model exhausts its retries on a capacity error (429/503/529), the model fallback chain skips it for the rest of the turn instead of re-trying it on every request, and re-probes it once on the next turn; an explicit retry also re-probes skipped models. The primary model is still attempted on every request. Permanent quota exhaustion still fails fast and is not treated as a transient capacity skip. When disabled, the fallback chain behaves exactly as before.
     *
     * @default false
     */
    modelAvailabilityTracking?: boolean;
    /**
     * Enable persistent workspace Agents that you can @-mention in a chat session (experimental). Each mentioned Agent answers in the same session from its own native session. Independent of Agent Team: neither flag implies the other. Enabling permits collaboration; opening an Agent to outside callers, trusting a connection and registering a host each still require their own explicit configuration. Can also be enabled via QWEN_CODE_ENABLE_AGENT_COLLABORATION=1.
     *
     * @default false
     */
    agentCollaboration?: boolean;
    /**
     * Maximum number of agent-to-agent hops when Agents @-mention each other in a chat session (experimental). A message from you resets the count. 0 means unlimited; every hop is a separate paid Agent run, and "Stop all agents" is always available.
     *
     * @default 0
     */
    agentChainLimit?: number;
    /**
     * Tokens Agents may spend in one chat session between two of your messages before they stop waking each other (experimental). Agents still answer what they were asked; your next message resets the budget. 0 means unlimited.
     *
     * @default 1000000
     */
    agentTokenBudget?: number;
    /**
     * Enable artifact tools. Enabled by default. In interactive, non-SDK sessions, the model can publish a self-contained HTML page as an interactive Artifact and open it in the browser. Non-SDK daemon sessions can use the metadata-only record_artifact tool. Set this to false or use QWEN_CODE_DISABLE_ARTIFACT=1 to disable both.
     *
     * @default true
     */
    artifact?: boolean;
    /**
     * Generate a short LLM-based label after each tool batch completes. For a completed tool group the label replaces the generic `Tool × N` header; when the group is force-expanded it appears as a dim `● <label>` line below the tool group. Requires a fast model to be configured; runs in parallel with the next API call so latency is hidden. Currently affects interactive CLI rendering only — SDK / non-interactive emission of the `tool_use_summary` message is not yet wired (the message factory is exported for a follow-up PR). Can be overridden with QWEN_CODE_EMIT_TOOL_USE_SUMMARIES=0 or =1.
     *
     * @default true
     */
    emitToolUseSummaries?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration for artifact publishing. Selects the publish backend and, for the host backend, the upload command and shareable URL template.
   */
  artifact?: {
    /**
     * Open published artifacts in the browser automatically. Set to false to publish without launching a browser. QWEN_ARTIFACT_NO_AUTO_OPEN=1 overrides this setting.
     *
     * @default true
     */
    autoOpen?: boolean;
    /**
     * Where artifacts are published: 'local' (a file:// page on disk, the default), 'host' (upload via artifact.host.uploadCommand and return a shareable link), or 'oss' (native Aliyun OSS upload). Options: local, host, oss
     *
     * @default "local"
     */
    publisher?: 'local' | 'host' | 'oss';
    /**
     * Host-backend config, used when artifact.publisher is "host".
     */
    host?: {
      /**
       * Command that uploads the artifact, run with execFile (no shell). {file} = local HTML path, {key} = remote object key. e.g. "aws s3 cp {file} s3://bucket/{key} --content-type text/html".
       *
       * @default ""
       */
      uploadCommand?: string;
      /**
       * Shareable URL template; {key} is substituted. e.g. "https://bucket.example.com/{key}".
       *
       * @default ""
       */
      urlTemplate?: string;
      /**
       * Remote key prefix; the object key is "{prefix}/{id}/index.html".
       *
       * @default "artifacts"
       */
      keyPrefix?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * Native Aliyun OSS backend, used when artifact.publisher is "oss". Credentials are read from OSS_ACCESS_KEY_ID / OSS_ACCESS_KEY_SECRET (or ALIBABA_CLOUD_*), never from settings.
     */
    oss?: {
      /**
       * OSS bucket name.
       *
       * @default ""
       */
      bucket?: string;
      /**
       * OSS endpoint host, e.g. "oss-cn-hangzhou.aliyuncs.com".
       *
       * @default ""
       */
      endpoint?: string;
      /**
       * Remote key prefix; the object key is "{prefix}/{id}/index.html".
       *
       * @default "artifacts"
       */
      keyPrefix?: string;
      /**
       * Object ACL applied on upload. "public-read" (default) makes the link shareable.
       *
       * @default "public-read"
       */
      acl?: string;
      /**
       * Optional CDN / custom-domain base for the returned URL. Upload still goes through endpoint. e.g. "https://cdn.example.com".
       *
       * @default ""
       */
      publicBaseUrl?: string;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration for general-purpose git worktrees created by the CLI (the `enter_worktree` tool, the `agent isolation: "worktree"` parameter, and the startup `--worktree` flag) and for Web Shell session worktrees. Does NOT affect Agent Arena worktrees — see `agents.arena.worktreeBaseDir` for those.
   */
  worktree?: {
    /**
     * When true (the default), a new Web Shell session in a trusted Git workspace starts in an isolated worktree: the composer defaults to Worktree mode and the worktree is created when the first message is sent. Set to false to default to the current branch instead. Only affects the Web Shell composer default; explicit mode selection and the daemon API are unchanged.
     *
     * @default true
     */
    defaultForNewSessions?: boolean;
    /**
     * Repository-relative directory where general-purpose CLI worktrees and Web Shell session worktrees are created (default: `.qwen/worktrees`). Must stay inside the repository: absolute paths, `..` traversal, `.git`, and `.qwen` directly are rejected. Does NOT affect Agent Arena worktrees (`agents.arena.worktreeBaseDir`).
     *
     * @default ".qwen/worktrees"
     */
    root?: string;
    /**
     * Directories under the main repository to symlink into every general-purpose worktree on creation. Useful for sharing large opt-in dirs like `node_modules` so the model can run tests / builds inside the worktree without a fresh install. Paths must be relative to the repo root; absolute paths, anything containing `..`, any path inside `.git` or `.qwen`, and any path overlapping the configured `worktree.root` are rejected. Missing source dirs and existing destination paths are silently skipped (no overwrite, no failure).
     */
    symlinkDirectories?: string[];
    /**
     * Keep this many recent eligible session worktrees per uniquely owned management root. Live and pinned chats are preserved and do not consume that quota. Set to 0 to disable automatic sweeping without disabling explicit snapshot restore. Roots with ambiguous ownership or unreadable settings are preserved. Does not apply to tool/agent worktrees or delete orphan snapshots.
     *
     * @default 15
     */
    maxRetained?: number;
    /**
     * When true and `worktree.maxRetained` is 0, retention sweeps still evict eligible archived session worktrees. Pinned, cron-bound, and sessions owning an open non-review PR stay protected. Active session worktrees remain untouched while `worktree.maxRetained` is 0. Has no effect when `worktree.maxRetained` is greater than 0, where archived worktrees are already reclaimed.
     *
     * @default false
     */
    cleanArchived?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Operator defaults for /autofix-pr watch loops, read from user-level settings.json only (never a PR repository checkout): default round instructions, first-round proactive self-audit, configurable push budget, context-compression threshold, and trusted bot report markers.
   */
  autofixPr?: {
    /**
     * Default round instructions applied when scheduling an /autofix-pr watch without explicit instructions.
     *
     * @default ""
     */
    defaultInstructions?: string;
    /**
     * When true, a fresh first round with no external CI failures or review comments emits proactiveAuditDue.
     *
     * @default false
     */
    auditOnStart?: boolean;
    /**
     * Maximum fix pushes an /autofix-pr watch may make (default 20, bounded 1..100).
     *
     * @default 20
     */
    maxPushes?: number;
    /**
     * Automatically compress session context before starting a new PR autofix round when the session is idle and context usage reaches autofixPr.autoCompressContextRatio (hot-reloaded without restarting the daemon).
     *
     * @default false
     */
    autoCompressBeforeRound?: boolean;
    /**
     * Context usage ratio threshold at which round-begin recommends running /compress (default 0.65, bounded 0.2..0.95).
     *
     * @default 0.65
     */
    autoCompressContextRatio?: number;
    /**
     * Additional trusted HTML comment markers for bot issue_comment reports (each 4..200 chars, up to 32 markers).
     */
    trustedBotReportMarkers?: string[];
    [k: string]: unknown | undefined;
  };
  /**
   * Omni multimodal experiment (omni-experiment branch): upload-based media delivery via the DashScope temporary upload channel. Requires ffmpeg/ffprobe on PATH when enabled.
   */
  omni?: {
    /**
     * Enable the omni media pipeline. Media files (video, image, audio) referenced with @ — and media served from @https:// URLs — are recognized (ffprobe), stored content-addressed under .qwen/omni/objects/, uploaded through the DashScope temporary upload channel, and delivered as oss:// URLs instead of inline base64. Only active for DashScope-compatible endpoints. Can also be enabled via QWEN_CODE_ENABLE_OMNI=1.
     *
     * @default false
     */
    enabled?: boolean;
    /**
     * Media policy processing: fixed-policy orchestration, transport guard, per-root derivation limits, and policy tool overrides.
     */
    processing?: {
      /**
       * Per-invocation derivation budgets. Exceeding a budget stops further derivation for that root resource (already committed artifacts stand).
       */
      limits?: {
        /**
         * Number of media resources processed by policies in parallel within one request.
         *
         * @default 1
         */
        maxConcurrentResources?: number;
        /**
         * Tokens reserved for model output when computing session.availableContextTokens for when-conditions.
         *
         * @default 8192
         */
        reservedOutputTokens?: number;
        /**
         * Maximum derivation chain length from a root resource.
         *
         * @default 8
         */
        maxLineageDepth?: number;
        /**
         * Maximum policy invocations attributable to one root resource within a single orchestrator run.
         *
         * @default 64
         */
        maxPolicyRunsPerRoot?: number;
        /**
         * Maximum derived artifacts attributable to one root resource within a single orchestrator run.
         *
         * @default 256
         */
        maxArtifactsPerRoot?: number;
        /**
         * Byte budget for derived artifacts per root resource within a single orchestrator run. Defaults to 1 GiB.
         *
         * @default 1073741824
         */
        maxDerivedBytesPerRoot?: number;
        /**
         * Maximum transport-guard policy passes per resource before the media is removed with an explicit omission note.
         *
         * @default 3
         */
        maxTransportPasses?: number;
        [k: string]: unknown | undefined;
      };
      /**
       * User fixed policies keyed by policy id. There are no built-in default policies: nothing runs unless configured here. Across settings scopes entries merge by id (whole-entry replacement); a null entry tombstones a policy from a lower-priority scope. Validated and normalized at startup.
       */
      fixedPolicies?: {
        [k: string]: unknown | undefined;
      };
      /**
       * Delivery-boundary enforcement: hard limits plus mandatory guard policies applied when the final delivery set still exceeds limits. Cannot be disabled.
       */
      transportGuard?: {
        /**
         * Per-file byte ceiling for omni media uploads. Defaults to 1 GiB, the DashScope temporary-upload per-file cap (values above it are a startup configuration error). Media still above the limit after guard policies fail closed with an explanatory error.
         *
         * @default 1073741824
         */
        maxUploadFileBytes?: number;
        /**
         * Estimated-token ceiling for a single omni media input, checked at the delivery boundary using the versioned raw-resource estimator. 0 disables the token guard — the estimation formula is pending confirmation with the model provider; set a positive threshold to enforce fail-closed rejection.
         *
         * @default 0
         */
        maxEstimatedTokens?: number;
        /**
         * Duration ceiling in seconds for a single omni media input, checked at the delivery boundary. 0 disables it. Byte and token limits cannot express a provider duration cap: a long film downscaled under the byte ceiling still gets rejected by the API, after paying for the transcode. Set this and the guard omits it honestly instead.
         *
         * @default 0
         */
        maxDurationSeconds?: number;
        /**
         * Guard policies keyed by policy id, run only when the final delivery set exceeds transport limits. Merged with system defaults by id. The merged set must cover image, video, and audio and must not be empty; every policy output must use source: omit.
         */
        policies?: {
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      };
      /**
       * Per-tool overrides keyed by policy tool name: settings (default arguments), runtime (timeoutMs), and modelAccess (enabled, defaultArguments, lockedArguments, parameterSchema, output).
       */
      policyTools?: {
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    /**
     * Model-delivery settings for omni media.
     */
    delivery?: {
      /**
       * Upload-channel delivery settings.
       */
      upload?: {
        /**
         * DashScope-compatible endpoint used only for temporary media uploads. Set together with apiKeyEnv and model to separate uploads from inference.
         *
         * @default ""
         */
        baseUrl?: string;
        /**
         * Name of the environment variable containing the DashScope upload API key. The key itself is not stored in settings.
         *
         * @default ""
         */
        apiKeyEnv?: string;
        /**
         * DashScope model identifier sent to the temporary-upload policy endpoint.
         *
         * @default ""
         */
        model?: string;
        /**
         * Validity horizon for cached oss:// upload URLs. DashScope temporary uploads live 48h; the default keeps a 1h margin. 0 disables the upload cache (every delivery re-uploads).
         *
         * @default 47
         */
        urlTtlHours?: number;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    /**
     * Media input ingestion settings for omni delivery.
     */
    ingestion?: {
      /**
       * Remote-media localization settings.
       */
      localization?: {
        /**
         * URL media download settings.
         */
        url?: {
          /**
           * Byte ceiling for downloading URL media inputs. 0 or unset follows omni.processing.transportGuard.maxUploadFileBytes (downloading more than the upload channel can deliver is pointless).
           *
           * @default 0
           */
          maxFileBytes?: number;
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    /**
     * Managed storage settings under .qwen/omni/.
     */
    storage?: {
      /**
       * Days an object in .qwen/omni/objects/ that no memory record references survives before garbage collection may remove it. Referenced objects are never removed. Must be at least 1; non-positive values fall back to the default.
       *
       * @default 14
       */
      retentionDays?: number;
      /**
       * Soft byte budget for .qwen/omni/objects/. Over budget, garbage collection removes the oldest unreferenced objects regardless of age; if only referenced objects remain it warns and suspends new policy derivations instead of deleting them. Defaults to 20 GiB.
       *
       * @default 21474836480
       */
      maxTotalBytes?: number;
      /**
       * Retention for failed policy invocations moved to .qwen/omni/quarantine/ for diagnosis. Quarantined content is never recalled into recognition or delivery.
       */
      quarantine?: {
        /**
         * Days a quarantined invocation directory is kept before startup recovery removes it. Must be at least 1; non-positive values fall back to the default.
         *
         * @default 7
         */
        retentionDays?: number;
        /**
         * Total byte budget for the quarantine directory. Startup recovery removes oldest entries first until within budget. Defaults to 5 GiB. Must be at least 1; non-positive values fall back to the default.
         *
         * @default 5368709120
         */
        maxBytes?: number;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    /**
     * Persistent multimodal media memory (collection of recognized files and policy execution results, plus cross-session recall). Invalid values abort startup.
     */
    memory?: {
      /**
       * Collection-side budgets.
       */
      collection?: {
        /**
         * Upper bound for inline text persisted on a memory entry (transcripts, OCR). Longer text is truncated on the entry; the stored artifact keeps the full content.
         *
         * @default 65536
         */
        maxInlineTextBytes?: number;
        [k: string]: unknown | undefined;
      };
      /**
       * Recall-side exposure and budgets.
       */
      recall?: {
        /**
         * Mutually exclusive recall exposure: "active" registers the recall tool for the model; "sideQuery" runs a passive selector before the main request instead.
         *
         * @default "active"
         */
        mode?: 'active' | 'sideQuery';
        /**
         * Maximum entries one recall may return.
         *
         * @default 12
         */
        maxEntries?: number;
        /**
         * Total character budget across all text in one recall result.
         *
         * @default 24000
         */
        maxTextChars?: number;
        /**
         * Entry kinds recall may surface. Replaces wholesale when set (never element-merged).
         */
        kinds?: [
          'metadata' | 'derived_media' | 'policy_result' | 'execution',
          ...('metadata' | 'derived_media' | 'policy_result' | 'execution')[]
        ];
        /**
         * Whether recall may surface entries for non-current file versions by default.
         *
         * @default false
         */
        includeHistoricalVersions?: boolean;
        /**
         * Budgets for the active recall tool.
         */
        active?: {
          /**
           * Maximum distinct files one recall tool call may query.
           *
           * @default 8
           */
          maxFilesPerCall?: number;
          [k: string]: unknown | undefined;
        };
        /**
         * Budgets for the passive side-query selector.
         */
        sideQuery?: {
          /**
           * Model for the passive selector; unset uses the side-query default (the configured fast model, falling back to the session model).
           *
           * @default null
           */
          model?: string | null;
          /**
           * Side-query timeout; on timeout the turn proceeds with an empty recall.
           *
           * @default 30000
           */
          timeoutMs?: number;
          /**
           * Maximum candidate entries shown to the selector.
           *
           * @default 100
           */
          maxCandidateEntries?: number;
          /**
           * Maximum entries the selector may pick. Must not exceed recall.maxEntries.
           *
           * @default 12
           */
          maxSelectedEntries?: number;
          /**
           * Attempts allowed for the selector call itself (unparseable or schema-invalid output is retried up to this many times). A selection that parses but names entries outside the manifest is refused without a retry; the turn then proceeds with an empty recall.
           *
           * @default 1
           */
          maxAttempts?: number;
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * Settings schema version for migration tracking.
   *
   * @default 4
   */
  $version?: number;
  [k: string]: unknown | undefined;
}
