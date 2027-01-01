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
 * ConfigSource manifest published by teams for multi-source config management (cfgd-source.yaml)
 */
export interface CfgdConfigSource {
  apiVersion: string;
  kind: string;
  metadata: ConfigSourceMetadata;
  spec: ConfigSourceSpec;
}
export interface ConfigSourceMetadata {
  /**
   * @default null
   */
  description?: string | null;
  name: string;
  /**
   * @default null
   */
  version?: string | null;
}
export interface ConfigSourceSpec {
  policy?: ConfigSourcePolicy;
  /**
   * @default {"modules":[],"platformProfiles":{},"profileDetails":[],"profiles":[]}
   */
  provides?: ConfigSourceProvides;
}
export interface ConfigSourcePolicy {
  constraints?: SourceConstraints;
  locked?: PolicyItems;
  optional?: PolicyItems;
  recommended?: PolicyItems;
  required?: PolicyItems;
}
export interface SourceConstraints {
  /**
   * @default false
   */
  allowSystemChanges?: boolean;
  /**
   * @default []
   */
  allowedTargetPaths?: string[];
  /**
   * Encryption requirements imposed on files delivered by this source.
   */
  encryption?: EncryptionConstraint | null;
  /**
   * @default true
   */
  noScripts?: boolean;
  /**
   * @default true
   */
  noSecretsRead?: boolean;
  /**
   * Require that the HEAD commit in this source's git repo has a valid
   * GPG or SSH signature. Subscribers can bypass with `security.allow-unsigned`.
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
export interface PolicyItems {
  /**
   * @default []
   */
  aliases?: ShellAlias[];
  /**
   * @default []
   */
  env?: EnvVar[];
  /**
   * @default []
   */
  files?: ManagedFileSpec[];
  /**
   * @default []
   */
  modules?: string[];
  /**
   * @default null
   */
  packages?: PackagesSpec | null;
  /**
   * @default []
   */
  profiles?: string[];
  /**
   * @default []
   */
  secrets?: SecretSpec[];
  /**
   * @default {}
   */
  system?: {
    [k: string]: unknown | undefined;
  };
}
export interface ShellAlias {
  command: string;
  name: string;
  [k: string]: unknown | undefined;
}
export interface EnvVar {
  name: string;
  value: string;
  [k: string]: unknown | undefined;
}
export interface ManagedFileSpec {
  /**
   * Encryption settings for this file.
   */
  encryption?: EncryptionSpec | null;
  /**
   * Unix permission bits (e.g. "600", "644") to apply after deployment.
   */
  permissions?: string | null;
  /**
   * When true, the source file is local-only: auto-added to .gitignore,
   * silently skipped on machines where it doesn't exist.
   */
  private?: boolean;
  source: string;
  /**
   * Per-file deployment strategy override. If None, uses the global default.
   */
  strategy?: FileStrategy | null;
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
export interface PackagesSpec {
  /**
   * @default []
   */
  apk?: string[];
  /**
   * @default null
   */
  apt?: AptSpec | null;
  /**
   * @default null
   */
  brew?: BrewSpec | null;
  /**
   * @default null
   */
  cargo?: CargoSpec | null;
  /**
   * @default []
   */
  chocolatey?: string[];
  /**
   * @default []
   */
  custom?: CustomManagerSpec[];
  /**
   * @default []
   */
  dnf?: string[];
  /**
   * @default null
   */
  flatpak?: FlatpakSpec | null;
  /**
   * @default []
   */
  go?: string[];
  /**
   * @default []
   */
  nix?: string[];
  /**
   * @default null
   */
  npm?: NpmSpec | null;
  /**
   * @default []
   */
  pacman?: string[];
  /**
   * @default []
   */
  pipx?: string[];
  /**
   * @default []
   */
  pkg?: string[];
  /**
   * @default []
   */
  scoop?: string[];
  /**
   * @default null
   */
  snap?: SnapSpec | null;
  /**
   * @default []
   */
  winget?: string[];
  /**
   * @default []
   */
  yum?: string[];
  /**
   * @default []
   */
  zypper?: string[];
}
export interface AptSpec {
  /**
   * @default null
   */
  file?: string | null;
  /**
   * @default []
   */
  packages?: string[];
}
export interface BrewSpec {
  /**
   * @default []
   */
  casks?: string[];
  /**
   * @default null
   */
  file?: string | null;
  /**
   * @default []
   */
  formulae?: string[];
  /**
   * @default []
   */
  taps?: string[];
}
/**
 * Cargo package spec. Supports both list form (`cargo: [bat, ripgrep]`)
 * and object form (`cargo: { file: Cargo.toml, packages: [...] }`) via the
 * shared `list_or_struct` deserializer on the `PackagesSpec::cargo` field.
 */
export interface CargoSpec {
  file?: string | null;
  /**
   * @default []
   */
  packages?: string[];
}
export interface CustomManagerSpec {
  check: string;
  install: string;
  listInstalled: string;
  name: string;
  /**
   * @default []
   */
  packages?: string[];
  uninstall: string;
  /**
   * @default null
   */
  update?: string | null;
}
export interface FlatpakSpec {
  /**
   * @default []
   */
  packages?: string[];
  /**
   * @default null
   */
  remote?: string | null;
}
export interface NpmSpec {
  /**
   * @default null
   */
  file?: string | null;
  /**
   * @default []
   */
  global?: string[];
}
export interface SnapSpec {
  /**
   * @default []
   */
  classic?: string[];
  /**
   * @default []
   */
  packages?: string[];
}
export interface SecretSpec {
  backend?: string | null;
  envs?: string[] | null;
  source: string;
  target?: string | null;
  template?: string | null;
}
export interface ConfigSourceProvides {
  /**
   * @default []
   */
  modules?: string[];
  /**
   * @default {}
   */
  platformProfiles?: {
    [k: string]: string | undefined;
  };
  /**
   * @default []
   */
  profileDetails?: ConfigSourceProfileEntry[];
  /**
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
   * @default null
   */
  description?: string | null;
  /**
   * @default []
   */
  inherits?: string[];
  name: string;
  /**
   * @default null
   */
  path?: string | null;
}
