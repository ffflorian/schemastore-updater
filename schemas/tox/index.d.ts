/* eslint-disable */

/**
 * the root directory (where the configuration file is found)
 */
export type ToxRoot =
  | string
  | RefReplacement
  | (ReplaceIf & {
      then?: ToxRoot;
      else?: ToxRoot;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement;
/**
 * substitute the value of another configuration key
 */
export type RefReplacement = ReplaceRef & {
  marker?: never;
  [k: string]: unknown | undefined;
};
export type Subs = string | ReplaceEnv | ReplaceRef | ReplacePosargs | ReplaceGlob | ReplaceIf;
/**
 * text, or a replacement that tox resolves to text first
 */
export type TextValue =
  | string
  | ((
      | ReplaceEnv
      | ReplaceRef
      | (ReplaceGlob & {
          extend?: false;
          [k: string]: unknown | undefined;
        })
      | ReplaceIf
    ) & {
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * a replacement that yields a list of strings
 */
export type ListReplacement = ListReplacement1 & {
  marker?: never;
  [k: string]: unknown | undefined;
};
export type ListReplacement1 =
  | ReplacePosargs
  | (ReplaceGlob & {
      extend: true;
      [k: string]: unknown | undefined;
    });
/**
 * a replacement that yields text
 */
export type TextReplacement = TextReplacement1 & {
  marker?: never;
  [k: string]: unknown | undefined;
};
export type TextReplacement1 =
  | ReplaceEnv
  | (ReplaceGlob & {
      extend?: false;
      [k: string]: unknown | undefined;
    });
/**
 * working directory
 */
export type WorkDir =
  | string
  | RefReplacement
  | (ReplaceIf & {
      then?: WorkDir;
      else?: WorkDir;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement;
/**
 * a folder for temporary files (is not cleaned at start)
 */
export type TempDir =
  | string
  | RefReplacement
  | (ReplaceIf & {
      then?: TempDir;
      else?: TempDir;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement;
/**
 * (provisional) point a PEP-832 .venv redirect file at a tox environment, so editors can discover it; unset means on unless a tox environment lives at .venv
 */
export type VenvRedirect =
  | boolean
  | RefReplacement
  | (ReplaceIf & {
      then?: VenvRedirect;
      else?: VenvRedirect;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * (provisional) the tox environment the .venv redirect file points at, picked automatically when unset
 */
export type VenvRedirectEnv =
  | string
  | RefReplacement
  | (ReplaceIf & {
      then?: VenvRedirectEnv;
      else?: VenvRedirectEnv;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement;
/**
 * define environments to automatically run
 */
export type EnvList =
  | EnvListItem[]
  | RefReplacement
  | (ReplaceIf & {
      then?: EnvList;
      else?: EnvList;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | ListReplacement;
export type EnvListItem =
  | Subs
  | {
      /**
       * factor groups for cartesian product expansion
       */
      product: ProductFactorGroup[];
      /**
       * environment names to exclude from product
       */
      exclude?: string[];
    }
  | FactorRangeDict
  | FactorLabeledDict;
export type ProductFactorGroup = string[] | FactorRangeDict | FactorLabeledDict;
/**
 * inherit missing keys from these sections
 */
export type Base =
  | Subs[]
  | RefReplacement
  | (ReplaceIf & {
      then?: Base;
      else?: Base;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | ListReplacement;
/**
 * Define the minimal tox version required to run
 */
export type MinVersion =
  | string
  | RefReplacement
  | (ReplaceIf & {
      then?: MinVersion;
      else?: MinVersion;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement;
/**
 * Name of the virtual environment used to provision a tox.
 */
export type ProvisionToxEnv =
  | string
  | RefReplacement
  | (ReplaceIf & {
      then?: ProvisionToxEnv;
      else?: ProvisionToxEnv;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement;
/**
 * Dependencies the Python environment hosting tox must satisfy, provisioned when missing
 */
export type Requires =
  | Subs[]
  | RefReplacement
  | (ReplaceIf & {
      then?: Requires;
      else?: Requires;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | ListReplacement;
/**
 * core labels
 */
export type Labels =
  | {
      [k: string]: AdditionalProperties | undefined;
    }
  | RefReplacement
  | (ReplaceIf & {
      then?: Labels;
      else?: Labels;
      marker?: never;
      [k: string]: unknown | undefined;
    });
export type AdditionalProperties =
  | EnvListItem[]
  | RefReplacement
  | (ReplaceIf & {
      then?: AdditionalProperties;
      else?: AdditionalProperties;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | ListReplacement;
/**
 * do not raise error if the environment name conflicts with base python
 */
export type IgnoreBasePythonConflict =
  | boolean
  | RefReplacement
  | (ReplaceIf & {
      then?: IgnoreBasePythonConflict;
      else?: IgnoreBasePythonConflict;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * skip running missing interpreters
 */
export type SkipMissingInterpreters =
  | boolean
  | RefReplacement
  | (ReplaceIf & {
      then?: SkipMissingInterpreters;
      else?: SkipMissingInterpreters;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * is there any packaging involved in this project
 */
export type NoPackage =
  | boolean
  | RefReplacement
  | (ReplaceIf & {
      then?: NoPackage;
      else?: NoPackage;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * tox environment used to package
 */
export type PackageEnv =
  | string
  | RefReplacement
  | (ReplaceIf & {
      then?: PackageEnv;
      else?: PackageEnv;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement;
/**
 * indicates where the packaging root file exists (historically setup.py file or pyproject.toml now)
 */
export type PackageRoot =
  | string
  | RefReplacement
  | (ReplaceIf & {
      then?: PackageRoot;
      else?: PackageRoot;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement;
/**
 * environment variables to set when running commands in the tox environment
 */
export type SetEnv =
  | (string | SetEnvTable | SetEnvItem[])
  | RefReplacement
  | (ReplaceIf & {
      then?: SetEnv;
      else?: SetEnv;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * a set_env variable: text, a replacement resolved when read, or a marked value
 */
export type SetEnvValue =
  | string
  | SetEnvReplaceEnv
  | ReplaceRef
  | SetEnvReplaceGlob
  | (ReplaceIf & {
      then?: SetEnvValue;
      else?: SetEnvValue;
      marker?: '';
      [k: string]: unknown | undefined;
    })
  | (ReplaceIf & {
      then?: SetEnvText;
      else?: SetEnvText;
      marker: string;
      [k: string]: unknown | undefined;
    })
  | {
      value: SetEnvText;
      marker?: string;
    };
/**
 * unmarked text in set_env
 */
export type SetEnvText =
  | string
  | ((
      | SetEnvReplaceEnv
      | ReplaceRef
      | SetEnvReplaceGlob
      | (ReplaceIf & {
          then?: SetEnvText;
          else?: SetEnvText;
          [k: string]: unknown | undefined;
        })
    ) & {
      marker?: '';
      [k: string]: unknown | undefined;
    });
/**
 * a set_env list entry: a table, or a replacement that yields tables
 */
export type SetEnvItem =
  | SetEnvTable
  | SetEnvRef
  | (SetEnvEntry & {
      extend?: false;
      [k: string]: unknown | undefined;
    })
  | (SetEnvEntries & {
      extend: true;
      [k: string]: unknown | undefined;
    });
/**
 * what a set_env list entry without extend resolves to: one table
 */
export type SetEnvEntry =
  | SetEnvTable
  | SetEnvRef
  | (ReplaceIf & {
      then?: SetEnvEntry;
      else?: SetEnvEntry;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * what a set_env list entry with extend = true resolves to: a list of entries
 */
export type SetEnvEntries =
  | SetEnvItem[]
  | ''
  | SetEnvRef
  | (ReplaceIf & {
      then?: SetEnvEntries;
      else?: SetEnvEntries;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * inherit missing keys from these sections
 */
export type Base1 =
  | Subs[]
  | RefReplacement
  | (ReplaceIf & {
      then?: Base1;
      else?: Base1;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | ListReplacement;
/**
 * the tox execute used to evaluate this environment
 */
export type Runner =
  | string
  | RefReplacement
  | (ReplaceIf & {
      then?: Runner;
      else?: Runner;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement;
/**
 * description attached to the tox environment
 */
export type Description =
  | string
  | RefReplacement
  | (ReplaceIf & {
      then?: Description;
      else?: Description;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement;
/**
 * tox environments that this environment depends on (must be run after those)
 */
export type Depends =
  | EnvListItem[]
  | RefReplacement
  | (ReplaceIf & {
      then?: Depends;
      else?: Depends;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | ListReplacement;
/**
 * labels attached to the tox environment
 */
export type Labels1 =
  | Subs[]
  | RefReplacement
  | (ReplaceIf & {
      then?: Labels1;
      else?: Labels1;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | ListReplacement;
/**
 * directory assigned to the tox environment
 */
export type EnvDir =
  | string
  | RefReplacement
  | (ReplaceIf & {
      then?: EnvDir;
      else?: EnvDir;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement;
/**
 * a folder that is always reset at the start of the run
 */
export type EnvTmpDir =
  | string
  | RefReplacement
  | (ReplaceIf & {
      then?: EnvTmpDir;
      else?: EnvTmpDir;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement;
/**
 * a folder for logging where tox will put logs of tool invocation
 */
export type EnvLogDir =
  | string
  | RefReplacement
  | (ReplaceIf & {
      then?: EnvLogDir;
      else?: EnvLogDir;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement;
/**
 * timeout to allow process to exit before sending SIGINT
 */
export type SuicideTimeout =
  | number
  | RefReplacement
  | (ReplaceIf & {
      then?: SuicideTimeout;
      else?: SuicideTimeout;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement;
/**
 * timeout before sending SIGTERM after SIGINT
 */
export type InterruptTimeout =
  | number
  | RefReplacement
  | (ReplaceIf & {
      then?: InterruptTimeout;
      else?: InterruptTimeout;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement;
/**
 * timeout before sending SIGKILL after SIGTERM
 */
export type TerminateTimeout =
  | number
  | RefReplacement
  | (ReplaceIf & {
      then?: TerminateTimeout;
      else?: TerminateTimeout;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement;
/**
 * run on platforms that match this regular expression (empty means any platform)
 */
export type Platform =
  | string
  | RefReplacement
  | (ReplaceIf & {
      then?: Platform;
      else?: Platform;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement;
/**
 * environment variables to pass on to the tox environment
 */
export type PassEnv =
  | Subs[]
  | RefReplacement
  | (ReplaceIf & {
      then?: PassEnv;
      else?: PassEnv;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | ListReplacement;
/**
 * environment variable patterns to exclude after pass_env glob expansion
 */
export type DisallowPassEnv =
  | Subs[]
  | RefReplacement
  | (ReplaceIf & {
      then?: DisallowPassEnv;
      else?: DisallowPassEnv;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | ListReplacement;
/**
 * if set to True the content of the output will always be shown  when running in parallel mode
 */
export type ParallelShowOutput =
  | boolean
  | RefReplacement
  | (ReplaceIf & {
      then?: ParallelShowOutput;
      else?: ParallelShowOutput;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * always recreate virtual environment if this option is true, otherwise leave it up to tox
 */
export type Recreate =
  | boolean
  | RefReplacement
  | (ReplaceIf & {
      then?: Recreate;
      else?: Recreate;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * external command glob to allow calling
 */
export type AllowlistExternals =
  | Subs[]
  | RefReplacement
  | (ReplaceIf & {
      then?: AllowlistExternals;
      else?: AllowlistExternals;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | ListReplacement;
/**
 * command used to list installed packages
 */
export type ListDependenciesCommand =
  | Subs[]
  | RefReplacement
  | (ReplaceIf & {
      then?: ListDependenciesCommand;
      else?: ListDependenciesCommand;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | ListReplacement;
/**
 * install the latest available pre-release (alpha/beta/rc) of dependencies without a specified version
 */
export type PipPre =
  | boolean
  | RefReplacement
  | (ReplaceIf & {
      then?: PipPre;
      else?: PipPre;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * command used to install packages
 */
export type InstallCommand =
  | Subs[]
  | RefReplacement
  | (ReplaceIf & {
      then?: InstallCommand;
      else?: InstallCommand;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | ListReplacement;
/**
 * constraints to apply to installed python dependencies
 */
export type Constraints =
  | string
  | RefReplacement
  | (ReplaceIf & {
      then?: Constraints;
      else?: Constraints;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement;
/**
 * If true, apply constraints during install_package_deps.
 */
export type ConstrainPackageDeps =
  | boolean
  | RefReplacement
  | (ReplaceIf & {
      then?: ConstrainPackageDeps;
      else?: ConstrainPackageDeps;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * Use the exact versions of installed deps as constraints, otherwise use the listed deps.
 */
export type UseFrozenConstraints =
  | boolean
  | RefReplacement
  | (ReplaceIf & {
      then?: UseFrozenConstraints;
      else?: UseFrozenConstraints;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * the commands to be called before testing
 */
export type CommandsPre =
  | (Subs[] | ReplaceObject)[]
  | RefReplacement
  | (ReplaceIf & {
      then?: CommandsPre;
      else?: CommandsPre;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * any of the table-form replacements; usable wherever a list item can be a replacement
 */
export type ReplaceObject = ReplaceEnv | ReplaceRef | ReplacePosargs | ReplaceGlob | ReplaceIf;
/**
 * the commands to be called for testing
 */
export type Commands =
  | (Subs[] | ReplaceObject)[]
  | RefReplacement
  | (ReplaceIf & {
      then?: Commands;
      else?: Commands;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * the commands to be called after testing
 */
export type CommandsPost =
  | (Subs[] | ReplaceObject)[]
  | RefReplacement
  | (ReplaceIf & {
      then?: CommandsPost;
      else?: CommandsPost;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * run commands_post even after interrupt (SIGINT), allow second interrupt to cancel
 */
export type InterruptPostCommands =
  | boolean
  | RefReplacement
  | (ReplaceIf & {
      then?: InterruptPostCommands;
      else?: InterruptPostCommands;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * commands to run before the environment is removed during recreation (e.g. cache cleanup)
 */
export type RecreateCommands =
  | (Subs[] | ReplaceObject)[]
  | RefReplacement
  | (ReplaceIf & {
      then?: RecreateCommands;
      else?: RecreateCommands;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * change to this working directory when executing the test command
 */
export type ChangeDir =
  | string
  | RefReplacement
  | (ReplaceIf & {
      then?: ChangeDir;
      else?: ChangeDir;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement;
/**
 * if True rewrite relative posargs paths from cwd to change_dir
 */
export type ArgsArePaths =
  | boolean
  | RefReplacement
  | (ReplaceIf & {
      then?: ArgsArePaths;
      else?: ArgsArePaths;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * when executing the commands keep going even if a sub-command exits with non-zero exit code
 */
export type IgnoreErrors =
  | boolean
  | RefReplacement
  | (ReplaceIf & {
      then?: IgnoreErrors;
      else?: IgnoreErrors;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * number of times to retry a failed command (0 means no retries)
 */
export type CommandsRetry =
  | number
  | RefReplacement
  | (ReplaceIf & {
      then?: CommandsRetry;
      else?: CommandsRetry;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement;
/**
 * if set to true a failing result of this testenv will not make tox fail (instead just warn)
 */
export type IgnoreOutcome =
  | boolean
  | RefReplacement
  | (ReplaceIf & {
      then?: IgnoreOutcome;
      else?: IgnoreOutcome;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * if set to true, tox will stop executing remaining environments when this environment fails
 */
export type FailFast =
  | boolean
  | RefReplacement
  | (ReplaceIf & {
      then?: FailFast;
      else?: FailFast;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * fallback python interpreter used when no factor or explicit base_python is defined
 */
export type DefaultBasePython =
  | (Subs[] | string)
  | RefReplacement
  | (ReplaceIf & {
      then?: DefaultBasePython;
      else?: DefaultBasePython;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement
  | ListReplacement;
/**
 * file(s) containing the Python version to use (e.g. .python-version), first one found wins; used when base_python is not explicitly set and the env name has no Python factor
 */
export type BasePythonFile =
  | (Subs[] | string)
  | RefReplacement
  | (ReplaceIf & {
      then?: BasePythonFile;
      else?: BasePythonFile;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement
  | ListReplacement;
/**
 * environment identifier for python, first one found wins
 */
export type BasePython =
  | (Subs[] | string)
  | RefReplacement
  | (ReplaceIf & {
      then?: BasePython;
      else?: BasePython;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement
  | ListReplacement;
/**
 * python dependencies with optional version specifiers, as specified by PEP-440
 */
export type Deps =
  | (string | Subs[])
  | RefReplacement
  | (ReplaceIf & {
      then?: Deps;
      else?: Deps;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement
  | ListReplacement;
/**
 * dependency groups to install of the target package
 */
export type DependencyGroups =
  | Subs[]
  | RefReplacement
  | (ReplaceIf & {
      then?: DependencyGroups;
      else?: DependencyGroups;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | ListReplacement;
/**
 * extras to install of the target package
 */
export type Extras =
  | Subs[]
  | RefReplacement
  | (ReplaceIf & {
      then?: Extras;
      else?: Extras;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | ListReplacement;
/**
 * PEP 751 pylock.toml lock file path to install locked dependencies from
 */
export type Pylock =
  | string
  | RefReplacement
  | (ReplaceIf & {
      then?: Pylock;
      else?: Pylock;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement;
/**
 * commands to execute after setup (deps and package install) but before test commands
 */
export type ExtraSetupCommands =
  | (Subs[] | ReplaceObject)[]
  | RefReplacement
  | (ReplaceIf & {
      then?: ExtraSetupCommands;
      else?: ExtraSetupCommands;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * override core skip_missing_interpreters for this environment
 */
export type SkipMissingInterpreters1 =
  | boolean
  | RefReplacement
  | (ReplaceIf & {
      then?: SkipMissingInterpreters1;
      else?: SkipMissingInterpreters1;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * create virtual environments that also have access to globally installed packages.
 */
export type SystemSitePackages =
  | boolean
  | RefReplacement
  | (ReplaceIf & {
      then?: SystemSitePackages;
      else?: SystemSitePackages;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * force virtualenv to always copy rather than symlink
 */
export type AlwaysCopy =
  | boolean
  | RefReplacement
  | (ReplaceIf & {
      then?: AlwaysCopy;
      else?: AlwaysCopy;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * true if you want virtualenv to upgrade pip/wheel/setuptools to the latest version
 */
export type Download =
  | boolean
  | RefReplacement
  | (ReplaceIf & {
      then?: Download;
      else?: Download;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * PEP 440 version spec for virtualenv (e.g. virtualenv<20.22.0). When set, tox bootstraps this version in an isolated environment and runs it via subprocess, enabling Python versions incompatible with the installed virtualenv. Left empty it is derived automatically: tox pins an older virtualenv only when the installed one can no longer create the targeted Python version.
 */
export type VirtualenvSpec =
  | string
  | RefReplacement
  | (ReplaceIf & {
      then?: VirtualenvSpec;
      else?: VirtualenvSpec;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement;
/**
 * skip installation
 */
export type SkipInstall =
  | boolean
  | RefReplacement
  | (ReplaceIf & {
      then?: SkipInstall;
      else?: SkipInstall;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * use develop mode
 */
export type UseDevelop =
  | boolean
  | RefReplacement
  | (ReplaceIf & {
      then?: UseDevelop;
      else?: UseDevelop;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * package installation mode - wheel | sdist | sdist-wheel | editable | editable-legacy | deps-only | skip | external
 */
export type Package =
  | string
  | RefReplacement
  | (ReplaceIf & {
      then?: Package;
      else?: Package;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement;
/**
 * tox environment used to package
 */
export type PackageEnv1 =
  | string
  | RefReplacement
  | (ReplaceIf & {
      then?: PackageEnv1;
      else?: PackageEnv1;
      marker?: never;
      [k: string]: unknown | undefined;
    })
  | TextReplacement;

/**
 * tox configuration file (tox.toml or [tool.tox] in pyproject.toml)
 */
export interface ToxConfiguration {
  tox_root?: ToxRoot;
  /**
   * @deprecated
   * Deprecated: use 'tox_root' instead
   */
  toxinidir?:
    | string
    | RefReplacement
    | (ReplaceIf & {
        then?: ToxRoot;
        else?: ToxRoot;
        marker?: never;
        [k: string]: unknown | undefined;
      })
    | TextReplacement;
  work_dir?: WorkDir;
  /**
   * @deprecated
   * Deprecated: use 'work_dir' instead
   */
  toxworkdir?:
    | string
    | RefReplacement
    | (ReplaceIf & {
        then?: WorkDir;
        else?: WorkDir;
        marker?: never;
        [k: string]: unknown | undefined;
      })
    | TextReplacement;
  temp_dir?: TempDir;
  venv_redirect?: VenvRedirect;
  venv_redirect_env?: VenvRedirectEnv;
  env_list?: EnvList;
  /**
   * @deprecated
   * Deprecated: use 'env_list' instead
   */
  envlist?:
    | EnvListItem[]
    | RefReplacement
    | (ReplaceIf & {
        then?: EnvList;
        else?: EnvList;
        marker?: never;
        [k: string]: unknown | undefined;
      })
    | ListReplacement;
  base?: Base;
  min_version?: MinVersion;
  /**
   * @deprecated
   * Deprecated: use 'min_version' instead
   */
  minversion?:
    | string
    | RefReplacement
    | (ReplaceIf & {
        then?: MinVersion;
        else?: MinVersion;
        marker?: never;
        [k: string]: unknown | undefined;
      })
    | TextReplacement;
  provision_tox_env?: ProvisionToxEnv;
  requires?: Requires;
  labels?: Labels;
  ignore_base_python_conflict?: IgnoreBasePythonConflict;
  /**
   * @deprecated
   * Deprecated: use 'ignore_base_python_conflict' instead
   */
  ignore_basepython_conflict?:
    | boolean
    | RefReplacement
    | (ReplaceIf & {
        then?: IgnoreBasePythonConflict;
        else?: IgnoreBasePythonConflict;
        marker?: never;
        [k: string]: unknown | undefined;
      });
  skip_missing_interpreters?: SkipMissingInterpreters;
  no_package?: NoPackage;
  /**
   * @deprecated
   * Deprecated: use 'no_package' instead
   */
  skipsdist?:
    | boolean
    | RefReplacement
    | (ReplaceIf & {
        then?: NoPackage;
        else?: NoPackage;
        marker?: never;
        [k: string]: unknown | undefined;
      });
  package_env?: PackageEnv;
  /**
   * @deprecated
   * Deprecated: use 'package_env' instead
   */
  isolated_build_env?:
    | string
    | RefReplacement
    | (ReplaceIf & {
        then?: PackageEnv;
        else?: PackageEnv;
        marker?: never;
        [k: string]: unknown | undefined;
      })
    | TextReplacement;
  package_root?: PackageRoot;
  /**
   * @deprecated
   * Deprecated: use 'package_root' instead
   */
  setupdir?:
    | string
    | RefReplacement
    | (ReplaceIf & {
        then?: PackageRoot;
        else?: PackageRoot;
        marker?: never;
        [k: string]: unknown | undefined;
      })
    | TextReplacement;
  env_run_base?: EnvRunBase;
  env_pkg_base?: EnvRunBase;
  /**
   * per-environment overrides (keyed by environment name)
   */
  env?: {
    [k: string]: EnvRunBase | undefined;
  };
  /**
   * tox configuration in INI format embedded in a TOML file
   */
  legacy_tox_ini?: string;
  [k: string]: unknown | undefined;
}
/**
 * substitute the value of another configuration key
 */
export interface ReplaceRef {
  replace: 'ref';
  of?: string[];
  env?: string;
  key?: string;
  default?: string | Subs[];
  extend?: boolean;
  marker?: string;
}
/**
 * substitute the value of an environment variable
 */
export interface ReplaceEnv {
  replace: 'env';
  name: string;
  default?: TextValue;
  extend?: boolean;
  marker?: string;
}
/**
 * substitute matches of a filesystem glob pattern
 */
export interface ReplaceGlob {
  replace: 'glob';
  pattern: TextValue;
  default?: TextValue | Subs[] | ListReplacement;
  extend?: boolean;
  marker?: string;
}
/**
 * substitute the positional arguments passed to tox
 */
export interface ReplacePosargs {
  replace: 'posargs';
  default?: Subs[];
  substitute?: boolean;
  extend?: boolean;
  marker?: string;
}
/**
 * conditional substitution based on env vars, factors, or env_name
 */
export interface ReplaceIf {
  replace: 'if';
  condition: string;
  then: unknown;
  else?: unknown;
  extend?: boolean;
  marker?: string;
}
/**
 * range factor group: expands to prefix+N for N in [start, stop]
 */
export interface FactorRangeDict {
  prefix: string;
  start?: number;
  stop?: number;
  default?: string;
}
/**
 * labeled factor group for {factor:label} substitution
 */
export interface FactorLabeledDict {
  [k: string]: string[] | FactorRangeDict | FactorValuesDict | undefined;
}
/**
 * factor group with an explicit list and a default used when none of it is active
 */
export interface FactorValuesDict {
  values: string[];
  default?: string;
}
/**
 * base configuration for run environments
 *
 * This interface was referenced by `undefined`'s JSON-Schema definition
 * via the `patternProperty` "^.*$".
 */
export interface EnvRunBase {
  set_env?: SetEnv;
  /**
   * @deprecated
   * Deprecated: use 'set_env' instead
   */
  setenv?:
    | (string | SetEnvTable | SetEnvItem[])
    | RefReplacement
    | (ReplaceIf & {
        then?: SetEnv;
        else?: SetEnv;
        marker?: never;
        [k: string]: unknown | undefined;
      });
  base?: Base1;
  runner?: Runner;
  description?: Description;
  depends?: Depends;
  labels?: Labels1;
  env_dir?: EnvDir;
  /**
   * @deprecated
   * Deprecated: use 'env_dir' instead
   */
  envdir?:
    | string
    | RefReplacement
    | (ReplaceIf & {
        then?: EnvDir;
        else?: EnvDir;
        marker?: never;
        [k: string]: unknown | undefined;
      })
    | TextReplacement;
  env_tmp_dir?: EnvTmpDir;
  /**
   * @deprecated
   * Deprecated: use 'env_tmp_dir' instead
   */
  envtmpdir?:
    | string
    | RefReplacement
    | (ReplaceIf & {
        then?: EnvTmpDir;
        else?: EnvTmpDir;
        marker?: never;
        [k: string]: unknown | undefined;
      })
    | TextReplacement;
  env_log_dir?: EnvLogDir;
  /**
   * @deprecated
   * Deprecated: use 'env_log_dir' instead
   */
  envlogdir?:
    | string
    | RefReplacement
    | (ReplaceIf & {
        then?: EnvLogDir;
        else?: EnvLogDir;
        marker?: never;
        [k: string]: unknown | undefined;
      })
    | TextReplacement;
  suicide_timeout?: SuicideTimeout;
  interrupt_timeout?: InterruptTimeout;
  terminate_timeout?: TerminateTimeout;
  platform?: Platform;
  pass_env?: PassEnv;
  /**
   * @deprecated
   * Deprecated: use 'pass_env' instead
   */
  passenv?:
    | Subs[]
    | RefReplacement
    | (ReplaceIf & {
        then?: PassEnv;
        else?: PassEnv;
        marker?: never;
        [k: string]: unknown | undefined;
      })
    | ListReplacement;
  disallow_pass_env?: DisallowPassEnv;
  parallel_show_output?: ParallelShowOutput;
  recreate?: Recreate;
  allowlist_externals?: AllowlistExternals;
  list_dependencies_command?: ListDependenciesCommand;
  pip_pre?: PipPre;
  install_command?: InstallCommand;
  constraints?: Constraints;
  constrain_package_deps?: ConstrainPackageDeps;
  use_frozen_constraints?: UseFrozenConstraints;
  commands_pre?: CommandsPre;
  commands?: Commands;
  commands_post?: CommandsPost;
  interrupt_post_commands?: InterruptPostCommands;
  recreate_commands?: RecreateCommands;
  change_dir?: ChangeDir;
  /**
   * @deprecated
   * Deprecated: use 'change_dir' instead
   */
  changedir?:
    | string
    | RefReplacement
    | (ReplaceIf & {
        then?: ChangeDir;
        else?: ChangeDir;
        marker?: never;
        [k: string]: unknown | undefined;
      })
    | TextReplacement;
  args_are_paths?: ArgsArePaths;
  ignore_errors?: IgnoreErrors;
  commands_retry?: CommandsRetry;
  ignore_outcome?: IgnoreOutcome;
  fail_fast?: FailFast;
  default_base_python?: DefaultBasePython;
  base_python_file?: BasePythonFile;
  base_python?: BasePython;
  /**
   * @deprecated
   * Deprecated: use 'base_python' instead
   */
  basepython?:
    | (Subs[] | string)
    | RefReplacement
    | (ReplaceIf & {
        then?: BasePython;
        else?: BasePython;
        marker?: never;
        [k: string]: unknown | undefined;
      })
    | TextReplacement
    | ListReplacement;
  deps?: Deps;
  dependency_groups?: DependencyGroups;
  extras?: Extras;
  pylock?: Pylock;
  extra_setup_commands?: ExtraSetupCommands;
  skip_missing_interpreters?: SkipMissingInterpreters1;
  system_site_packages?: SystemSitePackages;
  /**
   * @deprecated
   * Deprecated: use 'system_site_packages' instead
   */
  sitepackages?:
    | boolean
    | RefReplacement
    | (ReplaceIf & {
        then?: SystemSitePackages;
        else?: SystemSitePackages;
        marker?: never;
        [k: string]: unknown | undefined;
      });
  always_copy?: AlwaysCopy;
  /**
   * @deprecated
   * Deprecated: use 'always_copy' instead
   */
  alwayscopy?:
    | boolean
    | RefReplacement
    | (ReplaceIf & {
        then?: AlwaysCopy;
        else?: AlwaysCopy;
        marker?: never;
        [k: string]: unknown | undefined;
      });
  download?: Download;
  virtualenv_spec?: VirtualenvSpec;
  skip_install?: SkipInstall;
  use_develop?: UseDevelop;
  /**
   * @deprecated
   * Deprecated: use 'use_develop' instead
   */
  usedevelop?:
    | boolean
    | RefReplacement
    | (ReplaceIf & {
        then?: UseDevelop;
        else?: UseDevelop;
        marker?: never;
        [k: string]: unknown | undefined;
      });
  package?: Package;
  package_env?: PackageEnv1;
  [k: string]: unknown | undefined;
}
export interface SetEnvTable {
  [k: string]: SetEnvValue | undefined;
}
/**
 * substitute the value of an environment variable
 */
export interface SetEnvReplaceEnv {
  replace: 'env';
  name: string;
  default?: SetEnvText;
  extend?: boolean;
  marker?: string;
}
/**
 * substitute matches of a filesystem glob pattern
 */
export interface SetEnvReplaceGlob {
  replace: 'glob';
  pattern: SetEnvText;
  default?: SetEnvText;
  extend?: boolean;
  marker?: string;
}
/**
 * the set_env of another configuration section
 */
export interface SetEnvRef {
  replace: 'ref';
  of: string[];
  default?: string | Subs[];
  extend?: boolean;
}
