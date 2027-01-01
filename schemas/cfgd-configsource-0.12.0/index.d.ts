/* eslint-disable */

/**
 * Controls when encryption is required for a managed file.
 */
export type EncryptionMode =
  /**
   * File must be encrypted when stored in the repository.
   */
  | 'InRepo'
  /**
   * File must always be encrypted, including at rest on disk.
   */
  | 'Always';
/**
 * File format used to interpret and re-serialize a `Patch`-strategy target.
 */
export type PatchFormat =
  /**
   * INI sections/keys, edited line-by-line to preserve comments and layout.
   */
  | 'Ini'
  /**
   * JSON, re-serialized on write (no comments to preserve).
   */
  | 'Json'
  /**
   * YAML; comments are NOT preserved across a merge (see docs for the caveat).
   */
  | 'Yaml'
  /**
   * TOML, edited in place to preserve comments and layout.
   */
  | 'Toml';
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
  | 'Hardlink'
  /**
   * Merge structured keys/values into the target, or pipe it through a
   * script, leaving everything else untouched. Requires a `patch:` block.
   */
  | 'Patch';

/**
 * ConfigSource manifest published by teams for multi-source config management (cfgd-source.yaml)
 */
export interface CfgdConfigSource {
  /**
   * API group/version, e.g. `cfgd.io/v1alpha1`.
   */
  apiVersion: string;
  /**
   * Document kind. Always `ConfigSource` for this file.
   */
  kind: string;
  /**
   * Identifying metadata for this source.
   */
  metadata: ConfigSourceMetadata;
  /**
   * What the source publishes and its policy tiers.
   */
  spec: ConfigSourceSpec;
}
/**
 * `metadata`: identifying information for a config source.
 */
export interface ConfigSourceMetadata {
  /**
   * A one-line human summary of what this source provides.
   *
   * @default null
   */
  description?: string | null;
  /**
   * The source's published name, as its maintainer spells it. Shown wherever
   * the manifest is displayed (`cfgd source show`, the summary a subscriber
   * approves before trusting the source) and carried in `-o json` output.
   * Required. A subscriber registers the source under a local name of their
   * own choosing, so this value identifies the source to a reader rather
   * than keying anything cfgd stores.
   */
  name: string;
  /**
   * The source manifest's own version, shown to subscribers.
   *
   * @default null
   */
  version?: string | null;
}
/**
 * `spec`: the body of a config source manifest.
 */
export interface ConfigSourceSpec {
  /**
   * Policy tiers (required/recommended/optional/locked) and constraints
   * this source enforces on subscribers.
   */
  policy?: ConfigSourcePolicy | null;
  /**
   * Profiles and modules this source publishes.
   *
   * @default {"modules":[],"platformProfiles":{},"profileDetails":[],"profiles":[]}
   */
  provides?: ConfigSourceProvides | null;
}
/**
 * `spec.policy`: the four acceptance tiers a config source offers items
 * under, plus the constraints it enforces on every subscriber.
 *
 * ```yaml
 * policy:
 *   required:
 *     packages:
 *       apt: [git]
 *   recommended:
 *     modules: [nvim]
 *   optional:
 *     modules: [tmux]
 *   locked:
 *     env:
 *       - name: COMPANY_PROXY
 *         value: http://proxy.internal:3128
 *   constraints:
 *     noScripts: true
 * ```
 */
export interface ConfigSourcePolicy {
  /**
   * Restrictions this source imposes on how subscribers may compose it.
   */
  constraints?: SourceConstraints | null;
  /**
   * Items every subscriber receives and cannot override locally.
   */
  locked?: PolicyItems | null;
  /**
   * Items a subscriber must explicitly name in `subscription.optIn` to receive.
   */
  optional?: PolicyItems | null;
  /**
   * Items a subscriber receives when `subscription.acceptRecommended` is set.
   */
  recommended?: PolicyItems | null;
  /**
   * Items every subscriber receives unconditionally.
   */
  required?: PolicyItems | null;
}
/**
 * `spec.policy.constraints`: restrictions a config source imposes on every
 * subscriber, independent of which tier delivered an item.
 */
export interface SourceConstraints {
  /**
   * Allow this source to deliver `system:` configurator settings. Default: `false`.
   *
   * @default false
   */
  allowSystemChanges?: boolean;
  /**
   * Glob patterns restricting which file targets this source may deploy to.
   * Empty means no restriction.
   *
   * @default []
   */
  allowedTargetPaths?: string[];
  /**
   * Encryption requirements imposed on files delivered by this source.
   */
  encryption?: EncryptionConstraint | null;
  /**
   * Reject lifecycle scripts (profile-layer and module `run:` bodies) this
   * source delivers, unless a subscriber opts in via
   * `subscription.allowScripts`. Default: `true`.
   *
   * @default true
   */
  noScripts?: boolean;
  /**
   * Reject `${secret:…}` references this source's delivered content
   * resolves. Default: `true`.
   *
   * @default true
   */
  noSecretsRead?: boolean;
  /**
   * Require that the HEAD commit in this source's git repo has a valid
   * GPG or SSH signature. ORed with the subscriber's
   * `subscription.requireSignedCommits`, so either side asking is enough.
   * Subscribers can bypass both with `spec.security.allowUnsigned`.
   *
   * @default false
   */
  requireSignedCommits?: boolean;
}
/**
 * Encryption constraint applied to files from a config source.
 */
export interface EncryptionConstraint {
  /**
   * If set, restrict which backend is acceptable.
   */
  backend?: string | null;
  /**
   * If set, restrict which encryption mode is acceptable.
   */
  mode?: EncryptionMode | null;
  /**
   * Glob patterns or explicit paths that must be encrypted.
   *
   * @default []
   */
  requiredTargets?: string[];
}
/**
 * The content a config source offers under one policy tier
 * (`required`/`recommended`/`optional`/`locked`).
 */
export interface PolicyItems {
  /**
   * Shell aliases offered at this tier.
   *
   * @default []
   */
  aliases?: ShellAlias[];
  /**
   * Environment variables offered at this tier.
   *
   * @default []
   */
  env?: EnvVar[];
  /**
   * Files offered at this tier.
   *
   * @default []
   */
  files?: ManagedFileSpec[];
  /**
   * Module names offered at this tier.
   *
   * @default []
   */
  modules?: string[];
  /**
   * Packages offered at this tier.
   *
   * @default null
   */
  packages?: PackagesSpec | null;
  /**
   * Profile names this tier recommends composing in.
   *
   * @default []
   */
  profiles?: string[];
  /**
   * Secrets offered at this tier.
   *
   * @default []
   */
  secrets?: SecretSpec[];
  /**
   * System configurator settings offered at this tier.
   *
   * @default {}
   */
  system?: {
    [k: string]: unknown | undefined;
  } | null;
}
/**
 * A single shell alias entry.
 */
export interface ShellAlias {
  /**
   * Command the alias expands to, written in the syntax of the shell it is
   * generated for. It may carry arguments, pipes and quotes: cfgd quotes the
   * whole value per dialect when it writes the alias definition, so the text
   * reaches the shell exactly as declared. Required — an alias with no
   * command has nothing to expand to.
   */
  command: string;
  /**
   * Alias name, as typed at the shell prompt.
   */
  name: string;
  /**
   * Platform tags gating this entry alone. Empty means every platform the
   * declaring module or profile is not already gated off of. Tags are
   * matched against the machine's OS, distro, and arch; use `macos` for
   * macOS. An entry gated off this host is not part of its desired state at
   * all: it appears on no surface, exactly as a platform-filtered package
   * does.
   */
  platforms?: string[];
  [k: string]: unknown | undefined;
}
/**
 * A single `NAME=VALUE` environment variable entry.
 */
export interface EnvVar {
  /**
   * Variable name. Must be shell-safe and not a reserved `CFGD_*` name.
   */
  name: string;
  /**
   * Platform tags gating this entry alone. Empty means every platform the
   * declaring module or profile is not already gated off of. Tags are
   * matched against the machine's OS, distro, and arch; use `macos` for
   * macOS. An entry gated off this host is not part of its desired state at
   * all: it appears on no surface, exactly as a platform-filtered package
   * does.
   */
  platforms?: string[];
  /**
   * Value assigned to the variable, exported verbatim into the shell
   * environment.
   */
  value: string;
  [k: string]: unknown | undefined;
}
/**
 * One entry of `spec.files.managed[]`: a file this profile deploys.
 *
 * ```yaml
 * files:
 *   managed:
 *     - source: files/gitconfig
 *       target: ~/.gitconfig
 *       permissions: "644"
 * ```
 */
export interface ManagedFileSpec {
  /**
   * Encryption settings for this file.
   */
  encryption?: EncryptionSpec | null;
  /**
   * Structured merge or script configuration for `strategy: Patch`.
   * Required when `strategy` is `Patch`, rejected otherwise.
   */
  patch?: PatchSpec | null;
  /**
   * Unix permission bits (e.g. "600", "644") to apply after deployment.
   */
  permissions?: string | null;
  /**
   * When true, the source file is local-only: auto-added to .gitignore,
   * silently skipped on machines where it doesn't exist.
   */
  private?: boolean;
  /**
   * Path to the source file. Not required when `strategy` is `Patch`;
   * required otherwise.
   *
   * @default ""
   */
  source?: string;
  /**
   * Per-file deployment strategy override. Omitted, the profile-wide
   * default applies.
   */
  strategy?: FileStrategy | null;
  /**
   * Destination path on the machine. A leading `~` expands to the home
   * directory.
   */
  target: string;
}
/**
 * Encryption settings for a managed file.
 */
export interface EncryptionSpec {
  /**
   * The encryption backend to use (e.g. "sops", "age").
   */
  backend: string;
  /**
   * When encryption must be enforced. Defaults to `InRepo`.
   *
   * @default "InRepo"
   */
  mode?: EncryptionMode;
}
/**
 * Configuration for the `Patch` file strategy: a structured merge (`ensure`)
 * or a content-rewriting script, applied on top of the target's current
 * content.
 */
export interface PatchSpec {
  /**
   * Keys/values to deep-merge into the target, leaving unmentioned keys
   * untouched. Values are literal (no template rendering). Mutually
   * exclusive with `script`.
   */
  ensure?: unknown;
  /**
   * File format to parse the target as. Inferred from the target's
   * extension when omitted.
   */
  format?: PatchFormat | null;
  /**
   * A script path or an inline command that receives the target's current
   * content on stdin and writes the new content to stdout. A relative path
   * resolves against the module directory for a module file
   * (`spec.files[]`) and against the config directory for a profile file
   * (`spec.files.managed[]`); a value that resolves to no file is run as an
   * inline command. Mutually exclusive with `ensure`.
   */
  script?: string | null;
}
/**
 * `spec.packages`: packages to install, grouped by package manager.
 *
 * Every manager field accepts either a bare list of names or (for the
 * managers with options of their own) a mapping:
 *
 * ```yaml
 * packages:
 *   brew:
 *     formulae: [ripgrep, fzf]
 *     casks: [alacritty]
 *   apt: [curl, git]
 *   cargo: [ripgrep]
 * ```
 */
export interface PackagesSpec {
  /**
   * APK packages (Alpine).
   *
   * @default []
   */
  apk?: string[] | PackageListSpec | null;
  /**
   * APT packages (Debian/Ubuntu).
   *
   * @default null
   */
  apt?: string[] | AptSpec | null;
  /**
   * Homebrew packages (macOS/Linux).
   *
   * @default null
   */
  brew?: string[] | BrewSpec | null;
  /**
   * Cargo packages (`cargo install`).
   *
   * @default null
   */
  cargo?: string[] | CargoSpec | null;
  /**
   * Chocolatey packages (Windows).
   *
   * @default []
   */
  chocolatey?: string[] | PackageListSpec | null;
  /**
   * User-defined package managers not built into cfgd, each with its own
   * check/install/uninstall commands.
   *
   * @default []
   */
  custom?: CustomManagerSpec[];
  /**
   * DNF packages (Fedora/RHEL).
   *
   * @default []
   */
  dnf?: string[] | PackageListSpec | null;
  /**
   * Flatpak packages (Linux).
   *
   * @default null
   */
  flatpak?: string[] | FlatpakSpec | null;
  /**
   * Go packages (`go install`).
   *
   * @default []
   */
  go?: string[] | PackageListSpec | null;
  /**
   * Nix packages (`nix-env` / `nix profile`).
   *
   * @default []
   */
  nix?: string[] | PackageListSpec | null;
  /**
   * npm global packages.
   *
   * @default null
   */
  npm?: string[] | NpmSpec | null;
  /**
   * Pacman packages (Arch).
   *
   * @default []
   */
  pacman?: string[] | PackageListSpec | null;
  /**
   * pipx-installed Python applications.
   *
   * @default []
   */
  pipx?: string[] | PackageListSpec | null;
  /**
   * pkg packages (FreeBSD).
   *
   * @default []
   */
  pkg?: string[] | PackageListSpec | null;
  /**
   * Scoop packages (Windows).
   *
   * @default []
   */
  scoop?: string[] | PackageListSpec | null;
  /**
   * Snap packages (Linux).
   *
   * @default null
   */
  snap?: string[] | SnapSpec | null;
  /**
   * Winget packages (Windows).
   *
   * @default []
   */
  winget?: string[] | PackageListSpec | null;
  /**
   * Yum packages (legacy RHEL/CentOS).
   *
   * @default []
   */
  yum?: string[] | PackageListSpec | null;
  /**
   * Zypper packages (openSUSE).
   *
   * @default []
   */
  zypper?: string[] | PackageListSpec | null;
}
/**
 * The map form of a bare-list manager (`pipx`, `dnf`, `apk`, …): the same
 * list under a `packages` key.
 */
export interface PackageListSpec {
  /**
   * Package names.
   *
   * @default []
   */
  packages?: string[];
}
/**
 * The object form of `apt`: a package list, a file listing packages, or both.
 * A bare list of names folds into `packages`.
 */
export interface AptSpec {
  /**
   * Path to a package-list file to install from, one name per line.
   * Relative to the config root.
   *
   * @default null
   */
  file?: string | null;
  /**
   * APT package names to install.
   *
   * @default []
   */
  packages?: string[];
}
/**
 * The object form of `brew`: taps, formulae and casks, or a Brewfile. A bare
 * list of names folds into `formulae`.
 */
export interface BrewSpec {
  /**
   * Homebrew casks (GUI applications) to install.
   *
   * @default []
   */
  casks?: string[];
  /**
   * Path to a Brewfile to apply in place of (or alongside) `taps`,
   * `formulae` and `casks`. Relative to the config root.
   *
   * @default null
   */
  file?: string | null;
  /**
   * Homebrew formulae (CLI packages) to install.
   *
   * @default []
   */
  formulae?: string[];
  /**
   * Third-party taps to add before installing formulae/casks.
   *
   * @default []
   */
  taps?: string[];
}
/**
 * The object form of `cargo`: crates to install, a `Cargo.toml` to install
 * from, or both. A bare list of names folds into `packages`.
 */
export interface CargoSpec {
  /**
   * Path to a `Cargo.toml` whose binaries are installed in place of
   * `packages`. Relative to the config root.
   */
  file?: string | null;
  /**
   * Crate names to install (`cargo install`).
   *
   * @default []
   */
  packages?: string[];
}
/**
 * A user-defined package manager under `spec.packages.custom[]`, driven
 * entirely by shell commands.
 *
 * ```yaml
 * custom:
 *   - name: asdf
 *     check: "command -v asdf"
 *     listInstalled: "asdf list"
 *     install: "asdf install {package}"
 *     uninstall: "asdf uninstall {package}"
 *     packages: [nodejs]
 * ```
 */
export interface CustomManagerSpec {
  /**
   * Command that exits zero when this manager is available on the machine.
   */
  check: string;
  /**
   * Command template to install a package; `{package}` is substituted.
   */
  install: string;
  /**
   * Command whose stdout lists installed package names, one per line.
   */
  listInstalled: string;
  /**
   * Manager name, used in `prefer:`/`deny:` lists and status output.
   */
  name: string;
  /**
   * Package names to install with this manager.
   *
   * @default []
   */
  packages?: string[];
  /**
   * Command template to uninstall a package; `{package}` is substituted.
   */
  uninstall: string;
  /**
   * Command to refresh the manager's own package index/cache before installs.
   *
   * @default null
   */
  update?: string | null;
}
/**
 * The object form of `flatpak`: application ids and the remote to install
 * them from. A bare list of ids folds into `packages`.
 */
export interface FlatpakSpec {
  /**
   * Flatpak application ids to install.
   *
   * @default []
   */
  packages?: string[];
  /**
   * Remote to install from (e.g. `flathub`). Falls back to Flatpak's
   * configured default remote when omitted.
   *
   * @default null
   */
  remote?: string | null;
}
/**
 * The object form of `npm`: global packages, a `package.json` to install
 * from, or both. A bare list of names folds into `global`.
 */
export interface NpmSpec {
  /**
   * Path to a `package.json` to install dependencies from. Relative to the
   * config root.
   *
   * @default null
   */
  file?: string | null;
  /**
   * Package names to install globally (`npm install -g`).
   *
   * @default []
   */
  global?: string[];
}
/**
 * The object form of `snap`: strict and classic-confinement snaps. A bare
 * list of names folds into `packages`.
 */
export interface SnapSpec {
  /**
   * Snap names installed with `--classic` confinement.
   *
   * @default []
   */
  classic?: string[];
  /**
   * Snap names installed with default (strict) confinement.
   *
   * @default []
   */
  packages?: string[];
}
/**
 * One entry of `spec.secrets[]`: a secret resolved into a file, into
 * environment variables, or both. At least one of `target` / `envs` must be
 * set; an entry carrying both writes the file AND exports the variables from
 * one resolution.
 *
 * ```yaml
 * secrets:
 *   - source: op://Personal/GitHub/token
 *     envs: [GITHUB_TOKEN]
 *   - source: ssh_key
 *     target: ~/.ssh/id_ed25519
 *   - source: vault://secret/data/api#key
 *     target: ~/.config/api-key
 *     envs: [API_KEY]
 * ```
 */
export interface SecretSpec {
  /**
   * Secret backend name to resolve `source` with. Falls back to
   * `spec.secrets.backend` from `cfgd.yaml` when omitted.
   */
  backend?: string | null;
  /**
   * Environment variable names to export the decrypted value under. May be
   * combined with `target`.
   */
  envs?: string[] | null;
  /**
   * Backend-specific reference to the secret (a 1Password `op://` URI, a
   * Vault path, a sops-encrypted file key, …).
   */
  source: string;
  /**
   * File path to write the decrypted secret to. May be combined with `envs`.
   */
  target?: string | null;
  /**
   * Template rendered around the resolved value before it is written to
   * `target` or exported under `envs`: every `${secret:value}` in it is
   * replaced by the value (`template: "token: ${secret:value}"`). Only a
   * provider reference (`op://`, `vault://`, …) resolves to a single value,
   * so `template` is rejected on a sops-encrypted file source.
   */
  template?: string | null;
}
/**
 * `spec.provides`: what a config source makes available to subscribers.
 */
export interface ConfigSourceProvides {
  /**
   * Names of modules this source publishes.
   *
   * @default []
   */
  modules?: string[];
  /**
   * Maps a platform/distro tag (`macos`, `debian`, …) to the profile name
   * to use on that platform.
   *
   * @default {}
   */
  platformProfiles?: {
    [k: string]: string | undefined;
  } | null;
  /**
   * Published profiles with descriptions, paths, and inheritance — richer
   * than the flat `profiles` list.
   *
   * @default []
   */
  profileDetails?: ConfigSourceProfileEntry[];
  /**
   * Flat list of published profile names. Superseded by `profileDetails`
   * when that list is non-empty.
   *
   * @default []
   */
  profiles?: string[];
}
/**
 * Detailed profile entry in a ConfigSource manifest.
 * When present, provides richer info than the flat `profiles` list.
 */
export interface ConfigSourceProfileEntry {
  /**
   * A one-line human summary of the profile.
   *
   * @default null
   */
  description?: string | null;
  /**
   * Names of other published profiles this one inherits from.
   *
   * @default []
   */
  inherits?: string[];
  /**
   * Name the profile is published under, and the value `cfgd profile
   * switch` takes to activate it.
   */
  name: string;
  /**
   * Path to the profile's manifest within the source repository, if not at
   * the conventional location.
   *
   * @default null
   */
  path?: string | null;
}
