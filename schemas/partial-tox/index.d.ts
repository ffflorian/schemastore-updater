/* eslint-disable */

/**
 * Schema for the [tool.tox] section in pyproject.toml
 */
export type ToxConfigurationInPyprojectToml = ToxConfiguration;
/**
 * the root directory (where the configuration file is found)
 */
export type ToxRoot =
  | string
  | (RefReplacement & {
      name?: never;
      pattern?: never;
    })
  | (ReplaceIf & {
      then?: ToxRoot;
      else?: ToxRoot;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      name?: never;
      pattern?: never;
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
        })
      | ReplaceIf
    ) & {
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * a replacement that yields a list of strings
 */
export type ListReplacement = (
  | ReplacePosargs
  | (ReplaceGlob & {
      extend: true;
    })
) & {
  marker?: never;
  [k: string]: unknown | undefined;
};
/**
 * a replacement that yields text
 */
export type TextReplacement = (
  | ReplaceEnv
  | (ReplaceGlob & {
      extend?: false;
    })
) & {
  marker?: never;
  [k: string]: unknown | undefined;
};
/**
 * working directory
 */
export type WorkDir =
  | string
  | (RefReplacement & {
      name?: never;
      pattern?: never;
    })
  | (ReplaceIf & {
      then?: WorkDir;
      else?: WorkDir;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      name?: never;
      pattern?: never;
    })
  | TextReplacement;
/**
 * a folder for temporary files (is not cleaned at start)
 */
export type TempDir =
  | string
  | (RefReplacement & {
      name?: never;
      pattern?: never;
    })
  | (ReplaceIf & {
      then?: TempDir;
      else?: TempDir;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      name?: never;
      pattern?: never;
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
  | (RefReplacement & {
      name?: never;
      pattern?: never;
    })
  | (ReplaceIf & {
      then?: VenvRedirectEnv;
      else?: VenvRedirectEnv;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      name?: never;
      pattern?: never;
    })
  | TextReplacement;
/**
 * define environments to automatically run
 */
export type EnvList =
  | EnvListItem[]
  | (RefReplacement & {
      pattern?: never;
      substitute?: never;
    })
  | (ReplaceIf & {
      then?: EnvList;
      else?: EnvList;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      pattern?: never;
      substitute?: never;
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
      condition?: never;
      default?: never;
      else?: never;
      env?: never;
      extend?: never;
      key?: never;
      marker?: never;
      name?: never;
      of?: never;
      pattern?: never;
      prefix?: never;
      replace?: never;
      start?: never;
      stop?: never;
      substitute?: never;
      then?: never;
    }
  | (FactorRangeDict & {
      condition?: never;
      else?: never;
      env?: never;
      exclude?: never;
      extend?: never;
      key?: never;
      marker?: never;
      name?: never;
      of?: never;
      pattern?: never;
      product?: never;
      replace?: never;
      substitute?: never;
      then?: never;
    })
  | FactorLabeledDict;
export type ProductFactorGroup = string[] | FactorRangeDict | FactorLabeledDict;
/**
 * inherit missing keys from these sections
 */
export type Base =
  | Subs[]
  | (RefReplacement & {
      pattern?: never;
      substitute?: never;
    })
  | (ReplaceIf & {
      then?: Base;
      else?: Base;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      pattern?: never;
      substitute?: never;
    })
  | ListReplacement;
/**
 * Define the minimal tox version required to run
 */
export type MinVersion =
  | string
  | (RefReplacement & {
      name?: never;
      pattern?: never;
    })
  | (ReplaceIf & {
      then?: MinVersion;
      else?: MinVersion;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      name?: never;
      pattern?: never;
    })
  | TextReplacement;
/**
 * Name of the virtual environment used to provision a tox.
 */
export type ProvisionToxEnv =
  | string
  | (RefReplacement & {
      name?: never;
      pattern?: never;
    })
  | (ReplaceIf & {
      then?: ProvisionToxEnv;
      else?: ProvisionToxEnv;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      name?: never;
      pattern?: never;
    })
  | TextReplacement;
/**
 * Dependencies the Python environment hosting tox must satisfy, provisioned when missing
 */
export type Requires =
  | Subs[]
  | (RefReplacement & {
      pattern?: never;
      substitute?: never;
    })
  | (ReplaceIf & {
      then?: Requires;
      else?: Requires;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      pattern?: never;
      substitute?: never;
    })
  | ListReplacement;
/**
 * core labels
 */
export type ToxConfigurationLabels =
  | {
      [k: string]: AdditionalProperties | undefined;
    }
  | RefReplacement
  | (ReplaceIf & {
      then?: ToxConfigurationLabels;
      else?: ToxConfigurationLabels;
      marker?: never;
      [k: string]: unknown | undefined;
    });
export type AdditionalProperties =
  | EnvListItem[]
  | (RefReplacement & {
      pattern?: never;
      substitute?: never;
    })
  | (ReplaceIf & {
      then?: AdditionalProperties;
      else?: AdditionalProperties;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      pattern?: never;
      substitute?: never;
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
export type ToxConfigurationSkipMissingInterpreters =
  | boolean
  | RefReplacement
  | (ReplaceIf & {
      then?: ToxConfigurationSkipMissingInterpreters;
      else?: ToxConfigurationSkipMissingInterpreters;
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
  | (RefReplacement & {
      name?: never;
      pattern?: never;
    })
  | (ReplaceIf & {
      then?: PackageEnv;
      else?: PackageEnv;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      name?: never;
      pattern?: never;
    })
  | TextReplacement;
/**
 * indicates where the packaging root file exists (historically setup.py file or pyproject.toml now)
 */
export type PackageRoot =
  | string
  | (RefReplacement & {
      name?: never;
      pattern?: never;
    })
  | (ReplaceIf & {
      then?: PackageRoot;
      else?: PackageRoot;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      name?: never;
      pattern?: never;
    })
  | TextReplacement;
/**
 * environment variables to set when running commands in the tox environment
 */
export type SetEnv =
  | string
  | SetEnvTable
  | SetEnvItem[]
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
  | (SetEnvReplaceEnv & {
      value?: never;
    })
  | (ReplaceRef & {
      value?: never;
    })
  | (SetEnvReplaceGlob & {
      value?: never;
    })
  | (ReplaceIf & {
      then?: SetEnvValue;
      else?: SetEnvValue;
      marker?: '';
      [k: string]: unknown | undefined;
    } & {
      value?: never;
    })
  | (ReplaceIf & {
      then?: SetEnvText;
      else?: SetEnvText;
      marker: string;
      [k: string]: unknown | undefined;
    } & {
      value?: never;
    })
  /**
   * a value set only where the marker holds
   */
  | {
      value: SetEnvText;
      marker?: string;
      condition?: never;
      default?: never;
      else?: never;
      env?: never;
      extend?: never;
      key?: never;
      name?: never;
      of?: never;
      pattern?: never;
      replace?: never;
      then?: never;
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
  | (SetEnvRef & {
      condition?: never;
      else?: never;
      marker?: never;
      then?: never;
    })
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
  /**
   * an empty branch, which adds nothing
   */
  | ''
  | SetEnvRef
  | (ReplaceIf & {
      then?: SetEnvEntries;
      else?: SetEnvEntries;
      marker?: never;
      [k: string]: unknown | undefined;
    });
/**
 * the tox execute used to evaluate this environment
 */
export type Runner =
  | string
  | (RefReplacement & {
      name?: never;
      pattern?: never;
    })
  | (ReplaceIf & {
      then?: Runner;
      else?: Runner;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      name?: never;
      pattern?: never;
    })
  | TextReplacement;
/**
 * description attached to the tox environment
 */
export type Description =
  | string
  | (RefReplacement & {
      name?: never;
      pattern?: never;
    })
  | (ReplaceIf & {
      then?: Description;
      else?: Description;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      name?: never;
      pattern?: never;
    })
  | TextReplacement;
/**
 * tox environments that this environment depends on (must be run after those)
 */
export type Depends =
  | EnvListItem[]
  | (RefReplacement & {
      pattern?: never;
      substitute?: never;
    })
  | (ReplaceIf & {
      then?: Depends;
      else?: Depends;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      pattern?: never;
      substitute?: never;
    })
  | ListReplacement;
/**
 * labels attached to the tox environment
 */
export type EnvRunBaseLabels =
  | Subs[]
  | (RefReplacement & {
      pattern?: never;
      substitute?: never;
    })
  | (ReplaceIf & {
      then?: EnvRunBaseLabels;
      else?: EnvRunBaseLabels;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      pattern?: never;
      substitute?: never;
    })
  | ListReplacement;
/**
 * directory assigned to the tox environment
 */
export type EnvDir =
  | string
  | (RefReplacement & {
      name?: never;
      pattern?: never;
    })
  | (ReplaceIf & {
      then?: EnvDir;
      else?: EnvDir;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      name?: never;
      pattern?: never;
    })
  | TextReplacement;
/**
 * a folder that is always reset at the start of the run
 */
export type EnvTmpDir =
  | string
  | (RefReplacement & {
      name?: never;
      pattern?: never;
    })
  | (ReplaceIf & {
      then?: EnvTmpDir;
      else?: EnvTmpDir;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      name?: never;
      pattern?: never;
    })
  | TextReplacement;
/**
 * a folder for logging where tox will put logs of tool invocation
 */
export type EnvLogDir =
  | string
  | (RefReplacement & {
      name?: never;
      pattern?: never;
    })
  | (ReplaceIf & {
      then?: EnvLogDir;
      else?: EnvLogDir;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      name?: never;
      pattern?: never;
    })
  | TextReplacement;
/**
 * timeout to allow process to exit before sending SIGINT
 */
export type SuicideTimeout =
  | number
  | (RefReplacement & {
      name?: never;
      pattern?: never;
    })
  | (ReplaceIf & {
      then?: SuicideTimeout;
      else?: SuicideTimeout;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      name?: never;
      pattern?: never;
    })
  | TextReplacement;
/**
 * timeout before sending SIGTERM after SIGINT
 */
export type InterruptTimeout =
  | number
  | (RefReplacement & {
      name?: never;
      pattern?: never;
    })
  | (ReplaceIf & {
      then?: InterruptTimeout;
      else?: InterruptTimeout;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      name?: never;
      pattern?: never;
    })
  | TextReplacement;
/**
 * timeout before sending SIGKILL after SIGTERM
 */
export type TerminateTimeout =
  | number
  | (RefReplacement & {
      name?: never;
      pattern?: never;
    })
  | (ReplaceIf & {
      then?: TerminateTimeout;
      else?: TerminateTimeout;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      name?: never;
      pattern?: never;
    })
  | TextReplacement;
/**
 * run on platforms that match this regular expression (empty means any platform)
 */
export type Platform =
  | string
  | (RefReplacement & {
      name?: never;
      pattern?: never;
    })
  | (ReplaceIf & {
      then?: Platform;
      else?: Platform;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      name?: never;
      pattern?: never;
    })
  | TextReplacement;
/**
 * environment variables to pass on to the tox environment
 */
export type PassEnv =
  | Subs[]
  | (RefReplacement & {
      pattern?: never;
      substitute?: never;
    })
  | (ReplaceIf & {
      then?: PassEnv;
      else?: PassEnv;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      pattern?: never;
      substitute?: never;
    })
  | ListReplacement;
/**
 * environment variable patterns to exclude after pass_env glob expansion
 */
export type DisallowPassEnv =
  | Subs[]
  | (RefReplacement & {
      pattern?: never;
      substitute?: never;
    })
  | (ReplaceIf & {
      then?: DisallowPassEnv;
      else?: DisallowPassEnv;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      pattern?: never;
      substitute?: never;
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
  | (RefReplacement & {
      pattern?: never;
      substitute?: never;
    })
  | (ReplaceIf & {
      then?: AllowlistExternals;
      else?: AllowlistExternals;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      pattern?: never;
      substitute?: never;
    })
  | ListReplacement;
/**
 * command used to list installed packages
 */
export type ListDependenciesCommand =
  | Subs[]
  | (RefReplacement & {
      pattern?: never;
      substitute?: never;
    })
  | (ReplaceIf & {
      then?: ListDependenciesCommand;
      else?: ListDependenciesCommand;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      pattern?: never;
      substitute?: never;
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
  | (RefReplacement & {
      pattern?: never;
      substitute?: never;
    })
  | (ReplaceIf & {
      then?: InstallCommand;
      else?: InstallCommand;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      pattern?: never;
      substitute?: never;
    })
  | ListReplacement;
/**
 * constraints to apply to installed python dependencies
 */
export type Constraints =
  | string
  | (RefReplacement & {
      name?: never;
      pattern?: never;
    })
  | (ReplaceIf & {
      then?: Constraints;
      else?: Constraints;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      name?: never;
      pattern?: never;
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
  | (RefReplacement & {
      name?: never;
      pattern?: never;
    })
  | (ReplaceIf & {
      then?: ChangeDir;
      else?: ChangeDir;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      name?: never;
      pattern?: never;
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
  | (RefReplacement & {
      name?: never;
      pattern?: never;
    })
  | (ReplaceIf & {
      then?: CommandsRetry;
      else?: CommandsRetry;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      name?: never;
      pattern?: never;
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
  | Subs[]
  | string
  | (RefReplacement & {
      name?: never;
      pattern?: never;
      substitute?: never;
    })
  | (ReplaceIf & {
      then?: DefaultBasePython;
      else?: DefaultBasePython;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      name?: never;
      pattern?: never;
      substitute?: never;
    })
  | TextReplacement
  | ListReplacement;
/**
 * file(s) containing the Python version to use (e.g. .python-version), first one found wins; used when base_python is not explicitly set and the env name has no Python factor
 */
export type BasePythonFile =
  | Subs[]
  | string
  | (RefReplacement & {
      name?: never;
      pattern?: never;
      substitute?: never;
    })
  | (ReplaceIf & {
      then?: BasePythonFile;
      else?: BasePythonFile;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      name?: never;
      pattern?: never;
      substitute?: never;
    })
  | TextReplacement
  | ListReplacement;
/**
 * environment identifier for python, first one found wins
 */
export type BasePython =
  | Subs[]
  | string
  | (RefReplacement & {
      name?: never;
      pattern?: never;
      substitute?: never;
    })
  | (ReplaceIf & {
      then?: BasePython;
      else?: BasePython;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      name?: never;
      pattern?: never;
      substitute?: never;
    })
  | TextReplacement
  | ListReplacement;
/**
 * python dependencies with optional version specifiers, as specified by PEP-440
 */
export type Deps =
  | string
  | Subs[]
  | (RefReplacement & {
      name?: never;
      pattern?: never;
      substitute?: never;
    })
  | (ReplaceIf & {
      then?: Deps;
      else?: Deps;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      name?: never;
      pattern?: never;
      substitute?: never;
    })
  | TextReplacement
  | ListReplacement;
/**
 * dependency groups to install of the target package
 */
export type DependencyGroups =
  | Subs[]
  | (RefReplacement & {
      pattern?: never;
      substitute?: never;
    })
  | (ReplaceIf & {
      then?: DependencyGroups;
      else?: DependencyGroups;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      pattern?: never;
      substitute?: never;
    })
  | ListReplacement;
/**
 * extras to install of the target package
 */
export type Extras =
  | Subs[]
  | (RefReplacement & {
      pattern?: never;
      substitute?: never;
    })
  | (ReplaceIf & {
      then?: Extras;
      else?: Extras;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      pattern?: never;
      substitute?: never;
    })
  | ListReplacement;
/**
 * PEP 751 pylock.toml lock file path to install locked dependencies from
 */
export type Pylock =
  | string
  | (RefReplacement & {
      name?: never;
      pattern?: never;
    })
  | (ReplaceIf & {
      then?: Pylock;
      else?: Pylock;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      name?: never;
      pattern?: never;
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
export type EnvRunBaseSkipMissingInterpreters =
  | boolean
  | RefReplacement
  | (ReplaceIf & {
      then?: EnvRunBaseSkipMissingInterpreters;
      else?: EnvRunBaseSkipMissingInterpreters;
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
  | (RefReplacement & {
      name?: never;
      pattern?: never;
    })
  | (ReplaceIf & {
      then?: VirtualenvSpec;
      else?: VirtualenvSpec;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      name?: never;
      pattern?: never;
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
  | (RefReplacement & {
      name?: never;
      pattern?: never;
    })
  | (ReplaceIf & {
      then?: Package;
      else?: Package;
      marker?: never;
      [k: string]: unknown | undefined;
    } & {
      default?: never;
      name?: never;
      pattern?: never;
    })
  | TextReplacement;

/**
 * tox configuration file (tox.toml or [tool.tox] in pyproject.toml)
 */
export interface ToxConfiguration {
  tox_root?: ToxRoot;
  /**
   * Deprecated: use 'tox_root' instead
   * @deprecated
   */
  toxinidir?: ToxRoot;
  work_dir?: WorkDir;
  /**
   * Deprecated: use 'work_dir' instead
   * @deprecated
   */
  toxworkdir?: WorkDir;
  temp_dir?: TempDir;
  venv_redirect?: VenvRedirect;
  venv_redirect_env?: VenvRedirectEnv;
  env_list?: EnvList;
  /**
   * Deprecated: use 'env_list' instead
   * @deprecated
   */
  envlist?: EnvList;
  base?: Base;
  min_version?: MinVersion;
  /**
   * Deprecated: use 'min_version' instead
   * @deprecated
   */
  minversion?: MinVersion;
  provision_tox_env?: ProvisionToxEnv;
  requires?: Requires;
  labels?: ToxConfigurationLabels;
  ignore_base_python_conflict?: IgnoreBasePythonConflict;
  /**
   * Deprecated: use 'ignore_base_python_conflict' instead
   * @deprecated
   */
  ignore_basepython_conflict?: IgnoreBasePythonConflict;
  skip_missing_interpreters?: ToxConfigurationSkipMissingInterpreters;
  no_package?: NoPackage;
  /**
   * Deprecated: use 'no_package' instead
   * @deprecated
   */
  skipsdist?: NoPackage;
  package_env?: PackageEnv;
  /**
   * Deprecated: use 'package_env' instead
   * @deprecated
   */
  isolated_build_env?: PackageEnv;
  package_root?: PackageRoot;
  /**
   * Deprecated: use 'package_root' instead
   * @deprecated
   */
  setupdir?: PackageRoot;
  /**
   * base configuration for run environments
   */
  env_run_base?: EnvRunBase;
  /**
   * base configuration for packaging environments
   */
  env_pkg_base?: EnvRunBase;
  /**
   * per-environment overrides (keyed by environment name)
   */
  env?: {
    /**
     * base configuration for run environments
     */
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
  /**
   * @default false
   */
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
  prefix?: never;
  [k: string]:
    | string[]
    | (FactorRangeDict & {
        values?: never;
      })
    | (FactorValuesDict & {
        prefix?: never;
        start?: never;
        stop?: never;
      })
    | undefined;
}
/**
 * factor group with an explicit list and a default used when none of it is active
 */
export interface FactorValuesDict {
  values: string[];
  default?: string;
}
export interface EnvRunBase {
  set_env?: SetEnv;
  /**
   * Deprecated: use 'set_env' instead
   * @deprecated
   */
  setenv?: SetEnv;
  base?: Base;
  runner?: Runner;
  description?: Description;
  depends?: Depends;
  labels?: EnvRunBaseLabels;
  env_dir?: EnvDir;
  /**
   * Deprecated: use 'env_dir' instead
   * @deprecated
   */
  envdir?: EnvDir;
  env_tmp_dir?: EnvTmpDir;
  /**
   * Deprecated: use 'env_tmp_dir' instead
   * @deprecated
   */
  envtmpdir?: EnvTmpDir;
  env_log_dir?: EnvLogDir;
  /**
   * Deprecated: use 'env_log_dir' instead
   * @deprecated
   */
  envlogdir?: EnvLogDir;
  suicide_timeout?: SuicideTimeout;
  interrupt_timeout?: InterruptTimeout;
  terminate_timeout?: TerminateTimeout;
  platform?: Platform;
  pass_env?: PassEnv;
  /**
   * Deprecated: use 'pass_env' instead
   * @deprecated
   */
  passenv?: PassEnv;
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
   * Deprecated: use 'change_dir' instead
   * @deprecated
   */
  changedir?: ChangeDir;
  args_are_paths?: ArgsArePaths;
  ignore_errors?: IgnoreErrors;
  commands_retry?: CommandsRetry;
  ignore_outcome?: IgnoreOutcome;
  fail_fast?: FailFast;
  default_base_python?: DefaultBasePython;
  base_python_file?: BasePythonFile;
  base_python?: BasePython;
  /**
   * Deprecated: use 'base_python' instead
   * @deprecated
   */
  basepython?: BasePython;
  deps?: Deps;
  dependency_groups?: DependencyGroups;
  extras?: Extras;
  pylock?: Pylock;
  extra_setup_commands?: ExtraSetupCommands;
  skip_missing_interpreters?: EnvRunBaseSkipMissingInterpreters;
  system_site_packages?: SystemSitePackages;
  /**
   * Deprecated: use 'system_site_packages' instead
   * @deprecated
   */
  sitepackages?: SystemSitePackages;
  always_copy?: AlwaysCopy;
  /**
   * Deprecated: use 'always_copy' instead
   * @deprecated
   */
  alwayscopy?: AlwaysCopy;
  download?: Download;
  virtualenv_spec?: VirtualenvSpec;
  skip_install?: SkipInstall;
  use_develop?: UseDevelop;
  /**
   * Deprecated: use 'use_develop' instead
   * @deprecated
   */
  usedevelop?: UseDevelop;
  package?: Package;
  package_env?: PackageEnv;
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
