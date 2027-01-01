/* eslint-disable */

/**
 * How far `spec.env` exports reach across the current user's environment.
 *
 * The two env fields differ by *scope of affected users*: `spec.env` targets
 * the current user, `spec.system.environment` targets all users (privileged).
 * This knob narrows the *current-user* reach; it never widens beyond the user.
 */
export type EnvScope =
  /**
   * Every standard user entry point cfgd can safely touch: interactive +
   * login shells, `systemd --user` / Wayland GUI sessions, macOS GUI apps,
   * and an immediate live-session refresh. The default — no gotchas.
   */
  | 'All'
  /**
   * Interactive shells plus login shells (`~/.zshenv`, `~/.profile`, and an
   * existing `~/.bash_profile`). Excludes the GUI / `systemd --user` session
   * surfaces and the live-session refresh.
   */
  | 'Login'
  /**
   * Interactive shells only (`~/.bashrc` / `~/.zshrc`, fish conf.d) — the
   * historical behavior before full reach.
   */
  | 'Interactive';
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
export type ScriptEntry =
  | string
  | {
      continueOnError?: boolean | null;
      /**
       * Skip the script if this path already exists. A leading `~` expands to
       * the home directory; a relative path resolves against the script's
       * working directory. Existence follows symlinks.
       */
      creates?: string | null;
      /**
       * Kill the script if it produces no stdout/stderr output for this duration.
       * Prevents scripts from silently hanging on unresponsive resources.
       * Format: "30s", "2m", etc. If unset, no idle timeout is enforced.
       */
      idleTimeout?: string | null;
      /**
       * Run the script attached to the terminal (inherited stdin/stdout/stderr,
       * no spinner, no output capture, no idle timeout) so it can prompt the
       * user — e.g. `echo "press Enter when done"; read`. Requires a TTY: when
       * stdin is not a terminal (CI, piped input, or any daemon-run phase) the
       * script is skipped with a warning rather than hanging on instant EOF.
       */
      interactive?: boolean;
      /**
       * Run the script only if this command exits zero. A non-zero exit skips
       * the script (the condition for running was not met). Evaluated with the
       * same shell, working directory, and environment as the body.
       */
      onlyIf?: string | null;
      run: string;
      /**
       * Interpreter to use for inline commands. Ignored (and rejected) on file scripts.
       */
      shell?: ScriptShell;
      timeout?: string | null;
      /**
       * Run the script only if this command exits NON-zero. A zero exit
       * (success) skips the script (the guarded state already holds).
       * Evaluated with the same shell, working directory, and environment as
       * the body.
       */
      unless?: string | null;
      /**
       * Working directory for the script. By default every lifecycle script
       * runs in the user's home directory — never the config source tree — so
       * a relative write can't pollute the user's GitOps repo. Set `workdir`
       * to override: a leading `~` expands to home and `$VAR`/`${VAR}` expand
       * against the script environment (which always carries `$CFGD_MODULE_DIR`
       * and `$CFGD_CONFIG_DIR`), so `workdir: ~/.local/share/app`,
       * `workdir: $CFGD_MODULE_DIR`, or an absolute path all work.
       */
      workdir?: string | null;
      [k: string]: unknown | undefined;
    };
/**
 * Interpreter for inline lifecycle scripts.
 */
export type ScriptShell =
  | 'sh'
  | 'bash'
  | 'zsh'
  | 'pwsh'
  | 'cmd'
  /**
   * Platform default: `sh` on Unix, `cmd.exe` on Windows.
   */
  | 'auto';

/**
 * Profile document for cfgd (profiles/*.yaml)
 */
export interface CfgdProfile {
  apiVersion: string;
  kind: string;
  metadata: ProfileMetadata;
  spec: ProfileSpec;
}
export interface ProfileMetadata {
  name: string;
}
export interface ProfileSpec {
  /**
   * @default []
   */
  aliases?: ShellAlias[];
  /**
   * @default []
   */
  env?: EnvVar[];
  /**
   * How far `spec.env` exports reach across the current user's environment.
   * Omitted means "inherit" (a parent layer's value survives); the resolved
   * default when no layer sets it is [`EnvScope::All`] — every standard user
   * entry point cfgd can safely touch. Narrow it to `Login` or `Interactive`
   * to opt out of the broader session surfaces.
   */
  envScope?: EnvScope | null;
  /**
   * @default null
   */
  files?: FilesSpec | null;
  /**
   * @default []
   */
  inherits?: string[];
  /**
   * @default []
   */
  modules?: string[];
  /**
   * @default null
   */
  packages?: PackagesSpec | null;
  /**
   * @default null
   */
  scripts?: ScriptSpec | null;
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
export interface FilesSpec {
  /**
   * @default []
   */
  managed?: ManagedFileSpec[];
  /**
   * @default {}
   */
  permissions?: {
    [k: string]: string | undefined;
  };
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
export interface ScriptSpec {
  /**
   * @default []
   */
  onChange?: ScriptEntry[];
  /**
   * @default []
   */
  onDrift?: ScriptEntry[];
  /**
   * @default []
   */
  postApply?: ScriptEntry[];
  /**
   * @default []
   */
  postReconcile?: ScriptEntry[];
  /**
   * @default []
   */
  preApply?: ScriptEntry[];
  /**
   * @default []
   */
  preReconcile?: ScriptEntry[];
}
export interface SecretSpec {
  backend?: string | null;
  envs?: string[] | null;
  source: string;
  target?: string | null;
  template?: string | null;
}
