/* eslint-disable */

export type ComplianceFormat = 'Json' | 'Yaml';
export type NotifyMethod = 'Desktop' | 'Stdout' | 'Webhook';
/**
 * Daemon drift reconciliation policy. PascalCase values match K8s enum conventions.
 */
export type DriftPolicy =
  /**
   * Apply drift corrections automatically (current behavior, now opt-in).
   */
  | 'Auto'
  /**
   * Notify and record drift, but do not apply. User must run `cfgd apply`.
   */
  | 'NotifyOnly'
  /**
   * Future: notify with actionable prompt.
   */
  | 'Prompt';
export type ReconcilePatchKind = 'Module' | 'Profile';
export type PolicyAction = 'Notify' | 'Accept' | 'Reject' | 'Ignore';
/**
 * File deployment strategy.
 */
export type FileStrategy =
  /**
   * Create a symbolic link from target to source (default).
   */
  | 'Symlink'
  /**
   * Copy source content to target.
   */
  | 'Copy'
  /**
   * Render a Tera template and write the output (auto-selected for .tera files).
   */
  | 'Template'
  /**
   * Create a hard link from target to source.
   */
  | 'Hardlink';
/**
 * SSH `StrictHostKeyChecking` policy for git operations over SSH.
 */
export type SshHostKeyPolicy =
  /**
   * Accept first-seen keys, reject changed keys (safe default for automation).
   */
  | 'AcceptNew'
  /**
   * Require keys to already exist in known_hosts (high-security environments).
   */
  | 'Yes'
  /**
   * Accept any key without verification (insecure, not recommended).
   */
  | 'No';
export type OriginType = 'Git' | 'Server';
/**
 * Update policy governing how cfgd self-update checks behave.
 *
 * `Auto` applies updates without prompting, `Prompt` asks before applying,
 * `Notify` only reports that an update is available, and `Manual` disables
 * automatic checks entirely (the user runs `cfgd upgrade` themselves).
 */
export type UpdatePolicy =
  /**
   * Apply updates automatically without prompting.
   */
  | 'Auto'
  /**
   * Ask before applying an available update.
   */
  | 'Prompt'
  /**
   * Report that an update is available, but take no action.
   */
  | 'Notify'
  /**
   * Disable automatic update checks; the user upgrades manually.
   */
  | 'Manual';
/**
 * Per-skill update policy. Mirrors [`UpdatePolicy`] but adds `Inherit`, which
 * defers to the binary-level [`UpdateConfig::policy`].
 */
export type SkillUpdatePolicy =
  /**
   * Defer to the binary-level update policy ([`UpdateConfig::policy`]).
   */
  | 'Inherit'
  /**
   * Apply skill updates automatically without prompting.
   */
  | 'Auto'
  /**
   * Ask before applying an available skill update.
   */
  | 'Prompt'
  /**
   * Report that a skill update is available, but take no action.
   */
  | 'Notify'
  /**
   * Disable automatic skill update checks; the user updates manually.
   */
  | 'Manual';

/**
 * Root configuration file for cfgd (cfgd.yaml)
 */
export interface CfgdConfig {
  apiVersion: string;
  kind: string;
  metadata: ConfigMetadata;
  spec: ConfigSpec;
}
export interface ConfigMetadata {
  name: string;
}
export interface ConfigSpec {
  /**
   * AI assistant configuration: provider, model, and API key env var.
   *
   * @default null
   */
  ai?: AiConfig | null;
  /**
   * CLI aliases: map of alias name → command string.
   * Built-in defaults (add, remove) can be overridden or extended.
   *
   * @default {}
   */
  aliases?: {
    [k: string]: string | undefined;
  };
  /**
   * Compliance snapshot configuration.
   *
   * @default null
   */
  compliance?: ComplianceConfig | null;
  /**
   * @default null
   */
  daemon?: DaemonConfig | null;
  /**
   * Global default file deployment strategy. Per-file overrides take precedence.
   *
   * @default "Symlink"
   */
  fileStrategy?: FileStrategy;
  /**
   * Module configuration: registries and security.
   *
   * @default null
   */
  modules?: ModulesConfig | null;
  /**
   * @default []
   */
  origin?: OriginSpec[];
  /**
   * @default null
   */
  profile?: string | null;
  /**
   * @default null
   */
  secrets?: SecretsConfig | null;
  /**
   * Security settings for source signature verification.
   *
   * @default null
   */
  security?: SecurityConfig | null;
  /**
   * @default []
   */
  sources?: SourceSpec[];
  /**
   * @default null
   */
  theme?: ThemeConfig | null;
  /**
   * Update policy for the cfgd binary and authored skills.
   *
   * @default null
   */
  update?: UpdateConfig | null;
}
export interface AiConfig {
  /**
   * @default "ANTHROPIC_API_KEY"
   */
  apiKeyEnv?: string;
  /**
   * @default "claude-sonnet-4-6"
   */
  model?: string;
  /**
   * @default "claude"
   */
  provider?: string;
}
export interface ComplianceConfig {
  /**
   * @default false
   */
  enabled?: boolean;
  /**
   * @default {"format":"Json","path":"~/.local/state/cfgd/compliance/"}
   */
  export?: ComplianceExport;
  /**
   * @default "1h"
   */
  interval?: string;
  /**
   * @default "30d"
   */
  retention?: string;
  scope?: ComplianceScope;
}
export interface ComplianceExport {
  /**
   * @default "Json"
   */
  format?: ComplianceFormat;
  /**
   * @default "~/.local/state/cfgd/compliance/"
   */
  path?: string;
}
export interface ComplianceScope {
  /**
   * @default true
   */
  files?: boolean;
  /**
   * @default true
   */
  packages?: boolean;
  /**
   * @default true
   */
  secrets?: boolean;
  /**
   * @default true
   */
  system?: boolean;
  /**
   * @default []
   */
  watchPackageManagers?: string[];
  /**
   * @default []
   */
  watchPaths?: string[];
}
export interface DaemonConfig {
  /**
   * @default false
   */
  enabled?: boolean;
  /**
   * @default null
   */
  notify?: NotifyConfig | null;
  /**
   * @default null
   */
  reconcile?: ReconcileConfig | null;
  /**
   * @default null
   */
  sync?: SyncConfig | null;
  /**
   * Mirror daemon log output into the Windows Event Log under the `cfgd`
   * source, in addition to the default file appender at
   * `%LOCALAPPDATA%\cfgd\daemon.log`. No effect on Unix. Read by
   * `cfgd daemon install` to bake `--enable-event-log` into the service
   * binPath; changes require reinstalling the service to take effect.
   *
   * @default false
   */
  windowsEventLog?: boolean;
}
export interface NotifyConfig {
  /**
   * @default false
   */
  drift?: boolean;
  /**
   * @default "Desktop"
   */
  method?: NotifyMethod;
  webhookUrl?: string | null;
}
export interface ReconcileConfig {
  /**
   * @default false
   */
  autoApply?: boolean;
  /**
   * Policy for daemon auto-reconciliation of detected drift.
   * `Auto` = silently apply (must opt-in), `NotifyOnly` = notify but don't
   * apply (safe default), `Prompt` = future interactive approval.
   *
   * @default "NotifyOnly"
   */
  driftPolicy?: DriftPolicy;
  /**
   * @default "5m"
   */
  interval?: string;
  /**
   * @default false
   */
  onChange?: boolean;
  /**
   * Per-module or per-profile reconcile overrides (kustomize-style patches).
   * Each patch targets a specific Module or Profile by name and overrides
   * individual reconcile fields. Precedence: Module patch > Profile patch > global.
   *
   * @default []
   */
  patches?: ReconcilePatch[];
  /**
   * @default null
   */
  policy?: AutoApplyPolicyConfig | null;
}
/**
 * A kustomize-style reconcile patch targeting a specific module or profile.
 * When `name` is omitted, the patch applies to all entities of the given kind.
 */
export interface ReconcilePatch {
  autoApply?: boolean | null;
  driftPolicy?: DriftPolicy | null;
  interval?: string | null;
  kind: ReconcilePatchKind;
  name?: string | null;
}
export interface AutoApplyPolicyConfig {
  /**
   * @default "Notify"
   */
  lockedConflict?: PolicyAction;
  /**
   * @default "Ignore"
   */
  newOptional?: PolicyAction;
  /**
   * @default "Notify"
   */
  newRecommended?: PolicyAction;
}
export interface SyncConfig {
  /**
   * @default false
   */
  autoPull?: boolean;
  /**
   * @default false
   */
  autoPush?: boolean;
  /**
   * @default "1h"
   */
  interval?: string;
}
export interface ModulesConfig {
  /**
   * Module registries — git repos containing modules in a prescribed directory structure.
   *
   * @default []
   */
  registries?: ModuleRegistryEntry[];
  /**
   * Module security settings.
   *
   * @default null
   */
  security?: ModuleSecurityConfig | null;
}
/**
 * A module registry — a git repo containing modules in `modules/<name>/module.yaml` structure.
 */
export interface ModuleRegistryEntry {
  /**
   * Short name / alias for this source (defaults to GitHub org name).
   */
  name: string;
  /**
   * Git URL of the source repository.
   */
  url: string;
}
export interface ModuleSecurityConfig {
  /**
   * Require GPG/SSH signatures on all remote module tags.
   * When true, unsigned modules are rejected unless `--allow-unsigned` is passed.
   *
   * @default false
   */
  requireSignatures?: boolean;
}
export interface OriginSpec {
  auth?: string | null;
  /**
   * @default "master"
   */
  branch?: string;
  /**
   * SSH `StrictHostKeyChecking` policy for git operations.
   * `AcceptNew` (default): accept first-seen keys, reject changed keys.
   * `Yes`: require keys to already exist in known_hosts (high-security).
   * `No`: accept any key (insecure, not recommended).
   *
   * @default "AcceptNew"
   */
  sshStrictHostKeyChecking?: SshHostKeyPolicy;
  type: OriginType;
  url: string;
}
export interface SecretsConfig {
  /**
   * @default "sops"
   */
  backend?: string;
  /**
   * @default []
   */
  integrations?: SecretIntegration[];
  sops?: SopsConfig | null;
}
export interface SecretIntegration {
  name: string;
  [k: string]: unknown | undefined;
}
export interface SopsConfig {
  ageKey?: string | null;
}
export interface SecurityConfig {
  /**
   * Allow unsigned source content even when the source requires signed commits.
   * Intended for development/testing environments.
   *
   * @default false
   */
  allowUnsigned?: boolean;
}
export interface SourceSpec {
  name: string;
  origin: OriginSpec;
  subscription?: SubscriptionSpec;
  /**
   * @default {"autoApply":false,"interval":"1h","required":false}
   */
  sync?: SourceSyncSpec;
}
export interface SubscriptionSpec {
  /**
   * @default false
   */
  acceptRecommended?: boolean;
  /**
   * Subscriber opt-in to run lifecycle scripts (profile-layer and
   * source-delivered module bodies) from this source even when the source's
   * `constraints.no_scripts` would otherwise reject them. Default `false`:
   * the source's own `no_scripts` constraint governs.
   *
   * @default false
   */
  allowScripts?: boolean;
  /**
   * @default []
   */
  optIn?: string[];
  /**
   * @default null
   */
  overrides?: unknown;
  /**
   * @default 500
   */
  priority?: number;
  profile?: string | null;
  /**
   * @default null
   */
  reject?: unknown;
}
export interface SourceSyncSpec {
  /**
   * @default false
   */
  autoApply?: boolean;
  /**
   * @default "1h"
   */
  interval?: string;
  pinVersion?: string | null;
  /**
   * Fail-closed marker. When `true`, a failure to load this source (fetch,
   * manifest, signature, or an unresolvable `pinVersion`) is fatal — apply /
   * plan / compose abort rather than silently dropping the source. Default
   * `false` keeps the best-effort warn-and-continue behaviour for optional
   * sources. Use it for security or team baselines that must always be
   * composed in.
   *
   * @default false
   */
  required?: boolean;
}
export interface ThemeConfig {
  /**
   * @default "default"
   */
  name?: string;
  overrides?: ThemeOverrides;
  [k: string]: unknown | undefined;
}
export interface ThemeOverrides {
  accent?: string | null;
  diffAdd?: string | null;
  diffContext?: string | null;
  diffRemove?: string | null;
  error?: string | null;
  header?: string | null;
  iconArrow?: string | null;
  iconFail?: string | null;
  iconOk?: string | null;
  iconPending?: string | null;
  iconRunning?: string | null;
  iconSkipped?: string | null;
  iconWarn?: string | null;
  info?: string | null;
  muted?: string | null;
  running?: string | null;
  secondary?: string | null;
  success?: string | null;
  warning?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for cfgd self-update checks and authored-skill updates.
 */
export interface UpdateConfig {
  /**
   * Release channel to track (e.g. `stable`, `beta`). When unset, cfgd uses
   * its built-in default channel.
   */
  channel?: string | null;
  /**
   * How often to check for updates, as a duration string (e.g. `24h`, `7d`,
   * `30m`) or a plain number of seconds. Defaults to `24h`.
   *
   * @default "24h"
   */
  interval?: string;
  /**
   * How update checks for the cfgd binary behave. Defaults to `Prompt`.
   *
   * @default "Prompt"
   */
  policy?: UpdatePolicy;
  /**
   * Update policy for authored skills. Defaults to inheriting `policy`.
   *
   * @default {"policy":"Inherit"}
   */
  skills?: SkillUpdateConfig;
}
/**
 * Update configuration specific to authored skills.
 */
export interface SkillUpdateConfig {
  /**
   * How skill update checks behave. Defaults to `Inherit` (defer to the
   * binary-level policy).
   *
   * @default "Inherit"
   */
  policy?: SkillUpdatePolicy;
}
