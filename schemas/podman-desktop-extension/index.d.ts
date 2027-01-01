/* eslint-disable */

/**
 * Schema for Podman Desktop extension package.json files
 */
export type PodmanDesktopExtensionManifest = JSONSchemaForNPMPackageJsonFiles & {
  name: string;
  displayName: string;
  version: string;
  publisher: string;
  description: string;
  main?: string;
  icon?:
    | string
    | {
        light: string;
        dark: string;
      };
  extensionDependencies?: string[];
  extensionPack?: string[];
  engines?: {
    'podman-desktop'?: string;
  };
  contributes?: {
    configuration?: {
      type?: string | string[];
      title: string;
      description?: string;
      properties?: {
        [k: string]:
          | {
              id?: string;
              type?:
                | 'markdown'
                | 'string'
                | 'number'
                | 'integer'
                | 'boolean'
                | 'null'
                | 'array'
                | 'object'
                | ('markdown' | 'string' | 'number' | 'integer' | 'boolean' | 'null' | 'array' | 'object')[];
              default?: unknown;
              group?: string;
              description?: string;
              placeholder?: string;
              markdownDescription?: string;
              minimum?: number;
              maximum?: number | string;
              format?: string;
              step?: number;
              scope?:
                | 'DEFAULT'
                | 'ContainerConnection'
                | 'KubernetesConnection'
                | 'VmConnection'
                | 'ContainerProviderConnectionFactory'
                | 'KubernetesProviderConnectionFactory'
                | 'VmProviderConnectionFactory'
                | 'DockerCompatibility'
                | 'Onboarding'
                | (
                    | 'DEFAULT'
                    | 'ContainerConnection'
                    | 'KubernetesConnection'
                    | 'VmConnection'
                    | 'ContainerProviderConnectionFactory'
                    | 'KubernetesProviderConnectionFactory'
                    | 'VmProviderConnectionFactory'
                    | 'DockerCompatibility'
                    | 'Onboarding'
                  )[];
              readonly?: boolean;
              hidden?: boolean;
              enum?: string[];
              when?: string;
              experimental?: {
                githubDiscussionLink?: string;
                image?: string;
              };
            }
          | undefined;
      };
      scope?:
        | 'DEFAULT'
        | 'ContainerConnection'
        | 'KubernetesConnection'
        | 'VmConnection'
        | 'ContainerProviderConnectionFactory'
        | 'KubernetesProviderConnectionFactory'
        | 'VmProviderConnectionFactory'
        | 'DockerCompatibility'
        | 'Onboarding';
      extension?: {
        id: string;
      };
    };
    commands?: {
      command?: string;
      title?: string;
      category?: string;
      description?: string;
      icon?:
        | string
        | {
            light: string;
            dark: string;
          };
      keybinding?: string;
      enablement?: string;
    }[];
    menus?: {
      [k: string]:
        | {
            command: string;
            title: string;
            when?: string;
            disabled?: string;
            icon?: string;
          }[]
        | undefined;
    };
    icons?: {
      [k: string]:
        | {
            description?: string;
            default?: {
              fontPath?: string;
              fontCharacter: string;
            };
          }
        | undefined;
    };
    themes?: {
      id: string;
      name: string;
      parent: string;
      colors: {
        [k: string]: string | undefined;
      };
    }[];
    views?: {
      [k: string]:
        | (
            | {
                when?: string;
                icon: string;
                badge?: never;
              }
            | {
                when?: string;
                badge: {
                  label: string;
                  color?:
                    | string
                    | {
                        light: string;
                        dark: string;
                      };
                };
                icon?: never;
              }
          )[]
        | undefined;
    };
    onboarding?: {
      title: string;
      priority?: number;
      description?: string;
      media?: {
        path: string;
        altText: string;
      };
      steps: {
        id: string;
        title: string;
        description?: string;
        media?: {
          path: string;
          altText: string;
        };
        command?: string;
        completionEvents?: string[];
        content?: {
          value: string;
          highlight?: boolean;
          when?: string;
        }[][];
        component?: 'createContainerProviderConnection' | 'createKubernetesProviderConnection';
        when?: string;
        status?: 'completed' | 'failed' | 'skipped';
        state?: 'completed' | 'failed';
      }[];
      enablement: string;
    };
    features?: string[];
  };
  [k: string]: unknown | undefined;
};
export type License =
  | (string & {})
  | 'AGPL-3.0-only'
  | 'Apache-2.0'
  | 'BSD-2-Clause'
  | 'BSD-3-Clause'
  | 'BSL-1.0'
  | 'CC0-1.0'
  | 'CDDL-1.0'
  | 'CDDL-1.1'
  | 'EPL-1.0'
  | 'EPL-2.0'
  | 'GPL-2.0-only'
  | 'GPL-3.0-only'
  | 'ISC'
  | 'LGPL-2.0-only'
  | 'LGPL-2.1-only'
  | 'LGPL-2.1-or-later'
  | 'LGPL-3.0-only'
  | 'LGPL-3.0-or-later'
  | 'MIT'
  | 'MPL-2.0'
  | 'MS-PL'
  | 'UNLICENSED';
/**
 * A person who has been involved in creating or maintaining this package.
 */
export type Person =
  | {
      name: string;
      url?: string;
      email?: string;
      [k: string]: unknown | undefined;
    }
  | string;
/**
 * The module path that is resolved when this specifier is imported. Set to `null` to disallow importing this module.
 */
export type PackageExportsEntryPath = null | string;
export type PackageExportsEntryOrFallback = PackageExportsEntry | PackageExportsFallback;
export type PackageExportsEntry = PackageExportsEntryPath | PackageExportsEntryObject;
/**
 * Used to allow fallbacks in case this environment doesn't support the preceding entries.
 */
export type PackageExportsFallback = PackageExportsEntryOrFallback[];
export type PackageImportsEntryOrFallback = PackageImportsEntry | PackageImportsFallback;
export type PackageImportsEntry = PackageImportsEntryPath | PackageImportsEntryObject;
/**
 * The module path that is resolved when this specifier is imported. Set to `null` to disallow importing this module.
 */
export type PackageImportsEntryPath = string | null;
/**
 * Used to allow fallbacks in case this environment doesn't support the preceding entries.
 */
export type PackageImportsFallback = PackageImportsEntryOrFallback[];
/**
 * URL to a website with details about how to fund the package.
 */
export type FundingUrl = string;
/**
 * Run AFTER the package is published.
 */
export type ScriptsPublishAfter = string;
/**
 * Run AFTER the package is installed.
 */
export type ScriptsInstallAfter = string;
/**
 * Run BEFORE the package is uninstalled.
 */
export type ScriptsUninstallBefore = string;
/**
 * Run BEFORE bump the package version.
 */
export type ScriptsVersionBefore = string;
/**
 * Run by the 'npm test' command.
 */
export type ScriptsTest = string;
/**
 * Run by the 'npm stop' command.
 */
export type ScriptsStop = string;
/**
 * Run by the 'npm start' command.
 */
export type ScriptsStart = string;
/**
 * Run by the 'npm restart' command. Note: 'npm restart' will run the stop and start scripts if no restart script is provided.
 */
export type ScriptsRestart = string;
export type StringOrStringArray = string | string[];
/**
 * ESLint supports the use of third-party plugins. Before using the plugin, you have to install it using npm.
 */
export type Plugins = string[];
/**
 * ESLint comes with a large number of rules. You can modify which rules your project uses either using configuration comments or configuration files.
 */
export type Rules = PossibleErrors &
  BestPractices &
  StrictMode &
  Variables &
  NodeAndCommonJs &
  StylisticIssues &
  EcmaScript6 &
  Legacy &
  PartialEslintPlugins;
export type EslintrcRule =
  | number
  /**
   * ESLint rule
   *
   * "off" - turns the rule off
   * "warn" - turn the rule on as a warning (doesn't affect exit code)
   * "error" - turn the rule on as an error (exit code is 1 when triggered)
   *
   */
  | ('off' | 'warn' | 'error')
  | unknown[];
/**
 * ESLint rule
 *
 * 0 - turns the rule off
 * 1 - turn the rule on as a warning (doesn't affect exit code)
 * 2 - turn the rule on as an error (exit code is 1 when triggered)
 *
 */
export type RuleNumber = number;
/**
 * ESLint rule
 *
 * "off" - turns the rule off
 * "warn" - turn the rule on as a warning (doesn't affect exit code)
 * "error" - turn the rule on as an error (exit code is 1 when triggered)
 *
 */
export type RuleString = 'off' | 'warn' | 'error';
/**
 * Allows to override configuration for files and folders, specified by glob patterns
 */
export type Overrides = {
  /**
   * Glob pattern for files to apply 'overrides' configuration, relative to the directory of the config file
   */
  files: string | [string, ...string[]];
  /**
   * If you want to extend a specific configuration file, you can use the extends property and specify the path to the file. The path can be either relative or absolute.
   */
  extends?: StringOrStringArray;
  /**
   * If a file matches any of the 'excludedFiles' glob patterns, the 'overrides' configuration won't apply
   */
  excludedFiles?: StringOrStringArray;
  ecmaFeatures?: EcmaFeatures;
  env?: Env;
  globals?: Globals;
  parser?: string;
  parserOptions?: ParserOptions;
  plugins?: Plugins;
  /**
   * To specify a processor, specify the plugin name and processor name joined by a forward slash
   */
  processor?: string;
  rules?: Rules;
  settings?: Settings;
  overrides?: Overrides;
}[];
export type SchemaForPrettierrc = (OptionsDefinition & OverridesDefinition) | string;
export type ExtendsEntry = string | JSONSchemaForTheStylelintConfigurationFiles;
export type SimpleArrayStringRule = string[];
/**
 * Files that provide additional information (like animations, custom properties and custom media queries) to rules that check for unknown things.
 * https://stylelint.io/user-guide/configure#referencefiles
 */
export type ReferenceFiles = ReferenceFilesEntry | ReferenceFilesEntry[];
export type ReferenceFilesEntry =
  | string
  | {
      /**
       * A glob or array of globs that specify which files to parse
       */
      files: SimpleStringOrArrayStringRule;
      /**
       * A custom syntax to parse non-CSS reference files with
       */
      customSyntax?: string;
      /**
       * A PostCSS plugin to bundle CSS reference files with, e.g. postcss-import
       */
      loader?: string;
      [k: string]: unknown | undefined;
    };
export type SimpleStringOrArrayStringRule = string | SimpleArrayStringRule;
export type Directionality = 'top-to-bottom' | 'bottom-to-top' | 'left-to-right' | 'right-to-left';
export type AllRules = AtRule &
  Block &
  StylelintrcColor &
  Comment &
  CustomMedia &
  CustomProperty &
  Declaration &
  DeclarationBlock &
  Font &
  Function &
  GeneralSheet &
  KeyframeDeclaration &
  Length &
  Lightness &
  MediaFeature &
  MediaQuery &
  MediaQueryList &
  Number &
  Property &
  RootRule &
  StylelintrcRule &
  Selector &
  SelectorList &
  ShorthandProperty &
  String &
  StylelintDisableComment &
  Time &
  Unit &
  Value &
  ValueList;
export type StringListRule = null | string | (string | SimpleArrayStringRule | CoreRule)[];
export type ArrayStringRule =
  | null
  | string
  | [
      [] | {[k: string]: never} | SimpleArrayStringRule | CoreRule,
      ...([] | {[k: string]: never} | SimpleArrayStringRule | CoreRule)[]
    ];
export type BooleanRule = null | boolean | [boolean | CoreRule, boolean | CoreRule];
export type LowerUpperRule =
  | null
  | 'lower'
  | 'upper'
  | []
  | ['lower' | 'upper' | {[k: string]: never} | CoreRule, 'lower' | 'upper' | {[k: string]: never} | CoreRule];
export type AlwaysMultiLineRule =
  | null
  | 'always'
  | 'always-multi-line'
  | []
  | [
      'always' | 'always-multi-line' | {[k: string]: never} | CoreRule,
      'always' | 'always-multi-line' | {[k: string]: never} | CoreRule
    ];
export type ObjectRule =
  | null
  | {
      [k: string]: SimpleStringOrArrayStringRule | undefined;
    }
  | [
      {
        [k: string]: SimpleStringOrArrayStringRule | undefined;
      },
      CoreRule
    ];
export type NewlineSpaceWithIgnoreRule =
  | null
  | 'always'
  | 'never'
  | 'always-single-line'
  | 'never-single-line'
  | 'always-multi-line'
  | 'never-multi-line'
  | []
  | [
      (
        | 'always'
        | 'always-single-line'
        | 'never-single-line'
        | 'always-multi-line'
        | 'never-multi-line'
        | {[k: string]: never}
        | (CoreRule & {
            ignoreAtRules?: SimpleStringOrArrayStringRule;
            [k: string]: unknown | undefined;
          })
      ),
      (
        | 'always'
        | 'always-single-line'
        | 'never-single-line'
        | 'always-multi-line'
        | 'never-multi-line'
        | {[k: string]: never}
        | (CoreRule & {
            ignoreAtRules?: SimpleStringOrArrayStringRule;
            [k: string]: unknown | undefined;
          })
      )
    ];
export type NewlineRule =
  | null
  | 'always'
  | 'always-multi-line'
  | 'never-multi-line'
  | []
  | [
      'always' | 'always-multi-line' | 'never-multi-line' | {[k: string]: never} | CoreRule,
      'always' | 'always-multi-line' | 'never-multi-line' | {[k: string]: never} | CoreRule
    ];
export type NewlineSpaceRule =
  | null
  | 'always'
  | 'never'
  | 'always-single-line'
  | 'never-single-line'
  | 'always-multi-line'
  | 'never-multi-line'
  | []
  | [
      (
        | 'always'
        | 'never'
        | 'always-single-line'
        | 'never-single-line'
        | 'always-multi-line'
        | 'never-multi-line'
        | {[k: string]: never}
        | CoreRule
      ),
      (
        | 'always'
        | 'never'
        | 'always-single-line'
        | 'never-single-line'
        | 'always-multi-line'
        | 'never-multi-line'
        | {[k: string]: never}
        | CoreRule
      )
    ];
export type StringRule = null | string | [string | CoreRule, string | CoreRule];
export type AlwaysNeverRule =
  | null
  | 'always'
  | 'never'
  | []
  | ['always' | 'never' | {[k: string]: never} | CoreRule, 'always' | 'never' | {[k: string]: never} | CoreRule];
export type NumberMapRule =
  | null
  | {
      [k: string]: number | undefined;
    }
  | [
      {
        [k: string]: number | undefined;
      },
      CoreRule
    ];
export type SpaceRule =
  | null
  | 'always'
  | 'never'
  | 'always-single-line'
  | 'never-single-line'
  | []
  | [
      'always' | 'never' | 'always-single-line' | 'never-single-line' | {[k: string]: never} | CoreRule,
      'always' | 'never' | 'always-single-line' | 'never-single-line' | {[k: string]: never} | CoreRule
    ];
export type IntegerRule = null | number | [number, CoreRule];
export type SingleDoubleRule =
  | null
  | 'single'
  | 'double'
  | []
  | ['single' | 'double' | {[k: string]: never} | CoreRule, 'single' | 'double' | {[k: string]: never} | CoreRule];
export type UnitRule =
  | null
  | 'em'
  | 'ex'
  | 'px'
  | '%'
  | 'rem'
  | 'vw'
  | 'vh'
  | 'vm'
  | 'vmin'
  | 'vmax'
  | 'ch'
  | 'in'
  | 'cm'
  | 'mm'
  | 'q'
  | 'pt'
  | 'pc'
  | 'deg'
  | 'grad'
  | 'rad'
  | 'turn'
  | 'ms'
  | 's'
  | 'Hz'
  | 'kHz'
  | 'dpi'
  | 'dpcm'
  | 'dppx'
  | 'fr'
  | []
  | [
      (
        | 'em'
        | 'ex'
        | 'px'
        | '%'
        | 'rem'
        | 'vw'
        | 'vh'
        | 'vm'
        | 'vmin'
        | 'vmax'
        | 'ch'
        | 'in'
        | 'cm'
        | 'mm'
        | 'q'
        | 'pt'
        | 'pc'
        | 'deg'
        | 'grad'
        | 'rad'
        | 'turn'
        | 'ms'
        | 's'
        | 'Hz'
        | 'kHz'
        | 'dpi'
        | 'dpcm'
        | 'dppx'
        | 'fr'
        | []
        | {[k: string]: never}
        | [
            (
              | 'em'
              | 'ex'
              | 'px'
              | '%'
              | 'rem'
              | 'vw'
              | 'vh'
              | 'vm'
              | 'vmin'
              | 'vmax'
              | 'ch'
              | 'in'
              | 'cm'
              | 'mm'
              | 'q'
              | 'pt'
              | 'pc'
              | 'deg'
              | 'grad'
              | 'rad'
              | 'turn'
              | 'ms'
              | 's'
              | 'Hz'
              | 'kHz'
              | 'dpi'
              | 'dpcm'
              | 'dppx'
              | 'fr'
            ),
            ...(
              | 'em'
              | 'ex'
              | 'px'
              | '%'
              | 'rem'
              | 'vw'
              | 'vh'
              | 'vm'
              | 'vmin'
              | 'vmax'
              | 'ch'
              | 'in'
              | 'cm'
              | 'mm'
              | 'q'
              | 'pt'
              | 'pc'
              | 'deg'
              | 'grad'
              | 'rad'
              | 'turn'
              | 'ms'
              | 's'
              | 'Hz'
              | 'kHz'
              | 'dpi'
              | 'dpcm'
              | 'dppx'
              | 'fr'
            )[]
          ]
        | (CoreRule & {
            /**
             * Ignore units in the values of declarations with the specified properties
             */
            ignoreProperties?: {
              [
                k:
                  | `${string}em${string}`
                  | `${string}ex${string}`
                  | `${string}ch${string}`
                  | `${string}vw${string}`
                  | `${string}vh${string}`
                  | `${string}cm${string}`
                  | `${string}mm${string}`
                  | `${string}in${string}`
                  | `${string}pt${string}`
                  | `${string}pc${string}`
                  | `${string}px${string}`
                  | `${string}vmax${string}`
                  | `${string}%${string}`
              ]: SimpleArrayStringRule | undefined;
              [k: string]: unknown | undefined;
            };
            [k: string]: unknown | undefined;
          })
      ),
      ...(
        | 'em'
        | 'ex'
        | 'px'
        | '%'
        | 'rem'
        | 'vw'
        | 'vh'
        | 'vm'
        | 'vmin'
        | 'vmax'
        | 'ch'
        | 'in'
        | 'cm'
        | 'mm'
        | 'q'
        | 'pt'
        | 'pc'
        | 'deg'
        | 'grad'
        | 'rad'
        | 'turn'
        | 'ms'
        | 's'
        | 'Hz'
        | 'kHz'
        | 'dpi'
        | 'dpcm'
        | 'dppx'
        | 'fr'
        | []
        | {[k: string]: never}
        | [
            (
              | 'em'
              | 'ex'
              | 'px'
              | '%'
              | 'rem'
              | 'vw'
              | 'vh'
              | 'vm'
              | 'vmin'
              | 'vmax'
              | 'ch'
              | 'in'
              | 'cm'
              | 'mm'
              | 'q'
              | 'pt'
              | 'pc'
              | 'deg'
              | 'grad'
              | 'rad'
              | 'turn'
              | 'ms'
              | 's'
              | 'Hz'
              | 'kHz'
              | 'dpi'
              | 'dpcm'
              | 'dppx'
              | 'fr'
            ),
            ...(
              | 'em'
              | 'ex'
              | 'px'
              | '%'
              | 'rem'
              | 'vw'
              | 'vh'
              | 'vm'
              | 'vmin'
              | 'vmax'
              | 'ch'
              | 'in'
              | 'cm'
              | 'mm'
              | 'q'
              | 'pt'
              | 'pc'
              | 'deg'
              | 'grad'
              | 'rad'
              | 'turn'
              | 'ms'
              | 's'
              | 'Hz'
              | 'kHz'
              | 'dpi'
              | 'dpcm'
              | 'dppx'
              | 'fr'
            )[]
          ]
        | (CoreRule & {
            /**
             * Ignore units in the values of declarations with the specified properties
             */
            ignoreProperties?: {
              [
                k:
                  | `${string}em${string}`
                  | `${string}ex${string}`
                  | `${string}ch${string}`
                  | `${string}vw${string}`
                  | `${string}vh${string}`
                  | `${string}cm${string}`
                  | `${string}mm${string}`
                  | `${string}in${string}`
                  | `${string}pt${string}`
                  | `${string}pc${string}`
                  | `${string}px${string}`
                  | `${string}vmax${string}`
                  | `${string}%${string}`
              ]: SimpleArrayStringRule | undefined;
              [k: string]: unknown | undefined;
            };
            [k: string]: unknown | undefined;
          })
      )[]
    ];
export type Path = string;
export type ArrayOfPaths = Path[];
export type ArrayOfStrings = string[];
/**
 * The plugin module name, path, or inline plugin object.
 */
export type PluginSource =
  | string
  | {
      [k: string]: unknown | undefined;
    };
export type FormatMapping =
  | {
      [k: string]: string[] | string | undefined;
    }
  | string[]
  | string;
export type Format =
  | 'abap'
  | 'actionscript'
  | 'ada'
  | 'apacheconf'
  | 'apl'
  | 'applescript'
  | 'arduino'
  | 'arff'
  | 'asciidoc'
  | 'asm6502'
  | 'aspnet'
  | 'autohotkey'
  | 'autoit'
  | 'bash'
  | 'basic'
  | 'batch'
  | 'bison'
  | 'brainfuck'
  | 'bro'
  | 'c'
  | 'c-header'
  | 'clike'
  | 'clojure'
  | 'coffeescript'
  | 'comments'
  | 'cpp'
  | 'cpp-header'
  | 'crystal'
  | 'csharp'
  | 'csp'
  | 'css-extras'
  | 'css'
  | 'd'
  | 'dart'
  | 'diff'
  | 'django'
  | 'docker'
  | 'eiffel'
  | 'elixir'
  | 'elm'
  | 'erb'
  | 'erlang'
  | 'flow'
  | 'fortran'
  | 'fsharp'
  | 'gdscript'
  | 'gedcom'
  | 'gherkin'
  | 'git'
  | 'glsl'
  | 'go'
  | 'graphql'
  | 'groovy'
  | 'haml'
  | 'handlebars'
  | 'haskell'
  | 'haxe'
  | 'hpkp'
  | 'hsts'
  | 'http'
  | 'ichigojam'
  | 'icon'
  | 'inform7'
  | 'ini'
  | 'io'
  | 'j'
  | 'java'
  | 'javascript'
  | 'jolie'
  | 'json'
  | 'jsx'
  | 'julia'
  | 'keymap'
  | 'kotlin'
  | 'latex'
  | 'less'
  | 'liquid'
  | 'lisp'
  | 'livescript'
  | 'lolcode'
  | 'lua'
  | 'makefile'
  | 'markdown'
  | 'markup'
  | 'matlab'
  | 'mel'
  | 'mizar'
  | 'monkey'
  | 'n4js'
  | 'nasm'
  | 'nginx'
  | 'nim'
  | 'nix'
  | 'nsis'
  | 'objectivec'
  | 'ocaml'
  | 'opencl'
  | 'oz'
  | 'parigp'
  | 'pascal'
  | 'perl'
  | 'php'
  | 'plsql'
  | 'powershell'
  | 'processing'
  | 'prolog'
  | 'properties'
  | 'protobuf'
  | 'pug'
  | 'puppet'
  | 'pure'
  | 'python'
  | 'q'
  | 'qore'
  | 'r'
  | 'razor'
  | 'reason'
  | 'renpy'
  | 'rest'
  | 'rip'
  | 'roboconf'
  | 'ruby'
  | 'rust'
  | 'sas'
  | 'sass'
  | 'scala'
  | 'scheme'
  | 'scss'
  | 'svelte'
  | 'smalltalk'
  | 'smarty'
  | 'soy'
  | 'sql'
  | 'stylus'
  | 'swift'
  | 'tap'
  | 'tcl'
  | 'textile'
  | 'tsx'
  | 'tt2'
  | 'twig'
  | 'typescript'
  | 'txt'
  | 'vbnet'
  | 'velocity'
  | 'verilog'
  | 'vhdl'
  | 'vim'
  | 'visual-basic'
  | 'astro'
  | 'vue'
  | 'wasm'
  | 'wiki'
  | 'xeora'
  | 'xojo'
  | 'xquery'
  | 'yaml'
  | 'abnf'
  | 'agda'
  | 'antlr4'
  | 'apex'
  | 'aql'
  | 'armasm'
  | 'awk'
  | 'bicep'
  | 'bnf'
  | 'cfscript'
  | 'cfml'
  | 'cmake'
  | 'cobol'
  | 'csv'
  | 'cypher'
  | 'dhall'
  | 'dns-zone-file'
  | 'dot'
  | 'ebnf'
  | 'editorconfig'
  | 'excel-formula'
  | 'factor'
  | 'ftl'
  | 'gcode'
  | 'gettext'
  | 'gml'
  | 'go-module'
  | 'hcl'
  | 'hlsl'
  | 'idris'
  | 'ignore'
  | 'jq'
  | 'json5'
  | 'kusto'
  | 'lilypond'
  | 'linker-script'
  | 'llvm'
  | 'log'
  | 'mermaid'
  | 'mongodb'
  | 'n1ql'
  | 'odin'
  | 'openqasm'
  | 'plant-uml'
  | 'powerquery'
  | 'promql'
  | 'purescript'
  | 'qsharp'
  | 'racket'
  | 'regex'
  | 'rego'
  | 'rescript'
  | 'robotframework'
  | 'shell-session'
  | 'smali'
  | 'solidity'
  | 'sparql'
  | 'stata'
  | 'toml'
  | 'turtle'
  | 'typoscript'
  | 'unrealscript'
  | 'uri'
  | 'vala'
  | 'wgsl'
  | 'wolfram'
  | 'zig'
  | (string & {});
export type Reporter =
  | 'ai'
  | 'badge'
  | 'console'
  | 'console-full'
  | 'consoleFull'
  | 'csv'
  | 'full'
  | 'html'
  | 'json'
  | 'markdown'
  | 'sarif'
  | 'silent'
  | 'threshold'
  | 'xcode'
  | 'xml'
  | (string & {});
export type JscpdColor = ColorPreset | (ColorHex & {});
export type ColorPreset =
  'green' | 'blue' | 'red' | 'yellow' | 'orange' | 'purple' | 'pink' | 'grey' | 'gray' | 'cyan' | 'black';
export type ColorHex = string;
export type CrossFormats = string | (string | string[])[];
export type IsolationGroups = string[][];
export type IdentifierMatching = boolean | 'blind' | 'consistent';
export type DeadCodeSection =
  | boolean
  | {
      [k: string]: unknown | undefined;
    };
export type DeadCodeCategories = (
  'all' | 'unused-export' | 'unused-file' | 'unused-import' | 'unused-member' | 'unused-symbol'
)[];
export type PathPattern =
  | string
  /**
   * Regular expression
   */
  | {
      re: string;
    };
export type TerminationSignals =
  'SIGTERM' | 'SIGINT' | 'SIGQUIT' | 'SIGKILL' | 'SIGHUP' | 'SIGUSR1' | 'SIGUSR2' | (string & {});
/**
 * Command string, fallback array, or platform-specific object
 */
export type CommandValue =
  | SingleCommand
  | CommandValue[]
  | (ShellFamilySpecific & {
      compile?: never;
      run?: never;
    });
export type SingleCommand = string | CompileRun;

export interface JSONSchemaForNPMPackageJsonFiles {
  /**
   * The name of the package.
   */
  name?: string;
  /**
   * Version must be parsable by node-semver, which is bundled with npm as a dependency.
   */
  version?: string;
  /**
   * This helps people discover your package, as it's listed in 'npm search'.
   */
  description?: string;
  /**
   * This helps people discover your package as it's listed in 'npm search'.
   */
  keywords?: string[];
  /**
   * The url to the project homepage.
   */
  homepage?: string;
  /**
   * The url to your project's issue tracker and / or the email address to which issues should be reported. These are helpful for people who encounter issues with your package.
   */
  bugs?:
    | {
        /**
         * The url to your project's issue tracker.
         */
        url?: string;
        /**
         * The email address to which issues should be reported.
         */
        email?: string;
        [k: string]: unknown | undefined;
      }
    | string;
  /**
   * You should specify a license for your package so that people know how they are permitted to use it, and any restrictions you're placing on it.
   */
  license?: License;
  /**
   * DEPRECATED: Instead, use SPDX expressions, like this: { "license": "ISC" } or { "license": "(MIT OR Apache-2.0)" } see: 'https://docs.npmjs.com/files/package.json#license'.
   */
  licenses?: {
    type?: License;
    url?: string;
    [k: string]: unknown | undefined;
  }[];
  author?: Person;
  /**
   * A list of people who contributed to this package.
   */
  contributors?: Person[];
  /**
   * A list of people who maintains this package.
   */
  maintainers?: Person[];
  /**
   * The 'files' field is an array of files to include in your project. If you name a folder in the array, then it will also include the files inside that folder.
   */
  files?: string[];
  /**
   * The main field is a module ID that is the primary entry point to your program.
   */
  main?: string;
  /**
   * The "exports" field is used to restrict external access to non-exported module files, also enables a module to import itself using "name".
   */
  exports?:
    | PackageExportsEntryPath
    | {
        /**
         * The module path that is resolved when the module specifier matches "name", shadows the "main" field.
         */
        '.'?: PackageExportsEntryOrFallback;
        /**
         * The module path prefix that is resolved when the module specifier starts with "name/", set to "./*" to allow external modules to import any subpath.
         *
         * This interface was referenced by `JSONSchemaForNPMPackageJsonFiles`'s JSON-Schema definition
         * via the `patternProperty` "^\./.+".
         */
        [k: `./${string}`]: PackageExportsEntryOrFallback | undefined;
      }
    | PackageExportsEntryObject
    | PackageExportsFallback;
  /**
   * The "imports" field is used to create private mappings that only apply to import specifiers from within the package itself.
   */
  imports?: {
    /**
     * The module path that is resolved when this environment matches the property name.
     *
     * This interface was referenced by `JSONSchemaForNPMPackageJsonFiles`'s JSON-Schema definition
     * via the `patternProperty` "^#.+$".
     */
    [k: `#${string}`]: PackageImportsEntryOrFallback | undefined;
  };
  bin?:
    | {
        [k: string]: string | undefined;
      }
    | string;
  /**
   * When set to "module", the type field allows a package to specify all .js files within are ES modules. If the "type" field is omitted or set to "commonjs", all .js files are treated as CommonJS.
   *
   * @default "commonjs"
   */
  type?: 'commonjs' | 'module';
  /**
   * Set the types property to point to your bundled declaration file.
   */
  types?: string;
  /**
   * Note that the "typings" field is synonymous with "types", and could be used as well.
   */
  typings?: string;
  /**
   * The "typesVersions" field is used since TypeScript 3.1 to support features that were only made available in newer TypeScript versions.
   */
  typesVersions?: {
    /**
     * Contains overrides for the TypeScript version that matches the version range matching the property key.
     */
    [k: string]:
      | {
          /**
           * Maps all file paths to the file paths specified in the array.
           */
          '*'?: string[];
          /**
           * Maps the file path matching the property key to the file paths specified in the array.
           *
           * This interface was referenced by `JSONSchemaForNPMPackageJsonFiles`'s JSON-Schema definition
           * via the `patternProperty` "^[^*]+$".
           *
           * Maps file paths matching the pattern specified in property key to file paths specified in the array.
           *
           * This interface was referenced by `JSONSchemaForNPMPackageJsonFiles`'s JSON-Schema definition
           * via the `patternProperty` "^(?!\*$)[^*]*\*[^*]*$".
           */
          [k: string]: string[] | undefined;
        }
      | undefined;
  };
  /**
   * Specify either a single file or an array of filenames to put in place for the man program to find.
   */
  man?: string[] | string;
  directories?: {
    /**
     * If you specify a 'bin' directory, then all the files in that folder will be used as the 'bin' hash.
     */
    bin?: string;
    /**
     * Put markdown files in here. Eventually, these will be displayed nicely, maybe, someday.
     */
    doc?: string;
    /**
     * Put example scripts in here. Someday, it might be exposed in some clever way.
     */
    example?: string;
    /**
     * Tell people where the bulk of your library is. Nothing special is done with the lib folder in any way, but it's useful meta info.
     */
    lib?: string;
    /**
     * A folder that is full of man pages. Sugar to generate a 'man' array by walking the folder.
     */
    man?: string;
    test?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Specify the place where your code lives. This is helpful for people who want to contribute.
   */
  repository?:
    | {
        type?: string;
        url?: string;
        directory?: string;
        [k: string]: unknown | undefined;
      }
    | string;
  funding?: FundingUrl | FundingWay | [FundingUrl | FundingWay, ...(FundingUrl | FundingWay)[]];
  /**
   * The 'scripts' member is an object hash of script commands that are run at various times in the lifecycle of your package. The key is the lifecycle event, and the value is the command to run at that point.
   */
  scripts?: {
    /**
     * Run code quality tools, e.g. ESLint, TSLint, etc.
     */
    lint?: string;
    /**
     * Run BEFORE the package is published (Also run on local npm install without any arguments).
     */
    prepublish?: string;
    /**
     * Runs BEFORE the package is packed, i.e. during "npm publish" and "npm pack", and on local "npm install" without any arguments. This is run AFTER "prepublish", but BEFORE "prepublishOnly".
     */
    prepare?: string;
    /**
     * Run BEFORE the package is prepared and packed, ONLY on npm publish.
     */
    prepublishOnly?: string;
    /**
     * run BEFORE a tarball is packed (on npm pack, npm publish, and when installing git dependencies).
     */
    prepack?: string;
    /**
     * Run AFTER the tarball has been generated and moved to its final destination.
     */
    postpack?: string;
    /**
     * Publishes a package to the registry so that it can be installed by name. See https://docs.npmjs.com/cli/v8/commands/npm-publish
     */
    publish?: string;
    postpublish?: ScriptsPublishAfter;
    /**
     * Run BEFORE the package is installed.
     */
    preinstall?: string;
    install?: ScriptsInstallAfter;
    postinstall?: ScriptsInstallAfter;
    preuninstall?: ScriptsUninstallBefore;
    uninstall?: ScriptsUninstallBefore;
    /**
     * Run AFTER the package is uninstalled.
     */
    postuninstall?: string;
    preversion?: ScriptsVersionBefore;
    version?: ScriptsVersionBefore;
    /**
     * Run AFTER bump the package version.
     */
    postversion?: string;
    pretest?: ScriptsTest;
    test?: ScriptsTest;
    posttest?: ScriptsTest;
    prestop?: ScriptsStop;
    stop?: ScriptsStop;
    poststop?: ScriptsStop;
    prestart?: ScriptsStart;
    start?: ScriptsStart;
    poststart?: ScriptsStart;
    prerestart?: ScriptsRestart;
    restart?: ScriptsRestart;
    postrestart?: ScriptsRestart;
    /**
     * Start dev server to serve application files
     */
    serve?: string;
    [k: string]: string | undefined;
  };
  /**
   * A 'config' hash can be used to set configuration parameters used in package scripts that persist across upgrades.
   */
  config?: {
    [k: string]: unknown | undefined;
  };
  dependencies?: Dependency;
  devDependencies?: DevDependency;
  optionalDependencies?: OptionalDependency;
  peerDependencies?: PeerDependency;
  peerDependenciesMeta?: PeerDependencyMeta;
  /**
   * Array of package names that will be bundled when publishing the package.
   */
  bundleDependencies?: string[] | boolean;
  /**
   * DEPRECATED: This field is honored, but "bundleDependencies" is the correct field name. Ignored if "bundleDependencies" is also present.
   */
  bundledDependencies?: string[] | boolean;
  /**
   * Resolutions is used to support selective version resolutions using yarn, which lets you define custom package versions or ranges inside your dependencies. For npm, use overrides instead. See: https://yarnpkg.com/configuration/manifest#resolutions
   */
  resolutions?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Overrides is used to support selective version overrides using npm, which lets you define custom package versions or ranges inside your dependencies. For yarn, use resolutions instead. See: https://docs.npmjs.com/cli/v9/configuring-npm/package-json#overrides
   */
  overrides?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Keeps track of packages patched with "bun patch", mapping each package (optionally with a version) to the path of its patch file. See: https://bun.com/docs/pm/cli/patch
   */
  patchedDependencies?: {
    [k: string]: string | undefined;
  };
  /**
   * Defines which package manager is expected to be used when working on the current project. This field is currently experimental and needs to be opted-in; see https://nodejs.org/api/corepack.html
   */
  packageManager?: (string & {}) | 'bun';
  engines?: {
    node?: string;
    /**
     * Specifies which JavaScript runtimes (like Node.js, Deno, Bun) are supported. Values should use WinterCG Runtime Keys (see https://runtime-keys.proposal.wintercg.org/).
     */
    runtime?: RuntimeEngineDependency | RuntimeEngineDependency[];
    [k: string]: string | RuntimeEngineDependency | RuntimeEngineDependency[] | undefined;
  };
  /**
   * Defines which tools and versions are expected to be used when Volta is installed.
   */
  volta?: {
    /**
     * The value of that entry should be a path to another JSON file which also has a "volta" section
     */
    extends?: string;
    [k: `${string}node${string}` | `${string}npm${string}` | `${string}yarn${string}`]: string | undefined;
    [k: string]: unknown | undefined;
  };
  engineStrict?: boolean;
  /**
   * Specify which operating systems your module will run on.
   */
  os?: string[];
  /**
   * Specify that your code only runs on certain cpu architectures.
   */
  cpu?: string[];
  /**
   * Define the runtime and package manager for developing the current project.
   */
  devEngines?: {
    /**
     * Specifies which operating systems are supported for development
     */
    os?: DevEngineDependency | DevEngineDependency[];
    /**
     * Specifies which CPU architectures are supported for development
     */
    cpu?: DevEngineDependency | DevEngineDependency[];
    /**
     * Specifies which C standard libraries are supported for development
     */
    libc?: DevEngineDependency | DevEngineDependency[];
    /**
     * Specifies which JavaScript runtimes (like Node.js, Deno, Bun) are supported for development. Values should use WinterCG Runtime Keys (see https://runtime-keys.proposal.wintercg.org/)
     */
    runtime?: DevEngineDependency | DevEngineDependency[];
    /**
     * Specifies which package managers are supported for development
     */
    packageManager?: DevEngineDependency | DevEngineDependency[];
    [k: string]: unknown | undefined;
  };
  /**
   * DEPRECATED: This option used to trigger an npm warning, but it will no longer warn. It is purely there for informational purposes. It is now recommended that you install any binaries as local devDependencies wherever possible.
   */
  preferGlobal?: boolean;
  /**
   * If set to true, then npm will refuse to publish it.
   */
  private?: boolean | 'false' | 'true';
  /**
   * Values applied at publish time. npm: publish-time config values (tag, registry, access, provenance), see https://docs.npmjs.com/cli/v12/configuring-npm/package-json#publishconfig. pnpm: also overrides manifest fields (main, exports, types, etc.) before packing, plus pnpm-specific fields (directory, linkDirectory, executableFiles), see https://pnpm.io/package_json#publishconfig.
   */
  publishConfig?: {
    /**
     * Access level for scoped packages at publish time (defaults to "restricted"). Supported by npm, honored by pnpm.
     */
    access?: 'public' | 'restricted';
    /**
     * Distribution tag to publish under (defaults to "latest"). Supported by npm, honored by pnpm.
     */
    tag?: string;
    /**
     * Registry to publish the package to. Supported by npm, honored by pnpm.
     */
    registry?: string;
    /**
     * npm only: generate and publish a provenance attestation (requires a supported CI provider).
     */
    provenance?: boolean;
    /**
     * pnpm only: subdirectory (relative to this package.json) to publish from; it must contain its own package.json.
     */
    directory?: string;
    /**
     * pnpm only: symlink the project from publishConfig.directory during local development (default: true).
     */
    linkDirectory?: boolean;
    /**
     * pnpm only: additional files to mark executable (+x) in the package archive.
     */
    executableFiles?: string[];
    [k: string]: unknown | undefined;
  };
  dist?: {
    shasum?: string;
    tarball?: string;
    [k: string]: unknown | undefined;
  };
  readme?: string;
  /**
   * An ECMAScript module ID that is the primary entry point to your program.
   */
  module?: string;
  /**
   * A module ID with untranspiled code that is the primary entry point to your program.
   */
  esnext?:
    | {
        main?: string;
        browser?: string;
        [k: string]: string | undefined;
      }
    | string;
  /**
   * Allows packages within a directory to depend on one another using direct linking of local files. Additionally, dependencies within a workspace are hoisted to the workspace root when possible to reduce duplication. Note: It's also a good idea to set "private" to true when using this feature.
   */
  workspaces?:
    | string[]
    | {
        /**
         * Workspace package paths. Glob patterns are supported.
         */
        packages?: string[];
        /**
         * Packages to block from hoisting to the workspace root. Currently only supported in Yarn only.
         */
        nohoist?: string[];
        [k: string]: unknown | undefined;
      };
  jspm?: JSONSchemaForNPMPackageJsonFiles;
  eslintConfig?: JSONSchemaForESLintConfigurationFiles;
  prettier?: SchemaForPrettierrc;
  stylelint?: JSONSchemaForTheStylelintConfigurationFiles;
  ava?: AVAConfigSchema;
  release?: SemanticReleaseSchema;
  jscpd?: Jscpd;
  madge?: MadgeConfiguration;
  nodemonConfig?: JSONSchemaForNodemonConfig;
  quikrun?: Quikrun;
  /**
   * Defines pnpm specific configuration.
   */
  pnpm?: {
    /**
     * Used to override any dependency in the dependency graph.
     */
    overrides?: {
      [k: string]: unknown | undefined;
    };
    /**
     * Used to extend the existing package definitions with additional information.
     */
    packageExtensions?: {
      /**
       * This interface was referenced by `JSONSchemaForNPMPackageJsonFiles`'s JSON-Schema definition
       * via the `patternProperty` "^.+$".
       */
      [k: string]:
        | {
            dependencies?: Dependency;
            optionalDependencies?: OptionalDependency;
            peerDependencies?: PeerDependency;
            peerDependenciesMeta?: PeerDependencyMeta;
          }
        | undefined;
    };
    peerDependencyRules?: {
      /**
       * pnpm will not print warnings about missing peer dependencies from this list.
       */
      ignoreMissing?: string[];
      /**
       * Unmet peer dependency warnings will not be printed for peer dependencies of the specified range.
       */
      allowedVersions?: {
        [k: string]: unknown | undefined;
      };
      /**
       * Any peer dependency matching the pattern will be resolved from any version, regardless of the range specified in "peerDependencies".
       */
      allowAny?: string[];
    };
    /**
     * A list of dependencies to run builds for.
     */
    neverBuiltDependencies?: string[];
    /**
     * A list of package names that are allowed to be executed during installation.
     */
    onlyBuiltDependencies?: string[];
    /**
     * Specifies a JSON file that lists the only packages permitted to run installation scripts during the pnpm install process.
     */
    onlyBuiltDependenciesFile?: string;
    /**
     * A list of package names that should not be built during installation.
     */
    ignoredBuiltDependencies?: string[];
    /**
     * A list of deprecated versions that the warnings are suppressed.
     */
    allowedDeprecatedVersions?: {
      [k: string]: unknown | undefined;
    };
    /**
     * A list of dependencies that are patched.
     */
    patchedDependencies?: {
      [k: string]: unknown | undefined;
    };
    /**
     * When true, installation won't fail if some of the patches from the "patchedDependencies" field were not applied.
     */
    allowNonAppliedPatches?: boolean;
    /**
     * When true, installation won't fail if some of the patches from the "patchedDependencies" field were not applied.
     */
    allowUnusedPatches?: boolean;
    updateConfig?: {
      /**
       * A list of packages that should be ignored when running "pnpm outdated" or "pnpm update --latest".
       */
      ignoreDependencies?: string[];
    };
    /**
     * Configurational dependencies are installed before all the other types of dependencies (before 'dependencies', 'devDependencies', 'optionalDependencies').
     */
    configDependencies?: {
      [k: string]: unknown | undefined;
    };
    auditConfig?: {
      /**
       * A list of CVE IDs that will be ignored by "pnpm audit".
       */
      ignoreCves?: string[];
      /**
       * A list of GHSA Codes that will be ignored by "pnpm audit".
       */
      ignoreGhsas?: string[];
    };
    /**
     * A list of scripts that must exist in each project.
     */
    requiredScripts?: string[];
    /**
     * Specifies architectures for which you'd like to install optional dependencies, even if they don't match the architecture of the system running the install.
     */
    supportedArchitectures?: {
      os?: string[];
      cpu?: string[];
      libc?: string[];
    };
    /**
     * A list of optional dependencies that the install should be skipped.
     */
    ignoredOptionalDependencies?: string[];
    executionEnv?: {
      /**
       * Specifies which exact Node.js version should be used for the project's runtime.
       */
      nodeVersion?: string;
    };
  };
  /**
   * Defines the StackBlitz configuration for the project.
   */
  stackblitz?: {
    /**
     * StackBlitz automatically installs npm dependencies when opening a project.
     */
    installDependencies?: boolean;
    /**
     * A terminal command to be executed when opening the project, after installing npm dependencies.
     */
    startCommand?: string | boolean;
    /**
     * The compileTrigger option controls how file changes in the editor are written to the WebContainers in-memory filesystem.
     */
    compileTrigger?: 'auto' | 'keystroke' | 'save';
    /**
     * A map of default environment variables that will be set in each top-level shell process.
     */
    env?: {
      [k: string]: unknown | undefined;
    };
  };
  /**
   * Records which dependencies are permitted to run install scripts (preinstall, install, postinstall, and prepare for non-registry sources). Maintained via the "npm approve-scripts" command, which enforces a default-deny policy: install scripts for any dependency without a matching entry are silently skipped. Keys are package identifiers — either name-only (e.g. "pkg") or pinned with a version (e.g. "pkg@1.2.3"); by default entries are pinned so approval is version-specific. A value of true allows the dependency's install scripts to run, while false explicitly denies them (existing false entries are never silently overridden).
   */
  allowScripts?: {
    [k: string]: boolean | undefined;
  };
  /**
   * Provides hints to the Webpack compiler, denoting which files in your project are "pure" and therefore safe to prune if unused.
   */
  sideEffects?: boolean | string[];
  /**
   * Any property starting with _ is valid.
   */
  [k: `_${string}`]: any | undefined;
  [k: string]: unknown | undefined;
}
/**
 * Used to specify conditional exports, note that Conditional exports are unsupported in older environments, so it's recommended to use the fallback array option if support for those environments is a concern.
 */
export interface PackageExportsEntryObject {
  /**
   * The module path that is resolved when this specifier is imported as a CommonJS module using the `require(...)` function.
   */
  require?: PackageExportsEntryOrFallback;
  /**
   * The module path that is resolved when this specifier is imported as an ECMAScript module using an `import` declaration or the dynamic `import(...)` function.
   */
  import?: PackageExportsEntryOrFallback;
  /**
   * The same as `import`, but can be used with require(esm) in Node 20+. This requires the files to not use any top-level awaits.
   */
  'module-sync'?: PackageExportsEntryOrFallback;
  /**
   * The module path that is resolved when this environment is Node.js.
   */
  node?: PackageExportsEntryOrFallback;
  /**
   * The module path that is resolved when no other export type matches.
   */
  default?: PackageExportsEntryOrFallback;
  /**
   * The module path that is resolved for TypeScript types when this specifier is imported. Should be listed before other conditions. Additionally, versioned "types" condition in the form "types@{selector}" are supported.
   */
  types?: PackageExportsEntryOrFallback;
  /**
   * The module path that is resolved when this environment matches the property name.
   *
   * This interface was referenced by `PackageExportsEntryObject`'s JSON-Schema definition
   * via the `patternProperty` "^(?![0-9]+$)(?!(?:require|import|module-sync|node|default|types|types@.+)$)[^.][\s\S]*$".
   *
   * The module path that is resolved for TypeScript types when this specifier is imported. Should be listed before other conditions. Additionally, versioned "types" condition in the form "types@{selector}" are supported.
   *
   * This interface was referenced by `PackageExportsEntryObject`'s JSON-Schema definition
   * via the `patternProperty` "^types@.+$".
   */
  [k: string]: PackageExportsEntryOrFallback | undefined;
}
/**
 * Used to specify conditional exports, note that Conditional exports are unsupported in older environments, so it's recommended to use the fallback array option if support for those environments is a concern.
 */
export interface PackageImportsEntryObject {
  /**
   * The module path that is resolved when this specifier is imported as a CommonJS module using the `require(...)` function.
   */
  require?: PackageImportsEntryOrFallback;
  /**
   * The module path that is resolved when this specifier is imported as an ECMAScript module using an `import` declaration or the dynamic `import(...)` function.
   */
  import?: PackageImportsEntryOrFallback;
  /**
   * The module path that is resolved when this environment is Node.js.
   */
  node?: PackageImportsEntryOrFallback;
  /**
   * The module path that is resolved when no other export type matches.
   */
  default?: PackageImportsEntryOrFallback;
  /**
   * The module path that is resolved for TypeScript types when this specifier is imported. Should be listed before other conditions. Additionally, versioned "types" condition in the form "types@{selector}" are supported.
   */
  types?: PackageImportsEntryOrFallback;
  /**
   * The module path that is resolved when this environment matches the property name.
   *
   * This interface was referenced by `PackageImportsEntryObject`'s JSON-Schema definition
   * via the `patternProperty` "^(?![0-9]+$)(?!(?:require|import|node|default|types|types@.+)$)[^.][\s\S]*$".
   *
   * The module path that is resolved for TypeScript types when this specifier is imported. Should be listed before other conditions. Additionally, versioned "types" condition in the form "types@{selector}" are supported.
   *
   * This interface was referenced by `PackageImportsEntryObject`'s JSON-Schema definition
   * via the `patternProperty` "^types@.+$".
   */
  [k: string]: PackageImportsEntryOrFallback | undefined;
}
/**
 * Used to inform about ways to help fund development of the package.
 */
export interface FundingWay {
  url: FundingUrl;
  /**
   * The type of funding or the platform through which funding can be provided, e.g. patreon, opencollective, tidelift or github.
   */
  type?: string;
}
/**
 * Dependencies are specified with a simple hash of package name to version range. The version range is a string which has one or more space-separated descriptors. Dependencies can also be identified with a tarball or git URL.
 */
export interface Dependency {
  [k: string]: string | undefined;
}
/**
 * Specifies dependencies that are required for the development and testing of the project. These dependencies are not needed in the production environment.
 */
export interface DevDependency {
  [k: string]: string | undefined;
}
/**
 * Specifies dependencies that are optional for your project. These dependencies are attempted to be installed during the npm install process, but if they fail to install, the installation process will not fail.
 */
export interface OptionalDependency {
  [k: string]: string | undefined;
}
/**
 * Specifies dependencies that are required by the package but are expected to be provided by the consumer of the package.
 */
export interface PeerDependency {
  [k: string]: string | undefined;
}
/**
 * When a user installs your package, warnings are emitted if packages specified in "peerDependencies" are not already installed. The "peerDependenciesMeta" field serves to provide more information on how your peer dependencies are utilized. Most commonly, it allows peer dependencies to be marked as optional. Metadata for this field is specified with a simple hash of the package name to a metadata object.
 */
export interface PeerDependencyMeta {
  [k: string]:
    | {
        /**
         * Specifies that this peer dependency is optional and should not be installed automatically.
         */
        optional?: boolean;
        [k: string]: unknown | undefined;
      }
    | undefined;
}
/**
 * Specifies a supported JavaScript runtime.
 */
export interface RuntimeEngineDependency {
  /**
   * The runtime name
   */
  name: string;
  /**
   * The version range for the runtime
   */
  version?: string;
  /**
   * What action to take if runtime validation fails
   */
  onFail?: 'ignore' | 'warn' | 'error' | 'download';
  [k: string]: unknown | undefined;
}
/**
 * Specifies requirements for development environment components such as operating systems, runtimes, or package managers. Used to ensure consistent development environments across the team.
 */
export interface DevEngineDependency {
  /**
   * The name of the dependency, with allowed values depending on the parent field
   */
  name: string;
  /**
   * The version range for the dependency
   */
  version?: string;
  /**
   * What action to take if validation fails
   */
  onFail?: 'ignore' | 'warn' | 'error' | 'download';
  [k: string]: unknown | undefined;
}
export interface JSONSchemaForESLintConfigurationFiles {
  ecmaFeatures?: EcmaFeatures;
  env?: Env;
  /**
   * If you want to extend a specific configuration file, you can use the extends property and specify the path to the file. The path can be either relative or absolute.
   */
  extends?: StringOrStringArray;
  globals?: Globals;
  /**
   * Prevent comments from changing config or rules
   */
  noInlineConfig?: boolean;
  /**
   * Report unused eslint-disable comments
   */
  reportUnusedDisableDirectives?: boolean;
  parser?: string;
  parserOptions?: ParserOptions;
  plugins?: Plugins;
  /**
   * By default, ESLint will look for configuration files in all parent folders up to the root directory. This can be useful if you want all of your projects to follow a certain convention, but can sometimes lead to unexpected results. To limit ESLint to a specific project, set this to `true` in a configuration in the root of your project.
   */
  root?: boolean;
  /**
   * Tell ESLint to ignore specific files and directories. Each value uses the same pattern as the `.eslintignore` file.
   */
  ignorePatterns?: StringOrStringArray;
  rules?: Rules;
  settings?: Settings;
  overrides?: Overrides;
  [k: string]: unknown | undefined;
}
/**
 * By default, ESLint supports only ECMAScript 5 syntax. You can override that setting to enable support for ECMAScript 6 as well as JSX by using configuration settings.
 */
export interface EcmaFeatures {
  arrowFunctions?: boolean;
  binaryLiterals?: boolean;
  blockBindings?: boolean;
  classes?: boolean;
  defaultParams?: boolean;
  destructuring?: boolean;
  /**
   * Enables support for the experimental object rest/spread properties (IMPORTANT: This is an experimental feature that may change significantly in the future. It's recommended that you do not write rules relying on this functionality unless you are willing to incur maintenance cost when it changes.)
   */
  experimentalObjectRestSpread?: boolean;
  forOf?: boolean;
  generators?: boolean;
  /**
   * allow return statements in the global scope
   */
  globalReturn?: boolean;
  /**
   * enable global strict mode (if ecmaVersion is 5 or greater)
   */
  impliedStrict?: boolean;
  /**
   * enable JSX
   */
  jsx?: boolean;
  modules?: boolean;
  objectLiteralComputedProperties?: boolean;
  objectLiteralDuplicateProperties?: boolean;
  objectLiteralShorthandMethods?: boolean;
  objectLiteralShorthandProperties?: boolean;
  octalLiterals?: boolean;
  regexUFlag?: boolean;
  regexYFlag?: boolean;
  restParams?: boolean;
  spread?: boolean;
  superInFunctions?: boolean;
  templateStrings?: boolean;
  unicodeCodePointEscapes?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * An environment defines global variables that are predefined.
 */
export interface Env {
  /**
   * defines require() and define() as global variables as per the amd spec
   */
  amd?: boolean;
  /**
   * AppleScript global variables
   */
  applescript?: boolean;
  /**
   * Atom test helper globals
   */
  atomtest?: boolean;
  /**
   * browser global variables
   */
  browser?: boolean;
  /**
   * CommonJS global variables and CommonJS scoping (use this for browser-only code that uses Browserify/WebPack)
   */
  commonjs?: boolean;
  /**
   * Globals common to both Node and Browser
   */
  'shared-node-browser'?: boolean;
  /**
   * Ember test helper globals
   */
  embertest?: boolean;
  /**
   * enable all ECMAScript 6 features except for modules
   */
  es6?: boolean;
  /**
   * GreaseMonkey globals
   */
  greasemonkey?: boolean;
  /**
   * adds all of the Jasmine testing global variables for version 1.3 and 2.0
   */
  jasmine?: boolean;
  /**
   * Jest global variables
   */
  jest?: boolean;
  /**
   * jQuery global variables
   */
  jquery?: boolean;
  /**
   * Meteor global variables
   */
  meteor?: boolean;
  /**
   * adds all of the Mocha test global variables
   */
  mocha?: boolean;
  /**
   * MongoDB global variables
   */
  mongo?: boolean;
  /**
   * Java 8 Nashorn global variables
   */
  nashorn?: boolean;
  /**
   * Node.js global variables and Node.js scoping
   */
  node?: boolean;
  /**
   * PhantomJS global variables
   */
  phantomjs?: boolean;
  /**
   * Prototype.js global variables
   */
  prototypejs?: boolean;
  /**
   * Protractor global variables
   */
  protractor?: boolean;
  /**
   * QUnit global variables
   */
  qunit?: boolean;
  /**
   * Service Worker global variables
   */
  serviceworker?: boolean;
  /**
   * ShellJS global variables
   */
  shelljs?: boolean;
  /**
   * WebExtensions globals
   */
  webextensions?: boolean;
  /**
   * web workers global variables
   */
  worker?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Set each global variable name equal to true to allow the variable to be overwritten or false to disallow overwriting.
 */
export interface Globals {
  [k: string]: 'readonly' | 'writable' | 'off' | boolean | undefined;
}
/**
 * The JavaScript language options to be supported
 */
export interface ParserOptions {
  ecmaFeatures?: EcmaFeatures;
  /**
   * Set to 3, 5 (default), 6, 7, 8, 9, 10, 11, 12, 13, 14, or 15 to specify the version of ECMAScript syntax you want to use. You can also set it to 2015 (same as 6), 2016 (same as 7), 2017 (same as 8), 2018 (same as 9), 2019 (same as 10), 2020 (same as 11), 2021 (same as 12), 2022 (same as 13), 2023 (same as 14), or 2024 (same as 15) to use the year-based naming. You can also set "latest" to use the most recently supported version.
   *
   * @default 5
   */
  ecmaVersion?:
    | 3
    | 5
    | 6
    | 2015
    | 7
    | 2016
    | 8
    | 2017
    | 9
    | 2018
    | 10
    | 2019
    | 11
    | 2020
    | 12
    | 2021
    | 13
    | 2022
    | 14
    | 2023
    | 15
    | 2024
    | 'latest';
  /**
   * set to "script" (default), "commonjs", or "module" if your code is in ECMAScript modules
   *
   * @default "script"
   */
  sourceType?: 'script' | 'module' | 'commonjs';
  [k: string]: unknown | undefined;
}
export interface PossibleErrors {
  /**
   * Require or disallow trailing commas
   */
  'comma-dangle'?: EslintrcRule;
  /**
   * Enforce "for" loop update clause moving the counter in the right direction
   */
  'for-direction'?: EslintrcRule;
  /**
   * Enforce return statements in getters
   */
  'getter-return'?: EslintrcRule;
  /**
   * Disallow await inside of loops
   */
  'no-await-in-loop'?: EslintrcRule;
  /**
   * Disallow comparing against -0
   */
  'no-compare-neg-zero'?: EslintrcRule;
  /**
   * Disallow assignment operators in conditional expressions
   */
  'no-cond-assign'?: EslintrcRule;
  /**
   * Disallow the use of console
   */
  'no-console'?: EslintrcRule;
  /**
   * Disallow constant expressions in conditions
   */
  'no-constant-condition'?: EslintrcRule;
  /**
   * Disallow control characters in regular expressions
   */
  'no-control-regex'?: EslintrcRule;
  /**
   * Disallow the use of debugger
   */
  'no-debugger'?: EslintrcRule;
  /**
   * Disallow duplicate arguments in function definitions
   */
  'no-dupe-args'?: EslintrcRule;
  /**
   * Disallow duplicate keys in object literals
   */
  'no-dupe-keys'?: EslintrcRule;
  /**
   * Disallow duplicate case labels
   */
  'no-duplicate-case'?: EslintrcRule;
  /**
   * Disallow empty block statements
   */
  'no-empty'?: EslintrcRule;
  /**
   * Disallow empty character classes in regular expressions
   */
  'no-empty-character-class'?: EslintrcRule;
  /**
   * Disallow reassigning exceptions in catch clauses
   */
  'no-ex-assign'?: EslintrcRule;
  /**
   * Disallow unnecessary boolean casts
   */
  'no-extra-boolean-cast'?: EslintrcRule;
  /**
   * Disallow unnecessary parentheses
   */
  'no-extra-parens'?: EslintrcRule;
  /**
   * Disallow unnecessary semicolons
   */
  'no-extra-semi'?: EslintrcRule;
  /**
   * Disallow reassigning function declarations
   */
  'no-func-assign'?: EslintrcRule;
  /**
   * Disallow function or var declarations in nested blocks
   */
  'no-inner-declarations'?: EslintrcRule;
  /**
   * Disallow invalid regular expression strings in RegExp constructors
   */
  'no-invalid-regexp'?: EslintrcRule;
  /**
   * Disallow irregular whitespace outside of strings and comments
   */
  'no-irregular-whitespace'?: EslintrcRule;
  /**
   * Disallow negating the left operand in in expressions (deprecated)
   */
  'no-negated-in-lhs'?: EslintrcRule;
  /**
   * Disallow calling global object properties as functions
   */
  'no-obj-calls'?: EslintrcRule;
  /**
   * Disallow calling some Object.prototype methods directly on objects
   */
  'no-prototype-builtins'?: EslintrcRule;
  /**
   * Disallow multiple spaces in regular expressions
   */
  'no-regex-spaces'?: EslintrcRule;
  /**
   * Disallow sparse arrays
   */
  'no-sparse-arrays'?: EslintrcRule;
  /**
   * Disallow template literal placeholder syntax in regular strings
   */
  'no-template-curly-in-string'?: EslintrcRule;
  /**
   * Disallow confusing multiline expressions
   */
  'no-unexpected-multiline'?: EslintrcRule;
  /**
   * Disallow unreachable code after return, throw, continue, and break statements
   */
  'no-unreachable'?: EslintrcRule;
  /**
   * Disallow control flow statements in finally blocks
   */
  'no-unsafe-finally'?: EslintrcRule;
  /**
   * Disallow negating the left operand of relational operators
   */
  'no-unsafe-negation'?: EslintrcRule;
  /**
   * Require calls to isNaN() when checking for NaN
   */
  'use-isnan'?: EslintrcRule;
  /**
   * Enforce valid JSDoc comments
   */
  'valid-jsdoc'?: EslintrcRule;
  /**
   * Enforce comparing typeof expressions against valid strings
   */
  'valid-typeof'?: EslintrcRule;
  [k: string]: unknown | undefined;
}
export interface BestPractices {
  /**
   * Enforce getter and setter pairs in objects
   */
  'accessor-pairs'?: EslintrcRule;
  /**
   * Enforce return statements in callbacks of array methods
   */
  'array-callback-return'?: EslintrcRule;
  /**
   * Enforce the use of variables within the scope they are defined
   */
  'block-scoped-var'?: EslintrcRule;
  /**
   * Enforce that class methods utilize this
   */
  'class-methods-use-this'?: EslintrcRule;
  /**
   * Enforce a maximum cyclomatic complexity allowed in a program
   */
  complexity?: EslintrcRule;
  /**
   * Require return statements to either always or never specify values
   */
  'consistent-return'?: EslintrcRule;
  /**
   * Enforce consistent brace style for all control statements
   */
  curly?: EslintrcRule;
  /**
   * Require default cases in switch statements
   */
  'default-case'?: EslintrcRule;
  /**
   * Enforce consistent newlines before and after dots
   */
  'dot-location'?: EslintrcRule;
  /**
   * Enforce dot notation whenever possible
   */
  'dot-notation'?: EslintrcRule;
  /**
   * Require the use of === and !==
   */
  eqeqeq?: EslintrcRule;
  /**
   * Require for-in loops to include an if statement
   */
  'guard-for-in'?: EslintrcRule;
  /**
   * Disallow the use of alert, confirm, and prompt
   */
  'no-alert'?: EslintrcRule;
  /**
   * Disallow the use of arguments.caller or arguments.callee
   */
  'no-caller'?: EslintrcRule;
  /**
   * Disallow lexical declarations in case clauses
   */
  'no-case-declarations'?: EslintrcRule;
  /**
   * Disallow division operators explicitly at the beginning of regular expressions
   */
  'no-div-regex'?: EslintrcRule;
  /**
   * Disallow else blocks after return statements in if statements
   */
  'no-else-return'?: EslintrcRule;
  /**
   * Disallow empty functions
   */
  'no-empty-function'?: EslintrcRule;
  /**
   * Disallow empty destructuring patterns
   */
  'no-empty-pattern'?: EslintrcRule;
  /**
   * Disallow null comparisons without type-checking operators
   */
  'no-eq-null'?: EslintrcRule;
  /**
   * Disallow the use of eval()
   */
  'no-eval'?: EslintrcRule;
  /**
   * Disallow extending native types
   */
  'no-extend-native'?: EslintrcRule;
  /**
   * Disallow unnecessary calls to .bind()
   */
  'no-extra-bind'?: EslintrcRule;
  /**
   * Disallow unnecessary labels
   */
  'no-extra-label'?: EslintrcRule;
  /**
   * Disallow fallthrough of case statements
   */
  'no-fallthrough'?: EslintrcRule;
  /**
   * Disallow leading or trailing decimal points in numeric literals
   */
  'no-floating-decimal'?: EslintrcRule;
  /**
   * Disallow assignments to native objects or read-only global variables
   */
  'no-global-assign'?: EslintrcRule;
  /**
   * Disallow shorthand type conversions
   */
  'no-implicit-coercion'?: EslintrcRule;
  /**
   * Disallow var and named function declarations in the global scope
   */
  'no-implicit-globals'?: EslintrcRule;
  /**
   * Disallow the use of eval()-like methods
   */
  'no-implied-eval'?: EslintrcRule;
  /**
   * Disallow this keywords outside of classes or class-like objects
   */
  'no-invalid-this'?: EslintrcRule;
  /**
   * Disallow the use of the __iterator__ property
   */
  'no-iterator'?: EslintrcRule;
  /**
   * Disallow labeled statements
   */
  'no-labels'?: EslintrcRule;
  /**
   * Disallow unnecessary nested blocks
   */
  'no-lone-blocks'?: EslintrcRule;
  /**
   * Disallow function declarations and expressions inside loop statements
   */
  'no-loop-func'?: EslintrcRule;
  /**
   * Disallow magic numbers
   */
  'no-magic-numbers'?: EslintrcRule;
  /**
   * Disallow multiple spaces
   */
  'no-multi-spaces'?: EslintrcRule;
  /**
   * Disallow multiline strings
   */
  'no-multi-str'?: EslintrcRule;
  'no-native-reassign'?: EslintrcRule;
  /**
   * Disallow new operators outside of assignments or comparisons
   */
  'no-new'?: EslintrcRule;
  /**
   * Disallow new operators with the Function object
   */
  'no-new-func'?: EslintrcRule;
  /**
   * Disallow new operators with the String, Number, and Boolean objects
   */
  'no-new-wrappers'?: EslintrcRule;
  /**
   * Disallow octal literals
   */
  'no-octal'?: EslintrcRule;
  /**
   * Disallow octal escape sequences in string literals
   */
  'no-octal-escape'?: EslintrcRule;
  /**
   * Disallow reassigning function parameters
   */
  'no-param-reassign'?: EslintrcRule;
  /**
   * Disallow the use of the __proto__ property
   */
  'no-proto'?: EslintrcRule;
  /**
   * Disallow var redeclaration
   */
  'no-redeclare'?: EslintrcRule;
  /**
   * Disallow certain properties on certain objects
   */
  'no-restricted-properties'?: EslintrcRule;
  /**
   * Disallow assignment operators in return statements
   */
  'no-return-assign'?: EslintrcRule;
  /**
   * Disallow unnecessary return await
   */
  'no-return-await'?: EslintrcRule;
  /**
   * Disallow javascript: urls
   */
  'no-script-url'?: EslintrcRule;
  /**
   * Disallow assignments where both sides are exactly the same
   */
  'no-self-assign'?: EslintrcRule;
  /**
   * Disallow comparisons where both sides are exactly the same
   */
  'no-self-compare'?: EslintrcRule;
  /**
   * Disallow comma operators
   */
  'no-sequences'?: EslintrcRule;
  /**
   * Disallow throwing literals as exceptions
   */
  'no-throw-literal'?: EslintrcRule;
  /**
   * Disallow unmodified loop conditions
   */
  'no-unmodified-loop-condition'?: EslintrcRule;
  /**
   * Disallow unused expressions
   */
  'no-unused-expressions'?: EslintrcRule;
  /**
   * Disallow unused labels
   */
  'no-unused-labels'?: EslintrcRule;
  /**
   * Disallow unnecessary calls to .call() and .apply()
   */
  'no-useless-call'?: EslintrcRule;
  /**
   * Disallow unnecessary concatenation of literals or template literals
   */
  'no-useless-concat'?: EslintrcRule;
  /**
   * Disallow unnecessary escape characters
   */
  'no-useless-escape'?: EslintrcRule;
  /**
   * Disallow redundant return statements
   */
  'no-useless-return'?: EslintrcRule;
  /**
   * Disallow void operators
   */
  'no-void'?: EslintrcRule;
  /**
   * Disallow specified warning terms in comments
   */
  'no-warning-comments'?: EslintrcRule;
  /**
   * Disallow with statements
   */
  'no-with'?: EslintrcRule;
  /**
   * Require using Error objects as Promise rejection reasons
   */
  'prefer-promise-reject-errors'?: EslintrcRule;
  /**
   * Enforce the consistent use of the radix argument when using parseInt()
   */
  radix?: EslintrcRule;
  /**
   * Disallow async functions which have no await expression
   */
  'require-await'?: EslintrcRule;
  /**
   * Require var declarations be placed at the top of their containing scope
   */
  'vars-on-top'?: EslintrcRule;
  /**
   * Require parentheses around immediate function invocations
   */
  'wrap-iife'?: EslintrcRule;
  /**
   * Require or Disallow "Yoda" conditions
   */
  yoda?: EslintrcRule;
  [k: string]: unknown | undefined;
}
export interface StrictMode {
  /**
   * require or disallow strict mode directives
   */
  strict?: EslintrcRule;
  [k: string]: unknown | undefined;
}
export interface Variables {
  /**
   * Require or disallow initialization in var declarations
   */
  'init-declarations'?: EslintrcRule;
  /**
   * Disallow catch clause parameters from shadowing variables in the outer scope
   */
  'no-catch-shadow'?: EslintrcRule;
  /**
   * Disallow deleting variables
   */
  'no-delete-var'?: EslintrcRule;
  /**
   * Disallow labels that share a name with a variable
   */
  'no-label-var'?: EslintrcRule;
  /**
   * Disallow specified global variables
   */
  'no-restricted-globals'?: EslintrcRule;
  /**
   * Disallow var declarations from shadowing variables in the outer scope
   */
  'no-shadow'?: EslintrcRule;
  /**
   * Disallow identifiers from shadowing restricted names
   */
  'no-shadow-restricted-names'?: EslintrcRule;
  /**
   * Disallow the use of undeclared variables unless mentioned in /*global * / comments
   */
  'no-undef'?: EslintrcRule;
  /**
   * Disallow the use of undefined as an identifier
   */
  'no-undefined'?: EslintrcRule;
  /**
   * Disallow initializing variables to undefined
   */
  'no-undef-init'?: EslintrcRule;
  /**
   * Disallow unused variables
   */
  'no-unused-vars'?: EslintrcRule;
  /**
   * Disallow the use of variables before they are defined
   */
  'no-use-before-define'?: EslintrcRule;
  [k: string]: unknown | undefined;
}
export interface NodeAndCommonJs {
  /**
   * Require return statements after callbacks
   */
  'callback-return'?: EslintrcRule;
  /**
   * Require require() calls to be placed at top-level module scope
   */
  'global-require'?: EslintrcRule;
  /**
   * Require error handling in callbacks
   */
  'handle-callback-err'?: EslintrcRule;
  /**
   * Disallow use of the Buffer() constructor
   */
  'no-buffer-constructor'?: EslintrcRule;
  /**
   * Disallow require calls to be mixed with regular var declarations
   */
  'no-mixed-requires'?: EslintrcRule;
  /**
   * Disallow new operators with calls to require
   */
  'no-new-require'?: EslintrcRule;
  /**
   * Disallow string concatenation with __dirname and __filename
   */
  'no-path-concat'?: EslintrcRule;
  /**
   * Disallow the use of process.env
   */
  'no-process-env'?: EslintrcRule;
  /**
   * Disallow the use of process.exit()
   */
  'no-process-exit'?: EslintrcRule;
  /**
   * Disallow specified modules when loaded by require
   */
  'no-restricted-modules'?: EslintrcRule;
  /**
   * Disallow synchronous methods
   */
  'no-sync'?: EslintrcRule;
  [k: string]: unknown | undefined;
}
export interface StylisticIssues {
  /**
   * Enforce line breaks after opening and before closing array brackets
   */
  'array-bracket-newline'?: EslintrcRule;
  /**
   * Enforce consistent spacing inside array brackets
   */
  'array-bracket-spacing'?: EslintrcRule;
  /**
   * Enforce line breaks after each array element
   */
  'array-element-newline'?: EslintrcRule;
  /**
   * Enforce consistent spacing inside single-line blocks
   */
  'block-spacing'?: EslintrcRule;
  /**
   * Enforce consistent brace style for blocks
   */
  'brace-style'?: EslintrcRule;
  /**
   * Enforce camelcase naming convention
   */
  camelcase?: EslintrcRule;
  /**
   * Enforce or disallow capitalization of the first letter of a comment
   */
  'capitalized-comments'?: EslintrcRule;
  /**
   * Require or disallow trailing commas
   */
  'comma-dangle'?: EslintrcRule;
  /**
   * Enforce consistent spacing before and after commas
   */
  'comma-spacing'?: EslintrcRule;
  /**
   * Enforce consistent comma style
   */
  'comma-style'?: EslintrcRule;
  /**
   * Enforce consistent spacing inside computed property brackets
   */
  'computed-property-spacing'?: EslintrcRule;
  /**
   * Enforce consistent naming when capturing the current execution context
   */
  'consistent-this'?: EslintrcRule;
  /**
   * Enforce at least one newline at the end of files
   */
  'eol-last'?: EslintrcRule;
  /**
   * Require or disallow spacing between function identifiers and their invocations
   */
  'func-call-spacing'?: EslintrcRule;
  /**
   * Require function names to match the name of the variable or property to which they are assigned
   */
  'func-name-matching'?: EslintrcRule;
  /**
   * Require or disallow named function expressions
   */
  'func-names'?: EslintrcRule;
  /**
   * Enforce the consistent use of either function declarations or expressions
   */
  'func-style'?: EslintrcRule;
  /**
   * Enforce line breaks between arguments of a function call
   */
  'function-call-argument-newline'?: EslintrcRule;
  /**
   * Enforce consistent line breaks inside function parentheses
   */
  'function-paren-newline'?: EslintrcRule;
  /**
   * Disallow specified identifiers
   */
  'id-blacklist'?: EslintrcRule;
  /**
   * Enforce minimum and maximum identifier lengths
   */
  'id-length'?: EslintrcRule;
  /**
   * Require identifiers to match a specified regular expression
   */
  'id-match'?: EslintrcRule;
  /**
   * Enforce the location of arrow function bodies
   */
  'implicit-arrow-linebreak'?: EslintrcRule;
  /**
   * Enforce consistent indentation
   */
  indent?: EslintrcRule;
  /**
   * Enforce consistent indentation (legacy, deprecated)
   */
  'indent-legacy'?: EslintrcRule;
  /**
   * Enforce the consistent use of either double or single quotes in JSX attributes
   */
  'jsx-quotes'?: EslintrcRule;
  /**
   * Enforce consistent spacing between keys and values in object literal properties
   */
  'key-spacing'?: EslintrcRule;
  /**
   * Enforce consistent spacing before and after keywords
   */
  'keyword-spacing'?: EslintrcRule;
  /**
   * Enforce position of line comments
   */
  'line-comment-position'?: EslintrcRule;
  /**
   * Require or disallow an empty line between class members
   */
  'lines-between-class-members'?: EslintrcRule;
  /**
   * Enforce consistent linebreak style
   */
  'linebreak-style'?: EslintrcRule;
  /**
   * Require empty lines around comments
   */
  'lines-around-comment'?: EslintrcRule;
  /**
   * Require or disallow newlines around directives
   */
  'lines-around-directive'?: EslintrcRule;
  /**
   * Enforce a maximum depth that blocks can be nested
   */
  'max-depth'?: EslintrcRule;
  /**
   * Enforce a maximum line length
   */
  'max-len'?: EslintrcRule;
  /**
   * Enforce a maximum number of lines per file
   */
  'max-lines'?: EslintrcRule;
  /**
   * Enforce a maximum depth that callbacks can be nested
   */
  'max-nested-callbacks'?: EslintrcRule;
  /**
   * Enforce a maximum number of parameters in function definitions
   */
  'max-params'?: EslintrcRule;
  /**
   * Enforce a maximum number of statements allowed in function blocks
   */
  'max-statements'?: EslintrcRule;
  /**
   * Enforce a maximum number of statements allowed per line
   */
  'max-statements-per-line'?: EslintrcRule;
  /**
   * Enforce a particular style for multiline comments
   */
  'multiline-comment-style'?: EslintrcRule;
  /**
   * Enforce newlines between operands of ternary expressions
   */
  'multiline-ternary'?: EslintrcRule;
  /**
   * Require constructor function names to begin with a capital letter
   */
  'new-cap'?: EslintrcRule;
  /**
   * Require or disallow an empty line after var declarations
   */
  'newline-after-var'?: EslintrcRule;
  /**
   * Require an empty line before return statements
   */
  'newline-before-return'?: EslintrcRule;
  /**
   * Require a newline after each call in a method chain
   */
  'newline-per-chained-call'?: EslintrcRule;
  /**
   * Require parentheses when invoking a constructor with no arguments
   */
  'new-parens'?: EslintrcRule;
  /**
   * Disallow Array constructors
   */
  'no-array-constructor'?: EslintrcRule;
  /**
   * Disallow bitwise operators
   */
  'no-bitwise'?: EslintrcRule;
  /**
   * Disallow continue statements
   */
  'no-continue'?: EslintrcRule;
  /**
   * Disallow inline comments after code
   */
  'no-inline-comments'?: EslintrcRule;
  /**
   * Disallow if statements as the only statement in else blocks
   */
  'no-lonely-if'?: EslintrcRule;
  /**
   * Disallow mixed binary operators
   */
  'no-mixed-operators'?: EslintrcRule;
  /**
   * Disallow mixed spaces and tabs for indentation
   */
  'no-mixed-spaces-and-tabs'?: EslintrcRule;
  /**
   * Disallow use of chained assignment expressions
   */
  'no-multi-assign'?: EslintrcRule;
  /**
   * Disallow multiple empty lines
   */
  'no-multiple-empty-lines'?: EslintrcRule;
  /**
   * Disallow negated conditions
   */
  'no-negated-condition'?: EslintrcRule;
  /**
   * Disallow nested ternary expressions
   */
  'no-nested-ternary'?: EslintrcRule;
  /**
   * Disallow Object constructors
   */
  'no-new-object'?: EslintrcRule;
  /**
   * Disallow the unary operators ++ and --
   */
  'no-plusplus'?: EslintrcRule;
  /**
   * Disallow specified syntax
   */
  'no-restricted-syntax'?: EslintrcRule;
  'no-spaced-func'?: EslintrcRule;
  /**
   * Disallow tabs in file
   */
  'no-tabs'?: EslintrcRule;
  /**
   * Disallow ternary operators
   */
  'no-ternary'?: EslintrcRule;
  /**
   * Disallow trailing whitespace at the end of lines
   */
  'no-trailing-spaces'?: EslintrcRule;
  /**
   * Disallow dangling underscores in identifiers
   */
  'no-underscore-dangle'?: EslintrcRule;
  /**
   * Disallow ternary operators when simpler alternatives exist
   */
  'no-unneeded-ternary'?: EslintrcRule;
  /**
   * Disallow whitespace before properties
   */
  'no-whitespace-before-property'?: EslintrcRule;
  /**
   * Enforce the location of single-line statements
   */
  'nonblock-statement-body-position'?: EslintrcRule;
  /**
   * Enforce consistent line breaks inside braces
   */
  'object-curly-newline'?: EslintrcRule;
  /**
   * Enforce consistent spacing inside braces
   */
  'object-curly-spacing'?: EslintrcRule;
  /**
   * Enforce placing object properties on separate lines
   */
  'object-property-newline'?: EslintrcRule;
  'object-shorthand'?: EslintrcRule;
  /**
   * Enforce variables to be declared either together or separately in functions
   */
  'one-var'?: EslintrcRule;
  /**
   * Require or disallow newlines around var declarations
   */
  'one-var-declaration-per-line'?: EslintrcRule;
  /**
   * Require or disallow assignment operator shorthand where possible
   */
  'operator-assignment'?: EslintrcRule;
  /**
   * Enforce consistent linebreak style for operators
   */
  'operator-linebreak'?: EslintrcRule;
  /**
   * Require or disallow padding within blocks
   */
  'padded-blocks'?: EslintrcRule;
  /**
   * Require or disallow padding lines between statements
   */
  'padding-line-between-statements'?: EslintrcRule;
  /**
   * Require quotes around object literal property names
   */
  'quote-props'?: EslintrcRule;
  /**
   * Enforce the consistent use of either backticks, double, or single quotes
   */
  quotes?: EslintrcRule;
  /**
   * Require JSDoc comments
   */
  'require-jsdoc'?: EslintrcRule;
  /**
   * Require or disallow semicolons instead of ASI
   */
  semi?: EslintrcRule;
  /**
   * Enforce consistent spacing before and after semicolons
   */
  'semi-spacing'?: EslintrcRule;
  /**
   * Enforce location of semicolons
   */
  'semi-style'?: EslintrcRule;
  /**
   * Requires object keys to be sorted
   */
  'sort-keys'?: EslintrcRule;
  /**
   * Require variables within the same declaration block to be sorted
   */
  'sort-vars'?: EslintrcRule;
  /**
   * Enforce consistent spacing before blocks
   */
  'space-before-blocks'?: EslintrcRule;
  /**
   * Enforce consistent spacing before function definition opening parenthesis
   */
  'space-before-function-paren'?: EslintrcRule;
  /**
   * Enforce consistent spacing after the // or /* in a comment
   */
  'spaced-comment'?: EslintrcRule;
  /**
   * Require spacing around operators
   */
  'space-infix-ops'?: EslintrcRule;
  /**
   * Enforce consistent spacing inside parentheses
   */
  'space-in-parens'?: EslintrcRule;
  /**
   * Enforce consistent spacing before or after unary operators
   */
  'space-unary-ops'?: EslintrcRule;
  /**
   * Enforce spacing around colons of switch statements
   */
  'switch-colon-spacing'?: EslintrcRule;
  /**
   * Require or disallow spacing between template tags and their literals
   */
  'template-tag-spacing'?: EslintrcRule;
  /**
   * Require or disallow Unicode byte order mark (BOM)
   */
  'unicode-bom'?: EslintrcRule;
  /**
   * Require parenthesis around regex literals
   */
  'wrap-regex'?: EslintrcRule;
  [k: string]: unknown | undefined;
}
export interface EcmaScript6 {
  /**
   * Require braces around arrow function bodies
   */
  'arrow-body-style'?: EslintrcRule;
  /**
   * Require parentheses around arrow function arguments
   */
  'arrow-parens'?: EslintrcRule;
  /**
   * Enforce consistent spacing before and after the arrow in arrow functions
   */
  'arrow-spacing'?: EslintrcRule;
  /**
   * Require super() calls in constructors
   */
  'constructor-super'?: EslintrcRule;
  /**
   * Enforce consistent spacing around * operators in generator functions
   */
  'generator-star-spacing'?: EslintrcRule;
  /**
   * Disallow reassigning class members
   */
  'no-class-assign'?: EslintrcRule;
  /**
   * Disallow arrow functions where they could be confused with comparisons
   */
  'no-confusing-arrow'?: EslintrcRule;
  /**
   * Disallow reassigning const variables
   */
  'no-const-assign'?: EslintrcRule;
  /**
   * Disallow duplicate class members
   */
  'no-dupe-class-members'?: EslintrcRule;
  /**
   * Disallow duplicate module imports
   */
  'no-duplicate-imports'?: EslintrcRule;
  /**
   * Disallow new operators with the Symbol object
   */
  'no-new-symbol'?: EslintrcRule;
  /**
   * Disallow specified modules when loaded by import
   */
  'no-restricted-imports'?: EslintrcRule;
  /**
   * Disallow this/super before calling super() in constructors
   */
  'no-this-before-super'?: EslintrcRule;
  /**
   * Disallow unnecessary computed property keys in object literals
   */
  'no-useless-computed-key'?: EslintrcRule;
  /**
   * Disallow unnecessary constructors
   */
  'no-useless-constructor'?: EslintrcRule;
  /**
   * Disallow renaming import, export, and destructured assignments to the same name
   */
  'no-useless-rename'?: EslintrcRule;
  /**
   * Require let or const instead of var
   */
  'no-var'?: EslintrcRule;
  /**
   * Require or disallow method and property shorthand syntax for object literals
   */
  'object-shorthand'?: EslintrcRule;
  /**
   * Require arrow functions as callbacks
   */
  'prefer-arrow-callback'?: EslintrcRule;
  /**
   * Require const declarations for variables that are never reassigned after declared
   */
  'prefer-const'?: EslintrcRule;
  /**
   * Require destructuring from arrays and/or objects
   */
  'prefer-destructuring'?: EslintrcRule;
  /**
   * Disallow parseInt() in favor of binary, octal, and hexadecimal literals
   */
  'prefer-numeric-literals'?: EslintrcRule;
  /**
   * Require Reflect methods where applicable
   */
  'prefer-reflect'?: EslintrcRule;
  /**
   * Require rest parameters instead of arguments
   */
  'prefer-rest-params'?: EslintrcRule;
  /**
   * Require spread operators instead of .apply()
   */
  'prefer-spread'?: EslintrcRule;
  /**
   * Require template literals instead of string concatenation
   */
  'prefer-template'?: EslintrcRule;
  /**
   * Require generator functions to contain yield
   */
  'require-yield'?: EslintrcRule;
  /**
   * Enforce spacing between rest and spread operators and their expressions
   */
  'rest-spread-spacing'?: EslintrcRule;
  /**
   * Enforce sorted import declarations within modules
   */
  'sort-imports'?: EslintrcRule;
  /**
   * Require symbol descriptions
   */
  'symbol-description'?: EslintrcRule;
  /**
   * Require or disallow spacing around embedded expressions of template strings
   */
  'template-curly-spacing'?: EslintrcRule;
  /**
   * Require or disallow spacing around the * in yield* expressions
   */
  'yield-star-spacing'?: EslintrcRule;
  [k: string]: unknown | undefined;
}
export interface Legacy {
  'max-depth'?: EslintrcRule;
  'max-len'?: EslintrcRule;
  'max-params'?: EslintrcRule;
  'max-statements'?: EslintrcRule;
  'no-bitwise'?: EslintrcRule;
  'no-plusplus'?: EslintrcRule;
  [k: string]: unknown | undefined;
}
export interface PartialEslintPlugins {
  /**
   * Classes decorated with @Component must have suffix "Component" (or custom) in their name. See more at https://angular.dev/style-guide#style-02-03
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/component-class-suffix.md
   */
  '@angular-eslint/component-class-suffix'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          suffixes?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforces a maximum number of lines in inline template, styles and animations. See more at https://angular.dev/style-guide#style-05-04
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/component-max-inline-declarations.md
   */
  '@angular-eslint/component-max-inline-declarations'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          template?: number;
          styles?: number;
          animations?: number;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Component selectors should follow given naming rules. See more at https://angular.dev/style-guide#style-02-07, https://angular.dev/style-guide#style-05-02
   *       and https://angular.dev/style-guide#style-05-03.
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/component-selector.md
   */
  '@angular-eslint/component-selector'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          type?: string | ('element' | 'attribute')[];
          prefix?: string | unknown[];
          style?: 'camelCase' | 'kebab-case';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Ensures consistent usage of `styles`/`styleUrls`/`styleUrl` within Component metadata
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/consistent-component-styles.md
   */
  '@angular-eslint/consistent-component-styles'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Ensures that classes use contextual decorators in its body
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/contextual-decorator.md
   */
  '@angular-eslint/contextual-decorator'?: unknown;
  /**
   * Ensures that lifecycle methods are used in a correct context
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/contextual-lifecycle.md
   */
  '@angular-eslint/contextual-lifecycle'?: unknown;
  /**
   * Classes decorated with @Directive must have suffix "Directive" (or custom) in their name. See more at https://angular.dev/style-guide#style-02-03
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/directive-class-suffix.md
   */
  '@angular-eslint/directive-class-suffix'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          suffixes?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Directive selectors should follow given naming rules. See more at https://angular.dev/style-guide#style-02-06 and https://angular.dev/style-guide#style-02-08.
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/directive-selector.md
   */
  '@angular-eslint/directive-selector'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          type?: string | ('element' | 'attribute')[];
          prefix?: string | unknown[];
          style?: 'camelCase' | 'kebab-case';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Angular Lifecycle methods should not be async. Angular does not wait for async lifecycle but the code incorrectly suggests it does.
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-async-lifecycle-method.md
   */
  '@angular-eslint/no-async-lifecycle-method'?: unknown;
  /**
   * The @Attribute decorator is used to obtain a single value for an attribute. This is a much less common use-case than getting a stream of values (using @Input), so often the @Attribute decorator is mistakenly used when @Input was what was intended. This rule disallows usage of @Attribute decorator altogether in order to prevent these mistakes.
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-attribute-decorator.md
   */
  '@angular-eslint/no-attribute-decorator'?: unknown;
  /**
   * Ensures that directives not implement conflicting lifecycle interfaces.
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-conflicting-lifecycle.md
   */
  '@angular-eslint/no-conflicting-lifecycle'?: unknown;
  /**
   * Ensures that metadata arrays do not contain duplicate entries.
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-duplicates-in-metadata-arrays.md
   */
  '@angular-eslint/no-duplicates-in-metadata-arrays'?: unknown;
  /**
   * Disallows declaring empty lifecycle methods
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-empty-lifecycle-method.md
   */
  '@angular-eslint/no-empty-lifecycle-method'?: unknown;
  /**
   * Disallows usage of `forwardRef` references for DI
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-forward-ref.md
   */
  '@angular-eslint/no-forward-ref'?: unknown;
  /**
   * Disallows usage of the `host` metadata property. NOTE: This used to be recommended by the Angular Team, but now they recommend the exact opposite: https://github.com/angular/angular/issues/54284
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-host-metadata-property.md
   */
  '@angular-eslint/no-host-metadata-property'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          allowStatic?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Ensures that input bindings, including aliases, are not named or prefixed by the configured disallowed prefixes
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-input-prefix.md
   */
  '@angular-eslint/no-input-prefix'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          prefixes?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Ensures that input bindings are not aliased
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-input-rename.md
   */
  '@angular-eslint/no-input-rename'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * A list with allowed input names
           */
          allowedNames?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallows usage of the `inputs` metadata property. See more at https://angular.dev/style-guide#style-05-12
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-inputs-metadata-property.md
   */
  '@angular-eslint/no-inputs-metadata-property'?: unknown;
  /**
   * Disallows explicit calls to lifecycle methods
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-lifecycle-call.md
   */
  '@angular-eslint/no-lifecycle-call'?: unknown;
  /**
   * Ensures that output bindings, including aliases, are not named as standard DOM events
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-output-native.md
   */
  '@angular-eslint/no-output-native'?: unknown;
  /**
   * Ensures that output bindings, including aliases, are not named "on", nor prefixed with it. See more at https://angular.dev/style-guide#style-05-16
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-output-on-prefix.md
   */
  '@angular-eslint/no-output-on-prefix'?: unknown;
  /**
   * Ensures that output bindings are not aliased
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-output-rename.md
   */
  '@angular-eslint/no-output-rename'?: unknown;
  /**
   * Disallows usage of the `outputs` metadata property. See more at https://angular.dev/style-guide#style-05-12
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-outputs-metadata-property.md
   */
  '@angular-eslint/no-outputs-metadata-property'?: unknown;
  /**
   * Disallows the declaration of impure pipes
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-pipe-impure.md
   */
  '@angular-eslint/no-pipe-impure'?: unknown;
  /**
   * Disallows usage of the `queries` metadata property. See more at https://angular.dev/style-guide#style-05-12.
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/no-queries-metadata-property.md
   */
  '@angular-eslint/no-queries-metadata-property'?: unknown;
  /**
   * Enforce consistent prefix for pipes.
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/pipe-prefix.md
   */
  '@angular-eslint/pipe-prefix'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          prefixes?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Ensures component's `changeDetection` is set to `ChangeDetectionStrategy.OnPush`
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/prefer-on-push-component-change-detection.md
   */
  '@angular-eslint/prefer-on-push-component-change-detection'?: unknown;
  /**
   * Ensures component, directive and pipe `standalone` property is set to `true` in the component decorator
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/prefer-standalone.md
   */
  '@angular-eslint/prefer-standalone'?: unknown;
  /**
   * Ensures component `standalone` property is set to `true` in the component decorator
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/prefer-standalone-component.md
   */
  '@angular-eslint/prefer-standalone-component'?: unknown;
  /**
   * Prefer to declare `@Output` as `readonly` since they are not supposed to be reassigned
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/prefer-output-readonly.md
   */
  '@angular-eslint/prefer-output-readonly'?: unknown;
  /**
   * The ./ and ../ prefix is standard syntax for relative URLs; don't depend on Angular's current ability to do without that prefix. See more at https://angular.dev/style-guide#style-05-04
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/relative-url-prefix.md
   */
  '@angular-eslint/relative-url-prefix'?: unknown;
  /**
   * Ensures that $localize tagged messages contain helpful metadata to aid with translations.
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/require-localize-metadata.md
   */
  '@angular-eslint/require-localize-metadata'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          requireDescription?: boolean;
          /**
           * @default false
           */
          requireMeaning?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Ensures that lifecycle methods are declared in order of execution
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/sort-lifecycle-methods.md
   */
  '@angular-eslint/sort-lifecycle-methods'?: unknown;
  /**
   * Ensures ASC alphabetical order for `NgModule` metadata arrays for easy visual scanning
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/sort-ngmodule-metadata-arrays.md
   */
  '@angular-eslint/sort-ngmodule-metadata-arrays'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * A string with a BCP 47 language tag.
           *
           * @default "en-US"
           */
          locale?: string;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Component selector must be declared
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/use-component-selector.md
   */
  '@angular-eslint/use-component-selector'?: unknown;
  /**
   * Disallows using `ViewEncapsulation.None`
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/use-component-view-encapsulation.md
   */
  '@angular-eslint/use-component-view-encapsulation'?: unknown;
  /**
   * Using the `providedIn` property makes `Injectables` tree-shakable
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/use-injectable-provided-in.md
   */
  '@angular-eslint/use-injectable-provided-in'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignoreClassNamePattern?: string;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Ensures that classes implement lifecycle interfaces corresponding to the declared lifecycle methods. See more at https://angular.dev/style-guide#style-09-01
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/use-lifecycle-interface.md
   */
  '@angular-eslint/use-lifecycle-interface'?: unknown;
  /**
   * Ensures that `Pipes` implement `PipeTransform` interface
   * https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/use-pipe-transform-interface.md
   */
  '@angular-eslint/use-pipe-transform-interface'?: unknown;
  /**
   * Ensure imports point to a file/module that can be resolved.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-unresolved.md
   */
  'eslint-plugin-import/no-unresolved'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          commonjs?: boolean;
          amd?: boolean;
          esmodule?: boolean;
          ignore?: [string, ...string[]];
          /**
           * @default true
           */
          caseSensitive?: boolean;
          /**
           * @default false
           */
          caseSensitiveStrict?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Ensure named imports correspond to a named export in the remote file.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/named.md
   */
  'eslint-plugin-import/named'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          commonjs?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Ensure a default export is present, given a default import.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/default.md
   */
  'eslint-plugin-import/default'?: unknown;
  /**
   * Ensure imported namespaces contain dereferenced properties as they are dereferenced.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/namespace.md
   */
  'eslint-plugin-import/namespace'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * If `false`, will report computed (and thus, un-lintable) references to namespace members.
           *
           * @default false
           */
          allowComputed?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid namespace (a.k.a. "wildcard" `*`) imports.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-namespace.md
   */
  'eslint-plugin-import/no-namespace'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignore?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid any invalid exports, i.e. re-export of the same name.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/export.md
   */
  'eslint-plugin-import/export'?: unknown;
  /**
   * Forbid the use of mutable exports with `var` or `let`.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-mutable-exports.md
   */
  'eslint-plugin-import/no-mutable-exports'?: unknown;
  /**
   * Ensure consistent use of file extension within the import path.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/extensions.md
   */
  'eslint-plugin-import/extensions'?: unknown;
  /**
   * Enforce which files can be imported in a given folder.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-restricted-paths.md
   */
  'eslint-plugin-import/no-restricted-paths'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          zones?: [
            {
              target?: string | [string, ...string[]];
              from?: string | [string, ...string[]];
              except?: string[];
              message?: string;
            },
            ...{
              target?: string | [string, ...string[]];
              from?: string | [string, ...string[]];
              except?: string[];
              message?: string;
            }[]
          ];
          basePath?: string;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid importing the submodules of other modules.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-internal-modules.md
   */
  'eslint-plugin-import/no-internal-modules'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Prefer named exports to be grouped together in a single export declaration
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/group-exports.md
   */
  'eslint-plugin-import/group-exports'?: unknown;
  /**
   * Forbid importing packages through relative paths.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-relative-packages.md
   */
  'eslint-plugin-import/no-relative-packages'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          commonjs?: boolean;
          amd?: boolean;
          esmodule?: boolean;
          ignore?: [string, ...string[]];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid importing modules from parent directories.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-relative-parent-imports.md
   */
  'eslint-plugin-import/no-relative-parent-imports'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          commonjs?: boolean;
          amd?: boolean;
          esmodule?: boolean;
          ignore?: [string, ...string[]];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce or ban the use of inline type-only markers for named imports.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/consistent-type-specifier-style.md
   */
  'eslint-plugin-import/consistent-type-specifier-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid a module from importing itself.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-self-import.md
   */
  'eslint-plugin-import/no-self-import'?: unknown;
  /**
   * Forbid a module from importing a module with a dependency path back to itself.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-cycle.md
   */
  'eslint-plugin-import/no-cycle'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          commonjs?: boolean;
          amd?: boolean;
          esmodule?: boolean;
          ignore?: [string, ...string[]];
          maxDepth?: number | '∞';
          /**
           * ignore external modules
           *
           * @default false
           */
          ignoreExternal?: boolean;
          /**
           * Allow cyclic dependency if there is at least one dynamic import in the chain
           *
           * @default false
           */
          allowUnsafeDynamicCyclicDependency?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid named default exports.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-named-default.md
   */
  'eslint-plugin-import/no-named-default'?: unknown;
  /**
   * Forbid use of exported name as identifier of default export.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-named-as-default.md
   */
  'eslint-plugin-import/no-named-as-default'?: unknown;
  /**
   * Forbid use of exported name as property of default export.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-named-as-default-member.md
   */
  'eslint-plugin-import/no-named-as-default-member'?: unknown;
  /**
   * Forbid anonymous values as default exports.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-anonymous-default-export.md
   */
  'eslint-plugin-import/no-anonymous-default-export'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * If `false`, will report default export of an array
           */
          allowArray?: boolean;
          /**
           * If `false`, will report default export of an arrow function
           */
          allowArrowFunction?: boolean;
          /**
           * If `false`, will report default export of a function call
           */
          allowCallExpression?: boolean;
          /**
           * If `false`, will report default export of an anonymous class
           */
          allowAnonymousClass?: boolean;
          /**
           * If `false`, will report default export of an anonymous function
           */
          allowAnonymousFunction?: boolean;
          /**
           * If `false`, will report default export of a literal
           */
          allowLiteral?: boolean;
          /**
           * If `false`, will report default export of an object expression
           */
          allowObject?: boolean;
          /**
           * If `false`, will report default export of a class instantiation
           */
          allowNew?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid modules without exports, or exports without matching import in another module.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-unused-modules.md
   */
  'eslint-plugin-import/no-unused-modules'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * files/paths to be analyzed (only for unused exports)
           */
          src?: string[];
          /**
           * files/paths for which unused exports will not be reported (e.g module entry points)
           */
          ignoreExports?: string[];
          /**
           * report modules without any exports
           */
          missingExports?: boolean;
          /**
           * report exports without any usage
           */
          unusedExports?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid CommonJS `require` calls and `module.exports` or `exports.*`.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-commonjs.md
   */
  'eslint-plugin-import/no-commonjs'?: unknown;
  /**
   * Forbid AMD `require` and `define` calls.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-amd.md
   */
  'eslint-plugin-import/no-amd'?: unknown;
  /**
   * Forbid repeated import of the same module in multiple places.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-duplicates.md
   */
  'eslint-plugin-import/no-duplicates'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          considerQueryString?: boolean;
          'prefer-inline'?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Ensure all imports appear before other statements.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/first.md
   */
  'eslint-plugin-import/first'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce the maximum number of dependencies a module can have.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/max-dependencies.md
   */
  'eslint-plugin-import/max-dependencies'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          max?: number;
          ignoreTypeImports?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid the use of extraneous packages.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-extraneous-dependencies.md
   */
  'eslint-plugin-import/no-extraneous-dependencies'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          devDependencies?: boolean | unknown[];
          optionalDependencies?: boolean | unknown[];
          peerDependencies?: boolean | unknown[];
          bundledDependencies?: boolean | unknown[];
          packageDir?: string | unknown[];
          includeInternal?: boolean;
          includeTypes?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid import of modules using absolute paths.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-absolute-path.md
   */
  'eslint-plugin-import/no-absolute-path'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          commonjs?: boolean;
          amd?: boolean;
          esmodule?: boolean;
          ignore?: [string, ...string[]];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid Node.js builtin modules.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-nodejs-modules.md
   */
  'eslint-plugin-import/no-nodejs-modules'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allow?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid webpack loader syntax in imports.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-webpack-loader-syntax.md
   */
  'eslint-plugin-import/no-webpack-loader-syntax'?: unknown;
  /**
   * Enforce a convention in module import order.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/order.md
   */
  'eslint-plugin-import/order'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          groups?: unknown[];
          pathGroupsExcludedImportTypes?: unknown[];
          /**
           * @default true
           */
          distinctGroup?: boolean;
          pathGroups?: {
            pattern: string;
            patternOptions?: {
              [k: string]: unknown | undefined;
            };
            group: 'builtin' | 'external' | 'internal' | 'unknown' | 'parent' | 'sibling' | 'index' | 'object' | 'type';
            position?: 'after' | 'before';
          }[];
          'newlines-between'?: 'ignore' | 'always' | 'always-and-inside-groups' | 'never';
          alphabetize?: {
            /**
             * @default false
             */
            caseInsensitive?: boolean;
            /**
             * @default "ignore"
             */
            order?: 'ignore' | 'asc' | 'desc';
            /**
             * @default "ignore"
             */
            orderImportKind?: 'ignore' | 'asc' | 'desc';
          };
          /**
           * @default false
           */
          warnOnUnassignedImports?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce a newline after import statements.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/newline-after-import.md
   */
  'eslint-plugin-import/newline-after-import'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          count?: number;
          exactCount?: boolean;
          considerComments?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Prefer a default export if module exports a single name or multiple names.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/prefer-default-export.md
   */
  'eslint-plugin-import/prefer-default-export'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default "single"
           */
          target?: 'single' | 'any';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid default exports.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-default-export.md
   */
  'eslint-plugin-import/no-default-export'?: unknown;
  /**
   * Forbid named exports.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-named-export.md
   */
  'eslint-plugin-import/no-named-export'?: unknown;
  /**
   * Forbid `require()` calls with expressions.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-dynamic-require.md
   */
  'eslint-plugin-import/no-dynamic-require'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          esmodule?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid potentially ambiguous parse goal (`script` vs. `module`).
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/unambiguous.md
   */
  'eslint-plugin-import/unambiguous'?: unknown;
  /**
   * Forbid unassigned imports
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-unassigned-import.md
   */
  'eslint-plugin-import/no-unassigned-import'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          devDependencies?: boolean | unknown[];
          optionalDependencies?: boolean | unknown[];
          peerDependencies?: boolean | unknown[];
          allow?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid unnecessary path segments in import and require statements.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-useless-path-segments.md
   */
  'eslint-plugin-import/no-useless-path-segments'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          commonjs?: boolean;
          noUselessIndex?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce a leading comment with the webpackChunkName for dynamic imports.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/dynamic-import-chunkname.md
   */
  'eslint-plugin-import/dynamic-import-chunkname'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          importFunctions?: string[];
          webpackChunknameFormat?: string;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid import statements with CommonJS module.exports.
   *
   */
  'eslint-plugin-import/no-import-module-exports'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          exceptions?: unknown[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Forbid empty named import blocks.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-empty-named-blocks.md
   */
  'eslint-plugin-import/no-empty-named-blocks'?: unknown;
  /**
   * Ensure all exports appear after other statements.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/exports-last.md
   */
  'eslint-plugin-import/exports-last'?: unknown;
  /**
   * Forbid imported names marked with `@deprecated` documentation tag.
   * https://github.com/import-js/eslint-plugin-import/blob/v2.29.1/docs/rules/no-deprecated.md
   */
  'eslint-plugin-import/no-deprecated'?: unknown;
  /**
   * Replaced by `import/first`.
   * https://github.com/import-js/eslint-plugin-import/blob/7b25c1cb95ee18acc1531002fd343e1e6031f9ed/docs/rules/imports-first.md
   */
  'eslint-plugin-import/imports-first'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Improve regexes by making them shorter, consistent, and safer.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/better-regex.md
   */
  'eslint-plugin-unicorn/better-regex'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          sortCharacterClasses?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce a specific parameter name in catch clauses.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/catch-error-name.md
   */
  'eslint-plugin-unicorn/catch-error-name'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          name?: string;
          ignore?: unknown[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Use destructured variables over properties.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/consistent-destructuring.md
   */
  'eslint-plugin-unicorn/consistent-destructuring'?: unknown;
  /**
   * Prefer consistent types when spreading a ternary in an array literal.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/consistent-empty-array-spread.md
   */
  'eslint-plugin-unicorn/consistent-empty-array-spread'?: unknown;
  /**
   * Move function definitions to the highest possible scope.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/consistent-function-scoping.md
   */
  'eslint-plugin-unicorn/consistent-function-scoping'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          checkArrowFunctions?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce correct `Error` subclassing.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/custom-error-definition.md
   */
  'eslint-plugin-unicorn/custom-error-definition'?: unknown;
  /**
   * Enforce no spaces between braces.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/empty-brace-spaces.md
   */
  'eslint-plugin-unicorn/empty-brace-spaces'?: unknown;
  /**
   * Enforce passing a `message` value when creating a built-in error.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/error-message.md
   */
  'eslint-plugin-unicorn/error-message'?: unknown;
  /**
   * Require escape sequences to use uppercase values.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/escape-case.md
   */
  'eslint-plugin-unicorn/escape-case'?: unknown;
  /**
   * Add expiration conditions to TODO comments.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/expiring-todo-comments.md
   */
  'eslint-plugin-unicorn/expiring-todo-comments'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          terms?: string[];
          ignore?: unknown[];
          /**
           * @default true
           */
          ignoreDatesOnPullRequests?: boolean;
          /**
           * @default false
           */
          allowWarningComments?: boolean;
          date?: string;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce explicitly comparing the `length` or `size` property of a value.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/explicit-length-check.md
   */
  'eslint-plugin-unicorn/explicit-length-check'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default "greater-than"
           */
          'non-zero'?: 'greater-than' | 'not-equal';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce a case style for filenames.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/filename-case.md
   */
  'eslint-plugin-unicorn/filename-case'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce specific import styles per module.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/import-style.md
   */
  'eslint-plugin-unicorn/import-style'?: unknown;
  /**
   * Enforce the use of `new` for all builtins, except `String`, `Number`, `Boolean`, `Symbol` and `BigInt`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/new-for-builtins.md
   */
  'eslint-plugin-unicorn/new-for-builtins'?: unknown;
  /**
   * Enforce specifying rules to disable in `eslint-disable` comments.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-abusive-eslint-disable.md
   */
  'eslint-plugin-unicorn/no-abusive-eslint-disable'?: unknown;
  /**
   * Disallow anonymous functions and classes as the default export.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-anonymous-default-export.md
   */
  'eslint-plugin-unicorn/no-anonymous-default-export'?: unknown;
  /**
   * Prevent passing a function reference directly to iterator methods.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-array-callback-reference.md
   */
  'eslint-plugin-unicorn/no-array-callback-reference'?: unknown;
  /**
   * Prefer `for…of` over the `forEach` method.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-array-for-each.md
   */
  'eslint-plugin-unicorn/no-array-for-each'?: unknown;
  /**
   * Disallow using the `this` argument in array methods.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-array-method-this-argument.md
   */
  'eslint-plugin-unicorn/no-array-method-this-argument'?: unknown;
  /**
   * Enforce combining multiple `Array#push()` into one call.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-array-push-push.md
   */
  'eslint-plugin-unicorn/no-array-push-push'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignore?: unknown[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow `Array#reduce()` and `Array#reduceRight()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-array-reduce.md
   */
  'eslint-plugin-unicorn/no-array-reduce'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          allowSimpleOperations?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow member access from await expression.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-await-expression-member.md
   */
  'eslint-plugin-unicorn/no-await-expression-member'?: unknown;
  /**
   * Disallow using `await` in `Promise` method parameters.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-await-in-promise-methods.md
   */
  'eslint-plugin-unicorn/no-await-in-promise-methods'?: unknown;
  /**
   * Do not use leading/trailing space between `console.log` parameters.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-console-spaces.md
   */
  'eslint-plugin-unicorn/no-console-spaces'?: unknown;
  /**
   * Do not use `document.cookie` directly.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-document-cookie.md
   */
  'eslint-plugin-unicorn/no-document-cookie'?: unknown;
  /**
   * Disallow empty files.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-empty-file.md
   */
  'eslint-plugin-unicorn/no-empty-file'?: unknown;
  /**
   * Do not use a `for` loop that can be replaced with a `for-of` loop.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-for-loop.md
   */
  'eslint-plugin-unicorn/no-for-loop'?: unknown;
  /**
   * Enforce the use of Unicode escapes instead of hexadecimal escapes.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-hex-escape.md
   */
  'eslint-plugin-unicorn/no-hex-escape'?: unknown;
  /**
   * Require `Array.isArray()` instead of `instanceof Array`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-instanceof-array.md
   */
  'eslint-plugin-unicorn/no-instanceof-array'?: unknown;
  /**
   * Disallow invalid options in `fetch()` and `new Request()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-invalid-fetch-options.md
   */
  'eslint-plugin-unicorn/no-invalid-fetch-options'?: unknown;
  /**
   * Prevent calling `EventTarget#removeEventListener()` with the result of an expression.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-invalid-remove-event-listener.md
   */
  'eslint-plugin-unicorn/no-invalid-remove-event-listener'?: unknown;
  /**
   * Disallow identifiers starting with `new` or `class`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-keyword-prefix.md
   */
  'eslint-plugin-unicorn/no-keyword-prefix'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          disallowedPrefixes?: [string];
          checkProperties?: boolean;
          onlyCamelCase?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow `if` statements as the only statement in `if` blocks without `else`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-lonely-if.md
   */
  'eslint-plugin-unicorn/no-lonely-if'?: unknown;
  /**
   * Disallow a magic number as the `depth` argument in `Array#flat(…).`
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-magic-array-flat-depth.md
   */
  'eslint-plugin-unicorn/no-magic-array-flat-depth'?: unknown;
  /**
   * Disallow negated conditions.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-negated-condition.md
   */
  'eslint-plugin-unicorn/no-negated-condition'?: unknown;
  /**
   * Disallow negated expression in equality check.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-negation-in-equality-check.md
   */
  'eslint-plugin-unicorn/no-negation-in-equality-check'?: unknown;
  /**
   * Disallow nested ternary expressions.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-nested-ternary.md
   */
  'eslint-plugin-unicorn/no-nested-ternary'?: unknown;
  /**
   * Disallow `new Array()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-new-array.md
   */
  'eslint-plugin-unicorn/no-new-array'?: unknown;
  /**
   * Enforce the use of `Buffer.from()` and `Buffer.alloc()` instead of the deprecated `new Buffer()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-new-buffer.md
   */
  'eslint-plugin-unicorn/no-new-buffer'?: unknown;
  /**
   * Disallow the use of the `null` literal.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-null.md
   */
  'eslint-plugin-unicorn/no-null'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          checkStrictEquality?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow the use of objects as default parameters.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-object-as-default-parameter.md
   */
  'eslint-plugin-unicorn/no-object-as-default-parameter'?: unknown;
  /**
   * Disallow `process.exit()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-process-exit.md
   */
  'eslint-plugin-unicorn/no-process-exit'?: unknown;
  /**
   * Disallow passing single-element arrays to `Promise` methods.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-single-promise-in-promise-methods.md
   */
  'eslint-plugin-unicorn/no-single-promise-in-promise-methods'?: unknown;
  /**
   * Disallow classes that only have static members.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-static-only-class.md
   */
  'eslint-plugin-unicorn/no-static-only-class'?: unknown;
  /**
   * Disallow `then` property.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-thenable.md
   */
  'eslint-plugin-unicorn/no-thenable'?: unknown;
  /**
   * Disallow assigning `this` to a variable.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-this-assignment.md
   */
  'eslint-plugin-unicorn/no-this-assignment'?: unknown;
  /**
   * Disallow comparing `undefined` using `typeof`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-typeof-undefined.md
   */
  'eslint-plugin-unicorn/no-typeof-undefined'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          checkGlobalVariables?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow awaiting non-promise values.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-unnecessary-await.md
   */
  'eslint-plugin-unicorn/no-unnecessary-await'?: unknown;
  /**
   * Enforce the use of built-in methods instead of unnecessary polyfills.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-unnecessary-polyfills.md
   */
  'eslint-plugin-unicorn/no-unnecessary-polyfills'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          targets?:
            | string
            | unknown[]
            | {
                [k: string]: unknown | undefined;
              };
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow unreadable array destructuring.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-unreadable-array-destructuring.md
   */
  'eslint-plugin-unicorn/no-unreadable-array-destructuring'?: unknown;
  /**
   * Disallow unreadable IIFEs.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-unreadable-iife.md
   */
  'eslint-plugin-unicorn/no-unreadable-iife'?: unknown;
  /**
   * Disallow unused object properties.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-unused-properties.md
   */
  'eslint-plugin-unicorn/no-unused-properties'?: unknown;
  /**
   * Disallow useless fallback when spreading in object literals.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-useless-fallback-in-spread.md
   */
  'eslint-plugin-unicorn/no-useless-fallback-in-spread'?: unknown;
  /**
   * Disallow useless array length check.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-useless-length-check.md
   */
  'eslint-plugin-unicorn/no-useless-length-check'?: unknown;
  /**
   * Disallow returning/yielding `Promise.resolve/reject()` in async functions or promise callbacks
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-useless-promise-resolve-reject.md
   */
  'eslint-plugin-unicorn/no-useless-promise-resolve-reject'?: unknown;
  /**
   * Disallow unnecessary spread.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-useless-spread.md
   */
  'eslint-plugin-unicorn/no-useless-spread'?: unknown;
  /**
   * Disallow useless case in switch statements.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-useless-switch-case.md
   */
  'eslint-plugin-unicorn/no-useless-switch-case'?: unknown;
  /**
   * Disallow useless `undefined`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-useless-undefined.md
   */
  'eslint-plugin-unicorn/no-useless-undefined'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          checkArguments?: boolean;
          checkArrowFunctionBody?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow number literals with zero fractions or dangling dots.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/no-zero-fractions.md
   */
  'eslint-plugin-unicorn/no-zero-fractions'?: unknown;
  /**
   * Enforce proper case for numeric literals.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/number-literal-case.md
   */
  'eslint-plugin-unicorn/number-literal-case'?: unknown;
  /**
   * Enforce the style of numeric separators by correctly grouping digits.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/numeric-separators-style.md
   */
  'eslint-plugin-unicorn/numeric-separators-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          binary?: {
            onlyIfContainsSeparator?: boolean;
            /**
             * @default 0
             */
            minimumDigits?: number;
            /**
             * @default 4
             */
            groupLength?: number;
          };
          octal?: {
            onlyIfContainsSeparator?: boolean;
            /**
             * @default 0
             */
            minimumDigits?: number;
            /**
             * @default 4
             */
            groupLength?: number;
          };
          hexadecimal?: {
            onlyIfContainsSeparator?: boolean;
            /**
             * @default 0
             */
            minimumDigits?: number;
            /**
             * @default 2
             */
            groupLength?: number;
          };
          number?: {
            onlyIfContainsSeparator?: boolean;
            /**
             * @default 5
             */
            minimumDigits?: number;
            /**
             * @default 3
             */
            groupLength?: number;
          };
          /**
           * @default false
           */
          onlyIfContainsSeparator?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Prefer `.addEventListener()` and `.removeEventListener()` over `on`-functions.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-add-event-listener.md
   */
  'eslint-plugin-unicorn/prefer-add-event-listener'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          excludedPackages?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Prefer `.find(…)` and `.findLast(…)` over the first or last element from `.filter(…)`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-array-find.md
   */
  'eslint-plugin-unicorn/prefer-array-find'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          checkFromLast?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Prefer `.flatMap(…)` over `.map(…).flat()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-array-flat-map.md
   */
  'eslint-plugin-unicorn/prefer-array-flat-map'?: unknown;
  /**
   * Prefer `Array#flat()` over legacy techniques to flatten arrays.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-array-flat.md
   */
  'eslint-plugin-unicorn/prefer-array-flat'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          functions?: unknown[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Prefer `Array#{indexOf,lastIndexOf}()` over `Array#{findIndex,findLastIndex}()` when looking for the index of an item.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-array-index-of.md
   */
  'eslint-plugin-unicorn/prefer-array-index-of'?: unknown;
  /**
   * Prefer `.some(…)` over `.filter(…).length` check and `.{find,findLast,findIndex,findLastIndex}(…)`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-array-some.md
   */
  'eslint-plugin-unicorn/prefer-array-some'?: unknown;
  /**
   * Prefer `.at()` method for index access and `String#charAt()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-at.md
   */
  'eslint-plugin-unicorn/prefer-at'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          getLastElementFunctions?: unknown[];
          /**
           * @default false
           */
          checkAllIndexAccess?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Prefer `Blob#arrayBuffer()` over `FileReader#readAsArrayBuffer(…)` and `Blob#text()` over `FileReader#readAsText(…)`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-blob-reading-methods.md
   */
  'eslint-plugin-unicorn/prefer-blob-reading-methods'?: unknown;
  /**
   * Prefer `String#codePointAt(…)` over `String#charCodeAt(…)` and `String.fromCodePoint(…)` over `String.fromCharCode(…)`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-code-point.md
   */
  'eslint-plugin-unicorn/prefer-code-point'?: unknown;
  /**
   * Prefer `Date.now()` to get the number of milliseconds since the Unix Epoch.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-date-now.md
   */
  'eslint-plugin-unicorn/prefer-date-now'?: unknown;
  /**
   * Prefer default parameters over reassignment.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-default-parameters.md
   */
  'eslint-plugin-unicorn/prefer-default-parameters'?: unknown;
  /**
   * Prefer `Node#append()` over `Node#appendChild()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-dom-node-append.md
   */
  'eslint-plugin-unicorn/prefer-dom-node-append'?: unknown;
  /**
   * Prefer using `.dataset` on DOM elements over calling attribute methods.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-dom-node-dataset.md
   */
  'eslint-plugin-unicorn/prefer-dom-node-dataset'?: unknown;
  /**
   * Prefer `childNode.remove()` over `parentNode.removeChild(childNode)`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-dom-node-remove.md
   */
  'eslint-plugin-unicorn/prefer-dom-node-remove'?: unknown;
  /**
   * Prefer `.textContent` over `.innerText`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-dom-node-text-content.md
   */
  'eslint-plugin-unicorn/prefer-dom-node-text-content'?: unknown;
  /**
   * Prefer `EventTarget` over `EventEmitter`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-event-target.md
   */
  'eslint-plugin-unicorn/prefer-event-target'?: unknown;
  /**
   * Prefer `export…from` when re-exporting.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-export-from.md
   */
  'eslint-plugin-unicorn/prefer-export-from'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          ignoreUsedVariables?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Prefer `.includes()` over `.indexOf()`, `.lastIndexOf()`, and `Array#some()` when checking for existence or non-existence.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-includes.md
   */
  'eslint-plugin-unicorn/prefer-includes'?: unknown;
  /**
   * Prefer reading a JSON file as a buffer.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-json-parse-buffer.md
   */
  'eslint-plugin-unicorn/prefer-json-parse-buffer'?: unknown;
  /**
   * Prefer `KeyboardEvent#key` over `KeyboardEvent#keyCode`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-keyboard-event-key.md
   */
  'eslint-plugin-unicorn/prefer-keyboard-event-key'?: unknown;
  /**
   * Prefer using a logical operator over a ternary.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-logical-operator-over-ternary.md
   */
  'eslint-plugin-unicorn/prefer-logical-operator-over-ternary'?: unknown;
  /**
   * Enforce the use of `Math.trunc` instead of bitwise operators.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-math-trunc.md
   */
  'eslint-plugin-unicorn/prefer-math-trunc'?: unknown;
  /**
   * Prefer `.before()` over `.insertBefore()`, `.replaceWith()` over `.replaceChild()`, prefer one of `.before()`, `.after()`, `.append()` or `.prepend()` over `insertAdjacentText()` and `insertAdjacentElement()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-modern-dom-apis.md
   */
  'eslint-plugin-unicorn/prefer-modern-dom-apis'?: unknown;
  /**
   * Prefer modern `Math` APIs over legacy patterns.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-modern-math-apis.md
   */
  'eslint-plugin-unicorn/prefer-modern-math-apis'?: unknown;
  /**
   * Prefer JavaScript modules (ESM) over CommonJS.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-module.md
   */
  'eslint-plugin-unicorn/prefer-module'?: unknown;
  /**
   * Prefer using `String`, `Number`, `BigInt`, `Boolean`, and `Symbol` directly.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-native-coercion-functions.md
   */
  'eslint-plugin-unicorn/prefer-native-coercion-functions'?: unknown;
  /**
   * Prefer negative index over `.length - index` when possible.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-negative-index.md
   */
  'eslint-plugin-unicorn/prefer-negative-index'?: unknown;
  /**
   * Prefer using the `node:` protocol when importing Node.js builtin modules.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-node-protocol.md
   */
  'eslint-plugin-unicorn/prefer-node-protocol'?: unknown;
  /**
   * Prefer `Number` static properties over global ones.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-number-properties.md
   */
  'eslint-plugin-unicorn/prefer-number-properties'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          checkInfinity?: boolean;
          /**
           * @default true
           */
          checkNaN?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Prefer using `Object.fromEntries(…)` to transform a list of key-value pairs into an object.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-object-from-entries.md
   */
  'eslint-plugin-unicorn/prefer-object-from-entries'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          functions?: unknown[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Prefer omitting the `catch` binding parameter.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-optional-catch-binding.md
   */
  'eslint-plugin-unicorn/prefer-optional-catch-binding'?: unknown;
  /**
   * Prefer borrowing methods from the prototype instead of the instance.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-prototype-methods.md
   */
  'eslint-plugin-unicorn/prefer-prototype-methods'?: unknown;
  /**
   * Prefer `.querySelector()` over `.getElementById()`, `.querySelectorAll()` over `.getElementsByClassName()` and `.getElementsByTagName()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-query-selector.md
   */
  'eslint-plugin-unicorn/prefer-query-selector'?: unknown;
  /**
   * Prefer `Reflect.apply()` over `Function#apply()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-reflect-apply.md
   */
  'eslint-plugin-unicorn/prefer-reflect-apply'?: unknown;
  /**
   * Prefer `RegExp#test()` over `String#match()` and `RegExp#exec()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-regexp-test.md
   */
  'eslint-plugin-unicorn/prefer-regexp-test'?: unknown;
  /**
   * Prefer `Set#has()` over `Array#includes()` when checking for existence or non-existence.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-set-has.md
   */
  'eslint-plugin-unicorn/prefer-set-has'?: unknown;
  /**
   * Prefer using `Set#size` instead of `Array#length`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-set-size.md
   */
  'eslint-plugin-unicorn/prefer-set-size'?: unknown;
  /**
   * Prefer the spread operator over `Array.from(…)`, `Array#concat(…)`, `Array#{slice,toSpliced}()` and `String#split('')`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-spread.md
   */
  'eslint-plugin-unicorn/prefer-spread'?: unknown;
  /**
   * Prefer using the `String.raw` tag to avoid escaping `\`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-string-raw.md
   */
  'eslint-plugin-unicorn/prefer-string-raw'?: unknown;
  /**
   * Prefer `String#replaceAll()` over regex searches with the global flag.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-string-replace-all.md
   */
  'eslint-plugin-unicorn/prefer-string-replace-all'?: unknown;
  /**
   * Prefer `String#slice()` over `String#substr()` and `String#substring()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-string-slice.md
   */
  'eslint-plugin-unicorn/prefer-string-slice'?: unknown;
  /**
   * Prefer `String#startsWith()` & `String#endsWith()` over `RegExp#test()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-string-starts-ends-with.md
   */
  'eslint-plugin-unicorn/prefer-string-starts-ends-with'?: unknown;
  /**
   * Prefer `String#trimStart()` / `String#trimEnd()` over `String#trimLeft()` / `String#trimRight()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-string-trim-start-end.md
   */
  'eslint-plugin-unicorn/prefer-string-trim-start-end'?: unknown;
  /**
   * Prefer using `structuredClone` to create a deep clone.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-structured-clone.md
   */
  'eslint-plugin-unicorn/prefer-structured-clone'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          functions?: unknown[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Prefer `switch` over multiple `else-if`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-switch.md
   */
  'eslint-plugin-unicorn/prefer-switch'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default 3
           */
          minimumCases?: number;
          /**
           * @default "no-default-comment"
           */
          emptyDefaultCase?: 'no-default-comment' | 'do-nothing-comment' | 'no-default-case';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Prefer ternary expressions over simple `if-else` statements.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-ternary.md
   */
  'eslint-plugin-unicorn/prefer-ternary'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Prefer top-level await over top-level promises and async function calls.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-top-level-await.md
   */
  'eslint-plugin-unicorn/prefer-top-level-await'?: unknown;
  /**
   * Enforce throwing `TypeError` in type checking conditions.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prefer-type-error.md
   */
  'eslint-plugin-unicorn/prefer-type-error'?: unknown;
  /**
   * Prevent abbreviations.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/prevent-abbreviations.md
   */
  'eslint-plugin-unicorn/prevent-abbreviations'?: unknown;
  /**
   * Enforce consistent relative URL style.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/relative-url-style.md
   */
  'eslint-plugin-unicorn/relative-url-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce using the separator argument with `Array#join()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/require-array-join-separator.md
   */
  'eslint-plugin-unicorn/require-array-join-separator'?: unknown;
  /**
   * Enforce using the digits argument with `Number#toFixed()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/require-number-to-fixed-digits-argument.md
   */
  'eslint-plugin-unicorn/require-number-to-fixed-digits-argument'?: unknown;
  /**
   * Enforce using the `targetOrigin` argument with `window.postMessage()`.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/require-post-message-target-origin.md
   */
  'eslint-plugin-unicorn/require-post-message-target-origin'?: unknown;
  /**
   * Enforce better string content.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/string-content.md
   */
  'eslint-plugin-unicorn/string-content'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          patterns?: {
            [k: string]:
              | string
              | {
                  suggest: string;
                  fix?: boolean;
                  message?: string;
                }
              | undefined;
          };
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent brace style for `case` clauses.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/switch-case-braces.md
   */
  'eslint-plugin-unicorn/switch-case-braces'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Fix whitespace-insensitive template indentation.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/template-indent.md
   */
  'eslint-plugin-unicorn/template-indent'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          indent?: string | number;
          tags?: string[];
          functions?: string[];
          selectors?: string[];
          comments?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent case for text encoding identifiers.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/text-encoding-identifier-case.md
   */
  'eslint-plugin-unicorn/text-encoding-identifier-case'?: unknown;
  /**
   * Require `new` when creating an error.
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/rules/throw-new-error.md
   */
  'eslint-plugin-unicorn/throw-new-error'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#import-index
   */
  'eslint-plugin-unicorn/import-index'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#no-array-instanceof
   */
  'eslint-plugin-unicorn/no-array-instanceof'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#no-fn-reference-in-iterator
   */
  'eslint-plugin-unicorn/no-fn-reference-in-iterator'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#no-reduce
   */
  'eslint-plugin-unicorn/no-reduce'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#no-unsafe-regex
   */
  'eslint-plugin-unicorn/no-unsafe-regex'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#prefer-dataset
   */
  'eslint-plugin-unicorn/prefer-dataset'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#prefer-event-key
   */
  'eslint-plugin-unicorn/prefer-event-key'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#prefer-exponentiation-operator
   */
  'eslint-plugin-unicorn/prefer-exponentiation-operator'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#prefer-flat-map
   */
  'eslint-plugin-unicorn/prefer-flat-map'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#prefer-node-append
   */
  'eslint-plugin-unicorn/prefer-node-append'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#prefer-node-remove
   */
  'eslint-plugin-unicorn/prefer-node-remove'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#prefer-object-has-own
   */
  'eslint-plugin-unicorn/prefer-object-has-own'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#prefer-replace-all
   */
  'eslint-plugin-unicorn/prefer-replace-all'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#prefer-starts-ends-with
   */
  'eslint-plugin-unicorn/prefer-starts-ends-with'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#prefer-text-content
   */
  'eslint-plugin-unicorn/prefer-text-content'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#prefer-trim-start-end
   */
  'eslint-plugin-unicorn/prefer-trim-start-end'?: unknown;
  /**
   *
   * https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v54.0.0/docs/deprecated-rules.md#regex-shorthand
   */
  'eslint-plugin-unicorn/regex-shorthand'?: unknown;
  /**
   * Enforce linebreaks after opening and before closing array brackets in `<template>`
   * https://eslint.vuejs.org/rules/array-bracket-newline.html
   */
  'eslint-plugin-vue/array-bracket-newline'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent spacing inside array brackets in `<template>`
   * https://eslint.vuejs.org/rules/array-bracket-spacing.html
   */
  'eslint-plugin-vue/array-bracket-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce line breaks after each array element in `<template>`
   * https://eslint.vuejs.org/rules/array-element-newline.html
   */
  'eslint-plugin-vue/array-element-newline'?: unknown;
  /**
   * Enforce consistent spacing before and after the arrow in arrow functions in `<template>`
   * https://eslint.vuejs.org/rules/arrow-spacing.html
   */
  'eslint-plugin-vue/arrow-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          before?: boolean;
          /**
           * @default true
           */
          after?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce attribute naming style on custom components in template
   * https://eslint.vuejs.org/rules/attribute-hyphenation.html
   */
  'eslint-plugin-vue/attribute-hyphenation'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce order of attributes
   * https://eslint.vuejs.org/rules/attributes-order.html
   */
  'eslint-plugin-vue/attributes-order'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          order?: (
            | 'DEFINITION'
            | 'LIST_RENDERING'
            | 'CONDITIONALS'
            | 'RENDER_MODIFIERS'
            | 'GLOBAL'
            | 'UNIQUE'
            | 'SLOT'
            | 'TWO_WAY_BINDING'
            | 'OTHER_DIRECTIVES'
            | 'OTHER_ATTR'
            | 'ATTR_STATIC'
            | 'ATTR_DYNAMIC'
            | 'ATTR_SHORTHAND_BOOL'
            | 'EVENTS'
            | 'CONTENT'
            | (
                | 'DEFINITION'
                | 'LIST_RENDERING'
                | 'CONDITIONALS'
                | 'RENDER_MODIFIERS'
                | 'GLOBAL'
                | 'UNIQUE'
                | 'SLOT'
                | 'TWO_WAY_BINDING'
                | 'OTHER_DIRECTIVES'
                | 'OTHER_ATTR'
                | 'ATTR_STATIC'
                | 'ATTR_DYNAMIC'
                | 'ATTR_SHORTHAND_BOOL'
                | 'EVENTS'
                | 'CONTENT'
              )[]
          )[];
          alphabetical?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow use other than available `lang`
   * https://eslint.vuejs.org/rules/block-lang.html
   */
  'eslint-plugin-vue/block-lang'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce order of component top-level elements
   * https://eslint.vuejs.org/rules/block-order.html
   */
  'eslint-plugin-vue/block-order'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          order?: (string | string[])[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow or enforce spaces inside of blocks after opening block and before closing block in `<template>`
   * https://eslint.vuejs.org/rules/block-spacing.html
   */
  'eslint-plugin-vue/block-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce line breaks after opening and before closing block-level tags
   * https://eslint.vuejs.org/rules/block-tag-newline.html
   */
  'eslint-plugin-vue/block-tag-newline'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          singleline?: 'always' | 'never' | 'consistent' | 'ignore';
          multiline?: 'always' | 'never' | 'consistent' | 'ignore';
          maxEmptyLines?: number;
          blocks?: {
            /**
             * This interface was referenced by `PartialEslintPlugins`'s JSON-Schema definition
             * via the `patternProperty` "^(?:\S+)$".
             */
            [k: string]:
              | {
                  singleline?: 'always' | 'never' | 'consistent' | 'ignore';
                  multiline?: 'always' | 'never' | 'consistent' | 'ignore';
                  maxEmptyLines?: number;
                }
              | undefined;
          };
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent brace style for blocks in `<template>`
   * https://eslint.vuejs.org/rules/brace-style.html
   */
  'eslint-plugin-vue/brace-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce camelcase naming convention in `<template>`
   * https://eslint.vuejs.org/rules/camelcase.html
   */
  'eslint-plugin-vue/camelcase'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          ignoreDestructuring?: boolean;
          /**
           * @default false
           */
          ignoreImports?: boolean;
          /**
           * @default false
           */
          ignoreGlobals?: boolean;
          properties?: 'always' | 'never';
          allow?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require or disallow trailing commas in `<template>`
   * https://eslint.vuejs.org/rules/comma-dangle.html
   */
  'eslint-plugin-vue/comma-dangle'?: unknown;
  /**
   * Enforce consistent spacing before and after commas in `<template>`
   * https://eslint.vuejs.org/rules/comma-spacing.html
   */
  'eslint-plugin-vue/comma-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          before?: boolean;
          /**
           * @default true
           */
          after?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent comma style in `<template>`
   * https://eslint.vuejs.org/rules/comma-style.html
   */
  'eslint-plugin-vue/comma-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * support comment-directives in `<template>`
   * https://eslint.vuejs.org/rules/comment-directive.html
   */
  'eslint-plugin-vue/comment-directive'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          reportUnusedDisableDirectives?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce component API style
   * https://eslint.vuejs.org/rules/component-api-style.html
   */
  'eslint-plugin-vue/component-api-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce specific casing for component definition name
   * https://eslint.vuejs.org/rules/component-definition-name-casing.html
   */
  'eslint-plugin-vue/component-definition-name-casing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce specific casing for the component naming style in template
   * https://eslint.vuejs.org/rules/component-name-in-template-casing.html
   */
  'eslint-plugin-vue/component-name-in-template-casing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce the casing of component name in `components` options
   * https://eslint.vuejs.org/rules/component-options-name-casing.html
   */
  'eslint-plugin-vue/component-options-name-casing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce order of component top-level elements
   * https://eslint.vuejs.org/rules/component-tags-order.html
   */
  'eslint-plugin-vue/component-tags-order'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          order?: (string | string[])[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce specific casing for custom event name
   * https://eslint.vuejs.org/rules/custom-event-name-casing.html
   */
  'eslint-plugin-vue/custom-event-name-casing'?: unknown;
  /**
   * enforce declaration style of `defineEmits`
   * https://eslint.vuejs.org/rules/define-emits-declaration.html
   */
  'eslint-plugin-vue/define-emits-declaration'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce order of `defineEmits` and `defineProps` compiler macros
   * https://eslint.vuejs.org/rules/define-macros-order.html
   */
  'eslint-plugin-vue/define-macros-order'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          order?: ('defineEmits' | 'defineProps' | 'defineOptions' | 'defineSlots' | 'defineModel')[];
          defineExposeLast?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce declaration style of `defineProps`
   * https://eslint.vuejs.org/rules/define-props-declaration.html
   */
  'eslint-plugin-vue/define-props-declaration'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent newlines before and after dots in `<template>`
   * https://eslint.vuejs.org/rules/dot-location.html
   */
  'eslint-plugin-vue/dot-location'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce dot notation whenever possible in `<template>`
   * https://eslint.vuejs.org/rules/dot-notation.html
   */
  'eslint-plugin-vue/dot-notation'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          allowKeywords?: boolean;
          /**
           * @default ""
           */
          allowPattern?: string;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce or forbid the use of the `scoped` and `module` attributes in SFC top level style tags
   * https://eslint.vuejs.org/rules/enforce-style-attribute.html
   */
  'eslint-plugin-vue/enforce-style-attribute'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allow?: ['plain' | 'scoped' | 'module', ...('plain' | 'scoped' | 'module')[]];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require the use of `===` and `!==` in `<template>`
   * https://eslint.vuejs.org/rules/eqeqeq.html
   */
  'eslint-plugin-vue/eqeqeq'?: unknown;
  /**
   * enforce the location of first attribute
   * https://eslint.vuejs.org/rules/first-attribute-linebreak.html
   */
  'eslint-plugin-vue/first-attribute-linebreak'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          multiline?: 'below' | 'beside' | 'ignore';
          singleline?: 'below' | 'beside' | 'ignore';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require or disallow spacing between function identifiers and their invocations in `<template>`
   * https://eslint.vuejs.org/rules/func-call-spacing.html
   */
  'eslint-plugin-vue/func-call-spacing'?: unknown;
  /**
   * disallow usage of button without an explicit type attribute
   * https://eslint.vuejs.org/rules/html-button-has-type.html
   */
  'eslint-plugin-vue/html-button-has-type'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          button?: boolean;
          /**
           * @default true
           */
          submit?: boolean;
          /**
           * @default true
           */
          reset?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require or disallow a line break before tag's closing brackets
   * https://eslint.vuejs.org/rules/html-closing-bracket-newline.html
   */
  'eslint-plugin-vue/html-closing-bracket-newline'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          singleline?: 'always' | 'never';
          multiline?: 'always' | 'never';
          selfClosingTag?: {
            singleline?: 'always' | 'never';
            multiline?: 'always' | 'never';
          };
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require or disallow a space before tag's closing brackets
   * https://eslint.vuejs.org/rules/html-closing-bracket-spacing.html
   */
  'eslint-plugin-vue/html-closing-bracket-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          startTag?: 'always' | 'never';
          endTag?: 'always' | 'never';
          selfClosingTag?: 'always' | 'never';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce unified line brake in HTML comments
   * https://eslint.vuejs.org/rules/html-comment-content-newline.html
   */
  'eslint-plugin-vue/html-comment-content-newline'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce unified spacing in HTML comments
   * https://eslint.vuejs.org/rules/html-comment-content-spacing.html
   */
  'eslint-plugin-vue/html-comment-content-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce consistent indentation in HTML comments
   * https://eslint.vuejs.org/rules/html-comment-indent.html
   */
  'eslint-plugin-vue/html-comment-indent'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce end tag style
   * https://eslint.vuejs.org/rules/html-end-tags.html
   */
  'eslint-plugin-vue/html-end-tags'?: unknown;
  /**
   * enforce consistent indentation in `<template>`
   * https://eslint.vuejs.org/rules/html-indent.html
   */
  'eslint-plugin-vue/html-indent'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce quotes style of HTML attributes
   * https://eslint.vuejs.org/rules/html-quotes.html
   */
  'eslint-plugin-vue/html-quotes'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce self-closing style
   * https://eslint.vuejs.org/rules/html-self-closing.html
   */
  'eslint-plugin-vue/html-self-closing'?: unknown;
  /**
   * prevent variables used in JSX to be marked as unused
   * https://eslint.vuejs.org/rules/jsx-uses-vars.html
   */
  'eslint-plugin-vue/jsx-uses-vars'?: unknown;
  /**
   * Enforce consistent spacing between keys and values in object literal properties in `<template>`
   * https://eslint.vuejs.org/rules/key-spacing.html
   */
  'eslint-plugin-vue/key-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent spacing before and after keywords in `<template>`
   * https://eslint.vuejs.org/rules/keyword-spacing.html
   */
  'eslint-plugin-vue/keyword-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          before?: boolean;
          /**
           * @default true
           */
          after?: boolean;
          overrides?: {
            abstract?: {
              before?: boolean;
              after?: boolean;
            };
            as?: {
              before?: boolean;
              after?: boolean;
            };
            async?: {
              before?: boolean;
              after?: boolean;
            };
            await?: {
              before?: boolean;
              after?: boolean;
            };
            boolean?: {
              before?: boolean;
              after?: boolean;
            };
            break?: {
              before?: boolean;
              after?: boolean;
            };
            byte?: {
              before?: boolean;
              after?: boolean;
            };
            case?: {
              before?: boolean;
              after?: boolean;
            };
            catch?: {
              before?: boolean;
              after?: boolean;
            };
            char?: {
              before?: boolean;
              after?: boolean;
            };
            class?: {
              before?: boolean;
              after?: boolean;
            };
            const?: {
              before?: boolean;
              after?: boolean;
            };
            continue?: {
              before?: boolean;
              after?: boolean;
            };
            debugger?: {
              before?: boolean;
              after?: boolean;
            };
            default?: {
              before?: boolean;
              after?: boolean;
            };
            delete?: {
              before?: boolean;
              after?: boolean;
            };
            do?: {
              before?: boolean;
              after?: boolean;
            };
            double?: {
              before?: boolean;
              after?: boolean;
            };
            else?: {
              before?: boolean;
              after?: boolean;
            };
            enum?: {
              before?: boolean;
              after?: boolean;
            };
            export?: {
              before?: boolean;
              after?: boolean;
            };
            extends?: {
              before?: boolean;
              after?: boolean;
            };
            false?: {
              before?: boolean;
              after?: boolean;
            };
            final?: {
              before?: boolean;
              after?: boolean;
            };
            finally?: {
              before?: boolean;
              after?: boolean;
            };
            float?: {
              before?: boolean;
              after?: boolean;
            };
            for?: {
              before?: boolean;
              after?: boolean;
            };
            from?: {
              before?: boolean;
              after?: boolean;
            };
            function?: {
              before?: boolean;
              after?: boolean;
            };
            get?: {
              before?: boolean;
              after?: boolean;
            };
            goto?: {
              before?: boolean;
              after?: boolean;
            };
            if?: {
              before?: boolean;
              after?: boolean;
            };
            implements?: {
              before?: boolean;
              after?: boolean;
            };
            import?: {
              before?: boolean;
              after?: boolean;
            };
            in?: {
              before?: boolean;
              after?: boolean;
            };
            instanceof?: {
              before?: boolean;
              after?: boolean;
            };
            int?: {
              before?: boolean;
              after?: boolean;
            };
            interface?: {
              before?: boolean;
              after?: boolean;
            };
            let?: {
              before?: boolean;
              after?: boolean;
            };
            long?: {
              before?: boolean;
              after?: boolean;
            };
            native?: {
              before?: boolean;
              after?: boolean;
            };
            new?: {
              before?: boolean;
              after?: boolean;
            };
            null?: {
              before?: boolean;
              after?: boolean;
            };
            of?: {
              before?: boolean;
              after?: boolean;
            };
            package?: {
              before?: boolean;
              after?: boolean;
            };
            private?: {
              before?: boolean;
              after?: boolean;
            };
            protected?: {
              before?: boolean;
              after?: boolean;
            };
            public?: {
              before?: boolean;
              after?: boolean;
            };
            return?: {
              before?: boolean;
              after?: boolean;
            };
            set?: {
              before?: boolean;
              after?: boolean;
            };
            short?: {
              before?: boolean;
              after?: boolean;
            };
            static?: {
              before?: boolean;
              after?: boolean;
            };
            super?: {
              before?: boolean;
              after?: boolean;
            };
            switch?: {
              before?: boolean;
              after?: boolean;
            };
            synchronized?: {
              before?: boolean;
              after?: boolean;
            };
            this?: {
              before?: boolean;
              after?: boolean;
            };
            throw?: {
              before?: boolean;
              after?: boolean;
            };
            throws?: {
              before?: boolean;
              after?: boolean;
            };
            transient?: {
              before?: boolean;
              after?: boolean;
            };
            true?: {
              before?: boolean;
              after?: boolean;
            };
            try?: {
              before?: boolean;
              after?: boolean;
            };
            typeof?: {
              before?: boolean;
              after?: boolean;
            };
            var?: {
              before?: boolean;
              after?: boolean;
            };
            void?: {
              before?: boolean;
              after?: boolean;
            };
            volatile?: {
              before?: boolean;
              after?: boolean;
            };
            while?: {
              before?: boolean;
              after?: boolean;
            };
            with?: {
              before?: boolean;
              after?: boolean;
            };
            yield?: {
              before?: boolean;
              after?: boolean;
            };
          };
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require component name property to match its file name
   * https://eslint.vuejs.org/rules/match-component-file-name.html
   */
  'eslint-plugin-vue/match-component-file-name'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          extensions?: string[];
          shouldMatchCase?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require the registered component name to match the imported component name
   * https://eslint.vuejs.org/rules/match-component-import-name.html
   */
  'eslint-plugin-vue/match-component-import-name'?: unknown;
  /**
   * enforce the maximum number of attributes per line
   * https://eslint.vuejs.org/rules/max-attributes-per-line.html
   */
  'eslint-plugin-vue/max-attributes-per-line'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          singleline?:
            | number
            | {
                max?: number;
              };
          multiline?:
            | number
            | {
                max?: number;
              };
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce a maximum line length in `.vue` files
   * https://eslint.vuejs.org/rules/max-len.html
   */
  'eslint-plugin-vue/max-len'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce maximum number of lines in Vue SFC blocks
   * https://eslint.vuejs.org/rules/max-lines-per-block.html
   */
  'eslint-plugin-vue/max-lines-per-block'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          style?: number;
          template?: number;
          script?: number;
          skipBlankLines?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require component names to be always multi-word
   * https://eslint.vuejs.org/rules/multi-word-component-names.html
   */
  'eslint-plugin-vue/multi-word-component-names'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignores?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require a line break before and after the contents of a multiline element
   * https://eslint.vuejs.org/rules/multiline-html-element-content-newline.html
   */
  'eslint-plugin-vue/multiline-html-element-content-newline'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignoreWhenEmpty?: boolean;
          ignores?: string[];
          allowEmptyLines?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce newlines between operands of ternary expressions in `<template>`
   * https://eslint.vuejs.org/rules/multiline-ternary.html
   */
  'eslint-plugin-vue/multiline-ternary'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce unified spacing in mustache interpolations
   * https://eslint.vuejs.org/rules/mustache-interpolation-spacing.html
   */
  'eslint-plugin-vue/mustache-interpolation-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce new lines between multi-line properties in Vue components
   * https://eslint.vuejs.org/rules/new-line-between-multi-line-property.html
   */
  'eslint-plugin-vue/new-line-between-multi-line-property'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          minLineOfMultilineProperty?: number;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce Promise or callback style in `nextTick`
   * https://eslint.vuejs.org/rules/next-tick-style.html
   */
  'eslint-plugin-vue/next-tick-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow using arrow functions to define watcher
   * https://eslint.vuejs.org/rules/no-arrow-functions-in-watch.html
   */
  'eslint-plugin-vue/no-arrow-functions-in-watch'?: unknown;
  /**
   * disallow asynchronous actions in computed properties
   * https://eslint.vuejs.org/rules/no-async-in-computed-properties.html
   */
  'eslint-plugin-vue/no-async-in-computed-properties'?: unknown;
  /**
   * disallow the use of bare strings in `<template>`
   * https://eslint.vuejs.org/rules/no-bare-strings-in-template.html
   */
  'eslint-plugin-vue/no-bare-strings-in-template'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowlist?: string[];
          attributes?: {
            /**
             * This interface was referenced by `PartialEslintPlugins`'s JSON-Schema definition
             * via the `patternProperty` "^(?:\S+|/.*\/[a-z]*)$".
             */
            [k: string]: string[] | undefined;
          };
          directives?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow boolean defaults
   * https://eslint.vuejs.org/rules/no-boolean-default.html
   */
  'eslint-plugin-vue/no-boolean-default'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow element's child contents which would be overwritten by a directive like `v-html` or `v-text`
   * https://eslint.vuejs.org/rules/no-child-content.html
   */
  'eslint-plugin-vue/no-child-content'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          additionalDirectives?: [string, ...string[]];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow accessing computed properties in `data`.
   * https://eslint.vuejs.org/rules/no-computed-properties-in-data.html
   */
  'eslint-plugin-vue/no-computed-properties-in-data'?: unknown;
  /**
   * Disallow the use of `console` in `<template>`
   * https://eslint.vuejs.org/rules/no-console.html
   */
  'eslint-plugin-vue/no-console'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allow?: [string, ...string[]];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow constant expressions in conditions in `<template>`
   * https://eslint.vuejs.org/rules/no-constant-condition.html
   */
  'eslint-plugin-vue/no-constant-condition'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          checkLoops?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow custom modifiers on v-model used on the component
   * https://eslint.vuejs.org/rules/no-custom-modifiers-on-v-model.html
   */
  'eslint-plugin-vue/no-custom-modifiers-on-v-model'?: unknown;
  /**
   * disallow using deprecated object declaration on data (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-data-object-declaration.html
   */
  'eslint-plugin-vue/no-deprecated-data-object-declaration'?: unknown;
  /**
   * disallow using deprecated `destroyed` and `beforeDestroy` lifecycle hooks (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-destroyed-lifecycle.html
   */
  'eslint-plugin-vue/no-deprecated-destroyed-lifecycle'?: unknown;
  /**
   * disallow using deprecated `$listeners` (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-dollar-listeners-api.html
   */
  'eslint-plugin-vue/no-deprecated-dollar-listeners-api'?: unknown;
  /**
   * disallow using deprecated `$scopedSlots` (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-dollar-scopedslots-api.html
   */
  'eslint-plugin-vue/no-deprecated-dollar-scopedslots-api'?: unknown;
  /**
   * disallow using deprecated events api (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-events-api.html
   */
  'eslint-plugin-vue/no-deprecated-events-api'?: unknown;
  /**
   * disallow using deprecated filters syntax (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-filter.html
   */
  'eslint-plugin-vue/no-deprecated-filter'?: unknown;
  /**
   * disallow using deprecated the `functional` template (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-functional-template.html
   */
  'eslint-plugin-vue/no-deprecated-functional-template'?: unknown;
  /**
   * disallow using deprecated the `is` attribute on HTML elements (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-html-element-is.html
   */
  'eslint-plugin-vue/no-deprecated-html-element-is'?: unknown;
  /**
   * disallow using deprecated `inline-template` attribute (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-inline-template.html
   */
  'eslint-plugin-vue/no-deprecated-inline-template'?: unknown;
  /**
   * disallow deprecated `model` definition (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-model-definition.html
   */
  'eslint-plugin-vue/no-deprecated-model-definition'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowVue3Compat?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow deprecated `this` access in props default function (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-props-default-this.html
   */
  'eslint-plugin-vue/no-deprecated-props-default-this'?: unknown;
  /**
   * disallow using deprecated `tag` property on `RouterLink` (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-router-link-tag-prop.html
   */
  'eslint-plugin-vue/no-deprecated-router-link-tag-prop'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          components?: [string, ...string[]];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow deprecated `scope` attribute (in Vue.js 2.5.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-scope-attribute.html
   */
  'eslint-plugin-vue/no-deprecated-scope-attribute'?: unknown;
  /**
   * disallow deprecated `slot` attribute (in Vue.js 2.6.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-slot-attribute.html
   */
  'eslint-plugin-vue/no-deprecated-slot-attribute'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignore?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow deprecated `slot-scope` attribute (in Vue.js 2.6.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-slot-scope-attribute.html
   */
  'eslint-plugin-vue/no-deprecated-slot-scope-attribute'?: unknown;
  /**
   * disallow use of deprecated `.sync` modifier on `v-bind` directive (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-v-bind-sync.html
   */
  'eslint-plugin-vue/no-deprecated-v-bind-sync'?: unknown;
  /**
   * disallow deprecated `v-is` directive (in Vue.js 3.1.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-v-is.html
   */
  'eslint-plugin-vue/no-deprecated-v-is'?: unknown;
  /**
   * disallow using deprecated `.native` modifiers (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-v-on-native-modifier.html
   */
  'eslint-plugin-vue/no-deprecated-v-on-native-modifier'?: unknown;
  /**
   * disallow using deprecated number (keycode) modifiers (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-v-on-number-modifiers.html
   */
  'eslint-plugin-vue/no-deprecated-v-on-number-modifiers'?: unknown;
  /**
   * disallow using deprecated `Vue.config.keyCodes` (in Vue.js 3.0.0+)
   * https://eslint.vuejs.org/rules/no-deprecated-vue-config-keycodes.html
   */
  'eslint-plugin-vue/no-deprecated-vue-config-keycodes'?: unknown;
  /**
   * disallow duplication of field names
   * https://eslint.vuejs.org/rules/no-dupe-keys.html
   */
  'eslint-plugin-vue/no-dupe-keys'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          groups?: unknown[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow duplicate conditions in `v-if` / `v-else-if` chains
   * https://eslint.vuejs.org/rules/no-dupe-v-else-if.html
   */
  'eslint-plugin-vue/no-dupe-v-else-if'?: unknown;
  /**
   * enforce `inheritAttrs` to be set to `false` when using `v-bind="$attrs"`
   * https://eslint.vuejs.org/rules/no-duplicate-attr-inheritance.html
   */
  'eslint-plugin-vue/no-duplicate-attr-inheritance'?: unknown;
  /**
   * disallow duplication of attributes
   * https://eslint.vuejs.org/rules/no-duplicate-attributes.html
   */
  'eslint-plugin-vue/no-duplicate-attributes'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowCoexistClass?: boolean;
          allowCoexistStyle?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow the `<template>` `<script>` `<style>` block to be empty
   * https://eslint.vuejs.org/rules/no-empty-component-block.html
   */
  'eslint-plugin-vue/no-empty-component-block'?: unknown;
  /**
   * Disallow empty destructuring patterns in `<template>`
   * https://eslint.vuejs.org/rules/no-empty-pattern.html
   */
  'eslint-plugin-vue/no-empty-pattern'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          allowObjectPatternsAsParameters?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow `export` in `<script setup>`
   * https://eslint.vuejs.org/rules/no-export-in-script-setup.html
   */
  'eslint-plugin-vue/no-export-in-script-setup'?: unknown;
  /**
   * disallow asynchronously registered `expose`
   * https://eslint.vuejs.org/rules/no-expose-after-await.html
   */
  'eslint-plugin-vue/no-expose-after-await'?: unknown;
  /**
   * Disallow unnecessary parentheses in `<template>`
   * https://eslint.vuejs.org/rules/no-extra-parens.html
   */
  'eslint-plugin-vue/no-extra-parens'?: unknown;
  /**
   * require valid keys in model option
   * https://eslint.vuejs.org/rules/no-invalid-model-keys.html
   */
  'eslint-plugin-vue/no-invalid-model-keys'?: unknown;
  /**
   * disallow irregular whitespace in `.vue` files
   * https://eslint.vuejs.org/rules/no-irregular-whitespace.html
   */
  'eslint-plugin-vue/no-irregular-whitespace'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          skipComments?: boolean;
          /**
           * @default true
           */
          skipStrings?: boolean;
          /**
           * @default false
           */
          skipTemplates?: boolean;
          /**
           * @default false
           */
          skipRegExps?: boolean;
          /**
           * @default false
           */
          skipHTMLAttributeValues?: boolean;
          /**
           * @default false
           */
          skipHTMLTextContents?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow asynchronously registered lifecycle hooks
   * https://eslint.vuejs.org/rules/no-lifecycle-after-await.html
   */
  'eslint-plugin-vue/no-lifecycle-after-await'?: unknown;
  /**
   * disallow unnecessary `<template>`
   * https://eslint.vuejs.org/rules/no-lone-template.html
   */
  'eslint-plugin-vue/no-lone-template'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignoreAccessible?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow literal numbers that lose precision in `<template>`
   * https://eslint.vuejs.org/rules/no-loss-of-precision.html
   */
  'eslint-plugin-vue/no-loss-of-precision'?: unknown;
  /**
   * disallow multiple spaces
   * https://eslint.vuejs.org/rules/no-multi-spaces.html
   */
  'eslint-plugin-vue/no-multi-spaces'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignoreProperties?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow to pass multiple objects into array to class
   * https://eslint.vuejs.org/rules/no-multiple-objects-in-class.html
   */
  'eslint-plugin-vue/no-multiple-objects-in-class'?: unknown;
  /**
   * disallow to pass multiple arguments to scoped slots
   * https://eslint.vuejs.org/rules/no-multiple-slot-args.html
   */
  'eslint-plugin-vue/no-multiple-slot-args'?: unknown;
  /**
   * disallow adding multiple root nodes to the template
   * https://eslint.vuejs.org/rules/no-multiple-template-root.html
   */
  'eslint-plugin-vue/no-multiple-template-root'?: unknown;
  /**
   * disallow mutation of component props
   * https://eslint.vuejs.org/rules/no-mutating-props.html
   */
  'eslint-plugin-vue/no-mutating-props'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          shallowOnly?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow parsing errors in `<template>`
   * https://eslint.vuejs.org/rules/no-parsing-error.html
   */
  'eslint-plugin-vue/no-parsing-error'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          'abrupt-closing-of-empty-comment'?: boolean;
          'absence-of-digits-in-numeric-character-reference'?: boolean;
          'cdata-in-html-content'?: boolean;
          'character-reference-outside-unicode-range'?: boolean;
          'control-character-in-input-stream'?: boolean;
          'control-character-reference'?: boolean;
          'eof-before-tag-name'?: boolean;
          'eof-in-cdata'?: boolean;
          'eof-in-comment'?: boolean;
          'eof-in-tag'?: boolean;
          'incorrectly-closed-comment'?: boolean;
          'incorrectly-opened-comment'?: boolean;
          'invalid-first-character-of-tag-name'?: boolean;
          'missing-attribute-value'?: boolean;
          'missing-end-tag-name'?: boolean;
          'missing-semicolon-after-character-reference'?: boolean;
          'missing-whitespace-between-attributes'?: boolean;
          'nested-comment'?: boolean;
          'noncharacter-character-reference'?: boolean;
          'noncharacter-in-input-stream'?: boolean;
          'null-character-reference'?: boolean;
          'surrogate-character-reference'?: boolean;
          'surrogate-in-input-stream'?: boolean;
          'unexpected-character-in-attribute-name'?: boolean;
          'unexpected-character-in-unquoted-attribute-value'?: boolean;
          'unexpected-equals-sign-before-attribute-name'?: boolean;
          'unexpected-null-character'?: boolean;
          'unexpected-question-mark-instead-of-tag-name'?: boolean;
          'unexpected-solidus-in-tag'?: boolean;
          'unknown-named-character-reference'?: boolean;
          'end-tag-with-attributes'?: boolean;
          'duplicate-attribute'?: boolean;
          'end-tag-with-trailing-solidus'?: boolean;
          'non-void-html-element-start-tag-with-trailing-solidus'?: boolean;
          'x-invalid-end-tag'?: boolean;
          'x-invalid-namespace'?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow a potential typo in your component property
   * https://eslint.vuejs.org/rules/no-potential-component-option-typo.html
   */
  'eslint-plugin-vue/no-potential-component-option-typo'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          presets?: ('all' | 'vue' | 'vue-router' | 'nuxt')[];
          custom?: string[];
          threshold?: number;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow use of value wrapped by `ref()` (Composition API) as an operand
   * https://eslint.vuejs.org/rules/no-ref-as-operand.html
   */
  'eslint-plugin-vue/no-ref-as-operand'?: unknown;
  /**
   * disallow usages of ref objects that can lead to loss of reactivity
   * https://eslint.vuejs.org/rules/no-ref-object-destructure.html
   */
  'eslint-plugin-vue/no-ref-object-destructure'?: unknown;
  /**
   * disallow usages of ref objects that can lead to loss of reactivity
   * https://eslint.vuejs.org/rules/no-ref-object-reactivity-loss.html
   */
  'eslint-plugin-vue/no-ref-object-reactivity-loss'?: unknown;
  /**
   * enforce props with default values to be optional
   * https://eslint.vuejs.org/rules/no-required-prop-with-default.html
   */
  'eslint-plugin-vue/no-required-prop-with-default'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          autofix?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow the use of reserved names in component definitions
   * https://eslint.vuejs.org/rules/no-reserved-component-names.html
   */
  'eslint-plugin-vue/no-reserved-component-names'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          disallowVueBuiltInComponents?: boolean;
          disallowVue3BuiltInComponents?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow overwriting reserved keys
   * https://eslint.vuejs.org/rules/no-reserved-keys.html
   */
  'eslint-plugin-vue/no-reserved-keys'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          reserved?: unknown[];
          groups?: unknown[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow reserved names in props
   * https://eslint.vuejs.org/rules/no-reserved-props.html
   */
  'eslint-plugin-vue/no-reserved-props'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          vueVersion?: 2 | 3;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow specific block
   * https://eslint.vuejs.org/rules/no-restricted-block.html
   */
  'eslint-plugin-vue/no-restricted-block'?: unknown;
  /**
   * disallow asynchronously called restricted methods
   * https://eslint.vuejs.org/rules/no-restricted-call-after-await.html
   */
  'eslint-plugin-vue/no-restricted-call-after-await'?: unknown;
  /**
   * disallow specific classes in Vue components
   * https://eslint.vuejs.org/rules/no-restricted-class.html
   */
  'eslint-plugin-vue/no-restricted-class'?: unknown;
  /**
   * disallow specific component names
   * https://eslint.vuejs.org/rules/no-restricted-component-names.html
   */
  'eslint-plugin-vue/no-restricted-component-names'?: unknown;
  /**
   * disallow specific component option
   * https://eslint.vuejs.org/rules/no-restricted-component-options.html
   */
  'eslint-plugin-vue/no-restricted-component-options'?: unknown;
  /**
   * disallow specific custom event
   * https://eslint.vuejs.org/rules/no-restricted-custom-event.html
   */
  'eslint-plugin-vue/no-restricted-custom-event'?: unknown;
  /**
   * disallow specific HTML elements
   * https://eslint.vuejs.org/rules/no-restricted-html-elements.html
   */
  'eslint-plugin-vue/no-restricted-html-elements'?: unknown;
  /**
   * disallow specific props
   * https://eslint.vuejs.org/rules/no-restricted-props.html
   */
  'eslint-plugin-vue/no-restricted-props'?: unknown;
  /**
   * disallow specific attribute
   * https://eslint.vuejs.org/rules/no-restricted-static-attribute.html
   */
  'eslint-plugin-vue/no-restricted-static-attribute'?: unknown;
  /**
   * Disallow specified syntax in `<template>`
   * https://eslint.vuejs.org/rules/no-restricted-syntax.html
   */
  'eslint-plugin-vue/no-restricted-syntax'?: unknown;
  /**
   * disallow specific argument in `v-bind`
   * https://eslint.vuejs.org/rules/no-restricted-v-bind.html
   */
  'eslint-plugin-vue/no-restricted-v-bind'?: unknown;
  /**
   * disallow specific argument in `v-on`
   * https://eslint.vuejs.org/rules/no-restricted-v-on.html
   */
  'eslint-plugin-vue/no-restricted-v-on'?: unknown;
  /**
   * disallow `v-if` directives on root element
   * https://eslint.vuejs.org/rules/no-root-v-if.html
   */
  'eslint-plugin-vue/no-root-v-if'?: unknown;
  /**
   * disallow usages that lose the reactivity of `props` passed to `setup`
   * https://eslint.vuejs.org/rules/no-setup-props-destructure.html
   */
  'eslint-plugin-vue/no-setup-props-destructure'?: unknown;
  /**
   * disallow usages that lose the reactivity of `props` passed to `setup`
   * https://eslint.vuejs.org/rules/no-setup-props-reactivity-loss.html
   */
  'eslint-plugin-vue/no-setup-props-reactivity-loss'?: unknown;
  /**
   * enforce component's data property to be a function
   * https://eslint.vuejs.org/rules/no-shared-component-data.html
   */
  'eslint-plugin-vue/no-shared-component-data'?: unknown;
  /**
   * disallow side effects in computed properties
   * https://eslint.vuejs.org/rules/no-side-effects-in-computed-properties.html
   */
  'eslint-plugin-vue/no-side-effects-in-computed-properties'?: unknown;
  /**
   * disallow spaces around equal signs in attribute
   * https://eslint.vuejs.org/rules/no-spaces-around-equal-signs-in-attribute.html
   */
  'eslint-plugin-vue/no-spaces-around-equal-signs-in-attribute'?: unknown;
  /**
   * Disallow sparse arrays in `<template>`
   * https://eslint.vuejs.org/rules/no-sparse-arrays.html
   */
  'eslint-plugin-vue/no-sparse-arrays'?: unknown;
  /**
   * disallow static inline `style` attributes
   * https://eslint.vuejs.org/rules/no-static-inline-styles.html
   */
  'eslint-plugin-vue/no-static-inline-styles'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowBinding?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow `key` attribute on `<template>`
   * https://eslint.vuejs.org/rules/no-template-key.html
   */
  'eslint-plugin-vue/no-template-key'?: unknown;
  /**
   * disallow variable declarations from shadowing variables declared in the outer scope
   * https://eslint.vuejs.org/rules/no-template-shadow.html
   */
  'eslint-plugin-vue/no-template-shadow'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allow?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow target="_blank" attribute without rel="noopener noreferrer"
   * https://eslint.vuejs.org/rules/no-template-target-blank.html
   */
  'eslint-plugin-vue/no-template-target-blank'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowReferrer?: boolean;
          enforceDynamicLinks?: 'always' | 'never';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow mustaches in `<textarea>`
   * https://eslint.vuejs.org/rules/no-textarea-mustache.html
   */
  'eslint-plugin-vue/no-textarea-mustache'?: unknown;
  /**
   * disallow `this` usage in a `beforeRouteEnter` method
   * https://eslint.vuejs.org/rules/no-this-in-before-route-enter.html
   */
  'eslint-plugin-vue/no-this-in-before-route-enter'?: unknown;
  /**
   * disallow use of undefined components in `<template>`
   * https://eslint.vuejs.org/rules/no-undef-components.html
   */
  'eslint-plugin-vue/no-undef-components'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignorePatterns?: unknown[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow undefined properties
   * https://eslint.vuejs.org/rules/no-undef-properties.html
   */
  'eslint-plugin-vue/no-undef-properties'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignores?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow unsupported Vue.js syntax on the specified version
   * https://eslint.vuejs.org/rules/no-unsupported-features.html
   */
  'eslint-plugin-vue/no-unsupported-features'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          version?: string;
          ignores?: (
            | 'slot-scope-attribute'
            | 'dynamic-directive-arguments'
            | 'v-slot'
            | 'script-setup'
            | 'style-css-vars-injection'
            | 'v-model-argument'
            | 'v-model-custom-modifiers'
            | 'v-is'
            | 'is-attribute-with-vue-prefix'
            | 'v-memo'
            | 'v-bind-prop-modifier-shorthand'
            | 'v-bind-attr-modifier'
            | 'define-options'
            | 'define-slots'
            | 'define-model'
            | 'v-bind-same-name-shorthand'
          )[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow registering components that are not used inside templates
   * https://eslint.vuejs.org/rules/no-unused-components.html
   */
  'eslint-plugin-vue/no-unused-components'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignoreWhenBindingPresent?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow unused emit declarations
   * https://eslint.vuejs.org/rules/no-unused-emit-declarations.html
   */
  'eslint-plugin-vue/no-unused-emit-declarations'?: unknown;
  /**
   * disallow unused properties
   * https://eslint.vuejs.org/rules/no-unused-properties.html
   */
  'eslint-plugin-vue/no-unused-properties'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          groups?: ('props' | 'data' | 'asyncData' | 'computed' | 'methods' | 'setup')[];
          deepData?: boolean;
          ignorePublicMembers?: boolean;
          unreferencedOptions?: ('unknownMemberAsUnreferenced' | 'returnAsUnreferenced')[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow unused refs
   * https://eslint.vuejs.org/rules/no-unused-refs.html
   */
  'eslint-plugin-vue/no-unused-refs'?: unknown;
  /**
   * disallow unused variable definitions of v-for directives or scope attributes
   * https://eslint.vuejs.org/rules/no-unused-vars.html
   */
  'eslint-plugin-vue/no-unused-vars'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignorePattern?: string;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow use computed property like method
   * https://eslint.vuejs.org/rules/no-use-computed-property-like-method.html
   */
  'eslint-plugin-vue/no-use-computed-property-like-method'?: unknown;
  /**
   * disallow using `v-else-if`/`v-else` on the same element as `v-for`
   * https://eslint.vuejs.org/rules/no-use-v-else-with-v-for.html
   */
  'eslint-plugin-vue/no-use-v-else-with-v-for'?: unknown;
  /**
   * disallow using `v-if` on the same element as `v-for`
   * https://eslint.vuejs.org/rules/no-use-v-if-with-v-for.html
   */
  'eslint-plugin-vue/no-use-v-if-with-v-for'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowUsingIterationVar?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow unnecessary concatenation of literals or template literals in `<template>`
   * https://eslint.vuejs.org/rules/no-useless-concat.html
   */
  'eslint-plugin-vue/no-useless-concat'?: unknown;
  /**
   * disallow unnecessary mustache interpolations
   * https://eslint.vuejs.org/rules/no-useless-mustaches.html
   */
  'eslint-plugin-vue/no-useless-mustaches'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignoreIncludesComment?: boolean;
          ignoreStringEscape?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow useless attribute on `<template>`
   * https://eslint.vuejs.org/rules/no-useless-template-attributes.html
   */
  'eslint-plugin-vue/no-useless-template-attributes'?: unknown;
  /**
   * disallow unnecessary `v-bind` directives
   * https://eslint.vuejs.org/rules/no-useless-v-bind.html
   */
  'eslint-plugin-vue/no-useless-v-bind'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignoreIncludesComment?: boolean;
          ignoreStringEscape?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow key of `<template v-for>` placed on child elements
   * https://eslint.vuejs.org/rules/no-v-for-template-key-on-child.html
   */
  'eslint-plugin-vue/no-v-for-template-key-on-child'?: unknown;
  /**
   * disallow `key` attribute on `<template v-for>`
   * https://eslint.vuejs.org/rules/no-v-for-template-key.html
   */
  'eslint-plugin-vue/no-v-for-template-key'?: unknown;
  /**
   * disallow use of v-html to prevent XSS attack
   * https://eslint.vuejs.org/rules/no-v-html.html
   */
  'eslint-plugin-vue/no-v-html'?: unknown;
  /**
   * disallow adding an argument to `v-model` used in custom component
   * https://eslint.vuejs.org/rules/no-v-model-argument.html
   */
  'eslint-plugin-vue/no-v-model-argument'?: unknown;
  /**
   * disallow v-text / v-html on component
   * https://eslint.vuejs.org/rules/no-v-text-v-html-on-component.html
   */
  'eslint-plugin-vue/no-v-text-v-html-on-component'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allow?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow use of v-text
   * https://eslint.vuejs.org/rules/no-v-text.html
   */
  'eslint-plugin-vue/no-v-text'?: unknown;
  /**
   * disallow asynchronously registered `watch`
   * https://eslint.vuejs.org/rules/no-watch-after-await.html
   */
  'eslint-plugin-vue/no-watch-after-await'?: unknown;
  /**
   * Enforce consistent line breaks after opening and before closing braces in `<template>`
   * https://eslint.vuejs.org/rules/object-curly-newline.html
   */
  'eslint-plugin-vue/object-curly-newline'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent spacing inside braces in `<template>`
   * https://eslint.vuejs.org/rules/object-curly-spacing.html
   */
  'eslint-plugin-vue/object-curly-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce placing object properties on separate lines in `<template>`
   * https://eslint.vuejs.org/rules/object-property-newline.html
   */
  'eslint-plugin-vue/object-property-newline'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          allowAllPropertiesOnSameLine?: boolean;
          /**
           * @default false
           */
          allowMultiplePropertiesPerLine?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require or disallow method and property shorthand syntax for object literals in `<template>`
   * https://eslint.vuejs.org/rules/object-shorthand.html
   */
  'eslint-plugin-vue/object-shorthand'?: unknown;
  /**
   * enforce that each component should be in its own file
   * https://eslint.vuejs.org/rules/one-component-per-file.html
   */
  'eslint-plugin-vue/one-component-per-file'?: unknown;
  /**
   * Enforce consistent linebreak style for operators in `<template>`
   * https://eslint.vuejs.org/rules/operator-linebreak.html
   */
  'eslint-plugin-vue/operator-linebreak'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce order of properties in components
   * https://eslint.vuejs.org/rules/order-in-components.html
   */
  'eslint-plugin-vue/order-in-components'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          order?: unknown[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require or disallow padding lines between blocks
   * https://eslint.vuejs.org/rules/padding-line-between-blocks.html
   */
  'eslint-plugin-vue/padding-line-between-blocks'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require or disallow newlines between sibling tags in template
   * https://eslint.vuejs.org/rules/padding-line-between-tags.html
   */
  'eslint-plugin-vue/padding-line-between-tags'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require or disallow padding lines in component definition
   * https://eslint.vuejs.org/rules/padding-lines-in-component-definition.html
   */
  'eslint-plugin-vue/padding-lines-in-component-definition'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce use of `defineOptions` instead of default export.
   * https://eslint.vuejs.org/rules/prefer-define-options.html
   */
  'eslint-plugin-vue/prefer-define-options'?: unknown;
  /**
   * enforce import from 'vue' instead of import from '@vue/*'
   * https://eslint.vuejs.org/rules/prefer-import-from-vue.html
   */
  'eslint-plugin-vue/prefer-import-from-vue'?: unknown;
  /**
   * enforce `Boolean` comes first in component prop types
   * https://eslint.vuejs.org/rules/prefer-prop-type-boolean-first.html
   */
  'eslint-plugin-vue/prefer-prop-type-boolean-first'?: unknown;
  /**
   * require static class names in template to be in a separate `class` attribute
   * https://eslint.vuejs.org/rules/prefer-separate-static-class.html
   */
  'eslint-plugin-vue/prefer-separate-static-class'?: unknown;
  /**
   * Require template literals instead of string concatenation in `<template>`
   * https://eslint.vuejs.org/rules/prefer-template.html
   */
  'eslint-plugin-vue/prefer-template'?: unknown;
  /**
   * require shorthand form attribute when `v-bind` value is `true`
   * https://eslint.vuejs.org/rules/prefer-true-attribute-shorthand.html
   */
  'eslint-plugin-vue/prefer-true-attribute-shorthand'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce specific casing for the Prop name in Vue components
   * https://eslint.vuejs.org/rules/prop-name-casing.html
   */
  'eslint-plugin-vue/prop-name-casing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require quotes around object literal property names in `<template>`
   * https://eslint.vuejs.org/rules/quote-props.html
   */
  'eslint-plugin-vue/quote-props'?: unknown;
  /**
   * require `v-bind:is` of `<component>` elements
   * https://eslint.vuejs.org/rules/require-component-is.html
   */
  'eslint-plugin-vue/require-component-is'?: unknown;
  /**
   * require default value for props
   * https://eslint.vuejs.org/rules/require-default-prop.html
   */
  'eslint-plugin-vue/require-default-prop'?: unknown;
  /**
   * require the component to be directly exported
   * https://eslint.vuejs.org/rules/require-direct-export.html
   */
  'eslint-plugin-vue/require-direct-export'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          disallowFunctionalComponentFunction?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require type definitions in emits
   * https://eslint.vuejs.org/rules/require-emit-validator.html
   */
  'eslint-plugin-vue/require-emit-validator'?: unknown;
  /**
   * require `emits` option with name triggered by `$emit()`
   * https://eslint.vuejs.org/rules/require-explicit-emits.html
   */
  'eslint-plugin-vue/require-explicit-emits'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowProps?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require slots to be explicitly defined
   * https://eslint.vuejs.org/rules/require-explicit-slots.html
   */
  'eslint-plugin-vue/require-explicit-slots'?: unknown;
  /**
   * require declare public properties using `expose`
   * https://eslint.vuejs.org/rules/require-expose.html
   */
  'eslint-plugin-vue/require-expose'?: unknown;
  /**
   * require a certain macro variable name
   * https://eslint.vuejs.org/rules/require-macro-variable-name.html
   */
  'eslint-plugin-vue/require-macro-variable-name'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default "props"
           */
          defineProps?: string;
          /**
           * @default "emit"
           */
          defineEmits?: string;
          /**
           * @default "slots"
           */
          defineSlots?: string;
          /**
           * @default "slots"
           */
          useSlots?: string;
          /**
           * @default "attrs"
           */
          useAttrs?: string;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require a name property in Vue components
   * https://eslint.vuejs.org/rules/require-name-property.html
   */
  'eslint-plugin-vue/require-name-property'?: unknown;
  /**
   * require props to have a comment
   * https://eslint.vuejs.org/rules/require-prop-comment.html
   */
  'eslint-plugin-vue/require-prop-comment'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          type?: 'JSDoc' | 'line' | 'block' | 'any';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require prop type to be a constructor
   * https://eslint.vuejs.org/rules/require-prop-type-constructor.html
   */
  'eslint-plugin-vue/require-prop-type-constructor'?: unknown;
  /**
   * require type definitions in props
   * https://eslint.vuejs.org/rules/require-prop-types.html
   */
  'eslint-plugin-vue/require-prop-types'?: unknown;
  /**
   * enforce render function to always return value
   * https://eslint.vuejs.org/rules/require-render-return.html
   */
  'eslint-plugin-vue/require-render-return'?: unknown;
  /**
   * enforce properties of `$slots` to be used as a function
   * https://eslint.vuejs.org/rules/require-slots-as-functions.html
   */
  'eslint-plugin-vue/require-slots-as-functions'?: unknown;
  /**
   * require control the display of the content inside `<transition>`
   * https://eslint.vuejs.org/rules/require-toggle-inside-transition.html
   */
  'eslint-plugin-vue/require-toggle-inside-transition'?: unknown;
  /**
   * enforce adding type declarations to object props
   * https://eslint.vuejs.org/rules/require-typed-object-prop.html
   */
  'eslint-plugin-vue/require-typed-object-prop'?: unknown;
  /**
   * require `ref` and `shallowRef` functions to be strongly typed
   * https://eslint.vuejs.org/rules/require-typed-ref.html
   */
  'eslint-plugin-vue/require-typed-ref'?: unknown;
  /**
   * require `v-bind:key` with `v-for` directives
   * https://eslint.vuejs.org/rules/require-v-for-key.html
   */
  'eslint-plugin-vue/require-v-for-key'?: unknown;
  /**
   * enforce props default values to be valid
   * https://eslint.vuejs.org/rules/require-valid-default-prop.html
   */
  'eslint-plugin-vue/require-valid-default-prop'?: unknown;
  /**
   * enforce that a return statement is present in computed property
   * https://eslint.vuejs.org/rules/return-in-computed-property.html
   */
  'eslint-plugin-vue/return-in-computed-property'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          treatUndefinedAsUnspecified?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce that a return statement is present in emits validator
   * https://eslint.vuejs.org/rules/return-in-emits-validator.html
   */
  'eslint-plugin-vue/return-in-emits-validator'?: unknown;
  /**
   * enforce consistent indentation in `<script>`
   * https://eslint.vuejs.org/rules/script-indent.html
   */
  'eslint-plugin-vue/script-indent'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * prevent `<script setup>` variables used in `<template>` to be marked as unused
   * https://eslint.vuejs.org/rules/script-setup-uses-vars.html
   */
  'eslint-plugin-vue/script-setup-uses-vars'?: unknown;
  /**
   * require a line break before and after the contents of a singleline element
   * https://eslint.vuejs.org/rules/singleline-html-element-content-newline.html
   */
  'eslint-plugin-vue/singleline-html-element-content-newline'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignoreWhenNoAttributes?: boolean;
          ignoreWhenEmpty?: boolean;
          ignores?: string[];
          externalIgnores?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce sort-keys in a manner that is compatible with order-in-components
   * https://eslint.vuejs.org/rules/sort-keys.html
   */
  'eslint-plugin-vue/sort-keys'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent spacing inside parentheses in `<template>`
   * https://eslint.vuejs.org/rules/space-in-parens.html
   */
  'eslint-plugin-vue/space-in-parens'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require spacing around infix operators in `<template>`
   * https://eslint.vuejs.org/rules/space-infix-ops.html
   */
  'eslint-plugin-vue/space-infix-ops'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          int32Hint?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent spacing before or after unary operators in `<template>`
   * https://eslint.vuejs.org/rules/space-unary-ops.html
   */
  'eslint-plugin-vue/space-unary-ops'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          words?: boolean;
          /**
           * @default false
           */
          nonwords?: boolean;
          overrides?: {
            [k: string]: boolean | undefined;
          };
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce static class names order
   * https://eslint.vuejs.org/rules/static-class-names-order.html
   */
  'eslint-plugin-vue/static-class-names-order'?: unknown;
  /**
   * Require or disallow spacing around embedded expressions of template strings in `<template>`
   * https://eslint.vuejs.org/rules/template-curly-spacing.html
   */
  'eslint-plugin-vue/template-curly-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * disallow usage of `this` in template
   * https://eslint.vuejs.org/rules/this-in-template.html
   */
  'eslint-plugin-vue/this-in-template'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce usage of `exact` modifier on `v-on`
   * https://eslint.vuejs.org/rules/use-v-on-exact.html
   */
  'eslint-plugin-vue/use-v-on-exact'?: unknown;
  /**
   * enforce `v-bind` directive style
   * https://eslint.vuejs.org/rules/v-bind-style.html
   */
  'eslint-plugin-vue/v-bind-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce `v-for` directive's delimiter style
   * https://eslint.vuejs.org/rules/v-for-delimiter-style.html
   */
  'eslint-plugin-vue/v-for-delimiter-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require key attribute for conditionally rendered repeated components
   * https://eslint.vuejs.org/rules/v-if-else-key.html
   */
  'eslint-plugin-vue/v-if-else-key'?: unknown;
  /**
   * enforce v-on event naming style on custom components in template
   * https://eslint.vuejs.org/rules/v-on-event-hyphenation.html
   */
  'eslint-plugin-vue/v-on-event-hyphenation'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce or forbid parentheses after method calls without arguments in `v-on` directives
   * https://eslint.vuejs.org/rules/v-on-function-call.html
   */
  'eslint-plugin-vue/v-on-function-call'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce writing style for handlers in `v-on` directives
   * https://eslint.vuejs.org/rules/v-on-handler-style.html
   */
  'eslint-plugin-vue/v-on-handler-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce `v-on` directive style
   * https://eslint.vuejs.org/rules/v-on-style.html
   */
  'eslint-plugin-vue/v-on-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce `v-slot` directive style
   * https://eslint.vuejs.org/rules/v-slot-style.html
   */
  'eslint-plugin-vue/v-slot-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * require valid attribute names
   * https://eslint.vuejs.org/rules/valid-attribute-name.html
   */
  'eslint-plugin-vue/valid-attribute-name'?: unknown;
  /**
   * enforce valid `defineEmits` compiler macro
   * https://eslint.vuejs.org/rules/valid-define-emits.html
   */
  'eslint-plugin-vue/valid-define-emits'?: unknown;
  /**
   * enforce valid `defineOptions` compiler macro
   * https://eslint.vuejs.org/rules/valid-define-options.html
   */
  'eslint-plugin-vue/valid-define-options'?: unknown;
  /**
   * enforce valid `defineProps` compiler macro
   * https://eslint.vuejs.org/rules/valid-define-props.html
   */
  'eslint-plugin-vue/valid-define-props'?: unknown;
  /**
   * require valid keys in model option
   * https://eslint.vuejs.org/rules/valid-model-definition.html
   */
  'eslint-plugin-vue/valid-model-definition'?: unknown;
  /**
   * enforce valid `nextTick` function calls
   * https://eslint.vuejs.org/rules/valid-next-tick.html
   */
  'eslint-plugin-vue/valid-next-tick'?: unknown;
  /**
   * enforce valid template root
   * https://eslint.vuejs.org/rules/valid-template-root.html
   */
  'eslint-plugin-vue/valid-template-root'?: unknown;
  /**
   * enforce valid `.sync` modifier on `v-bind` directives
   * https://eslint.vuejs.org/rules/valid-v-bind-sync.html
   */
  'eslint-plugin-vue/valid-v-bind-sync'?: unknown;
  /**
   * enforce valid `v-bind` directives
   * https://eslint.vuejs.org/rules/valid-v-bind.html
   */
  'eslint-plugin-vue/valid-v-bind'?: unknown;
  /**
   * enforce valid `v-cloak` directives
   * https://eslint.vuejs.org/rules/valid-v-cloak.html
   */
  'eslint-plugin-vue/valid-v-cloak'?: unknown;
  /**
   * enforce valid `v-else-if` directives
   * https://eslint.vuejs.org/rules/valid-v-else-if.html
   */
  'eslint-plugin-vue/valid-v-else-if'?: unknown;
  /**
   * enforce valid `v-else` directives
   * https://eslint.vuejs.org/rules/valid-v-else.html
   */
  'eslint-plugin-vue/valid-v-else'?: unknown;
  /**
   * enforce valid `v-for` directives
   * https://eslint.vuejs.org/rules/valid-v-for.html
   */
  'eslint-plugin-vue/valid-v-for'?: unknown;
  /**
   * enforce valid `v-html` directives
   * https://eslint.vuejs.org/rules/valid-v-html.html
   */
  'eslint-plugin-vue/valid-v-html'?: unknown;
  /**
   * enforce valid `v-if` directives
   * https://eslint.vuejs.org/rules/valid-v-if.html
   */
  'eslint-plugin-vue/valid-v-if'?: unknown;
  /**
   * enforce valid `v-is` directives
   * https://eslint.vuejs.org/rules/valid-v-is.html
   */
  'eslint-plugin-vue/valid-v-is'?: unknown;
  /**
   * enforce valid `v-memo` directives
   * https://eslint.vuejs.org/rules/valid-v-memo.html
   */
  'eslint-plugin-vue/valid-v-memo'?: unknown;
  /**
   * enforce valid `v-model` directives
   * https://eslint.vuejs.org/rules/valid-v-model.html
   */
  'eslint-plugin-vue/valid-v-model'?: unknown;
  /**
   * enforce valid `v-on` directives
   * https://eslint.vuejs.org/rules/valid-v-on.html
   */
  'eslint-plugin-vue/valid-v-on'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          modifiers?: unknown[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce valid `v-once` directives
   * https://eslint.vuejs.org/rules/valid-v-once.html
   */
  'eslint-plugin-vue/valid-v-once'?: unknown;
  /**
   * enforce valid `v-pre` directives
   * https://eslint.vuejs.org/rules/valid-v-pre.html
   */
  'eslint-plugin-vue/valid-v-pre'?: unknown;
  /**
   * enforce valid `v-show` directives
   * https://eslint.vuejs.org/rules/valid-v-show.html
   */
  'eslint-plugin-vue/valid-v-show'?: unknown;
  /**
   * enforce valid `v-slot` directives
   * https://eslint.vuejs.org/rules/valid-v-slot.html
   */
  'eslint-plugin-vue/valid-v-slot'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowModifiers?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * enforce valid `v-text` directives
   * https://eslint.vuejs.org/rules/valid-v-text.html
   */
  'eslint-plugin-vue/valid-v-text'?: unknown;
  /**
   * Require that function overload signatures be consecutive
   * https://typescript-eslint.io/rules/adjacent-overload-signatures
   */
  '@typescript-eslint/adjacent-overload-signatures'?: unknown;
  /**
   * Require consistently using either `T[]` or `Array<T>` for arrays
   * https://typescript-eslint.io/rules/array-type
   */
  '@typescript-eslint/array-type'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * The array type expected for mutable cases.
           */
          default?: unknown;
          /**
           * The array type expected for readonly cases. If omitted, the value for `default` will be used.
           */
          readonly?: unknown;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow awaiting a value that is not a Thenable
   * https://typescript-eslint.io/rules/await-thenable
   */
  '@typescript-eslint/await-thenable'?: unknown;
  /**
   * Disallow `@ts-<directive>` comments or require descriptions after directives
   * https://typescript-eslint.io/rules/ban-ts-comment
   */
  '@typescript-eslint/ban-ts-comment'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          'ts-expect-error'?: unknown;
          'ts-ignore'?: unknown;
          'ts-nocheck'?: unknown;
          'ts-check'?: unknown;
          /**
           * @default 3
           */
          minimumDescriptionLength?: number;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow `// tslint:<rule-flag>` comments
   * https://typescript-eslint.io/rules/ban-tslint-comment
   */
  '@typescript-eslint/ban-tslint-comment'?: unknown;
  /**
   * Disallow certain types
   * https://typescript-eslint.io/rules/ban-types
   */
  '@typescript-eslint/ban-types'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          types?: {
            [k: string]: unknown | undefined;
          };
          extendDefaults?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow or enforce spaces inside of blocks after opening block and before closing block
   * https://typescript-eslint.io/rules/block-spacing
   */
  '@typescript-eslint/block-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent brace style for blocks
   * https://typescript-eslint.io/rules/brace-style
   */
  '@typescript-eslint/brace-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce that literals on classes are exposed in a consistent style
   * https://typescript-eslint.io/rules/class-literal-property-style
   */
  '@typescript-eslint/class-literal-property-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce that class methods utilize `this`
   * https://typescript-eslint.io/rules/class-methods-use-this
   */
  '@typescript-eslint/class-methods-use-this'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Allows specified method names to be ignored with this rule
           */
          exceptMethods?: string[];
          /**
           * Enforces that functions used as instance field initializers utilize `this`
           *
           * @default true
           */
          enforceForClassFields?: boolean;
          /**
           * Ignore members marked with the `override` modifier
           */
          ignoreOverrideMethods?: boolean;
          /**
           * Ignore classes that specifically implement some interface
           */
          ignoreClassesThatImplementAnInterface?:
            | boolean
            /**
             * Ignore only the public fields of classes that implement an interface
             */
            | 'public-fields';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require or disallow trailing commas
   * https://typescript-eslint.io/rules/comma-dangle
   */
  '@typescript-eslint/comma-dangle'?: unknown;
  /**
   * Enforce consistent spacing before and after commas
   * https://typescript-eslint.io/rules/comma-spacing
   */
  '@typescript-eslint/comma-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          before?: boolean;
          /**
           * @default true
           */
          after?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce specifying generic type arguments on type annotation or constructor name of a constructor call
   * https://typescript-eslint.io/rules/consistent-generic-constructors
   */
  '@typescript-eslint/consistent-generic-constructors'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require or disallow the `Record` type
   * https://typescript-eslint.io/rules/consistent-indexed-object-style
   */
  '@typescript-eslint/consistent-indexed-object-style'?:
    RuleNumber | RuleString | [RuleNumber | RuleString, 'record' | 'index-signature'];
  /**
   * Require `return` statements to either always or never specify values
   * https://typescript-eslint.io/rules/consistent-return
   */
  '@typescript-eslint/consistent-return'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          treatUndefinedAsUnspecified?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent usage of type assertions
   * https://typescript-eslint.io/rules/consistent-type-assertions
   */
  '@typescript-eslint/consistent-type-assertions'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce type definitions to consistently use either `interface` or `type`
   * https://typescript-eslint.io/rules/consistent-type-definitions
   */
  '@typescript-eslint/consistent-type-definitions'?:
    RuleNumber | RuleString | [RuleNumber | RuleString, 'interface' | 'type'];
  /**
   * Enforce consistent usage of type exports
   * https://typescript-eslint.io/rules/consistent-type-exports
   */
  '@typescript-eslint/consistent-type-exports'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          fixMixedExportsWithInlineTypeSpecifier?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent usage of type imports
   * https://typescript-eslint.io/rules/consistent-type-imports
   */
  '@typescript-eslint/consistent-type-imports'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          disallowTypeAnnotations?: boolean;
          fixStyle?: 'separate-type-imports' | 'inline-type-imports';
          prefer?: 'type-imports' | 'no-type-imports';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce default parameters to be last
   * https://typescript-eslint.io/rules/default-param-last
   */
  '@typescript-eslint/default-param-last'?: unknown;
  /**
   * Enforce dot notation whenever possible
   * https://typescript-eslint.io/rules/dot-notation
   */
  '@typescript-eslint/dot-notation'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          allowKeywords?: boolean;
          /**
           * @default ""
           */
          allowPattern?: string;
          /**
           * @default false
           */
          allowPrivateClassPropertyAccess?: boolean;
          /**
           * @default false
           */
          allowProtectedClassPropertyAccess?: boolean;
          /**
           * @default false
           */
          allowIndexSignaturePropertyAccess?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require explicit return types on functions and class methods
   * https://typescript-eslint.io/rules/explicit-function-return-type
   */
  '@typescript-eslint/explicit-function-return-type'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to allow arrow functions that start with the `void` keyword.
           */
          allowConciseArrowFunctionExpressionsStartingWithVoid?: boolean;
          /**
           * Whether to ignore function expressions (functions which are not part of a declaration).
           */
          allowExpressions?: boolean;
          /**
           * Whether to ignore functions immediately returning another function expression.
           */
          allowHigherOrderFunctions?: boolean;
          /**
           * Whether to ignore type annotations on the variable of function expressions.
           */
          allowTypedFunctionExpressions?: boolean;
          /**
           * Whether to ignore arrow functions immediately returning a `as const` value.
           */
          allowDirectConstAssertionInArrowFunctions?: boolean;
          /**
           * Whether to ignore functions that don't have generic type parameters.
           */
          allowFunctionsWithoutTypeParameters?: boolean;
          /**
           * An array of function/method names that will not have their arguments or return values checked.
           */
          allowedNames?: string[];
          /**
           * Whether to ignore immediately invoked function expressions (IIFEs).
           */
          allowIIFEs?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require explicit accessibility modifiers on class properties and methods
   * https://typescript-eslint.io/rules/explicit-member-accessibility
   */
  '@typescript-eslint/explicit-member-accessibility'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          accessibility?: unknown;
          overrides?: {
            accessors?: unknown;
            constructors?: unknown;
            methods?: unknown;
            properties?: unknown;
            parameterProperties?: unknown;
          };
          ignoredMethodNames?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require explicit return and argument types on exported functions' and classes' public class methods
   * https://typescript-eslint.io/rules/explicit-module-boundary-types
   */
  '@typescript-eslint/explicit-module-boundary-types'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to ignore arguments that are explicitly typed as `any`.
           */
          allowArgumentsExplicitlyTypedAsAny?: boolean;
          /**
           * Whether to ignore return type annotations on body-less arrow functions that return an `as const` type assertion.
           * You must still type the parameters of the function.
           */
          allowDirectConstAssertionInArrowFunctions?: boolean;
          /**
           * An array of function/method names that will not have their arguments or return values checked.
           */
          allowedNames?: string[];
          /**
           * Whether to ignore return type annotations on functions immediately returning another function expression.
           * You must still type the parameters of the function.
           */
          allowHigherOrderFunctions?: boolean;
          /**
           * Whether to ignore type annotations on the variable of a function expression.
           */
          allowTypedFunctionExpressions?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require or disallow spacing between function identifiers and their invocations
   * https://typescript-eslint.io/rules/func-call-spacing
   */
  '@typescript-eslint/func-call-spacing'?: unknown;
  /**
   * Enforce consistent indentation
   * https://typescript-eslint.io/rules/indent
   */
  '@typescript-eslint/indent'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require or disallow initialization in variable declarations
   * https://typescript-eslint.io/rules/init-declarations
   */
  '@typescript-eslint/init-declarations'?: unknown;
  /**
   * Enforce consistent spacing between property names and type annotations in types and interfaces
   * https://typescript-eslint.io/rules/key-spacing
   */
  '@typescript-eslint/key-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent spacing before and after keywords
   * https://typescript-eslint.io/rules/keyword-spacing
   */
  '@typescript-eslint/keyword-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          before?: boolean;
          /**
           * @default true
           */
          after?: boolean;
          overrides?: {
            abstract?: {
              before?: boolean;
              after?: boolean;
            };
            as?: {
              before?: boolean;
              after?: boolean;
            };
            async?: {
              before?: boolean;
              after?: boolean;
            };
            await?: {
              before?: boolean;
              after?: boolean;
            };
            boolean?: {
              before?: boolean;
              after?: boolean;
            };
            break?: {
              before?: boolean;
              after?: boolean;
            };
            byte?: {
              before?: boolean;
              after?: boolean;
            };
            case?: {
              before?: boolean;
              after?: boolean;
            };
            catch?: {
              before?: boolean;
              after?: boolean;
            };
            char?: {
              before?: boolean;
              after?: boolean;
            };
            class?: {
              before?: boolean;
              after?: boolean;
            };
            const?: {
              before?: boolean;
              after?: boolean;
            };
            continue?: {
              before?: boolean;
              after?: boolean;
            };
            debugger?: {
              before?: boolean;
              after?: boolean;
            };
            default?: {
              before?: boolean;
              after?: boolean;
            };
            delete?: {
              before?: boolean;
              after?: boolean;
            };
            do?: {
              before?: boolean;
              after?: boolean;
            };
            double?: {
              before?: boolean;
              after?: boolean;
            };
            else?: {
              before?: boolean;
              after?: boolean;
            };
            enum?: {
              before?: boolean;
              after?: boolean;
            };
            export?: {
              before?: boolean;
              after?: boolean;
            };
            extends?: {
              before?: boolean;
              after?: boolean;
            };
            false?: {
              before?: boolean;
              after?: boolean;
            };
            final?: {
              before?: boolean;
              after?: boolean;
            };
            finally?: {
              before?: boolean;
              after?: boolean;
            };
            float?: {
              before?: boolean;
              after?: boolean;
            };
            for?: {
              before?: boolean;
              after?: boolean;
            };
            from?: {
              before?: boolean;
              after?: boolean;
            };
            function?: {
              before?: boolean;
              after?: boolean;
            };
            get?: {
              before?: boolean;
              after?: boolean;
            };
            goto?: {
              before?: boolean;
              after?: boolean;
            };
            if?: {
              before?: boolean;
              after?: boolean;
            };
            implements?: {
              before?: boolean;
              after?: boolean;
            };
            import?: {
              before?: boolean;
              after?: boolean;
            };
            in?: {
              before?: boolean;
              after?: boolean;
            };
            instanceof?: {
              before?: boolean;
              after?: boolean;
            };
            int?: {
              before?: boolean;
              after?: boolean;
            };
            interface?: {
              before?: boolean;
              after?: boolean;
            };
            let?: {
              before?: boolean;
              after?: boolean;
            };
            long?: {
              before?: boolean;
              after?: boolean;
            };
            native?: {
              before?: boolean;
              after?: boolean;
            };
            new?: {
              before?: boolean;
              after?: boolean;
            };
            null?: {
              before?: boolean;
              after?: boolean;
            };
            of?: {
              before?: boolean;
              after?: boolean;
            };
            package?: {
              before?: boolean;
              after?: boolean;
            };
            private?: {
              before?: boolean;
              after?: boolean;
            };
            protected?: {
              before?: boolean;
              after?: boolean;
            };
            public?: {
              before?: boolean;
              after?: boolean;
            };
            return?: {
              before?: boolean;
              after?: boolean;
            };
            set?: {
              before?: boolean;
              after?: boolean;
            };
            short?: {
              before?: boolean;
              after?: boolean;
            };
            static?: {
              before?: boolean;
              after?: boolean;
            };
            super?: {
              before?: boolean;
              after?: boolean;
            };
            switch?: {
              before?: boolean;
              after?: boolean;
            };
            synchronized?: {
              before?: boolean;
              after?: boolean;
            };
            this?: {
              before?: boolean;
              after?: boolean;
            };
            throw?: {
              before?: boolean;
              after?: boolean;
            };
            throws?: {
              before?: boolean;
              after?: boolean;
            };
            transient?: {
              before?: boolean;
              after?: boolean;
            };
            true?: {
              before?: boolean;
              after?: boolean;
            };
            try?: {
              before?: boolean;
              after?: boolean;
            };
            typeof?: {
              before?: boolean;
              after?: boolean;
            };
            var?: {
              before?: boolean;
              after?: boolean;
            };
            void?: {
              before?: boolean;
              after?: boolean;
            };
            volatile?: {
              before?: boolean;
              after?: boolean;
            };
            while?: {
              before?: boolean;
              after?: boolean;
            };
            with?: {
              before?: boolean;
              after?: boolean;
            };
            yield?: {
              before?: boolean;
              after?: boolean;
            };
            type?: {
              before?: boolean;
              after?: boolean;
            };
          };
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require empty lines around comments
   * https://typescript-eslint.io/rules/lines-around-comment
   */
  '@typescript-eslint/lines-around-comment'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          beforeBlockComment?: boolean;
          /**
           * @default false
           */
          afterBlockComment?: boolean;
          /**
           * @default false
           */
          beforeLineComment?: boolean;
          /**
           * @default false
           */
          afterLineComment?: boolean;
          /**
           * @default false
           */
          allowBlockStart?: boolean;
          /**
           * @default false
           */
          allowBlockEnd?: boolean;
          allowClassStart?: boolean;
          allowClassEnd?: boolean;
          allowObjectStart?: boolean;
          allowObjectEnd?: boolean;
          allowArrayStart?: boolean;
          allowArrayEnd?: boolean;
          allowInterfaceStart?: boolean;
          allowInterfaceEnd?: boolean;
          allowTypeStart?: boolean;
          allowTypeEnd?: boolean;
          allowEnumStart?: boolean;
          allowEnumEnd?: boolean;
          allowModuleStart?: boolean;
          allowModuleEnd?: boolean;
          ignorePattern?: string;
          applyDefaultIgnorePatterns?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require or disallow an empty line between class members
   * https://typescript-eslint.io/rules/lines-between-class-members
   */
  '@typescript-eslint/lines-between-class-members'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce a maximum number of parameters in function definitions
   * https://typescript-eslint.io/rules/max-params
   */
  '@typescript-eslint/max-params'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          maximum?: number;
          max?: number;
          countVoidThis?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require a specific member delimiter style for interfaces and type literals
   * https://typescript-eslint.io/rules/member-delimiter-style
   */
  '@typescript-eslint/member-delimiter-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          multiline?: {
            delimiter?: unknown;
            requireLast?: boolean;
          };
          singleline?: {
            delimiter?: unknown;
            requireLast?: boolean;
          };
          overrides?: {
            interface?: unknown;
            typeLiteral?: unknown;
          };
          multilineDetection?: 'brackets' | 'last-member';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require a consistent member declaration order
   * https://typescript-eslint.io/rules/member-ordering
   */
  '@typescript-eslint/member-ordering'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          default?: unknown;
          classes?: unknown;
          classExpressions?: unknown;
          interfaces?: unknown;
          typeLiterals?: unknown;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce using a particular method signature syntax
   * https://typescript-eslint.io/rules/method-signature-style
   */
  '@typescript-eslint/method-signature-style'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce naming conventions for everything across a codebase
   * https://typescript-eslint.io/rules/naming-convention
   */
  '@typescript-eslint/naming-convention'?: unknown;
  /**
   * Disallow generic `Array` constructors
   * https://typescript-eslint.io/rules/no-array-constructor
   */
  '@typescript-eslint/no-array-constructor'?: unknown;
  /**
   * Disallow using the `delete` operator on array values
   * https://typescript-eslint.io/rules/no-array-delete
   */
  '@typescript-eslint/no-array-delete'?: unknown;
  /**
   * Require `.toString()` to only be called on objects which provide useful information when stringified
   * https://typescript-eslint.io/rules/no-base-to-string
   */
  '@typescript-eslint/no-base-to-string'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignoredTypeNames?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow non-null assertion in locations that may be confusing
   * https://typescript-eslint.io/rules/no-confusing-non-null-assertion
   */
  '@typescript-eslint/no-confusing-non-null-assertion'?: unknown;
  /**
   * Require expressions of type void to appear in statement position
   * https://typescript-eslint.io/rules/no-confusing-void-expression
   */
  '@typescript-eslint/no-confusing-void-expression'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignoreArrowShorthand?: boolean;
          ignoreVoidOperator?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow duplicate class members
   * https://typescript-eslint.io/rules/no-dupe-class-members
   */
  '@typescript-eslint/no-dupe-class-members'?: unknown;
  /**
   * Disallow duplicate enum member values
   * https://typescript-eslint.io/rules/no-duplicate-enum-values
   */
  '@typescript-eslint/no-duplicate-enum-values'?: unknown;
  /**
   * Disallow duplicate constituents of union or intersection types
   * https://typescript-eslint.io/rules/no-duplicate-type-constituents
   */
  '@typescript-eslint/no-duplicate-type-constituents'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignoreIntersections?: boolean;
          ignoreUnions?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow using the `delete` operator on computed key expressions
   * https://typescript-eslint.io/rules/no-dynamic-delete
   */
  '@typescript-eslint/no-dynamic-delete'?: unknown;
  /**
   * Disallow empty functions
   * https://typescript-eslint.io/rules/no-empty-function
   */
  '@typescript-eslint/no-empty-function'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allow?: (
            | 'functions'
            | 'arrowFunctions'
            | 'generatorFunctions'
            | 'methods'
            | 'generatorMethods'
            | 'getters'
            | 'setters'
            | 'constructors'
            | 'private-constructors'
            | 'protected-constructors'
            | 'asyncFunctions'
            | 'asyncMethods'
            | 'decoratedFunctions'
            | 'overrideMethods'
          )[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow the declaration of empty interfaces
   * https://typescript-eslint.io/rules/no-empty-interface
   */
  '@typescript-eslint/no-empty-interface'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowSingleExtends?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow the `any` type
   * https://typescript-eslint.io/rules/no-explicit-any
   */
  '@typescript-eslint/no-explicit-any'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to enable auto-fixing in which the `any` type is converted to the `unknown` type.
           */
          fixToUnknown?: boolean;
          /**
           * Whether to ignore rest parameter arrays.
           */
          ignoreRestArgs?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow extra non-null assertions
   * https://typescript-eslint.io/rules/no-extra-non-null-assertion
   */
  '@typescript-eslint/no-extra-non-null-assertion'?: unknown;
  /**
   * Disallow unnecessary parentheses
   * https://typescript-eslint.io/rules/no-extra-parens
   */
  '@typescript-eslint/no-extra-parens'?: unknown;
  /**
   * Disallow unnecessary semicolons
   * https://typescript-eslint.io/rules/no-extra-semi
   */
  '@typescript-eslint/no-extra-semi'?: unknown;
  /**
   * Disallow classes used as namespaces
   * https://typescript-eslint.io/rules/no-extraneous-class
   */
  '@typescript-eslint/no-extraneous-class'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to allow extraneous classes that contain only a constructor.
           */
          allowConstructorOnly?: boolean;
          /**
           * Whether to allow extraneous classes that have no body (i.e. are empty).
           */
          allowEmpty?: boolean;
          /**
           * Whether to allow extraneous classes that only contain static members.
           */
          allowStaticOnly?: boolean;
          /**
           * Whether to allow extraneous classes that include a decorator.
           */
          allowWithDecorator?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require Promise-like statements to be handled appropriately
   * https://typescript-eslint.io/rules/no-floating-promises
   */
  '@typescript-eslint/no-floating-promises'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to ignore `void` expressions.
           */
          ignoreVoid?: boolean;
          /**
           * Whether to ignore async IIFEs (Immediately Invoked Function Expressions).
           */
          ignoreIIFE?: boolean;
          allowForKnownSafePromises?: (
            | string
            | {
                from: 'file';
                name: string | [string, ...string[]];
                path?: string;
              }
            | {
                from: 'lib';
                name: string | [string, ...string[]];
              }
            | {
                from: 'package';
                name: string | [string, ...string[]];
                package: string;
              }
          )[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow iterating over an array with a for-in loop
   * https://typescript-eslint.io/rules/no-for-in-array
   */
  '@typescript-eslint/no-for-in-array'?: unknown;
  /**
   * Disallow the use of `eval()`-like methods
   * https://typescript-eslint.io/rules/no-implied-eval
   */
  '@typescript-eslint/no-implied-eval'?: unknown;
  /**
   * Enforce the use of top-level import type qualifier when an import only has specifiers with inline type qualifiers
   * https://typescript-eslint.io/rules/no-import-type-side-effects
   */
  '@typescript-eslint/no-import-type-side-effects'?: unknown;
  /**
   * Disallow explicit type declarations for variables or parameters initialized to a number, string, or boolean
   * https://typescript-eslint.io/rules/no-inferrable-types
   */
  '@typescript-eslint/no-inferrable-types'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          ignoreParameters?: boolean;
          ignoreProperties?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow `this` keywords outside of classes or class-like objects
   * https://typescript-eslint.io/rules/no-invalid-this
   */
  '@typescript-eslint/no-invalid-this'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default true
           */
          capIsConstructor?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow `void` type outside of generic or return types
   * https://typescript-eslint.io/rules/no-invalid-void-type
   */
  '@typescript-eslint/no-invalid-void-type'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowInGenericTypeArguments?: boolean | [string, ...string[]];
          allowAsThisParameter?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow function declarations that contain unsafe references inside loop statements
   * https://typescript-eslint.io/rules/no-loop-func
   */
  '@typescript-eslint/no-loop-func'?: unknown;
  /**
   * Disallow literal numbers that lose precision
   * https://typescript-eslint.io/rules/no-loss-of-precision
   */
  '@typescript-eslint/no-loss-of-precision'?: unknown;
  /**
   * Disallow magic numbers
   * https://typescript-eslint.io/rules/no-magic-numbers
   */
  '@typescript-eslint/no-magic-numbers'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          detectObjects?: boolean;
          /**
           * @default false
           */
          enforceConst?: boolean;
          ignore?: (number | string)[];
          /**
           * @default false
           */
          ignoreArrayIndexes?: boolean;
          /**
           * @default false
           */
          ignoreDefaultValues?: boolean;
          /**
           * @default false
           */
          ignoreClassFieldInitialValues?: boolean;
          ignoreNumericLiteralTypes?: boolean;
          ignoreEnums?: boolean;
          ignoreReadonlyClassProperties?: boolean;
          ignoreTypeIndexes?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow the `void` operator except when used to discard a value
   * https://typescript-eslint.io/rules/no-meaningless-void-operator
   */
  '@typescript-eslint/no-meaningless-void-operator'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          checkNever?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce valid definition of `new` and `constructor`
   * https://typescript-eslint.io/rules/no-misused-new
   */
  '@typescript-eslint/no-misused-new'?: unknown;
  /**
   * Disallow Promises in places not designed to handle them
   * https://typescript-eslint.io/rules/no-misused-promises
   */
  '@typescript-eslint/no-misused-promises'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          checksConditionals?: boolean;
          checksVoidReturn?:
            | boolean
            | {
                arguments?: boolean;
                attributes?: boolean;
                properties?: boolean;
                returns?: boolean;
                variables?: boolean;
              };
          checksSpreads?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow enums from having both number and string members
   * https://typescript-eslint.io/rules/no-mixed-enums
   */
  '@typescript-eslint/no-mixed-enums'?: unknown;
  /**
   * Disallow TypeScript namespaces
   * https://typescript-eslint.io/rules/no-namespace
   */
  '@typescript-eslint/no-namespace'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to allow `declare` with custom TypeScript namespaces.
           */
          allowDeclarations?: boolean;
          /**
           * Whether to allow `declare` with custom TypeScript namespaces inside definition files.
           */
          allowDefinitionFiles?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow non-null assertions in the left operand of a nullish coalescing operator
   * https://typescript-eslint.io/rules/no-non-null-asserted-nullish-coalescing
   */
  '@typescript-eslint/no-non-null-asserted-nullish-coalescing'?: unknown;
  /**
   * Disallow non-null assertions after an optional chain expression
   * https://typescript-eslint.io/rules/no-non-null-asserted-optional-chain
   */
  '@typescript-eslint/no-non-null-asserted-optional-chain'?: unknown;
  /**
   * Disallow non-null assertions using the `!` postfix operator
   * https://typescript-eslint.io/rules/no-non-null-assertion
   */
  '@typescript-eslint/no-non-null-assertion'?: unknown;
  /**
   * Disallow variable redeclaration
   * https://typescript-eslint.io/rules/no-redeclare
   */
  '@typescript-eslint/no-redeclare'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          builtinGlobals?: boolean;
          ignoreDeclarationMerge?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow members of unions and intersections that do nothing or override type information
   * https://typescript-eslint.io/rules/no-redundant-type-constituents
   */
  '@typescript-eslint/no-redundant-type-constituents'?: unknown;
  /**
   * Disallow invocation of `require()`
   * https://typescript-eslint.io/rules/no-require-imports
   */
  '@typescript-eslint/no-require-imports'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Patterns of import paths to allow requiring from.
           */
          allow?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow specified modules when loaded by `import`
   * https://typescript-eslint.io/rules/no-restricted-imports
   */
  '@typescript-eslint/no-restricted-imports'?: unknown;
  /**
   * Disallow variable declarations from shadowing variables declared in the outer scope
   * https://typescript-eslint.io/rules/no-shadow
   */
  '@typescript-eslint/no-shadow'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          builtinGlobals?: boolean;
          hoist?: 'all' | 'functions' | 'never';
          allow?: string[];
          ignoreOnInitialization?: boolean;
          ignoreTypeValueShadow?: boolean;
          ignoreFunctionTypeParameterNameValueShadow?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow aliasing `this`
   * https://typescript-eslint.io/rules/no-this-alias
   */
  '@typescript-eslint/no-this-alias'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to ignore destructurings, such as `const { props, state } = this`.
           */
          allowDestructuring?: boolean;
          /**
           * Names to ignore, such as ["self"] for `const self = this;`.
           */
          allowedNames?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow throwing literals as exceptions
   * https://typescript-eslint.io/rules/no-throw-literal
   */
  '@typescript-eslint/no-throw-literal'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowThrowingAny?: boolean;
          allowThrowingUnknown?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow type aliases
   * https://typescript-eslint.io/rules/no-type-alias
   */
  '@typescript-eslint/no-type-alias'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to allow direct one-to-one type aliases.
           */
          allowAliases?: unknown;
          /**
           * Whether to allow type aliases for callbacks.
           */
          allowCallbacks?: unknown;
          /**
           * Whether to allow type aliases for conditional types.
           */
          allowConditionalTypes?: unknown;
          /**
           * Whether to allow type aliases with constructors.
           */
          allowConstructors?: unknown;
          /**
           * Whether to allow type aliases with object literal types.
           */
          allowLiterals?: unknown;
          /**
           * Whether to allow type aliases with mapped types.
           */
          allowMappedTypes?: unknown;
          /**
           * Whether to allow type aliases with tuple types.
           */
          allowTupleTypes?: unknown;
          /**
           * Whether to allow type aliases with generic types.
           */
          allowGenerics?: unknown;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow unnecessary equality comparisons against boolean literals
   * https://typescript-eslint.io/rules/no-unnecessary-boolean-literal-compare
   */
  '@typescript-eslint/no-unnecessary-boolean-literal-compare'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to allow comparisons between nullable boolean variables and `true`.
           */
          allowComparingNullableBooleansToTrue?: boolean;
          /**
           * Whether to allow comparisons between nullable boolean variables and `false`.
           */
          allowComparingNullableBooleansToFalse?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow conditionals where the type is always truthy or always falsy
   * https://typescript-eslint.io/rules/no-unnecessary-condition
   */
  '@typescript-eslint/no-unnecessary-condition'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to ignore constant loop conditions, such as `while (true)`.
           */
          allowConstantLoopConditions?: boolean;
          /**
           * Whether to not error when running with a tsconfig that has strictNullChecks turned.
           */
          allowRuleToRunWithoutStrictNullChecksIKnowWhatIAmDoing?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow unnecessary namespace qualifiers
   * https://typescript-eslint.io/rules/no-unnecessary-qualifier
   */
  '@typescript-eslint/no-unnecessary-qualifier'?: unknown;
  /**
   * Disallow unnecessary template expressions
   * https://typescript-eslint.io/rules/no-unnecessary-template-expression
   */
  '@typescript-eslint/no-unnecessary-template-expression'?: unknown;
  /**
   * Disallow type arguments that are equal to the default
   * https://typescript-eslint.io/rules/no-unnecessary-type-arguments
   */
  '@typescript-eslint/no-unnecessary-type-arguments'?: unknown;
  /**
   * Disallow type assertions that do not change the type of an expression
   * https://typescript-eslint.io/rules/no-unnecessary-type-assertion
   */
  '@typescript-eslint/no-unnecessary-type-assertion'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * A list of type names to ignore.
           */
          typesToIgnore?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow unnecessary constraints on generic types
   * https://typescript-eslint.io/rules/no-unnecessary-type-constraint
   */
  '@typescript-eslint/no-unnecessary-type-constraint'?: unknown;
  /**
   * Disallow calling a function with a value with type `any`
   * https://typescript-eslint.io/rules/no-unsafe-argument
   */
  '@typescript-eslint/no-unsafe-argument'?: unknown;
  /**
   * Disallow assigning a value with type `any` to variables and properties
   * https://typescript-eslint.io/rules/no-unsafe-assignment
   */
  '@typescript-eslint/no-unsafe-assignment'?: unknown;
  /**
   * Disallow calling a value with type `any`
   * https://typescript-eslint.io/rules/no-unsafe-call
   */
  '@typescript-eslint/no-unsafe-call'?: unknown;
  /**
   * Disallow unsafe declaration merging
   * https://typescript-eslint.io/rules/no-unsafe-declaration-merging
   */
  '@typescript-eslint/no-unsafe-declaration-merging'?: unknown;
  /**
   * Disallow comparing an enum value with a non-enum value
   * https://typescript-eslint.io/rules/no-unsafe-enum-comparison
   */
  '@typescript-eslint/no-unsafe-enum-comparison'?: unknown;
  /**
   * Disallow member access on a value with type `any`
   * https://typescript-eslint.io/rules/no-unsafe-member-access
   */
  '@typescript-eslint/no-unsafe-member-access'?: unknown;
  /**
   * Disallow returning a value with type `any` from a function
   * https://typescript-eslint.io/rules/no-unsafe-return
   */
  '@typescript-eslint/no-unsafe-return'?: unknown;
  /**
   * Require unary negation to take a number
   * https://typescript-eslint.io/rules/no-unsafe-unary-minus
   */
  '@typescript-eslint/no-unsafe-unary-minus'?: unknown;
  /**
   * Disallow unused expressions
   * https://typescript-eslint.io/rules/no-unused-expressions
   */
  '@typescript-eslint/no-unused-expressions'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          allowShortCircuit?: boolean;
          /**
           * @default false
           */
          allowTernary?: boolean;
          /**
           * @default false
           */
          allowTaggedTemplates?: boolean;
          /**
           * @default false
           */
          enforceForJSX?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow unused variables
   * https://typescript-eslint.io/rules/no-unused-vars
   */
  '@typescript-eslint/no-unused-vars'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow the use of variables before they are defined
   * https://typescript-eslint.io/rules/no-use-before-define
   */
  '@typescript-eslint/no-use-before-define'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow unnecessary constructors
   * https://typescript-eslint.io/rules/no-useless-constructor
   */
  '@typescript-eslint/no-useless-constructor'?: unknown;
  /**
   * Disallow empty exports that don't change anything in a module file
   * https://typescript-eslint.io/rules/no-useless-empty-export
   */
  '@typescript-eslint/no-useless-empty-export'?: unknown;
  /**
   * Disallow unnecessary template expressions
   * https://typescript-eslint.io/rules/no-useless-template-literals
   */
  '@typescript-eslint/no-useless-template-literals'?: unknown;
  /**
   * Disallow `require` statements except in import statements
   * https://typescript-eslint.io/rules/no-var-requires
   */
  '@typescript-eslint/no-var-requires'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Patterns of import paths to allow requiring from.
           */
          allow?: string[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce non-null assertions over explicit type casts
   * https://typescript-eslint.io/rules/non-nullable-type-assertion-style
   */
  '@typescript-eslint/non-nullable-type-assertion-style'?: unknown;
  /**
   * Enforce consistent spacing inside braces
   * https://typescript-eslint.io/rules/object-curly-spacing
   */
  '@typescript-eslint/object-curly-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow throwing non-`Error` values as exceptions
   * https://typescript-eslint.io/rules/only-throw-error
   */
  '@typescript-eslint/only-throw-error'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowThrowingAny?: boolean;
          allowThrowingUnknown?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require or disallow padding lines between statements
   * https://typescript-eslint.io/rules/padding-line-between-statements
   */
  '@typescript-eslint/padding-line-between-statements'?: unknown;
  /**
   * Require or disallow parameter properties in class constructors
   * https://typescript-eslint.io/rules/parameter-properties
   */
  '@typescript-eslint/parameter-properties'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allow?: unknown[];
          prefer?: 'class-property' | 'parameter-property';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce the use of `as const` over literal type
   * https://typescript-eslint.io/rules/prefer-as-const
   */
  '@typescript-eslint/prefer-as-const'?: unknown;
  /**
   * Require destructuring from arrays and/or objects
   * https://typescript-eslint.io/rules/prefer-destructuring
   */
  '@typescript-eslint/prefer-destructuring'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require each enum member value to be explicitly initialized
   * https://typescript-eslint.io/rules/prefer-enum-initializers
   */
  '@typescript-eslint/prefer-enum-initializers'?: unknown;
  /**
   * Enforce the use of Array.prototype.find() over Array.prototype.filter() followed by [0] when looking for a single result
   * https://typescript-eslint.io/rules/prefer-find
   */
  '@typescript-eslint/prefer-find'?: unknown;
  /**
   * Enforce the use of `for-of` loop over the standard `for` loop where possible
   * https://typescript-eslint.io/rules/prefer-for-of
   */
  '@typescript-eslint/prefer-for-of'?: unknown;
  /**
   * Enforce using function types instead of interfaces with call signatures
   * https://typescript-eslint.io/rules/prefer-function-type
   */
  '@typescript-eslint/prefer-function-type'?: unknown;
  /**
   * Enforce `includes` method over `indexOf` method
   * https://typescript-eslint.io/rules/prefer-includes
   */
  '@typescript-eslint/prefer-includes'?: unknown;
  /**
   * Require all enum members to be literal values
   * https://typescript-eslint.io/rules/prefer-literal-enum-member
   */
  '@typescript-eslint/prefer-literal-enum-member'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowBitwiseExpressions?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require using `namespace` keyword over `module` keyword to declare custom TypeScript modules
   * https://typescript-eslint.io/rules/prefer-namespace-keyword
   */
  '@typescript-eslint/prefer-namespace-keyword'?: unknown;
  /**
   * Enforce using the nullish coalescing operator instead of logical assignments or chaining
   * https://typescript-eslint.io/rules/prefer-nullish-coalescing
   */
  '@typescript-eslint/prefer-nullish-coalescing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowRuleToRunWithoutStrictNullChecksIKnowWhatIAmDoing?: boolean;
          ignoreConditionalTests?: boolean;
          ignoreMixedLogicalExpressions?: boolean;
          ignorePrimitives?:
            | {
                bigint?: boolean;
                boolean?: boolean;
                number?: boolean;
                string?: boolean;
                [k: string]: unknown | undefined;
              }
            | true;
          ignoreTernaryTests?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce using concise optional chain expressions instead of chained logical ands, negated logical ors, or empty objects
   * https://typescript-eslint.io/rules/prefer-optional-chain
   */
  '@typescript-eslint/prefer-optional-chain'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Check operands that are typed as `any` when inspecting "loose boolean" operands.
           */
          checkAny?: boolean;
          /**
           * Check operands that are typed as `unknown` when inspecting "loose boolean" operands.
           */
          checkUnknown?: boolean;
          /**
           * Check operands that are typed as `string` when inspecting "loose boolean" operands.
           */
          checkString?: boolean;
          /**
           * Check operands that are typed as `number` when inspecting "loose boolean" operands.
           */
          checkNumber?: boolean;
          /**
           * Check operands that are typed as `boolean` when inspecting "loose boolean" operands.
           */
          checkBoolean?: boolean;
          /**
           * Check operands that are typed as `bigint` when inspecting "loose boolean" operands.
           */
          checkBigInt?: boolean;
          /**
           * Skip operands that are not typed with `null` and/or `undefined` when inspecting "loose boolean" operands.
           */
          requireNullish?: boolean;
          /**
           * Allow autofixers that will change the return type of the expression. This option is considered unsafe as it may break the build.
           */
          allowPotentiallyUnsafeFixesThatModifyTheReturnTypeIKnowWhatImDoing?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require using Error objects as Promise rejection reasons
   * https://typescript-eslint.io/rules/prefer-promise-reject-errors
   */
  '@typescript-eslint/prefer-promise-reject-errors'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowEmptyReject?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require private members to be marked as `readonly` if they're never modified outside of the constructor
   * https://typescript-eslint.io/rules/prefer-readonly
   */
  '@typescript-eslint/prefer-readonly'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          onlyInlineLambdas?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require function parameters to be typed as `readonly` to prevent accidental mutation of inputs
   * https://typescript-eslint.io/rules/prefer-readonly-parameter-types
   */
  '@typescript-eslint/prefer-readonly-parameter-types'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allow?: (
            | string
            | {
                from: 'file';
                name: string | [string, ...string[]];
                path?: string;
              }
            | {
                from: 'lib';
                name: string | [string, ...string[]];
              }
            | {
                from: 'package';
                name: string | [string, ...string[]];
                package: string;
              }
          )[];
          checkParameterProperties?: boolean;
          ignoreInferredTypes?: boolean;
          treatMethodsAsReadonly?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce using type parameter when calling `Array#reduce` instead of casting
   * https://typescript-eslint.io/rules/prefer-reduce-type-parameter
   */
  '@typescript-eslint/prefer-reduce-type-parameter'?: unknown;
  /**
   * Enforce `RegExp#exec` over `String#match` if no global flag is provided
   * https://typescript-eslint.io/rules/prefer-regexp-exec
   */
  '@typescript-eslint/prefer-regexp-exec'?: unknown;
  /**
   * Enforce that `this` is used when only `this` type is returned
   * https://typescript-eslint.io/rules/prefer-return-this-type
   */
  '@typescript-eslint/prefer-return-this-type'?: unknown;
  /**
   * Enforce using `String#startsWith` and `String#endsWith` over other equivalent methods of checking substrings
   * https://typescript-eslint.io/rules/prefer-string-starts-ends-with
   */
  '@typescript-eslint/prefer-string-starts-ends-with'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to allow equality checks against the first or last element of a string.
           */
          allowSingleElementEquality?: 'always' | 'never';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce using `@ts-expect-error` over `@ts-ignore`
   * https://typescript-eslint.io/rules/prefer-ts-expect-error
   */
  '@typescript-eslint/prefer-ts-expect-error'?: unknown;
  /**
   * Require any function or method that returns a Promise to be marked async
   * https://typescript-eslint.io/rules/promise-function-async
   */
  '@typescript-eslint/promise-function-async'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to consider `any` and `unknown` to be Promises.
           */
          allowAny?: boolean;
          /**
           * Any extra names of classes or interfaces to be considered Promises.
           */
          allowedPromiseNames?: string[];
          checkArrowFunctions?: boolean;
          checkFunctionDeclarations?: boolean;
          checkFunctionExpressions?: boolean;
          checkMethodDeclarations?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * DEPRECATED. Enforce the consistent use of either backticks, double, or single quotes
   * https://typescript-eslint.io/rules/quotes
   */
  '@typescript-eslint/quotes'?:
    | RuleNumber
    | RuleString
    | [RuleNumber | RuleString, 'double' | 'single' | 'backtick']
    | [
        RuleNumber | RuleString,
        'double' | 'single' | 'backtick',
        {
          /**
           * allows strings to use single-quotes or double-quotes so long as the string contains a quote that would have to be escaped otherwise
           */
          avoidEscape?: boolean;
          /**
           * allows strings to use backticks
           */
          allowTemplateLiterals?: boolean;
          /**
           * Deprecated: The object property avoid-escape is deprecated; please use the object property avoidEscape instead.
           */
          'avoid-escape'?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require `Array#sort` and `Array#toSorted` calls to always provide a `compareFunction`
   * https://typescript-eslint.io/rules/require-array-sort-compare
   */
  '@typescript-eslint/require-array-sort-compare'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to ignore arrays in which all elements are strings.
           */
          ignoreStringArrays?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow async functions which do not return promises and have no `await` expression
   * https://typescript-eslint.io/rules/require-await
   */
  '@typescript-eslint/require-await'?: unknown;
  /**
   * Require both operands of addition to be the same type and be `bigint`, `number`, or `string`
   * https://typescript-eslint.io/rules/restrict-plus-operands
   */
  '@typescript-eslint/restrict-plus-operands'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to allow `any` typed values.
           */
          allowAny?: boolean;
          /**
           * Whether to allow `boolean` typed values.
           */
          allowBoolean?: boolean;
          /**
           * Whether to allow potentially `null` or `undefined` typed values.
           */
          allowNullish?: boolean;
          /**
           * Whether to allow `bigint`/`number` typed values and `string` typed values to be added together.
           */
          allowNumberAndString?: boolean;
          /**
           * Whether to allow `regexp` typed values.
           */
          allowRegExp?: boolean;
          /**
           * Whether to skip compound assignments such as `+=`.
           */
          skipCompoundAssignments?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce template literal expressions to be of `string` type
   * https://typescript-eslint.io/rules/restrict-template-expressions
   */
  '@typescript-eslint/restrict-template-expressions'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to allow `any` typed values in template expressions.
           */
          allowAny?: boolean;
          /**
           * Whether to allow `array` typed values in template expressions.
           */
          allowArray?: boolean;
          /**
           * Whether to allow `boolean` typed values in template expressions.
           */
          allowBoolean?: boolean;
          /**
           * Whether to allow `nullish` typed values in template expressions.
           */
          allowNullish?: boolean;
          /**
           * Whether to allow `number` typed values in template expressions.
           */
          allowNumber?: boolean;
          /**
           * Whether to allow `regexp` typed values in template expressions.
           */
          allowRegExp?: boolean;
          /**
           * Whether to allow `never` typed values in template expressions.
           */
          allowNever?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent awaiting of returned promises
   * https://typescript-eslint.io/rules/return-await
   */
  '@typescript-eslint/return-await'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        /**
         * Disallows awaiting any returned promises.
         * @deprecated
         */
        (
          | 'never'
          /**
           * In error-handling contexts, the rule enforces that returned promises must be awaited. In ordinary contexts, the rule does not enforce any particular behavior around whether returned promises are awaited.
           */
          | 'error-handling-correctness-only'
          /**
           * In error-handling contexts, the rule enforces that returned promises must be awaited. In ordinary contexts, the rule enforces that returned promises must not be awaited.
           */
          | 'in-try-catch'
          /**
           * Requires that all returned promises be awaited.
           */
          | 'always'
        )
      ];
  /**
   * Require or disallow semicolons instead of ASI
   * https://typescript-eslint.io/rules/semi
   */
  '@typescript-eslint/semi'?: unknown;
  /**
   * Enforce constituents of a type union/intersection to be sorted alphabetically
   * https://typescript-eslint.io/rules/sort-type-constituents
   */
  '@typescript-eslint/sort-type-constituents'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to check intersection types.
           */
          checkIntersections?: boolean;
          /**
           * Whether to check union types.
           */
          checkUnions?: boolean;
          /**
           * Whether to sort using case sensitive sorting.
           */
          caseSensitive?: boolean;
          /**
           * Ordering of the groups.
           */
          groupOrder?: (
            | 'conditional'
            | 'function'
            | 'import'
            | 'intersection'
            | 'keyword'
            | 'nullish'
            | 'literal'
            | 'named'
            | 'object'
            | 'operator'
            | 'tuple'
            | 'union'
          )[];
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent spacing before blocks
   * https://typescript-eslint.io/rules/space-before-blocks
   */
  '@typescript-eslint/space-before-blocks'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce consistent spacing before function parenthesis
   * https://typescript-eslint.io/rules/space-before-function-paren
   */
  '@typescript-eslint/space-before-function-paren'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require spacing around infix operators
   * https://typescript-eslint.io/rules/space-infix-ops
   */
  '@typescript-eslint/space-infix-ops'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * @default false
           */
          int32Hint?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow certain types in boolean expressions
   * https://typescript-eslint.io/rules/strict-boolean-expressions
   */
  '@typescript-eslint/strict-boolean-expressions'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          allowString?: boolean;
          allowNumber?: boolean;
          allowNullableObject?: boolean;
          allowNullableBoolean?: boolean;
          allowNullableString?: boolean;
          allowNullableNumber?: boolean;
          allowNullableEnum?: boolean;
          allowAny?: boolean;
          allowRuleToRunWithoutStrictNullChecksIKnowWhatIAmDoing?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require switch-case statements to be exhaustive
   * https://typescript-eslint.io/rules/switch-exhaustiveness-check
   */
  '@typescript-eslint/switch-exhaustiveness-check'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * If 'true', allow 'default' cases on switch statements with exhaustive cases.
           */
          allowDefaultCaseForExhaustiveSwitch?: boolean;
          /**
           * If 'true', require a 'default' clause for switches on non-union types.
           */
          requireDefaultForNonUnion?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow certain triple slash directives in favor of ES6-style import declarations
   * https://typescript-eslint.io/rules/triple-slash-reference
   */
  '@typescript-eslint/triple-slash-reference'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          lib?: 'always' | 'never';
          path?: 'always' | 'never';
          types?: 'always' | 'never' | 'prefer-import';
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require consistent spacing around type annotations
   * https://typescript-eslint.io/rules/type-annotation-spacing
   */
  '@typescript-eslint/type-annotation-spacing'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          before?: boolean;
          after?: boolean;
          overrides?: {
            colon?: unknown;
            arrow?: unknown;
            variable?: unknown;
            parameter?: unknown;
            property?: unknown;
            returnType?: unknown;
          };
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Require type annotations in certain places
   * https://typescript-eslint.io/rules/typedef
   */
  '@typescript-eslint/typedef'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          arrayDestructuring?: boolean;
          arrowParameter?: boolean;
          memberVariableDeclaration?: boolean;
          objectDestructuring?: boolean;
          parameter?: boolean;
          propertyDeclaration?: boolean;
          variableDeclaration?: boolean;
          variableDeclarationIgnoreFunction?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce unbound methods are called with their expected scope
   * https://typescript-eslint.io/rules/unbound-method
   */
  '@typescript-eslint/unbound-method'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether to skip checking whether `static` methods are correctly bound.
           */
          ignoreStatic?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Disallow two overloads that could be unified into one with a union or an optional/rest parameter
   * https://typescript-eslint.io/rules/unified-signatures
   */
  '@typescript-eslint/unified-signatures'?:
    | RuleNumber
    | RuleString
    | [
        RuleNumber | RuleString,
        {
          /**
           * Whether two parameters with different names at the same index should be considered different even if their types are the same.
           */
          ignoreDifferentlyNamedParameters?: boolean;
          [k: string]: unknown | undefined;
        }
      ];
  /**
   * Enforce typing arguments in `.catch()` callbacks as `unknown`
   * https://typescript-eslint.io/rules/use-unknown-in-catch-callback-variable
   */
  '@typescript-eslint/use-unknown-in-catch-callback-variable'?: unknown;
  [k: string]: unknown | undefined;
}
/**
 * ESLint supports adding shared settings into configuration file. You can add settings object to ESLint configuration file and it will be supplied to every rule that will be executed. This may be useful if you are adding custom rules and want them to have access to the same information and be easily configurable.
 */
export interface Settings {
  [k: string]: unknown | undefined;
}
export interface OptionsDefinition {
  /**
   * Include parentheses around a sole arrow function parameter.
   *
   * @default "always"
   */
  arrowParens?:
    /**
     * Always include parens. Example: `(x) => x`
     */
    | 'always'
    /**
     * Omit parens when possible. Example: `x => x`
     */
    | 'avoid';
  /**
   * Put > of opening tags on the last line instead of on a new line.
   *
   * @default false
   */
  bracketSameLine?: boolean;
  /**
   * Print spaces between brackets.
   *
   * @default true
   */
  bracketSpacing?: boolean;
  /**
   * Check whether the file's first docblock comment contains '@noprettier' or '@noformat' to determine if it should be formatted.
   *
   * @default false
   */
  checkIgnorePragma?: boolean;
  /**
   * Print (to stderr) where a cursor at the given position would move to after formatting.
   *
   * @default -1
   */
  cursorOffset?: number;
  /**
   * Control how Prettier formats quoted code embedded in the file.
   *
   * @default "auto"
   */
  embeddedLanguageFormatting?:
    /**
     * Format embedded code if Prettier can automatically identify it.
     */
    | 'auto'
    /**
     * Never automatically format embedded code.
     */
    | 'off';
  /**
   * Which end of line characters to apply.
   *
   * @default "lf"
   */
  endOfLine?:
    /**
     * Line Feed only (\n), common on Linux and macOS as well as inside git repos
     */
    | 'lf'
    /**
     * Carriage Return + Line Feed characters (\r\n), common on Windows
     */
    | 'crlf'
    /**
     * Carriage Return character only (\r), used very rarely
     */
    | 'cr'
    /**
     * Maintain existing
     * (mixed values within one file are normalised by looking at what's used after the first line)
     */
    | 'auto';
  /**
   * Where to print operators when binary expressions wrap lines.
   *
   * @default "end"
   */
  experimentalOperatorPosition?:
    /**
     * Print operators at the start of new lines.
     */
    | 'start'
    /**
     * Print operators at the end of previous lines.
     */
    | 'end';
  /**
   * Use curious ternaries, with the question mark after the condition.
   *
   * @default false
   */
  experimentalTernaries?: boolean;
  /**
   * Specify the input filepath. This will be used to do parser inference.
   */
  filepath?: string;
  /**
   * How to handle whitespaces in HTML.
   *
   * @default "css"
   */
  htmlWhitespaceSensitivity?:
    /**
     * Respect the default value of CSS display property.
     */
    | 'css'
    /**
     * Whitespaces are considered sensitive.
     */
    | 'strict'
    /**
     * Whitespaces are considered insensitive.
     */
    | 'ignore';
  /**
   * Insert @format pragma into file's first docblock comment.
   *
   * @default false
   */
  insertPragma?: boolean;
  /**
   * Use single quotes in JSX.
   *
   * @default false
   */
  jsxSingleQuote?: boolean;
  /**
   * How to wrap object literals.
   *
   * @default "preserve"
   */
  objectWrap?:
    /**
     * Keep as multi-line, if there is a newline between the opening brace and first property.
     */
    | 'preserve'
    /**
     * Fit to a single line when possible.
     */
    | 'collapse';
  /**
   * Which parser to use.
   */
  parser?:
    /**
     * Flow
     */
    | 'flow'
    /**
     * JavaScript
     */
    | 'babel'
    /**
     * Flow
     */
    | 'babel-flow'
    /**
     * TypeScript
     */
    | 'babel-ts'
    /**
     * TypeScript
     */
    | 'typescript'
    /**
     * JavaScript
     */
    | 'acorn'
    /**
     * JavaScript
     */
    | 'espree'
    /**
     * JavaScript
     */
    | 'meriyah'
    /**
     * CSS
     */
    | 'css'
    /**
     * Less
     */
    | 'less'
    /**
     * SCSS
     */
    | 'scss'
    /**
     * JSON
     */
    | 'json'
    /**
     * JSON5
     */
    | 'json5'
    /**
     * JSON with Comments
     */
    | 'jsonc'
    /**
     * JSON.stringify
     */
    | 'json-stringify'
    /**
     * GraphQL
     */
    | 'graphql'
    /**
     * Markdown
     */
    | 'markdown'
    /**
     * MDX
     */
    | 'mdx'
    /**
     * Vue
     */
    | 'vue'
    /**
     * YAML
     */
    | 'yaml'
    /**
     * Ember / Handlebars
     */
    | 'glimmer'
    /**
     * HTML
     */
    | 'html'
    /**
     * Angular
     */
    | 'angular'
    /**
     * Lightning Web Components
     */
    | 'lwc'
    /**
     * MJML
     */
    | 'mjml'
    | (string & {});
  /**
   * Add a plugin. Multiple plugins can be passed as separate `--plugin`s.
   *
   * @default []
   */
  plugins?: string[];
  /**
   * The line length where Prettier will try wrap.
   *
   * @default 80
   */
  printWidth?: number;
  /**
   * How to wrap prose.
   *
   * @default "preserve"
   */
  proseWrap?:
    /**
     * Wrap prose if it exceeds the print width.
     */
    | 'always'
    /**
     * Do not wrap prose.
     */
    | 'never'
    /**
     * Wrap prose as-is.
     */
    | 'preserve';
  /**
   * Change when properties in objects are quoted.
   *
   * @default "as-needed"
   */
  quoteProps?:
    /**
     * Only add quotes around object properties where required.
     */
    | 'as-needed'
    /**
     * If at least one property in an object requires quotes, quote all properties.
     */
    | 'consistent'
    /**
     * Respect the input use of quotes in object properties.
     */
    | 'preserve';
  /**
   * Format code ending at a given character offset (exclusive).
   * The range will extend forwards to the end of the selected statement.
   *
   * @default null
   */
  rangeEnd?: number;
  /**
   * Format code starting at a given character offset.
   * The range will extend backwards to the start of the first line containing the selected statement.
   *
   * @default 0
   */
  rangeStart?: number;
  /**
   * Require either '@prettier' or '@format' to be present in the file's first docblock comment in order for it to be formatted.
   *
   * @default false
   */
  requirePragma?: boolean;
  /**
   * Print semicolons.
   *
   * @default true
   */
  semi?: boolean;
  /**
   * Enforce single attribute per line in HTML, Vue and JSX.
   *
   * @default false
   */
  singleAttributePerLine?: boolean;
  /**
   * Use single quotes instead of double quotes.
   *
   * @default false
   */
  singleQuote?: boolean;
  /**
   * Number of spaces per indentation level.
   *
   * @default 2
   */
  tabWidth?: number;
  /**
   * Print trailing commas wherever possible when multi-line.
   *
   * @default "all"
   */
  trailingComma?:
    /**
     * Trailing commas wherever possible (including function arguments).
     */
    | 'all'
    /**
     * Trailing commas where valid in ES5 (objects, arrays, etc.)
     */
    | 'es5'
    /**
     * No trailing commas.
     */
    | 'none';
  /**
   * Indent with tabs instead of spaces.
   *
   * @default false
   */
  useTabs?: boolean;
  /**
   * Indent script and style tags in Vue files.
   *
   * @default false
   */
  vueIndentScriptAndStyle?: boolean;
  [k: string]: unknown | undefined;
}
export interface OverridesDefinition {
  /**
   * Provide a list of patterns to override prettier configuration.
   */
  overrides?: {
    /**
     * Include these files in this override.
     */
    files: string | string[];
    /**
     * Exclude these files from this override.
     */
    excludeFiles?: string | string[];
    /**
     * The options to apply for this override.
     */
    options?: OptionsDefinition;
  }[];
  [k: string]: unknown | undefined;
}
export interface JSONSchemaForTheStylelintConfigurationFiles {
  /**
   * Extend a configuration by path, package name, or inline configuration object. Arrays can mix these forms and later entries take precedence.
   * https://stylelint.io/user-guide/configure/#extends
   */
  extends?: ExtendsEntry | ExtendsEntry[];
  /**
   * Plugins are rules or sets of rules built by the community that support methodologies, toolsets, non-standard CSS features, or very specific use cases
   */
  plugins?: SimpleArrayStringRule;
  /**
   * Specify a custom syntax to use on your code.
   */
  customSyntax?: string;
  /**
   * Provide rule and behavior overrides for files that match particular glob patterns.
   */
  overrides?: {
    /**
     * A glob or array of globs that specify which files the configuration should be applied to
     */
    files: string | string[];
    /**
     * A description of the override's purpose
     */
    name?: string;
    customSyntax?: string;
    referenceFiles?: ReferenceFiles;
    languageOptions?: LanguageOptions;
    rules?: AllRules;
    [k: string]: unknown | undefined;
  }[];
  referenceFiles?: ReferenceFiles;
  languageOptions?: LanguageOptions;
  /**
   * Processors are functions that hook into stylelint's pipeline, modifying code on its way into stylelint and modifying results on their way out
   */
  processors?: (
    | string
    | ((
        | [string]
        | [
            string,
            {
              [k: string]: unknown | undefined;
            }
          ]
      ) &
        unknown[])
  )[];
  /**
   * Ignore stylelint-disable (e.g. /* stylelint-disable block-no-empty * /) comments.
   */
  ignoreDisables?: boolean;
  /**
   * Provide a glob or array of globs to ignore specific files
   */
  ignoreFiles?: SimpleStringOrArrayStringRule;
  /**
   * The default severity level for all rules that do not have a severity specified in their secondary options
   */
  defaultSeverity?: 'warning' | 'error';
  /**
   * Report stylelint-disable comments without a description.
   *
   * @default true
   */
  reportDescriptionlessDisables?: BooleanRule;
  /**
   * Report stylelint-disable comments that don't match rules that are specified in the configuration object.
   *
   * @default true
   */
  reportInvalidScopeDisables?: BooleanRule;
  /**
   * Report stylelint-disable comments that don't actually match any lints that need to be disabled
   *
   * @default true
   */
  reportNeedlessDisables?: BooleanRule;
  /**
   * Report configuration comments that are not scoped to at least one rule.
   * https://stylelint.io/user-guide/configure#reportunscopeddisables
   *
   * @default true
   */
  reportUnscopedDisables?: BooleanRule;
  /**
   * What configuration comments like /* stylelint-disable * / start with. Useful when running several instances of Stylelint with different configurations.
   * https://stylelint.io/user-guide/configure#configurationcomment
   */
  configurationComment?: string;
  /**
   * Do not throw an error when the glob pattern matches no files. Should not be overridden on a per-file basis.
   * https://stylelint.io/user-guide/configure#allowemptyinput
   */
  allowEmptyInput?: boolean;
  /**
   * Store the results of processed files so that Stylelint only operates on the changed ones. Should not be overridden on a per-file basis.
   * https://stylelint.io/user-guide/configure#cache
   */
  cache?: boolean;
  /**
   * Automatically fix, where possible, problems reported by rules. Should not be overridden on a per-file basis.
   * https://stylelint.io/user-guide/configure#fix
   */
  fix?: boolean;
  /**
   * The name of a provided formatter, or a path to a custom formatter.
   * https://stylelint.io/user-guide/configure#formatter
   */
  formatter?: 'compact' | 'json' | 'string' | 'tap' | 'unix' | 'verbose' | (string & {});
  /**
   * The maximum number of warnings accepted. Should not be overridden on a per-file basis.
   * https://stylelint.io/user-guide/configure#maxwarnings
   */
  maxWarnings?: number;
  /**
   * Only register problems for rules with an "error"-level severity (ignore "warning"-level).
   * https://stylelint.io/user-guide/options#quiet
   */
  quiet?: boolean;
  rules?: AllRules;
  [k: string]: unknown | undefined;
}
/**
 * Customize the CSS syntax and specify the directionality.
 * https://stylelint.io/user-guide/configure#languageoptions
 */
export interface LanguageOptions {
  /**
   * Extend or modify the default CSS syntax used by rules that check for unknown or invalid things.
   * https://stylelint.io/user-guide/configure#syntax
   */
  syntax?: {
    /**
     * Custom at-rules, with the syntax of their prelude and descriptors
     */
    atRules?: {
      [k: string]:
        | {
            comment?: string;
            prelude?: string;
            descriptors?: {
              [k: string]: string | undefined;
            };
            [k: string]: unknown | undefined;
          }
        | undefined;
    };
    /**
     * Extra CSS-wide keywords
     */
    cssWideKeywords?: string[];
    /**
     * The syntax of specific properties
     */
    properties?: {
      [k: string]: string | undefined;
    };
    /**
     * Type definitions used in property values
     */
    types?: {
      [k: string]: string | undefined;
    };
    /**
     * Extra units for each unit category
     */
    units?: {
      [k: string]: string[] | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * The direction of the block and inline axes, which must be perpendicular.
   * https://stylelint.io/user-guide/configure#directionality
   */
  directionality?: {
    block: Directionality;
    inline: Directionality;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface AtRule {
  /**
   * Specify a list of allowed at-rules
   * https://stylelint.io/user-guide/rules/at-rule-allowed-list/
   */
  'at-rule-allowed-list'?: StringListRule;
  /**
   * Specify a blacklist of disallowed at-rules
   */
  'at-rule-blacklist'?: ArrayStringRule;
  /**
   * Disallow unknown at-rule descriptors
   * https://stylelint.io/user-guide/rules/at-rule-descriptor-no-unknown/
   *
   * @default true
   */
  'at-rule-descriptor-no-unknown'?: BooleanRule;
  /**
   * Disallow unknown values for descriptors within at-rules
   * https://stylelint.io/user-guide/rules/at-rule-descriptor-value-no-unknown/
   *
   * @default true
   */
  'at-rule-descriptor-value-no-unknown'?: BooleanRule;
  /**
   * Specify a list of disallowed at-rules
   * https://stylelint.io/user-guide/rules/at-rule-disallowed-list/
   */
  'at-rule-disallowed-list'?: StringListRule;
  /**
   * Require or disallow an empty line before at-rules
   */
  'at-rule-empty-line-before'?:
    | null
    | 'always'
    | 'never'
    | []
    | [
        (
          | 'always'
          | 'never'
          | {[k: string]: never}
          | (CoreRule & {
              except?: [
                (
                  | 'all-nested'
                  | 'after-same-name'
                  | 'inside-block'
                  | 'blockless-after-same-name-blockless'
                  | 'blockless-after-blockless'
                  | 'first-nested'
                ),
                ...(
                  | 'all-nested'
                  | 'after-same-name'
                  | 'inside-block'
                  | 'blockless-after-same-name-blockless'
                  | 'blockless-after-blockless'
                  | 'first-nested'
                )[]
              ];
              ignore?: [
                (
                  | 'after-comment'
                  | 'first-nested'
                  | 'inside-block'
                  | 'blockless-after-same-name-blockless'
                  | 'blockless-after-blockless'
                ),
                ...(
                  | 'after-comment'
                  | 'first-nested'
                  | 'inside-block'
                  | 'blockless-after-same-name-blockless'
                  | 'blockless-after-blockless'
                )[]
              ];
              ignoreAtRules?: SimpleStringOrArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | 'always'
          | 'never'
          | {[k: string]: never}
          | (CoreRule & {
              except?: [
                (
                  | 'all-nested'
                  | 'after-same-name'
                  | 'inside-block'
                  | 'blockless-after-same-name-blockless'
                  | 'blockless-after-blockless'
                  | 'first-nested'
                ),
                ...(
                  | 'all-nested'
                  | 'after-same-name'
                  | 'inside-block'
                  | 'blockless-after-same-name-blockless'
                  | 'blockless-after-blockless'
                  | 'first-nested'
                )[]
              ];
              ignore?: [
                (
                  | 'after-comment'
                  | 'first-nested'
                  | 'inside-block'
                  | 'blockless-after-same-name-blockless'
                  | 'blockless-after-blockless'
                ),
                ...(
                  | 'after-comment'
                  | 'first-nested'
                  | 'inside-block'
                  | 'blockless-after-same-name-blockless'
                  | 'blockless-after-blockless'
                )[]
              ];
              ignoreAtRules?: SimpleStringOrArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Specify lowercase or uppercase for at-rules names
   * @deprecated
   */
  'at-rule-name-case'?: LowerUpperRule;
  /**
   * Require a newline after at-rule names
   * @deprecated
   */
  'at-rule-name-newline-after'?: AlwaysMultiLineRule;
  /**
   * Require a single space after at-rule names
   * @deprecated
   */
  'at-rule-name-space-after'?:
    | null
    | 'always'
    | 'always-single-line'
    | []
    | [
        'always' | 'always-single-line' | {[k: string]: never} | CoreRule,
        'always' | 'always-single-line' | {[k: string]: never} | CoreRule
      ];
  /**
   * Disallow deprecated at-rules
   * https://stylelint.io/user-guide/rules/at-rule-no-deprecated/
   *
   * @default true
   */
  'at-rule-no-deprecated'?: BooleanRule;
  /**
   * Disallow unknown at-rules
   */
  'at-rule-no-unknown'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignoreAtRules?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignoreAtRules?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow vendor prefixes for at-rules
   *
   * @default true
   */
  'at-rule-no-vendor-prefix'?: BooleanRule;
  /**
   * Disallow invalid preludes for at-rules
   * https://stylelint.io/user-guide/rules/at-rule-prelude-no-invalid/
   *
   * @default true
   */
  'at-rule-prelude-no-invalid'?: BooleanRule;
  /**
   * Specify a list of required properties (or descriptors) for an at-rule
   * https://stylelint.io/user-guide/rules/at-rule-property-required-list/
   */
  'at-rule-property-required-list'?: ObjectRule;
  /**
   * Require a newline after the semicolon of at-rules
   * @deprecated
   */
  'at-rule-semicolon-newline-after'?:
    null | 'always' | [] | ['always' | {[k: string]: never} | CoreRule, 'always' | {[k: string]: never} | CoreRule];
  /**
   * Require a single space or disallow whitespace before the semicolons of at-rules
   * @deprecated
   */
  'at-rule-semicolon-space-before'?: unknown;
  /**
   * Specify a whitelist of allowed at-rules
   */
  'at-rule-whitelist'?: ArrayStringRule;
  [k: string]: unknown | undefined;
}
export interface CoreRule {
  disableFix?: boolean;
  /**
   * Custom message that will be used in errors and warnings
   */
  message?: string;
  reportDisables?: boolean;
  /**
   * Message status
   */
  severity?: 'warning' | 'error';
  url?: string;
  [k: string]: unknown | undefined;
}
export interface Block {
  /**
   * Require or disallow an empty line before the closing brace of blocks
   * @deprecated
   */
  'block-closing-brace-empty-line-before'?:
    | null
    | 'always-multi-line'
    | 'never'
    | []
    | [
        'always-multi-line' | 'never' | {[k: string]: never} | CoreRule,
        'always-multi-line' | 'never' | {[k: string]: never} | CoreRule
      ];
  /**
   * Require a newline or disallow whitespace after the closing brace of blocks
   * @deprecated
   */
  'block-closing-brace-newline-after'?: NewlineSpaceWithIgnoreRule;
  /**
   * Require a newline or disallow whitespace before the closing brace of blocks
   * @deprecated
   */
  'block-closing-brace-newline-before'?: NewlineRule;
  /**
   * Require a single space or disallow whitespace after the closing brace of blocks
   * @deprecated
   */
  'block-closing-brace-space-after'?: NewlineSpaceRule;
  /**
   * Require a single space or disallow whitespace before the closing brace of blocks
   * @deprecated
   */
  'block-closing-brace-space-before'?: NewlineSpaceRule;
  /**
   * Disallow empty blocks
   *
   * @default true
   */
  'block-no-empty'?: BooleanRule;
  /**
   * Disallow redundant nested style rules within blocks
   * https://stylelint.io/user-guide/rules/block-no-redundant-nested-style-rules/
   *
   * @default true
   */
  'block-no-redundant-nested-style-rules'?: BooleanRule;
  /**
   * Disallow single-line blocks
   *
   * @default true
   */
  'block-no-single-line'?: BooleanRule;
  /**
   * Require a newline after the opening brace of blocks
   * @deprecated
   */
  'block-opening-brace-newline-after'?: NewlineRule;
  /**
   * Require a newline or disallow whitespace before the opening brace of blocks
   * @deprecated
   */
  'block-opening-brace-newline-before'?:
    | null
    | 'always'
    | 'always-single-line'
    | 'never-single-line'
    | 'always-multi-line'
    | 'never-multi-line'
    | []
    | [
        (
          | 'always'
          | 'always-single-line'
          | 'never-single-line'
          | 'always-multi-line'
          | 'never-multi-line'
          | {[k: string]: never}
          | CoreRule
        ),
        (
          | 'always'
          | 'always-single-line'
          | 'never-single-line'
          | 'always-multi-line'
          | 'never-multi-line'
          | {[k: string]: never}
          | CoreRule
        )
      ];
  /**
   * Require a single space or disallow whitespace after the opening brace of blocks
   * @deprecated
   */
  'block-opening-brace-space-after'?: NewlineSpaceRule;
  /**
   * Require a single space or disallow whitespace before the opening brace of blocks
   * @deprecated
   */
  'block-opening-brace-space-before'?: NewlineSpaceWithIgnoreRule;
  [k: string]: unknown | undefined;
}
export interface StylelintrcColor {
  /**
   * Specify alias notation for color-functions
   * https://stylelint.io/user-guide/rules/color-function-alias-notation/
   */
  'color-function-alias-notation'?: null | 'without-alpha' | 'with-alpha' | ['without-alpha' | 'with-alpha', CoreRule];
  /**
   * Specify modern or legacy notation for color-functions
   * https://stylelint.io/user-guide/rules/color-function-notation/
   */
  'color-function-notation'?: null | 'modern' | 'legacy' | ['modern' | 'legacy', CoreRule];
  /**
   * Require or disallow alpha channel for hex colors
   * https://stylelint.io/user-guide/rules/color-hex-alpha/
   */
  'color-hex-alpha'?: null | 'always' | 'never' | ['always' | 'never', CoreRule];
  /**
   * Specify lowercase or uppercase for hex colors
   * @deprecated
   */
  'color-hex-case'?: LowerUpperRule;
  /**
   * Specify short or long notation for hex colors
   */
  'color-hex-length'?:
    | null
    | 'short'
    | 'long'
    | []
    | ['short' | 'long' | {[k: string]: never} | CoreRule, 'short' | 'long' | {[k: string]: never} | CoreRule];
  /**
   * Require (where possible) or disallow named colors
   */
  'color-named'?:
    | null
    | 'always-where-possible'
    | 'never'
    | []
    | [
        (
          | 'always-where-possible'
          | 'never'
          | {[k: string]: never}
          | (CoreRule & {
              ignore?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | 'always-where-possible'
          | 'never'
          | {[k: string]: never}
          | (CoreRule & {
              ignore?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow hex colors
   *
   * @default true
   */
  'color-no-hex'?: BooleanRule;
  /**
   * Disallow invalid hex colors
   *
   * @default true
   */
  'color-no-invalid-hex'?: BooleanRule;
  [k: string]: unknown | undefined;
}
export interface Comment {
  /**
   * Require or disallow an empty line before comments
   */
  'comment-empty-line-before'?:
    | null
    | 'always'
    | 'never'
    | []
    | [
        (
          | 'always'
          | 'never'
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * Reverse the primary option for comments that are nested and the first child of their parent node
               */
              except?: ['first-nested', ...'first-nested'[]];
              /**
               * Don't require an empty line between comments
               */
              ignore?: [
                'between-comments' | 'after-comment' | 'stylelint-command' | 'stylelint-commands',
                ...('between-comments' | 'after-comment' | 'stylelint-command' | 'stylelint-commands')[]
              ];
              [k: string]: unknown | undefined;
            })
        ),
        (
          | 'always'
          | 'never'
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * Reverse the primary option for comments that are nested and the first child of their parent node
               */
              except?: ['first-nested', ...'first-nested'[]];
              /**
               * Don't require an empty line between comments
               */
              ignore?: [
                'between-comments' | 'after-comment' | 'stylelint-command' | 'stylelint-commands',
                ...('between-comments' | 'after-comment' | 'stylelint-command' | 'stylelint-commands')[]
              ];
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow empty comments
   *
   * @default true
   */
  'comment-no-empty'?: BooleanRule;
  /**
   * Specify a pattern for comments
   * https://stylelint.io/user-guide/rules/comment-pattern/
   */
  'comment-pattern'?: StringRule;
  /**
   * Require or disallow whitespace on the inside of comment markers
   */
  'comment-whitespace-inside'?: AlwaysNeverRule;
  /**
   * Specify a blacklist of disallowed words within comments
   */
  'comment-word-blacklist'?: ArrayStringRule;
  /**
   * Specify a list of disallowed words within comments
   * https://stylelint.io/user-guide/rules/comment-word-disallowed-list/
   */
  'comment-word-disallowed-list'?: StringListRule;
  [k: string]: unknown | undefined;
}
export interface CustomMedia {
  /**
   * Specify a pattern for custom media query names
   */
  'custom-media-pattern'?: StringRule;
  /**
   * Disallow unknown custom media queries
   */
  'no-unknown-custom-media'?: true | null | (([true | null] | [true | null, NoUnknownCustomMediaCoreRule]) & unknown[]);
  [k: string]: unknown | undefined;
}
export interface NoUnknownCustomMediaCoreRule {
  disableFix?: boolean;
  /**
   * Custom message that will be used in errors and warnings
   */
  message?: string;
  reportDisables?: boolean;
  /**
   * Message status
   */
  severity?: 'warning' | 'error';
  url?: string;
}
export interface CustomProperty {
  /**
   * Require or disallow an empty line before custom properties
   */
  'custom-property-empty-line-before'?:
    | null
    | 'always'
    | 'never'
    | []
    | [
        (
          | 'always'
          | 'never'
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * Reverse the primary option for custom properties that come after a block, comment, custom property or first child of their parent node
               */
              except?: [
                'after-block' | 'after-comment' | 'after-custom-property' | 'first-nested',
                ...('after-block' | 'after-comment' | 'after-custom-property' | 'first-nested')[]
              ];
              /**
               * Ignore custom properties that are preceded by comments or other custom properties, that are the first child of their parent node, or that are inside single-line blocks
               */
              ignore?: [
                'after-comment' | 'after-custom-property' | 'first-nested' | 'inside-single-line-block',
                ...('after-comment' | 'after-custom-property' | 'first-nested' | 'inside-single-line-block')[]
              ];
              [k: string]: unknown | undefined;
            })
        ),
        (
          | 'always'
          | 'never'
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * Reverse the primary option for custom properties that come after a block, comment, custom property or first child of their parent node
               */
              except?: [
                'after-block' | 'after-comment' | 'after-custom-property' | 'first-nested',
                ...('after-block' | 'after-comment' | 'after-custom-property' | 'first-nested')[]
              ];
              /**
               * Ignore custom properties that are preceded by comments or other custom properties, that are the first child of their parent node, or that are inside single-line blocks
               */
              ignore?: [
                'after-comment' | 'after-custom-property' | 'first-nested' | 'inside-single-line-block',
                ...('after-comment' | 'after-custom-property' | 'first-nested' | 'inside-single-line-block')[]
              ];
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow missing `var` function for custom properties
   * https://stylelint.io/user-guide/rules/custom-property-no-missing-var-function/
   *
   * @default true
   */
  'custom-property-no-missing-var-function'?: BooleanRule;
  /**
   * Disallow custom properties outside of `:root` rules
   *
   * @default true
   */
  'custom-property-no-outside-root'?: BooleanRule;
  /**
   * Specify a pattern for custom properties
   */
  'custom-property-pattern'?: StringRule;
  /**
   * Disallow unknown custom properties
   */
  'no-unknown-custom-properties'?:
    true | null | (([true | null] | [true | null, NoUnknownCustomPropertiesCoreRule]) & unknown[]);
  [k: string]: unknown | undefined;
}
export interface NoUnknownCustomPropertiesCoreRule {
  disableFix?: boolean;
  /**
   * Custom message that will be used in errors and warnings
   */
  message?: string;
  reportDisables?: boolean;
  /**
   * Message status
   */
  severity?: 'warning' | 'error';
  url?: string;
}
export interface Declaration {
  /**
   * Require a single space or disallow whitespace after the bang of declarations
   * @deprecated
   */
  'declaration-bang-space-after'?: AlwaysNeverRule;
  /**
   * Require a single space or disallow whitespace before the bang of declarations
   * @deprecated
   */
  'declaration-bang-space-before'?: AlwaysNeverRule;
  /**
   * Require a newline or disallow whitespace after the colon of declarations
   * @deprecated
   */
  'declaration-colon-newline-after'?: AlwaysMultiLineRule;
  /**
   * Require a single space or disallow whitespace after the colon of declarations
   * @deprecated
   */
  'declaration-colon-space-after'?:
    | null
    | 'always'
    | 'never'
    | 'always-single-line'
    | []
    | [
        'always' | 'never' | 'always-single-line' | {[k: string]: never} | CoreRule,
        'always' | 'never' | 'always-single-line' | {[k: string]: never} | CoreRule
      ];
  /**
   * Require a single space or disallow whitespace before the colon of declarations
   * @deprecated
   */
  'declaration-colon-space-before'?: AlwaysNeverRule;
  /**
   * Require or disallow an empty line before declarations
   */
  'declaration-empty-line-before'?:
    | null
    | 'always'
    | 'never'
    | []
    | [
        (
          | 'always'
          | 'never'
          | {[k: string]: never}
          | (CoreRule & {
              except?: [
                'after-block' | 'after-comment' | 'after-declaration' | 'first-nested',
                ...('after-block' | 'after-comment' | 'after-declaration' | 'first-nested')[]
              ];
              ignore?: [
                'after-comment' | 'after-declaration' | 'first-nested' | 'inside-single-line-block',
                ...('after-comment' | 'after-declaration' | 'first-nested' | 'inside-single-line-block')[]
              ];
              [k: string]: unknown | undefined;
            })
        ),
        (
          | 'always'
          | 'never'
          | {[k: string]: never}
          | (CoreRule & {
              except?: [
                'after-block' | 'after-comment' | 'after-declaration' | 'first-nested',
                ...('after-block' | 'after-comment' | 'after-declaration' | 'first-nested')[]
              ];
              ignore?: [
                'after-comment' | 'after-declaration' | 'first-nested' | 'inside-single-line-block',
                ...('after-comment' | 'after-declaration' | 'first-nested' | 'inside-single-line-block')[]
              ];
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow `!important` within declarations
   *
   * @default true
   */
  'declaration-no-important'?: BooleanRule;
  /**
   * Specify a list of allowed property and custom property pairs within declarations
   * https://stylelint.io/user-guide/rules/declaration-property-custom-property-allowed-list/
   */
  'declaration-property-custom-property-allowed-list'?: ObjectRule;
  /**
   * Limit the number of values for a list of properties within declarations
   * https://stylelint.io/user-guide/rules/declaration-property-max-values/
   */
  'declaration-property-max-values'?: NumberMapRule;
  /**
   * Specify a list of allowed property and unit pairs within declarations
   * https://stylelint.io/user-guide/rules/declaration-property-unit-allowed-list/
   */
  'declaration-property-unit-allowed-list'?: ObjectRule;
  /**
   * Specify a blacklist of disallowed property and unit pairs within declarations
   */
  'declaration-property-unit-blacklist'?: ObjectRule;
  /**
   * Specify a list of disallowed property and unit pairs within declarations
   * https://stylelint.io/user-guide/rules/declaration-property-unit-disallowed-list/
   */
  'declaration-property-unit-disallowed-list'?: ObjectRule;
  /**
   * Specify a whitelist of allowed property and unit pairs within declarations
   */
  'declaration-property-unit-whitelist'?: ObjectRule;
  /**
   * Specify a list of allowed property and value pairs within declarations
   * https://stylelint.io/user-guide/rules/declaration-property-value-allowed-list/
   */
  'declaration-property-value-allowed-list'?: ObjectRule;
  /**
   * Specify a blacklist of disallowed property and value pairs within declarations
   */
  'declaration-property-value-blacklist'?: ObjectRule;
  /**
   * Specify a list of disallowed property and value pairs within declarations
   * https://stylelint.io/user-guide/rules/declaration-property-value-disallowed-list/
   */
  'declaration-property-value-disallowed-list'?: ObjectRule;
  /**
   * Disallow deprecated keywords for properties within declarations
   * https://stylelint.io/user-guide/rules/declaration-property-value-keyword-no-deprecated/
   *
   * @default true
   */
  'declaration-property-value-keyword-no-deprecated'?: BooleanRule;
  /**
   * Disallow unknown values for properties within declarations
   */
  'declaration-property-value-no-unknown'?:
    | true
    | null
    | ((
        | [true | null]
        | [
            true | null,
            CoreRule & {
              ignoreProperties?: {
                [k: string]:
                  | string
                  | string[]
                  | {
                      [k: string]: unknown | undefined;
                    }
                  | (
                      | {
                          [k: string]: unknown | undefined;
                        }
                      | string
                    )[]
                  | undefined;
              };
              propertiesSyntax?: {
                [k: string]: string | string[] | undefined;
              };
              typesSyntax?: {
                [k: string]: string | string[] | undefined;
              };
              [k: string]: unknown | undefined;
            }
          ]
      ) &
        unknown[]);
  /**
   * Specify a whitelist of allowed property and value pairs within declarations
   */
  'declaration-property-value-whitelist'?: ObjectRule;
  [k: string]: unknown | undefined;
}
export interface DeclarationBlock {
  /**
   * Disallow duplicate custom properties within declaration blocks
   * https://stylelint.io/user-guide/rules/declaration-block-no-duplicate-custom-properties/
   *
   * @default true
   */
  'declaration-block-no-duplicate-custom-properties'?: BooleanRule;
  /**
   * Disallow duplicate properties within declaration blocks
   */
  'declaration-block-no-duplicate-properties'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignore?: [
                (
                  | 'consecutive-duplicates'
                  | 'consecutive-duplicates-with-different-values'
                  | 'consecutive-duplicates-with-different-syntaxes'
                  | 'consecutive-duplicates-with-same-prefixless-values'
                ),
                ...(
                  | 'consecutive-duplicates'
                  | 'consecutive-duplicates-with-different-values'
                  | 'consecutive-duplicates-with-different-syntaxes'
                  | 'consecutive-duplicates-with-same-prefixless-values'
                )[]
              ];
              ignoreProperties?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignore?: [
                (
                  | 'consecutive-duplicates'
                  | 'consecutive-duplicates-with-different-values'
                  | 'consecutive-duplicates-with-different-syntaxes'
                  | 'consecutive-duplicates-with-same-prefixless-values'
                ),
                ...(
                  | 'consecutive-duplicates'
                  | 'consecutive-duplicates-with-different-values'
                  | 'consecutive-duplicates-with-different-syntaxes'
                  | 'consecutive-duplicates-with-same-prefixless-values'
                )[]
              ];
              ignoreProperties?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow property values that are ignored due to another property value in the same rule
   *
   * @default true
   */
  'declaration-block-no-ignored-properties'?: BooleanRule;
  /**
   * Disallow longhand properties that can be combined into one shorthand property
   */
  'declaration-block-no-redundant-longhand-properties'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignoreShorthands?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignoreShorthands?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow shorthand properties that override related longhand properties
   *
   * @default true
   */
  'declaration-block-no-shorthand-property-overrides'?: BooleanRule;
  /**
   * Specify the order of properties within declaration blocks
   */
  'declaration-block-properties-order'?:
    | null
    | 'alphabetical'
    | []
    | [
        (
          | 'alphabetical'
          | []
          | {[k: string]: never}
          | (string & {})
          | SimpleArrayStringRule
          | (CoreRule &
              (
                | {
                    order?: never;
                  }
                | {
                    properties: SimpleArrayStringRule;
                  }
              ) &
              (
                | {
                    properties?: never;
                  }
                | {
                    order: 'strict' | 'flexible';
                  }
              ) & {
                /**
                 * These options only apply if you've defined your own array of properties
                 */
                unspecified?: 'top' | 'bottom' | 'bottomAlphabetical' | 'ignore';
                order?: 'strict' | 'flexible';
                properties?: SimpleArrayStringRule;
                [k: string]: unknown | undefined;
              })
        ),
        ...(
          | 'alphabetical'
          | []
          | {[k: string]: never}
          | (string & {})
          | SimpleArrayStringRule
          | (CoreRule &
              (
                | {
                    order?: never;
                  }
                | {
                    properties: SimpleArrayStringRule;
                  }
              ) &
              (
                | {
                    properties?: never;
                  }
                | {
                    order: 'strict' | 'flexible';
                  }
              ) & {
                /**
                 * These options only apply if you've defined your own array of properties
                 */
                unspecified?: 'top' | 'bottom' | 'bottomAlphabetical' | 'ignore';
                order?: 'strict' | 'flexible';
                properties?: SimpleArrayStringRule;
                [k: string]: unknown | undefined;
              })
        )[]
      ];
  /**
   * Require a newline or disallow whitespace after the semicolons of declaration blocks
   * @deprecated
   */
  'declaration-block-semicolon-newline-after'?: NewlineRule;
  /**
   * Require a newline or disallow whitespace before the semicolons of declaration blocks
   * @deprecated
   */
  'declaration-block-semicolon-newline-before'?: NewlineRule;
  /**
   * Require a single space or disallow whitespace after the semicolons of declaration blocks
   * @deprecated
   */
  'declaration-block-semicolon-space-after'?: SpaceRule;
  /**
   * Require a single space or disallow whitespace before the semicolons of declaration blocks
   * @deprecated
   */
  'declaration-block-semicolon-space-before'?: SpaceRule;
  /**
   * Limit the number of declaration within a single line declaration block
   */
  'declaration-block-single-line-max-declarations'?: IntegerRule;
  /**
   * Require or disallow a trailing semicolon within declaration blocks
   * @deprecated
   */
  'declaration-block-trailing-semicolon'?: AlwaysNeverRule;
  [k: string]: unknown | undefined;
}
export interface Font {
  /**
   * Specify whether or not quotation marks should be used around font family names
   */
  'font-family-name-quotes'?:
    | null
    | 'always-where-required'
    | 'always-where-recommended'
    | 'always-unless-keyword'
    | []
    | [
        (
          | 'always-where-required'
          | 'always-where-recommended'
          | 'always-unless-keyword'
          | {[k: string]: never}
          | CoreRule
        ),
        'always-where-required' | 'always-where-recommended' | 'always-unless-keyword' | {[k: string]: never} | CoreRule
      ];
  /**
   * Disallow duplicate names within font families
   * https://stylelint.io/user-guide/rules/font-family-no-duplicate-names/
   *
   * @default true
   */
  'font-family-no-duplicate-names'?: BooleanRule;
  /**
   * Disallow a missing generic family keyword within font families
   * https://stylelint.io/user-guide/rules/font-family-no-missing-generic-family-keyword/
   *
   * @default true
   */
  'font-family-no-missing-generic-family-keyword'?: BooleanRule;
  /**
   * Require numeric or named (where possible) `font-weight` values. Also, when named values are expected, require only valid names
   */
  'font-weight-notation'?:
    | null
    | 'numeric'
    | 'named-where-possible'
    | []
    | [
        (
          | 'numeric'
          | 'named-where-possible'
          | {[k: string]: never}
          | (CoreRule & {
              ignore?: ['relative', ...'relative'[]];
              [k: string]: unknown | undefined;
            })
        ),
        (
          | 'numeric'
          | 'named-where-possible'
          | {[k: string]: never}
          | (CoreRule & {
              ignore?: ['relative', ...'relative'[]];
              [k: string]: unknown | undefined;
            })
        )
      ];
  [k: string]: unknown | undefined;
}
export interface Function {
  /**
   * Specify a list of allowed functions
   * https://stylelint.io/user-guide/rules/function-allowed-list/
   */
  'function-allowed-list'?: StringListRule;
  /**
   * Specify a blacklist of disallowed functions
   */
  'function-blacklist'?: ArrayStringRule;
  /**
   * Disallow an unspaced operator within `calc` functions
   *
   * @default true
   */
  'function-calc-no-unspaced-operator'?: BooleanRule;
  /**
   * Require a newline or disallow whitespace after the commas of functions
   * @deprecated
   */
  'function-comma-newline-after'?: NewlineRule;
  /**
   * Require a newline or disallow whitespace before the commas of functions
   * @deprecated
   */
  'function-comma-newline-before'?: NewlineRule;
  /**
   * Require a single space or disallow whitespace after the commas of functions
   * @deprecated
   */
  'function-comma-space-after'?: SpaceRule;
  /**
   * Require a single space or disallow whitespace before the commas of functions
   * @deprecated
   */
  'function-comma-space-before'?: SpaceRule;
  /**
   * Specify a list of disallowed functions
   * https://stylelint.io/user-guide/rules/function-disallowed-list/
   */
  'function-disallowed-list'?: StringListRule;
  /**
   * Disallow direction values in `linear-gradient()` calls that are not valid according to the standard syntax
   *
   * @default true
   */
  'function-linear-gradient-no-nonstandard-direction'?: BooleanRule;
  /**
   * Limit the number of adjacent empty lines within functions
   * @deprecated
   */
  'function-max-empty-lines'?: IntegerRule;
  /**
   * Specify lowercase or uppercase for function names
   */
  'function-name-case'?:
    | null
    | 'lower'
    | 'upper'
    | []
    | [
        (
          | 'lower'
          | 'upper'
          | {[k: string]: never}
          | (CoreRule & {
              ignoreFunctions?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | 'lower'
          | 'upper'
          | {[k: string]: never}
          | (CoreRule & {
              ignoreFunctions?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow unknown functions
   * https://stylelint.io/user-guide/rules/function-no-unknown/
   *
   * @default true
   */
  'function-no-unknown'?: BooleanRule;
  /**
   * Require a newline or disallow whitespace on the inside of the parentheses of functions
   * @deprecated
   */
  'function-parentheses-newline-inside'?: NewlineRule;
  /**
   * Require a single space or disallow whitespace on the inside of the parentheses of functions
   * @deprecated
   */
  'function-parentheses-space-inside'?: SpaceRule;
  /**
   * Require or disallow data URIs for urls
   */
  'function-url-data-uris'?: AlwaysNeverRule;
  /**
   * Disallow scheme-relative urls
   *
   * @default true
   */
  'function-url-no-scheme-relative'?: BooleanRule;
  /**
   * Require or disallow quotes for urls
   */
  'function-url-quotes'?: AlwaysNeverRule;
  /**
   * Specify a list of allowed URL schemes
   * https://stylelint.io/user-guide/rules/function-url-scheme-allowed-list/
   */
  'function-url-scheme-allowed-list'?: StringListRule;
  /**
   * Specify a list of disallowed URL schemes
   * https://stylelint.io/user-guide/rules/function-url-scheme-disallowed-list/
   */
  'function-url-scheme-disallowed-list'?: StringListRule;
  /**
   * Specify a whitelist of allowed url schemes
   */
  'function-url-scheme-whitelist'?: ArrayStringRule;
  /**
   * Specify a whitelist of allowed functions
   */
  'function-whitelist'?: ArrayStringRule;
  /**
   * Require or disallow whitespace after functions
   * @deprecated
   */
  'function-whitespace-after'?: AlwaysNeverRule;
  [k: string]: unknown | undefined;
}
export interface GeneralSheet {
  /**
   * Specify indentation
   * @deprecated
   */
  indentation?:
    | null
    | number
    | 'tab'
    | []
    | [number, ...number[]]
    | [
        (
          | number
          | 'tab'
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * If `true`, the closing brace of a block (rule or at-rule) will be expected at the same indentation level as the block's inner nodes
               */
              indentInsideParens?: 'twice' | 'once-at-root-twice-in-block';
              /**
               * Do not indent for these things
               */
              except?: ['block' | 'param' | 'value', ...('block' | 'param' | 'value')[]];
              /**
               * Ignore the indentation inside parentheses
               */
              ignore?: ['inside-parens' | 'param' | 'value', ...('inside-parens' | 'param' | 'value')[]];
              [k: string]: unknown | undefined;
            })
        ),
        (
          | number
          | 'tab'
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * If `true`, the closing brace of a block (rule or at-rule) will be expected at the same indentation level as the block's inner nodes
               */
              indentInsideParens?: 'twice' | 'once-at-root-twice-in-block';
              /**
               * Do not indent for these things
               */
              except?: ['block' | 'param' | 'value', ...('block' | 'param' | 'value')[]];
              /**
               * Ignore the indentation inside parentheses
               */
              ignore?: ['inside-parens' | 'param' | 'value', ...('inside-parens' | 'param' | 'value')[]];
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Specify unix or windows linebreaks
   * @deprecated
   */
  linebreaks?: unknown;
  /**
   * Limit the number of adjacent empty lines
   * @deprecated
   */
  'max-empty-lines'?: IntegerRule;
  /**
   * Limit the length of a line
   * @deprecated
   */
  'max-line-length'?:
    | null
    | number
    | [
        (
          | number
          | (CoreRule & {
              ignore?: 'non-comments' | 'comments' | ['non-comments' | 'comments', ...('non-comments' | 'comments')[]];
              [k: string]: unknown | undefined;
            })
        ),
        (
          | number
          | (CoreRule & {
              ignore?: 'non-comments' | 'comments' | ['non-comments' | 'comments', ...('non-comments' | 'comments')[]];
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Limit the allowed nesting depth
   */
  'max-nesting-depth'?:
    | null
    | number
    | [
        (
          | number
          | (CoreRule & {
              ignore?: [
                'at-rules-without-declaration-blocks' | 'blockless-at-rules' | 'pseudo-classes',
                ...('at-rules-without-declaration-blocks' | 'blockless-at-rules' | 'pseudo-classes')[]
              ];
              ignoreAtRules?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | number
          | (CoreRule & {
              ignore?: [
                'at-rules-without-declaration-blocks' | 'blockless-at-rules' | 'pseudo-classes',
                ...('at-rules-without-declaration-blocks' | 'blockless-at-rules' | 'pseudo-classes')[]
              ];
              ignoreAtRules?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow browser hacks that are irrelevant to the browsers you are targeting
   */
  'no-browser-hacks'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              browsers?: SimpleStringOrArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              browsers?: SimpleStringOrArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow selectors of lower specificity from coming after overriding selectors of higher specificity
   *
   * @default true
   */
  'no-descending-specificity'?: BooleanRule;
  /**
   * Disallow duplicate selectors within a stylesheet
   *
   * @default true
   */
  'no-duplicate-selectors'?: BooleanRule;
  /**
   * Disallow empty first lines
   * @deprecated
   */
  'no-empty-first-line'?: unknown;
  /**
   * Disallow empty sources
   *
   * @default true
   */
  'no-empty-source'?: BooleanRule;
  /**
   * Disallow end-of-line whitespace
   * @deprecated
   */
  'no-eol-whitespace'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignore?: ['empty-lines', ...'empty-lines'[]];
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignore?: ['empty-lines', ...'empty-lines'[]];
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow extra semicolons
   * @deprecated
   * @default true
   */
  'no-extra-semicolons'?: BooleanRule;
  /**
   * Disallow colors that are suspiciously close to being identical
   */
  'no-indistinguishable-colors'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * @default 3
               */
              threshold?: number;
              ignore?: SimpleArrayStringRule;
              /**
               * An array of color pairs to ignore. Each pair is an array with two items
               */
              whitelist?: [SimpleArrayStringRule, ...SimpleArrayStringRule[]];
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * @default 3
               */
              threshold?: number;
              ignore?: SimpleArrayStringRule;
              /**
               * An array of color pairs to ignore. Each pair is an array with two items
               */
              whitelist?: [SimpleArrayStringRule, ...SimpleArrayStringRule[]];
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow double-slash comments `(//...)` which are not supported by CSS and could lead to unexpected results
   *
   * @default true
   */
  'no-invalid-double-slash-comments'?: BooleanRule;
  /**
   * Disallow missing end-of-source newlines
   * @deprecated
   * @default true
   */
  'no-missing-end-of-source-newline'?: BooleanRule;
  /**
   * Disallow animation names that do not correspond to a `@keyframes` declaration
   *
   * @default true
   */
  'no-unknown-animations'?: BooleanRule;
  /**
   * Require or disallow Unicode BOM
   * @deprecated
   */
  'unicode-bom'?: AlwaysNeverRule;
  /**
   * Disallow features that are unsupported by the browsers that you are targeting
   */
  'no-unsupported-browser-features'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              browsers?: string;
              ignore?: SimpleStringOrArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              browsers?: string;
              ignore?: SimpleStringOrArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Specify percentage or number notation for alpha-values
   * https://stylelint.io/user-guide/rules/alpha-value-notation/
   */
  'alpha-value-notation'?: null | 'number' | 'percentage' | ['number' | 'percentage', CoreRule];
  /**
   * Disallow unknown annotations
   * https://stylelint.io/user-guide/rules/annotation-no-unknown/
   *
   * @default true
   */
  'annotation-no-unknown'?: BooleanRule;
  /**
   * Disallow invalid `@charset` rules
   * https://stylelint.io/user-guide/rules/at-charset-rule-no-invalid/
   *
   * @default true
   */
  'at-charset-rule-no-invalid'?: BooleanRule;
  /**
   * Specify a pattern for container names
   * https://stylelint.io/user-guide/rules/container-name-pattern/
   */
  'container-name-pattern'?: StringRule;
  /**
   * Specify short or full notation for the `display` property
   * https://stylelint.io/user-guide/rules/display-notation/
   */
  'display-notation'?: null | 'full' | 'short' | ['full' | 'short', CoreRule];
  /**
   * Specify number or angle notation for degree hues
   * https://stylelint.io/user-guide/rules/hue-degree-notation/
   */
  'hue-degree-notation'?: null | 'angle' | 'number' | ['angle' | 'number', CoreRule];
  /**
   * Specify string or URL notation for `@import` rules
   * https://stylelint.io/user-guide/rules/import-notation/
   */
  'import-notation'?: null | 'string' | 'url' | ['string' | 'url', CoreRule];
  /**
   * Disallow duplicate selectors within keyframe blocks
   * https://stylelint.io/user-guide/rules/keyframe-block-no-duplicate-selectors/
   *
   * @default true
   */
  'keyframe-block-no-duplicate-selectors'?: BooleanRule;
  /**
   * Specify keyword or percentage notation for keyframe selectors
   * https://stylelint.io/user-guide/rules/keyframe-selector-notation/
   */
  'keyframe-selector-notation'?:
    | null
    | 'keyword'
    | 'percentage'
    | 'percentage-unless-within-keyword-only-block'
    | ['keyword' | 'percentage' | 'percentage-unless-within-keyword-only-block', CoreRule];
  /**
   * Specify a pattern for keyframe names
   * https://stylelint.io/user-guide/rules/keyframes-name-pattern/
   */
  'keyframes-name-pattern'?: StringRule;
  /**
   * Specify a pattern for layer names
   * https://stylelint.io/user-guide/rules/layer-name-pattern/
   */
  'layer-name-pattern'?: StringRule;
  /**
   * Disallow deprecated media types
   * https://stylelint.io/user-guide/rules/media-type-no-deprecated/
   *
   * @default true
   */
  'media-type-no-deprecated'?: BooleanRule;
  /**
   * Disallow invalid named grid areas
   * https://stylelint.io/user-guide/rules/named-grid-areas-no-invalid/
   *
   * @default true
   */
  'named-grid-areas-no-invalid'?: BooleanRule;
  /**
   * Disallow missing scoping root for nesting selectors
   * https://stylelint.io/user-guide/rules/nesting-selector-no-missing-scoping-root/
   *
   * @default true
   */
  'nesting-selector-no-missing-scoping-root'?: BooleanRule;
  /**
   * Disallow duplicate `@import` rules
   * https://stylelint.io/user-guide/rules/no-duplicate-at-import-rules/
   *
   * @default true
   */
  'no-duplicate-at-import-rules'?: BooleanRule;
  /**
   * Disallow invalid position `@import` rules
   * https://stylelint.io/user-guide/rules/no-invalid-position-at-import-rule/
   *
   * @default true
   */
  'no-invalid-position-at-import-rule'?: BooleanRule;
  /**
   * Disallow invalid position declarations
   * https://stylelint.io/user-guide/rules/no-invalid-position-declaration/
   *
   * @default true
   */
  'no-invalid-position-declaration'?: BooleanRule;
  /**
   * Disallow irregular whitespace
   * https://stylelint.io/user-guide/rules/no-irregular-whitespace/
   *
   * @default true
   */
  'no-irregular-whitespace'?: BooleanRule;
  /**
   * Specify explicit or implicit nesting notation for relative selectors
   * https://stylelint.io/user-guide/rules/relative-selector-nesting-notation/
   */
  'relative-selector-nesting-notation'?: null | 'explicit' | 'implicit' | ['explicit' | 'implicit', CoreRule];
  /**
   * Disallow invalid syntax strings
   * https://stylelint.io/user-guide/rules/syntax-string-no-invalid/
   *
   * @default true
   */
  'syntax-string-no-invalid'?: BooleanRule;
  /**
   * Specify flow-relative or physical layout mappings for value keywords
   * https://stylelint.io/user-guide/rules/value-keyword-layout-mappings/
   */
  'value-keyword-layout-mappings'?: null | 'flow-relative' | 'physical' | ['flow-relative' | 'physical', CoreRule];
  /**
   * Disallow invalid values
   * https://stylelint.io/user-guide/rules/value-no-invalid/
   *
   * @default true
   */
  'value-no-invalid'?: BooleanRule;
  /**
   * Specify a list of value types that require custom properties
   * https://stylelint.io/user-guide/rules/value-type-custom-property-required-list/
   */
  'value-type-custom-property-required-list'?: StringListRule;
  [k: string]: unknown | undefined;
}
export interface KeyframeDeclaration {
  /**
   * Disallow !important within keyframe declarations
   *
   * @default true
   */
  'keyframe-declaration-no-important'?: BooleanRule;
  [k: string]: unknown | undefined;
}
export interface Length {
  /**
   * Disallow units for zero lengths
   *
   * @default true
   */
  'length-zero-no-unit'?: BooleanRule;
  [k: string]: unknown | undefined;
}
export interface Lightness {
  /**
   * Specify number or percentage notation for lightness
   */
  'lightness-notation'?:
    | 'percentage'
    | 'number'
    | null
    | ((['percentage' | 'number' | null] | ['percentage' | 'number' | null, LightnessNotationCoreRule]) & unknown[]);
  [k: string]: unknown | undefined;
}
export interface LightnessNotationCoreRule {
  disableFix?: boolean;
  /**
   * Custom message that will be used in errors and warnings
   */
  message?: string;
  reportDisables?: boolean;
  /**
   * Message status
   */
  severity?: 'warning' | 'error';
  url?: string;
}
export interface MediaFeature {
  /**
   * Require a single space or disallow whitespace after the colon in media features
   * @deprecated
   */
  'media-feature-colon-space-after'?: AlwaysNeverRule;
  /**
   * Require a single space or disallow whitespace before the colon in media features
   * @deprecated
   */
  'media-feature-colon-space-before'?: AlwaysNeverRule;
  /**
   * Specify lowercase or uppercase for media feature names
   * @deprecated
   */
  'media-feature-name-case'?: LowerUpperRule;
  /**
   * Disallow unknown media feature names
   */
  'media-feature-name-no-unknown'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignoreMediaFeatureNames?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignoreMediaFeatureNames?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow unknown values for media features
   */
  'media-feature-name-value-no-unknown'?: true | null | (([true | null] | [true | null, CoreRule]) & unknown[]);
  /**
   * Disallow vendor prefixes for media feature names
   *
   * @default true
   */
  'media-feature-name-no-vendor-prefix'?: BooleanRule;
  /**
   * Specify a list of allowed name and unit pairs within media features
   */
  'media-feature-name-unit-allowed-list'?:
    | {
        [k: string]: string | string[] | undefined;
      }
    | null
    | ((
        | [
            {
              [k: string]: string | string[] | undefined;
            } | null
          ]
        | [
            {
              [k: string]: string | string[] | undefined;
            } | null,
            MediaFeatureNameUnitAllowedListCoreRule
          ]
      ) &
        unknown[]);
  /**
   * Disallow missing punctuation for non-boolean media features
   *
   * @default true
   */
  'media-feature-no-missing-punctuation'?: BooleanRule;
  /**
   * Require a single space or disallow whitespace on the inside of the parentheses within media features
   * @deprecated
   */
  'media-feature-parentheses-space-inside'?: AlwaysNeverRule;
  /**
   * Specify context or prefix notation for media feature ranges
   */
  'media-feature-range-notation'?:
    | 'prefix'
    | 'context'
    | null
    | ((['prefix' | 'context' | null] | ['prefix' | 'context' | null, CoreRule]) & unknown[]);
  /**
   * Require a single space or disallow whitespace after the range operator in media features
   * @deprecated
   */
  'media-feature-range-operator-space-after'?: AlwaysNeverRule;
  /**
   * Require a single space or disallow whitespace before the range operator in media features
   * @deprecated
   */
  'media-feature-range-operator-space-before'?: AlwaysNeverRule;
  /**
   * Specify a list of allowed media feature names
   * https://stylelint.io/user-guide/rules/media-feature-name-allowed-list/
   */
  'media-feature-name-allowed-list'?: StringListRule;
  /**
   * Specify a list of disallowed media feature names
   * https://stylelint.io/user-guide/rules/media-feature-name-disallowed-list/
   */
  'media-feature-name-disallowed-list'?: StringListRule;
  /**
   * Specify a list of allowed media feature name and value pairs
   * https://stylelint.io/user-guide/rules/media-feature-name-value-allowed-list/
   */
  'media-feature-name-value-allowed-list'?: ObjectRule;
  [k: string]: unknown | undefined;
}
export interface MediaFeatureNameUnitAllowedListCoreRule {
  disableFix?: boolean;
  /**
   * Custom message that will be used in errors and warnings
   */
  message?: string;
  reportDisables?: boolean;
  /**
   * Message status
   */
  severity?: 'warning' | 'error';
  url?: string;
}
export interface MediaQuery {
  /**
   * Disallow invalid media queries
   */
  'media-query-no-invalid'?: true | null | (([true | null] | [true | null, CoreRule]) & unknown[]);
  [k: string]: unknown | undefined;
}
export interface MediaQueryList {
  /**
   * Require a newline or disallow whitespace after the commas of media query lists
   * @deprecated
   */
  'media-query-list-comma-newline-after'?: NewlineRule;
  /**
   * Require a newline or disallow whitespace before the commas of media query lists
   * @deprecated
   */
  'media-query-list-comma-newline-before'?: NewlineRule;
  /**
   * Require a single space or disallow whitespace after the commas of media query lists
   * @deprecated
   */
  'media-query-list-comma-space-after'?: SpaceRule;
  /**
   * Require a single space or disallow whitespace before the commas of media query lists
   * @deprecated
   */
  'media-query-list-comma-space-before'?: SpaceRule;
  [k: string]: unknown | undefined;
}
export interface Number {
  /**
   * Require or disallow a leading zero for fractional numbers less than 1
   * @deprecated
   */
  'number-leading-zero'?: AlwaysNeverRule;
  /**
   * Limit the number of decimal places allowed in numbers
   */
  'number-max-precision'?: IntegerRule;
  /**
   * Disallow trailing zeros in numbers
   * @deprecated
   * @default true
   */
  'number-no-trailing-zeros'?: BooleanRule;
  [k: string]: unknown | undefined;
}
export interface Property {
  /**
   * Specify a list of allowed properties
   * https://stylelint.io/user-guide/rules/property-allowed-list/
   */
  'property-allowed-list'?: StringListRule;
  /**
   * Specify a blacklist of disallowed properties
   */
  'property-blacklist'?: ArrayStringRule;
  /**
   * Specify lowercase or uppercase for properties
   * @deprecated
   */
  'property-case'?: LowerUpperRule;
  /**
   * Specify a list of disallowed properties
   * https://stylelint.io/user-guide/rules/property-disallowed-list/
   */
  'property-disallowed-list'?: StringListRule;
  /**
   * Specify flow-relative or physical layout mappings for properties
   * https://stylelint.io/user-guide/rules/property-layout-mappings/
   */
  'property-layout-mappings'?: null | 'flow-relative' | 'physical' | ['flow-relative' | 'physical', CoreRule];
  /**
   * Disallow deprecated properties
   * https://stylelint.io/user-guide/rules/property-no-deprecated/
   *
   * @default true
   */
  'property-no-deprecated'?: BooleanRule;
  /**
   * Disallow unknown properties
   */
  'property-no-unknown'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignoreProperties?: SimpleArrayStringRule;
              /**
               * If `true`, this rule will check vendor-prefixed properties
               */
              checkPrefixed?: boolean;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignoreProperties?: SimpleArrayStringRule;
              /**
               * If `true`, this rule will check vendor-prefixed properties
               */
              checkPrefixed?: boolean;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow vendor prefixes for properties
   *
   * @default true
   */
  'property-no-vendor-prefix'?: BooleanRule;
  /**
   * Specify a whitelist of allowed properties
   */
  'property-whitelist'?: ArrayStringRule;
  [k: string]: unknown | undefined;
}
export interface RootRule {
  /**
   * Disallow standard properties inside `:root` rules
   *
   * @default true
   */
  'root-no-standard-properties'?: BooleanRule;
  [k: string]: unknown | undefined;
}
export interface StylelintrcRule {
  /**
   * Require or disallow an empty line before rules
   * https://stylelint.io/user-guide/rules/rule-empty-line-before/
   */
  'rule-empty-line-before'?:
    | null
    | 'always'
    | 'never'
    | 'always-multi-line'
    | 'never-multi-line'
    | ['always' | 'never' | 'always-multi-line' | 'never-multi-line', CoreRule];
  /**
   * Require or disallow an empty line before nested rules
   */
  'rule-nested-empty-line-before'?:
    | null
    | 'always'
    | 'never'
    | 'always-multi-line'
    | 'never-multi-line'
    | []
    | [
        (
          | 'always'
          | 'never'
          | 'always-multi-line'
          | 'never-multi-line'
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * Reverse the primary option if the rule is the first in a block
               */
              except?: ['first-nested', ...'first-nested'[]];
              /**
               * Ignore rules that come after a comment
               */
              ignore?: ['after-comment', ...'after-comment'[]];
              [k: string]: unknown | undefined;
            })
        ),
        (
          | 'always'
          | 'never'
          | 'always-multi-line'
          | 'never-multi-line'
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * Reverse the primary option if the rule is the first in a block
               */
              except?: ['first-nested', ...'first-nested'[]];
              /**
               * Ignore rules that come after a comment
               */
              ignore?: ['after-comment', ...'after-comment'[]];
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Require rules to be nested in specific at-rules
   * https://stylelint.io/user-guide/rules/rule-nesting-at-rule-required-list/
   */
  'rule-nesting-at-rule-required-list'?: StringListRule;
  /**
   * Require or disallow an empty line before non-nested rules
   */
  'rule-non-nested-empty-line-before'?:
    | null
    | 'always'
    | 'never'
    | 'always-multi-line'
    | 'never-multi-line'
    | []
    | [
        (
          | 'always'
          | 'never'
          | 'always-multi-line'
          | 'never-multi-line'
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * Reverse the primary option if the rule is the first in a block
               */
              except?: ['after-single-line-comment', ...'after-single-line-comment'[]];
              /**
               * Ignore rules that come after a comment
               */
              ignore?: ['after-comment', ...'after-comment'[]];
              [k: string]: unknown | undefined;
            })
        ),
        (
          | 'always'
          | 'never'
          | 'always-multi-line'
          | 'never-multi-line'
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * Reverse the primary option if the rule is the first in a block
               */
              except?: ['after-single-line-comment', ...'after-single-line-comment'[]];
              /**
               * Ignore rules that come after a comment
               */
              ignore?: ['after-comment', ...'after-comment'[]];
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Specify a list of disallowed properties for selectors within rules
   * https://stylelint.io/user-guide/rules/rule-selector-property-disallowed-list/
   */
  'rule-selector-property-disallowed-list'?: ObjectRule;
  [k: string]: unknown | undefined;
}
export interface Selector {
  /**
   * Disallow unmatchable An+B selectors
   */
  'selector-anb-no-unmatchable'?:
    true | null | (([true | null] | [true | null, SelectorAnbNoUnmatchableCoreRule]) & unknown[]);
  /**
   * Require a single space or disallow whitespace on the inside of the brackets within attribute selector
   * @deprecated
   */
  'selector-attribute-brackets-space-inside'?: AlwaysNeverRule;
  /**
   * Specify a blacklist of disallowed attribute operators
   */
  'selector-attribute-operator-blacklist'?: ArrayStringRule;
  /**
   * Require a single space or disallow whitespace after operators within attribute selectors
   * @deprecated
   */
  'selector-attribute-operator-space-after'?: AlwaysNeverRule;
  /**
   * Require a single space or disallow whitespace before operators within attribute selectors
   * @deprecated
   */
  'selector-attribute-operator-space-before'?: AlwaysNeverRule;
  /**
   * Specify a whitelist of allowed attribute operators
   */
  'selector-attribute-operator-whitelist'?: ArrayStringRule;
  /**
   * Require or disallow quotes for attribute values
   */
  'selector-attribute-quotes'?: AlwaysNeverRule;
  /**
   * Specify a pattern for class selectors
   */
  'selector-class-pattern'?:
    | null
    | string
    | [
        (
          | string
          | (CoreRule & {
              /**
               * This option will resolve nested selectors with `&` interpolation
               *
               * @default false
               */
              resolveNestedSelectors?: boolean;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | string
          | (CoreRule & {
              /**
               * This option will resolve nested selectors with `&` interpolation
               *
               * @default false
               */
              resolveNestedSelectors?: boolean;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Require a single space or disallow whitespace after the combinators of selectors
   * @deprecated
   */
  'selector-combinator-space-after'?: AlwaysNeverRule;
  /**
   * Require a single space or disallow whitespace before the combinators of selectors
   * @deprecated
   */
  'selector-combinator-space-before'?: AlwaysNeverRule;
  /**
   * Disallow non-space characters for descendant combinators of selectors
   * @deprecated
   * @default true
   */
  'selector-descendant-combinator-no-non-space'?: BooleanRule;
  /**
   * Specify a pattern for id selectors
   */
  'selector-id-pattern'?: StringRule;
  /**
   * Limit the number of compound selectors in a selector
   */
  'selector-max-compound-selectors'?: IntegerRule;
  /**
   * Limit the specificity of selectors
   */
  'selector-max-specificity'?: StringRule;
  /**
   * Specify a pattern for the selectors of rules nested within rules
   */
  'selector-nested-pattern'?: StringRule;
  /**
   * Disallow attribute selectors
   *
   * @default true
   */
  'selector-no-attribute'?: BooleanRule;
  /**
   * Disallow combinators in selectors
   *
   * @default true
   */
  'selector-no-combinator'?: BooleanRule;
  /**
   * Disallow id selectors
   *
   * @default true
   */
  'selector-no-id'?: BooleanRule;
  /**
   * Disallow qualifying a selector by type
   */
  'selector-no-qualifying-type'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignore?: ['attribute' | 'class' | 'id', ...('attribute' | 'class' | 'id')[]];
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignore?: ['attribute' | 'class' | 'id', ...('attribute' | 'class' | 'id')[]];
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow type selectors
   */
  'selector-no-type'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignore?: ['compounded' | 'descendant', ...('compounded' | 'descendant')[]];
              ignoreTypes?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignore?: ['compounded' | 'descendant', ...('compounded' | 'descendant')[]];
              ignoreTypes?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow the universal selector
   *
   * @default true
   */
  'selector-no-universal'?: BooleanRule;
  /**
   * Disallow vendor prefixes for selectors
   *
   * @default true
   */
  'selector-no-vendor-prefix'?: BooleanRule;
  /**
   * Specify lowercase or uppercase for pseudo-class selectors
   * @deprecated
   */
  'selector-pseudo-class-case'?: LowerUpperRule;
  /**
   * Disallow unknown pseudo-class selectors
   */
  'selector-pseudo-class-no-unknown'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignorePseudoClasses?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignorePseudoClasses?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Require a single space or disallow whitespace on the inside of the parentheses within pseudo-class selectors
   * @deprecated
   */
  'selector-pseudo-class-parentheses-space-inside'?: AlwaysNeverRule;
  /**
   * Specify a whitelist of allowed pseudo-class selectors
   */
  'selector-pseudo-class-whitelist'?: ArrayStringRule;
  /**
   * Specify lowercase or uppercase for pseudo-element selectors
   * @deprecated
   */
  'selector-pseudo-element-case'?: LowerUpperRule;
  /**
   * Specify single or double colon notation for applicable pseudo-elements
   */
  'selector-pseudo-element-colon-notation'?: SingleDoubleRule;
  /**
   * Disallow unknown pseudo-element selectors
   */
  'selector-pseudo-element-no-unknown'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignorePseudoElements?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignorePseudoElements?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow the composition of :root in selectors
   *
   * @default true
   */
  'selector-root-no-composition'?: BooleanRule;
  /**
   * Specify lowercase or uppercase for type selectors
   */
  'selector-type-case'?: LowerUpperRule;
  /**
   * Disallow unknown type selectors
   */
  'selector-type-no-unknown'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignoreTypes?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignoreTypes?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Limit the number of adjacent empty lines within selectors
   * @deprecated
   */
  'selector-max-empty-lines'?: IntegerRule;
  /**
   * Specify a list of disallowed attribute names
   * https://stylelint.io/user-guide/rules/selector-attribute-name-disallowed-list/
   */
  'selector-attribute-name-disallowed-list'?: StringListRule;
  /**
   * Specify a list of allowed attribute operators
   * https://stylelint.io/user-guide/rules/selector-attribute-operator-allowed-list/
   */
  'selector-attribute-operator-allowed-list'?: StringListRule;
  /**
   * Specify a list of disallowed attribute operators
   * https://stylelint.io/user-guide/rules/selector-attribute-operator-disallowed-list/
   */
  'selector-attribute-operator-disallowed-list'?: StringListRule;
  /**
   * Specify a list of allowed combinators
   * https://stylelint.io/user-guide/rules/selector-combinator-allowed-list/
   */
  'selector-combinator-allowed-list'?: StringListRule;
  /**
   * Specify a list of disallowed combinators
   * https://stylelint.io/user-guide/rules/selector-combinator-disallowed-list/
   */
  'selector-combinator-disallowed-list'?: StringListRule;
  /**
   * Specify a list of disallowed selectors
   * https://stylelint.io/user-guide/rules/selector-disallowed-list/
   */
  'selector-disallowed-list'?: StringListRule;
  /**
   * Limit the number of attribute selectors in a selector
   * https://stylelint.io/user-guide/rules/selector-max-attribute/
   */
  'selector-max-attribute'?: IntegerRule;
  /**
   * Limit the number of classes in a selector
   * https://stylelint.io/user-guide/rules/selector-max-class/
   */
  'selector-max-class'?: IntegerRule;
  /**
   * Limit the number of combinators in a selector
   * https://stylelint.io/user-guide/rules/selector-max-combinators/
   */
  'selector-max-combinators'?: IntegerRule;
  /**
   * Limit the number of ID selectors in a selector
   * https://stylelint.io/user-guide/rules/selector-max-id/
   */
  'selector-max-id'?: IntegerRule;
  /**
   * Limit the number of pseudo-classes in a selector
   * https://stylelint.io/user-guide/rules/selector-max-pseudo-class/
   */
  'selector-max-pseudo-class'?: IntegerRule;
  /**
   * Limit the number of type selectors in a selector
   * https://stylelint.io/user-guide/rules/selector-max-type/
   */
  'selector-max-type'?: IntegerRule;
  /**
   * Limit the number of universal selectors in a selector
   * https://stylelint.io/user-guide/rules/selector-max-universal/
   */
  'selector-max-universal'?: IntegerRule;
  /**
   * Disallow deprecated selectors
   * https://stylelint.io/user-guide/rules/selector-no-deprecated/
   *
   * @default true
   */
  'selector-no-deprecated'?: BooleanRule;
  /**
   * Disallow invalid selectors
   * https://stylelint.io/user-guide/rules/selector-no-invalid/
   *
   * @default true
   */
  'selector-no-invalid'?: BooleanRule;
  /**
   * Disallow unmatchable selectors
   * https://stylelint.io/user-guide/rules/selector-no-unmatchable/
   *
   * @default true
   */
  'selector-no-unmatchable'?: BooleanRule;
  /**
   * Specify simple or complex notation for `:not()` pseudo-class selectors
   * https://stylelint.io/user-guide/rules/selector-not-notation/
   */
  'selector-not-notation'?: null | 'simple' | 'complex' | ['simple' | 'complex', CoreRule];
  /**
   * Specify a list of allowed pseudo-class selectors
   * https://stylelint.io/user-guide/rules/selector-pseudo-class-allowed-list/
   */
  'selector-pseudo-class-allowed-list'?: StringListRule;
  /**
   * Specify a list of disallowed pseudo-class selectors
   * https://stylelint.io/user-guide/rules/selector-pseudo-class-disallowed-list/
   */
  'selector-pseudo-class-disallowed-list'?: StringListRule;
  /**
   * Specify a list of allowed pseudo-element selectors
   * https://stylelint.io/user-guide/rules/selector-pseudo-element-allowed-list/
   */
  'selector-pseudo-element-allowed-list'?: StringListRule;
  /**
   * Specify a list of disallowed pseudo-element selectors
   * https://stylelint.io/user-guide/rules/selector-pseudo-element-disallowed-list/
   */
  'selector-pseudo-element-disallowed-list'?: StringListRule;
  [k: string]: unknown | undefined;
}
export interface SelectorAnbNoUnmatchableCoreRule {
  disableFix?: boolean;
  /**
   * Custom message that will be used in errors and warnings
   */
  message?: string;
  reportDisables?: boolean;
  /**
   * Message status
   */
  severity?: 'warning' | 'error';
  url?: string;
}
export interface SelectorList {
  /**
   * Require a newline or disallow whitespace after the commas of selector lists
   * @deprecated
   */
  'selector-list-comma-newline-after'?: NewlineRule;
  /**
   * Require a newline or disallow whitespace before the commas of selector lists
   * @deprecated
   */
  'selector-list-comma-newline-before'?: NewlineRule;
  /**
   * Require a single space or disallow whitespace after the commas of selector lists
   * @deprecated
   */
  'selector-list-comma-space-after'?: SpaceRule;
  /**
   * Require a single space or disallow whitespace before the commas of selector lists
   * @deprecated
   */
  'selector-list-comma-space-before'?: SpaceRule;
  [k: string]: unknown | undefined;
}
export interface ShorthandProperty {
  /**
   * Disallow redundant values in shorthand properties
   *
   * @default true
   */
  'shorthand-property-no-redundant-values'?: BooleanRule;
  [k: string]: unknown | undefined;
}
export interface String {
  /**
   * Disallow (unescaped) newlines in strings
   *
   * @default true
   */
  'string-no-newline'?: BooleanRule;
  /**
   * Specify single or double quotes around strings
   * @deprecated
   */
  'string-quotes'?: SingleDoubleRule;
  [k: string]: unknown | undefined;
}
export interface StylelintDisableComment {
  /**
   * Require a reason comment before or after `stylelint-disable` comments
   */
  'stylelint-disable-reason'?:
    | null
    | 'always-before'
    | 'always-after'
    | []
    | [
        'always-before' | 'always-after' | {[k: string]: never} | CoreRule,
        'always-before' | 'always-after' | {[k: string]: never} | CoreRule
      ];
  [k: string]: unknown | undefined;
}
export interface Time {
  /**
   * Limit the minimum number of milliseconds for time values
   * https://stylelint.io/user-guide/rules/time-min-milliseconds/
   */
  'time-min-milliseconds'?: IntegerRule;
  /**
   * Disallow `animation` and `transition` less than or equal to 100ms
   *
   * @default true
   */
  'time-no-imperceptible'?: BooleanRule;
  [k: string]: unknown | undefined;
}
export interface Unit {
  /**
   * Specify a list of allowed units
   * https://stylelint.io/user-guide/rules/unit-allowed-list/
   */
  'unit-allowed-list'?: StringListRule;
  /**
   * Specify a blacklist of disallowed units
   */
  'unit-blacklist'?: UnitRule;
  /**
   * Specify lowercase or uppercase for units
   * @deprecated
   */
  'unit-case'?: LowerUpperRule;
  /**
   * Specify a list of disallowed units
   * https://stylelint.io/user-guide/rules/unit-disallowed-list/
   */
  'unit-disallowed-list'?: StringListRule;
  /**
   * Specify flow-relative or physical layout mappings for units
   * https://stylelint.io/user-guide/rules/unit-layout-mappings/
   */
  'unit-layout-mappings'?: null | 'flow-relative' | 'physical' | ['flow-relative' | 'physical', CoreRule];
  /**
   * Disallow unknown units
   */
  'unit-no-unknown'?:
    | null
    | true
    | []
    | [
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignoreUnits?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | true
          | {[k: string]: never}
          | (CoreRule & {
              ignoreUnits?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Specify a whitelist of allowed units
   */
  'unit-whitelist'?: UnitRule;
  [k: string]: unknown | undefined;
}
export interface Value {
  /**
   * Specify lowercase or uppercase for keywords values
   */
  'value-keyword-case'?:
    | null
    | 'lower'
    | 'upper'
    | []
    | [
        (
          | 'lower'
          | 'upper'
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * Ignore case of keywords values
               */
              ignoreKeywords?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        ),
        (
          | 'lower'
          | 'upper'
          | {[k: string]: never}
          | (CoreRule & {
              /**
               * Ignore case of keywords values
               */
              ignoreKeywords?: SimpleArrayStringRule;
              [k: string]: unknown | undefined;
            })
        )
      ];
  /**
   * Disallow vendor prefixes for values
   *
   * @default true
   */
  'value-no-vendor-prefix'?: BooleanRule;
  [k: string]: unknown | undefined;
}
export interface ValueList {
  /**
   * Require a newline or disallow whitespace after the commas of value lists
   * @deprecated
   */
  'value-list-comma-newline-after'?: NewlineRule;
  /**
   * Require a newline or disallow whitespace before the commas of value lists
   * @deprecated
   */
  'value-list-comma-newline-before'?: NewlineRule;
  /**
   * Require a single space or disallow whitespace after the commas of value lists
   * @deprecated
   */
  'value-list-comma-space-after'?: SpaceRule;
  /**
   * Require a single space or disallow whitespace before the commas of value lists
   * @deprecated
   */
  'value-list-comma-space-before'?: SpaceRule;
  /**
   * Limit the number of adjacent empty lines within value lists
   * @deprecated
   */
  'value-list-max-empty-lines'?: IntegerRule;
  [k: string]: unknown | undefined;
}
/**
 * Configuration Schema for the JavaScript test runner AVA
 */
export interface AVAConfigSchema {
  $schema?: string;
  /**
   * An array of glob patterns to select test files. Files with an underscore prefix are ignored. By default only selects files with `cjs`, `mjs` & `js` extensions, even if the pattern matches other files. Specify `extensions` to allow other file extensions
   */
  files?: ArrayOfPaths;
  /**
   * DEPRECATED. AVA now exits with an error when this is set. Migrate to `watchMode.ignoreChanges`.
   * https://github.com/avajs/ava/blob/main/docs/recipes/watch-mode.md#ignoring-changes
   * @deprecated
   */
  ignoredByWatcher?: ArrayOfPaths;
  /**
   * Configures watch mode (`ava --watch`).
   * https://github.com/avajs/ava/blob/main/docs/recipes/watch-mode.md
   */
  watchMode?: {
    /**
     * An array of glob patterns to match files that, even if changed, are ignored by the watcher. Added to the default ignore patterns.
     * https://github.com/avajs/ava/blob/main/docs/recipes/watch-mode.md#ignoring-changes
     */
    ignoreChanges?: ArrayOfPaths;
    [k: string]: unknown | undefined;
  };
  /**
   * Run tests whose titles match a pattern or an array of patterns, as with `--match` on the CLI. An empty string disables filtering.
   */
  match?: string | ArrayOfPaths;
  /**
   * Defaults to `true` to cache compiled files under `node_modules/.cache/ava.` If `false`, files are cached in a temporary directory instead
   *
   * @default true
   */
  cache?: boolean;
  /**
   * Max number of test files running at the same time (default: CPU cores)
   */
  concurrency?: number;
  /**
   * Use worker threads to run tests (enabled by default). If `false`, tests will run in child processes
   *
   * @default true
   */
  workerThreads?: boolean;
  /**
   * Stop running further tests once a test fails
   *
   * @default false
   */
  failFast?: boolean;
  /**
   * If `false`, does not fail a test if it doesn't run assertions
   *
   * @default true
   */
  failWithoutAssertions?: boolean;
  environmentVariables?: EnvironmentVariables;
  /**
   * if `true`, prevents parallel execution of tests within a file
   *
   * @default false
   */
  serial?: boolean;
  /**
   * If `true`, enables the TAP reporter
   *
   * @default false
   */
  tap?: boolean;
  /**
   * If `true`, enables verbose output (though currently non-verbose output is not supported)
   *
   * @default false
   */
  verbose?: boolean;
  /**
   * Specifies a fixed location for storing snapshot files. Use this if your snapshots are ending up in the wrong location
   */
  snapshotDir?: Path;
  /**
   * Extensions of test files. Setting this overrides the default `["cjs", "mjs", "js"]` value, so make sure to include those extensions in the list. Experimentally you can configure how files are loaded
   *
   * @default ["cjs","mjs","js"]
   */
  extensions?: ArrayOfStrings | Extensions;
  /**
   * Extra modules to load before test files are loaded. A single module or an array; an item can also be an array of a module followed by arguments passed to the function it exports
   * https://github.com/avajs/ava/blob/main/docs/06-configuration.md#requiring-extra-modules
   */
  require?: Path | (Path | [unknown, ...unknown[]])[];
  /**
   * Timeouts in AVA behave differently than in other test frameworks. AVA resets a timer after each test, forcing tests to quit if no new test results were received within the specified timeout. This can be used to handle stalled tests. See our timeout documentation for more options
   *
   * @default "10s"
   */
  timeout?: number | string;
  /**
   * Configure Node.js arguments used to launch worker processes
   */
  nodeArguments?: ArrayOfStrings;
  /**
   * If `false`, arguments passed to `node` when starting AVA are not forwarded to workers. This option will be removed in the next major release
   * https://github.com/avajs/ava/blob/main/docs/06-configuration.md#forwarding-arguments-passed-to-node
   *
   * @default true
   */
  explicitlyForwardNodeArguments?: boolean;
  /**
   * If `false`, disable parallel builds (default: `true`)
   *
   * @default true
   */
  utilizeParallelBuilds?: boolean;
  /**
   * Opts in to experimental features, which may change or be removed at any time, not just in a new major version
   * https://github.com/avajs/ava/blob/main/docs/06-configuration.md#experiments
   */
  nonSemVerExperiments?: {
    [k: string]: boolean | undefined;
  };
  typescript?: Configuration;
}
/**
 * Specifies environment variables to be made available to the tests. The environment variables defined here override the ones from `process.env`
 */
export interface EnvironmentVariables {
  [k: string]: string | undefined;
}
export interface Extensions {
  cjs?: true;
  mjs?: true;
  js?: true;
  [k: string]: 'commonjs' | 'module' | true | undefined;
}
/**
 * Configures @ava/typescript for projects that precompile TypeScript. Alternatively, you can use `ts-node` to do live testing without transpiling, in which case you shouldn't use the `typescript` property
 */
export interface Configuration {
  /**
   * You can configure AVA to recognize additional file extensions as TypeScript (e.g., `["ts", "tsx"]` to add partial JSX support). Note that the preserve mode for JSX is not (yet) supported. See also AVA's `extensions` object
   *
   * @default ["ts"]
   */
  extensions?: ArrayOfPaths;
  rewritePaths?: Paths;
  /**
   * If `false`, AVA will assume you have already compiled your project. If set to `'tsc'`, AVA will run the TypeScript compiler before running your tests. This can be inefficient when using AVA in watch mode
   *
   * @default false
   */
  compile?: false | 'tsc';
  [k: string]: unknown | undefined;
}
/**
 * AVA searches your entire project for `*.js`, `*.cjs`, `*.mjs` and `*.ts` files (or other extensions you've configured). It will ignore such files found in the `rewritePaths` targets (e.g. `build/`). If you use more specific paths, for instance `build/main/`, you may need to change AVA's `files` configuration to ignore other directories. Paths are relative to your project directory
 */
export interface Paths {
  [k: `${string}/`]: string | undefined;
  [k: string]: unknown | undefined;
}
export interface SemanticReleaseSchema {
  $schema?: string;
  /**
   * List of modules or file paths containing a shareable configuration. If multiple shareable configurations are set, they will be imported in the order defined with each configuration option taking precedence over the options defined in a previous shareable configuration
   */
  extends?: string | string[];
  /**
   * The branches on which releases should happen.
   */
  branches?: string | BranchObject | (string | BranchObject)[];
  /**
   * The git repository URL
   */
  repositoryUrl?: string;
  /**
   * The Git tag format used by semantic-release to identify releases. The tag name is generated with Lodash template and will be compiled with the version variable.
   *
   * @default "v${version}"
   */
  tagFormat?: string;
  /**
   * Define the list of plugins to use. Plugins will run in series, in the order defined
   */
  plugins?: (
    | string
    | [PluginSource]
    | [
        PluginSource,
        {
          [k: string]: unknown | undefined;
        } | null
      ]
    | {
        path: string;
        [k: string]: unknown | undefined;
      }
  )[];
  /**
   * The objective of the dry-run mode is to get a preview of the pending release. Dry-run mode skips the following steps: prepare, publish, success and fail. In addition to this it prints the next version and release notes to the console
   */
  dryRun?: boolean;
  /**
   * Set to false to skip Continuous Integration environment verifications. This allows for making releases from a local machine
   *
   * @default true
   */
  ci?: boolean;
  /**
   * Skip Continuous Integration environment verifications (equivalent to setting ci to false)
   */
  noCi?: boolean;
  /**
   * Output debugging information
   */
  debug?: boolean;
  /**
   * conventional-changelog preset used by commit-analyzer and release-notes-generator plugins
   */
  preset?: string;
  /**
   * Configuration object passed to presets such as conventionalcommits
   */
  presetConfig?: {
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface BranchObject {
  name: string;
  channel?: string | false;
  range?: string;
  prerelease?: boolean | string;
}
export interface Jscpd {
  /**
   * minimum size of code block in lines to check for duplication
   *
   * @default 5
   */
  minLines?: number;
  /**
   * maximum size of source file in lines to check for duplication
   *
   * @default 1000
   */
  maxLines?: number;
  /**
   * maximum size of source file in bytes to check for duplication (e.g., 102400, 1kb, 1m, 120kb)
   *
   * @default "100kb"
   */
  maxSize?: string | number;
  /**
   * minimum size of code block in tokens to check for duplication
   *
   * @default 50
   */
  minTokens?: number;
  /**
   * maximum allowed duplicate lines expressed as a percentage; exit with error and exit code 1 when threshold exceeded
   */
  threshold?: number;
  /**
   * custom mapping from formats to file extensions, as an object or mapping string (e.g. javascript:es,es6;dart:dt); see https://github.com/kucherenko/jscpd/blob/master/FORMATS.md
   *
   * @default {}
   */
  formatsExts?: FormatMapping;
  /**
   * path to directory for non-console reports
   *
   * @default "./report"
   */
  output?: string;
  /**
   * paths that should be included in duplicate detection (default: [process.cwd()])
   */
  path?: string[];
  /**
   * glob pattern for files that should be included in duplicate detection (e.g., ** /*.txt); only used to filter directories configured via path option
   *
   * @default "**\/*"
   */
  pattern?: string;
  /**
   * ignore code blocks matching these regular expressions
   *
   * @default []
   */
  ignorePattern?: string[];
  /**
   * mode of detection quality; see https://github.com/kucherenko/jscpd/blob/master/packages/jscpd/README.md#mode
   *
   * @default "mild"
   */
  mode?: 'mild' | 'strict' | 'weak';
  /**
   * glob pattern for files that should be excluded from duplicate detection
   *
   * @default []
   */
  ignore?: string[];
  /**
   * format or list of formats for which to detect duplication (default: all); see https://github.com/kucherenko/jscpd/blob/master/FORMATS.md
   */
  format?: Format[] | Format;
  /**
   * store used to collect information about code. v4 supports external stores such as leveldb and redis; v5 reports this config field as migrated to the CLI --store flag.
   */
  store?: 'leveldb' | 'redis' | (string & {});
  /**
   * a list of reporters to use to output information about duplication; built-ins include console, consoleFull/console-full, json, xml, csv, html, markdown, badge, sarif, ai, xcode, threshold, and silent; third-party reporters are also supported
   *
   * @default ["console"]
   */
  reporters?: Reporter[];
  /**
   * get information about authors and dates of duplicated blocks from Git
   *
   * @default false
   */
  blame?: boolean;
  /**
   * do not write duplicate detection progress and result to console
   *
   * @default false
   */
  silent?: boolean;
  /**
   * show full information during duplicate detection
   *
   * @default false
   */
  verbose?: boolean;
  /**
   * use absolute paths in reports
   *
   * @default false
   */
  absolute?: boolean;
  /**
   * do not follow symlinks
   *
   * @default false
   */
  noSymlinks?: boolean;
  /**
   * skip duplicates within folders; just detect cross-folder duplicates
   *
   * @default false
   */
  skipLocal?: boolean;
  /**
   * ignore case of symbols in code (experimental)
   *
   * @default false
   */
  ignoreCase?: boolean;
  /**
   * respect .gitignore files. Enabled by default in current jscpd; set false to opt out in v4 configs.
   *
   * @default true
   */
  gitignore?: boolean;
  /**
   * @default {}
   */
  reportersOptions?: {
    badge?: {
      /**
       * output path for duplication level badge (default: path.join(output, 'jscpd-badge.svg'))
       */
      path?: string;
      /**
       * badge subject text (URL-encoding needed for spaces or special characters)
       *
       * @default "Copy/Paste"
       */
      label?: string;
      /**
       * badge label color (name or RGB code without #); see https://github.com/badgen/badgen/blob/master/src/color-presets.ts
       *
       * @default "555"
       */
      labelColor?: JscpdColor;
      /**
       * badge value text (URL-encoding needed for spaces or special characters, default: duplication %)
       */
      status?: string;
      /**
       * badge color (name or RGB code without #, default: green if beneath threshold, red if above threshold, grey if threshold not set); see https://github.com/badgen/badgen/blob/master/src/color-presets.ts
       */
      color?: JscpdColor;
      /**
       * badge look: flat or classic
       *
       * @default "classic"
       */
      style?: 'flat' | 'classic';
      /**
       * URL for icon to display in front of badge subject text (e.g., data:image/svg+xml;base64,...)
       */
      icon?: string;
      /**
       * SVG width of icon to display in front of badge subject text; set this if icon is not square
       *
       * @default 13
       */
      iconWidth?: number;
      /**
       * size of badge relative to default of 1
       *
       * @default 1
       */
      scale?: number;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * exit code to use when at least one duplicate code block is detected but threshold is not exceeded
   *
   * @default 0
   */
  exitCode?: number;
  /**
   * custom mapping from formats to exact filenames without relying on extensions (e.g. makefile:Makefile,GNUmakefile); see https://github.com/kucherenko/jscpd/blob/master/FORMATS.md
   *
   * @default {}
   */
  formatsNames?: FormatMapping;
  /**
   * v5 alias for format; format or list of formats for which to detect duplication
   */
  formats?: Format[] | Format;
  /**
   * directory used by the v4 store for cache files, useful for isolating parallel LevelDB runs. v5 reports this config field as migrated to the CLI --store-path flag.
   */
  storePath?: string;
  /**
   * v5 config field matching --no-gitignore; do not respect .gitignore files
   *
   * @default false
   */
  noGitignore?: boolean;
  /**
   * v5 config field matching --follow-symlinks; follow symbolic links
   *
   * @default false
   */
  followSymlinks?: boolean;
  /**
   * compatibility alias for noSymlinks with a capital L; prefer noSymlinks or followSymlinks
   *
   * @default false
   */
  noSymLinks?: boolean;
  /**
   * disable ANSI color output
   *
   * @default false
   */
  noColors?: boolean;
  /**
   * suppress tips and promotional messages after detection
   *
   * @default false
   */
  noTips?: boolean;
  /**
   * show debug information and do not run detection in v4; silently ignored by v5 config compatibility handling
   *
   * @default false
   */
  debug?: boolean;
  /**
   * detect clones across formats: semicolon-separated groups of comma-separated formats (e.g. javascript,typescript;css,scss), or the groups as an array; the preset js-ts stands for javascript,jsx,typescript,tsx
   */
  crossFormats?: CrossFormats;
  /**
   * report SARIF results as error for clones with at least this many tokens; smaller clones stay warning
   */
  sarifErrorTokens?: number;
  /**
   * skip clones between different folders of the same isolation group, e.g. [["packages/a", "packages/b"]]
   */
  skipIsolated?: IsolationGroups;
  /**
   * clone baseline file (e.g. .jscpd-baseline.json): clones whose fingerprint is absent from it are reported as new; see https://github.com/kucherenko/jscpd/blob/master/docs/rust.md#baseline
   */
  baseline?: string;
  /**
   * compare against an ephemeral baseline built from a git ref's tree (e.g. origin/main): clones absent from it are reported as new
   */
  baselineFromRef?: string;
  /**
   * exit with code 1 when more than this many new clones are found; needs baseline, baselineFromRef or --changed
   */
  failOnNewClones?: number;
  /**
   * treat identifiers as equal, so clones that differ only in variable, function or type names are found; true or consistent matches only where every name stands for one name on the other side, blind lets any name match any other
   *
   * @default false
   */
  ignoreIdentifiers?: IdentifierMatching;
  /**
   * treat all string literals as equal and all numeric literals as equal
   *
   * @default false
   */
  ignoreLiterals?: boolean;
  /**
   * skip annotations and decorators (@Name, @Name(...)) before detection
   *
   * @default false
   */
  ignoreAnnotations?: boolean;
  /**
   * merge clones of one file pair separated by at most this many unmatched lines in both files into one near-miss clone, reported as similar; 0 disables
   *
   * @default 0
   */
  maxGapLines?: number;
  /**
   * report pairs of functions whose normalized syntax trees have at least this share of subtrees in common as similar clones
   */
  similarity?: number;
  /**
   * exit with code 1 when the scan analyzes no files
   *
   * @default false
   */
  failOnEmpty?: boolean;
  /**
   * git revision range scanned by --history for the duplication and health trend (e.g. v5.0.0..HEAD); see https://github.com/kucherenko/jscpd/blob/master/docs/rust.md#history
   */
  history?: string;
  /**
   * select the commits of --history since this date (e.g. 2026-01-01)
   */
  historySince?: string;
  /**
   * keep every Nth commit of the --history series, counted from the newest
   *
   * @default 1
   */
  historyEvery?: number;
  /**
   * maximum number of commits in the --history series
   *
   * @default 30
   */
  historyLimit?: number;
  /**
   * dead-code settings; true is the short form of {"enabled": true}, which runs dead-code detection instead of clone detection; see https://github.com/kucherenko/jscpd/blob/master/docs/rust.md#in-the-config-file
   */
  deadCode?: DeadCodeSection;
  /**
   * alias for deadCode. dead-code settings; true is the short form of {"enabled": true}, which runs dead-code detection instead of clone detection; see https://github.com/kucherenko/jscpd/blob/master/docs/rust.md#in-the-config-file
   */
  basta?: DeadCodeSection;
  /**
   * dead-code findings to report
   */
  deadCodeCategories?: DeadCodeCategories;
  /**
   * treat files matching these globs as dead-code entry points
   */
  entry?: string[];
  /**
   * tuning of the health score: halfLife and weight of duplication, deadCode and complexity, complexFile, and metrics from other tools; see https://github.com/kucherenko/jscpd/blob/master/docs/rust.md#health-score
   */
  health?: {
    [k: string]: unknown | undefined;
  };
  /**
   * JSON file with metrics from other tools (coverage, tests, security) to include in the health score
   */
  healthInput?: string;
  /**
   * report dead code inside test, fixture and example files
   *
   * @default false
   */
  includeTests?: boolean;
  /**
   * report exports of entry-point files, which are usually a public API
   *
   * @default false
   */
  includeEntryExports?: boolean;
  /**
   * report only clones of these kinds (default: all); see https://github.com/kucherenko/jscpd/blob/master/docs/rust.md#filtering-by-kind-with---kind
   */
  kind?: ('ast' | 'exact' | 'gap' | 'renamed' | 'semantic' | 'similar')[];
  /**
   * drop dead-code findings below this confidence
   */
  minConfidence?: number;
  /**
   * find semantic clones (experimental) with a code embedding model: true, or an object of semantic-clone settings; see https://github.com/kucherenko/jscpd/blob/master/docs/rust.md#semantic-clones-with---semantic-experimental
   */
  semantic?:
    | boolean
    | {
        [k: string]: unknown | undefined;
      };
  /**
   * the analyses --lsp runs in this project: clones, ast, semantic, deadCode and complexity; see https://github.com/kucherenko/jscpd/blob/master/docs/rust.md#editors-with---lsp
   */
  lsp?: {
    [k: string]: unknown | undefined;
  };
  /**
   * the fewest nodes a function's normalized syntax tree needs for similarity to compare it
   *
   * @default 20
   */
  minNodes?: number;
  /**
   * base name of the report files, without the extension
   *
   * @default "jscpd-report"
   */
  reportName?: string;
  /**
   * rules that keep the code of a module, a folder, a file or a method out of other places; see https://github.com/kucherenko/jscpd/blob/master/docs/rust.md#boundaries
   */
  boundaries?: {
    [k: string]: unknown | undefined;
  }[];
  /**
   * print a codebase summary: top files and folders by tokens, lines, size and complexity
   *
   * @default false
   */
  summary?: boolean;
  /**
   * number of entries in each summary top list
   *
   * @default 10
   */
  summaryTop?: number;
  /**
   * summary sort metric
   *
   * @default "tokens"
   */
  summaryBy?: 'complexity' | 'lines' | 'size' | 'tokens';
  /**
   * v5 kebab-case alias for minTokens. minimum size of code block in tokens to check for duplication
   *
   * @default 50
   */
  'min-tokens'?: number;
  /**
   * v5 kebab-case alias for minLines. minimum size of code block in lines to check for duplication
   *
   * @default 5
   */
  'min-lines'?: number;
  /**
   * v5 kebab-case alias for maxLines. maximum size of source file in lines to check for duplication
   *
   * @default 1000
   */
  'max-lines'?: number;
  /**
   * v5 kebab-case alias for maxSize. maximum size of source file in bytes to check for duplication (e.g., 102400, 1kb, 1m, 120kb)
   *
   * @default "100kb"
   */
  'max-size'?: string | number;
  /**
   * v5 kebab-case alias for ignorePattern. ignore code blocks matching these regular expressions
   *
   * @default []
   */
  'ignore-pattern'?: string[];
  /**
   * v5 kebab-case alias for ignoreCase. ignore case of symbols in code (experimental)
   *
   * @default false
   */
  'ignore-case'?: boolean;
  /**
   * v5 kebab-case alias for noGitignore. v5 config field matching --no-gitignore; do not respect .gitignore files
   *
   * @default false
   */
  'no-gitignore'?: boolean;
  /**
   * v5 kebab-case alias for followSymlinks. v5 config field matching --follow-symlinks; follow symbolic links
   *
   * @default false
   */
  'follow-symlinks'?: boolean;
  /**
   * v5 kebab-case alias for skipLocal. skip duplicates within folders; just detect cross-folder duplicates
   *
   * @default false
   */
  'skip-local'?: boolean;
  /**
   * v5 kebab-case alias for exitCode. exit code to use when at least one duplicate code block is detected but threshold is not exceeded
   *
   * @default 0
   */
  'exit-code'?: number;
  /**
   * v5 kebab-case alias for noColors. disable ANSI color output
   *
   * @default false
   */
  'no-colors'?: boolean;
  /**
   * v5 kebab-case alias for noTips. suppress tips and promotional messages after detection
   *
   * @default false
   */
  'no-tips'?: boolean;
  /**
   * v5 kebab-case alias for formatsExts. custom mapping from formats to file extensions, as an object or mapping string (e.g. javascript:es,es6;dart:dt); see https://github.com/kucherenko/jscpd/blob/master/FORMATS.md
   *
   * @default {}
   */
  'formats-exts'?: FormatMapping;
  /**
   * v5 kebab-case alias for formatsNames. custom mapping from formats to exact filenames without relying on extensions (e.g. makefile:Makefile,GNUmakefile); see https://github.com/kucherenko/jscpd/blob/master/FORMATS.md
   *
   * @default {}
   */
  'formats-names'?: FormatMapping;
  /**
   * v5 kebab-case alias for maxGapLines. merge clones of one file pair separated by at most this many unmatched lines in both files into one near-miss clone, reported as similar; 0 disables
   *
   * @default 0
   */
  'max-gap-lines'?: number;
  /**
   * v5 kebab-case alias for minNodes. the fewest nodes a function's normalized syntax tree needs for similarity to compare it
   *
   * @default 20
   */
  'min-nodes'?: number;
  /**
   * v5 kebab-case alias for healthInput. JSON file with metrics from other tools (coverage, tests, security) to include in the health score
   */
  'health-input'?: string;
  /**
   * v5 kebab-case alias for ignoreIdentifiers. treat identifiers as equal, so clones that differ only in variable, function or type names are found; true or consistent matches only where every name stands for one name on the other side, blind lets any name match any other
   *
   * @default false
   */
  'ignore-identifiers'?: IdentifierMatching;
  /**
   * v5 kebab-case alias for ignoreLiterals. treat all string literals as equal and all numeric literals as equal
   *
   * @default false
   */
  'ignore-literals'?: boolean;
  /**
   * v5 kebab-case alias for ignoreAnnotations. skip annotations and decorators (@Name, @Name(...)) before detection
   *
   * @default false
   */
  'ignore-annotations'?: boolean;
  /**
   * v5 kebab-case alias for skipIsolated. skip clones between different folders of the same isolation group, e.g. [["packages/a", "packages/b"]]
   */
  'skip-isolated'?: IsolationGroups;
  /**
   * v5 kebab-case alias for crossFormats. detect clones across formats: semicolon-separated groups of comma-separated formats (e.g. javascript,typescript;css,scss), or the groups as an array; the preset js-ts stands for javascript,jsx,typescript,tsx
   */
  'cross-formats'?: CrossFormats;
  /**
   * v5 kebab-case alias for sarifErrorTokens. report SARIF results as error for clones with at least this many tokens; smaller clones stay warning
   */
  'sarif-error-tokens'?: number;
  /**
   * v5 kebab-case alias for reportName. base name of the report files, without the extension
   *
   * @default "jscpd-report"
   */
  'report-name'?: string;
  /**
   * v5 kebab-case alias for failOnNewClones. exit with code 1 when more than this many new clones are found; needs baseline, baselineFromRef or --changed
   */
  'fail-on-new-clones'?: number;
  /**
   * v5 kebab-case alias for baselineFromRef. compare against an ephemeral baseline built from a git ref's tree (e.g. origin/main): clones absent from it are reported as new
   */
  'baseline-from-ref'?: string;
  /**
   * v5 kebab-case alias for historySince. select the commits of --history since this date (e.g. 2026-01-01)
   */
  'history-since'?: string;
  /**
   * v5 kebab-case alias for historyEvery. keep every Nth commit of the --history series, counted from the newest
   *
   * @default 1
   */
  'history-every'?: number;
  /**
   * v5 kebab-case alias for historyLimit. maximum number of commits in the --history series
   *
   * @default 30
   */
  'history-limit'?: number;
  /**
   * v5 kebab-case alias for deadCode. dead-code settings; true is the short form of {"enabled": true}, which runs dead-code detection instead of clone detection; see https://github.com/kucherenko/jscpd/blob/master/docs/rust.md#in-the-config-file
   */
  'dead-code'?: DeadCodeSection;
  /**
   * v5 kebab-case alias for deadCodeCategories. dead-code findings to report
   */
  'dead-code-categories'?: DeadCodeCategories;
  /**
   * v5 kebab-case alias for minConfidence. drop dead-code findings below this confidence
   */
  'min-confidence'?: number;
  /**
   * v5 kebab-case alias for includeTests. report dead code inside test, fixture and example files
   *
   * @default false
   */
  'include-tests'?: boolean;
  /**
   * v5 kebab-case alias for includeEntryExports. report exports of entry-point files, which are usually a public API
   *
   * @default false
   */
  'include-entry-exports'?: boolean;
}
/**
 * Configuration for Madge module dependency analysis.
 * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
 */
export interface MadgeConfiguration {
  /**
   * URI of the JSON Schema used to validate this configuration.
   * https://json-schema.org/understanding-json-schema/reference/schema.html
   */
  $schema?: string;
  /**
   * Base directory to use when resolving paths.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default null
   */
  baseDir?: string | null;
  /**
   * Whether to include shallow npm dependencies in the graph.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default false
   */
  includeNpm?: boolean;
  /**
   * File extensions to analyze, without leading periods.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default ["js"]
   */
  fileExtensions?: string[];
  /**
   * Regular expression strings used to exclude modules, or false to disable exclusions.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default false
   */
  excludeRegExp?: string[] | false;
  /**
   * Path to a RequireJS configuration used to resolve aliased modules.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default null
   */
  requireConfig?: string | null;
  /**
   * Path to a webpack configuration used to resolve aliased modules.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default null
   */
  webpackConfig?: string | null;
  /**
   * Path to a TypeScript configuration or an embedded TypeScript configuration object.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default null
   */
  tsConfig?:
    | string
    | {
        [k: string]: unknown | undefined;
      }
    | null;
  /**
   * Graphviz layout engine used to render the graph. Common values are dot, neato, fdp, sfdp, twopi, and circo.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default "dot"
   */
  layout?: string;
  /**
   * Graph layout direction. Common Graphviz values are TB, BT, LR, and RL.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default "LR"
   */
  rankdir?: string;
  /**
   * Font name used in the graph.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default "Arial"
   */
  fontName?: string;
  /**
   * Font size used in the graph.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default "14px"
   */
  fontSize?: string;
  /**
   * Graph background color in any syntax supported by Graphviz.
   * https://github.com/pahen/madge/blob/v8.0.0/lib/api.js#L9-L30
   *
   * @default "#111111"
   */
  backgroundColor?: string;
  /**
   * Graphviz shape used for nodes.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default "box"
   */
  nodeShape?: string;
  /**
   * Graphviz style used for nodes.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default "rounded"
   */
  nodeStyle?: string;
  /**
   * Default node color in any syntax supported by Graphviz.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default "#c6c5fe"
   */
  nodeColor?: string;
  /**
   * Color used for nodes with no dependencies.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default "#cfffac"
   */
  noDependencyColor?: string;
  /**
   * Color used for nodes involved in circular dependencies.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default "#ff6c60"
   */
  cyclicNodeColor?: string;
  /**
   * Color used for graph edges.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default "#757575"
   */
  edgeColor?: string;
  /**
   * Additional Graphviz graph, edge, and node attributes, or false to use only Madge defaults.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default false
   */
  graphVizOptions?: GraphVizOptions | false;
  /**
   * Directory containing the Graphviz executables, or false or null to use executables from PATH.
   * https://github.com/pahen/madge/blob/v8.0.0/lib/graph.js#L21-L36
   *
   * @default false
   */
  graphVizPath?: string | false | null;
  /**
   * Parser-specific detective options passed to dependency-tree, or false to use parser defaults.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default false
   */
  detectiveOptions?: DetectiveOptions | false;
  /**
   * Disables the programmatic dependency filter. Functions are supported by the JavaScript API but cannot be represented in JSON configuration.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#configuration
   *
   * @default false
   */
  dependencyFilter?: false;
  [k: string]: unknown | undefined;
}
export interface GraphVizOptions {
  /**
   * Graph-level Graphviz attributes.
   * https://github.com/pahen/madge/blob/v8.0.0/lib/graph.js#L45-L74
   */
  G?: GraphVizAttributes;
  /**
   * Edge-level Graphviz attributes.
   * https://github.com/pahen/madge/blob/v8.0.0/lib/graph.js#L45-L74
   */
  E?: GraphVizAttributes;
  /**
   * Node-level Graphviz attributes.
   * https://github.com/pahen/madge/blob/v8.0.0/lib/graph.js#L45-L74
   */
  N?: GraphVizAttributes;
  [k: string]: unknown | undefined;
}
/**
 * Graphviz attributes forwarded to the renderer.
 * https://github.com/pahen/madge/blob/v8.0.0/lib/graph.js#L45-L74
 */
export interface GraphVizAttributes {
  [k: string]: string | number | boolean | undefined;
}
export interface DetectiveOptions {
  es6?: DetectiveParserOptions;
  ts?: DetectiveParserOptions;
  tsx?: DetectiveParserOptions;
  [k: string]: unknown | undefined;
}
export interface DetectiveParserOptions {
  /**
   * Whether to detect ES module and CommonJS imports in the same file.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#using-mixed-import-syntax-in-the-same-file
   */
  mixedImports?: boolean;
  /**
   * Whether to ignore type-only imports.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#how-to-ignore-import-type-statements-in-es6--flow
   */
  skipTypeImports?: boolean;
  /**
   * Whether to ignore dynamic imports.
   * https://github.com/pahen/madge/blob/v8.0.0/README.md#how-to-ignore-dynamic-imports-in-typescript
   */
  skipAsyncImports?: boolean;
  [k: string]: unknown | undefined;
}
export interface JSONSchemaForNodemonConfig {
  $schema?: string;
  /**
   * set to false to disable color output
   *
   * @default true
   */
  colours?: boolean;
  /**
   * change into <dir> before running the script
   */
  cwd?: string;
  /**
   * debounce restart for a number of milliseconds or duration string
   *
   * @default 0
   */
  delay?: number | string;
  /**
   * print full debug configuration
   *
   * @default false
   */
  dump?: boolean;
  /**
   * Environment variables to set for the child process
   */
  env?: {
    [k: string]: string | number | boolean | undefined;
  };
  /**
   * Commands to execute when nodemon lifecycle events trigger (such as start, restart, crash, exit, quit)
   */
  events?: {
    [k: string]: string | undefined;
  };
  /**
   * execute script with "app", ie. -x "python -v".  May use variables.
   */
  exec?: string | string[];
  /**
   * The global config file is useful for setting up default executables
   */
  execMap?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Exit nodemon after crash
   */
  exitcrash?: boolean;
  /**
   * extensions to look for, ie. "js,jade,hbs"
   *
   * @default "*"
   */
  ext?: string;
  /**
   * Ignore directory or file.  One entry per ignored value.  Wildcards are allowed.
   */
  ignore?: PathPattern | PathPattern[];
  /**
   * root paths to ignore
   */
  ignoreRoot?: string[];
  /**
   * use polling to watch for changes (typically needed when watching over a network/Docker)
   *
   * @default false
   */
  legacyWatch?: boolean;
  /**
   * opt-out of update version check
   *
   * @default false
   */
  noUpdateNotifier?: boolean;
  /**
   * Arguments passed to Node.js when nodemon selects it by default or as the configured executable.
   */
  nodeArgs?: unknown[];
  /**
   * combined with legacyWatch, milliseconds to poll for (default 100)
   *
   * @default 100
   */
  pollingInterval?: number;
  /**
   * minimise nodemon messages to start/stop only
   *
   * @default false
   */
  quiet?: boolean;
  /**
   * String to enter on stdin to restart the process, or false to disable
   *
   * @default "rs"
   */
  restartable?: string | false;
  /**
   * execute script on change only, not startup
   *
   * @default false
   */
  runOnChangeOnly?: boolean;
  /**
   * use specified kill signal instead of default (ex. SIGUSR2, SIGTERM)
   */
  signal?: TerminationSignals;
  /**
   * force nodemon to use spawn (over fork) [node only]
   *
   * @default false
   */
  spawn?: boolean;
  /**
   * set to false to have nodemon pass stdin directly to child process
   *
   * @default true
   */
  stdin?: boolean;
  /**
   * set to false to dispatch child output via nodemon events rather than forwarding directly
   *
   * @default true
   */
  stdout?: boolean;
  /**
   * show detail on what is causing restarts
   *
   * @default false
   */
  verbose?: boolean;
  /**
   * Chokidar watcher configuration options
   */
  watchOptions?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Watch directory or file.  One entry per watched value.  Wildcards are allowed.
   */
  watch?: PathPattern | PathPattern[];
  [k: string]: unknown | undefined;
}
/**
 * Configuration for quikrun, a CLI tool to run code files instantly without typing complex commands in terminal.
 */
export interface Quikrun {
  /**
   * Path to the JSON schema
   */
  $schema?: string;
  /**
   * Custom shell to run commands in
   */
  shell?:
    | string
    /**
     * Platform-specific custom shells
     */
    | {
        /**
         * Custom shell for Windows
         */
        win?: string;
        /**
         * Custom shell for Linux
         */
        linux?: string;
        /**
         * Custom shell for macOS (Darwin)
         */
        darwin?: string;
      };
  /**
   * Clear the terminal before executing commands
   *
   * @default true
   */
  clear_terminal?: boolean;
  /**
   * Show time taken to execute the script
   *
   * @default true
   */
  show_time_took?: boolean;
  /**
   * Show the actual command that is being run
   *
   * @default true
   */
  show_command?: boolean;
  /**
   * Show the shell being used for execution
   *
   * @default true
   */
  show_shell?: boolean;
  /**
   * Show the divider line before command stdout/stderr
   *
   * @default true
   */
  show_divider?: boolean;
  /**
   * Directory to store temporary execution files
   *
   * @default null
   */
  temp_dir?: string | null;
  /**
   * Change directory to the folder containing the file before execution
   *
   * @default false
   */
  cd_to_file_dir?: boolean;
  /**
   * Keep generated binaries or temporary files after execution
   *
   * @default false
   */
  keep_artifacts?: boolean;
  /**
   * Controls closing behavior after execution
   */
  auto_close?:
    /**
     * always: close immediately, never: wait for Enter, on_success: close only on success
     */
    ('always' | 'never' | 'on_success') | number;
  /**
   * Command Templates by file extension
   */
  commands?: {
    [k: string]: CommandValue | undefined;
  };
}
export interface CompileRun {
  /**
   * Command template to compile the file before running (e.g. 'g++ {file} -o {out}')
   */
  compile?: string;
  /**
   * Command template to execute the compiled binary (e.g. '{out}')
   */
  run?: string;
}
export interface ShellFamilySpecific {
  /**
   * Command for POSIX shells (bash, zsh, sh, etc.)
   */
  posix?:
    | CommandValue
    | (OsSpecific & {
        cmd?: never;
        compile?: never;
        posix?: never;
        pwsh?: never;
        run?: never;
      });
  /**
   * Command for Windows Command Prompt (cmd.exe)
   */
  cmd?:
    | CommandValue
    | (OsSpecific & {
        cmd?: never;
        compile?: never;
        posix?: never;
        pwsh?: never;
        run?: never;
      });
  /**
   * Command for PowerShell Core (pwsh)
   */
  pwsh?:
    | CommandValue
    | (OsSpecific & {
        cmd?: never;
        compile?: never;
        posix?: never;
        pwsh?: never;
        run?: never;
      });
}
export interface OsSpecific {
  /**
   * Command for Linux
   */
  linux?: CommandValue;
  /**
   * Command for macOS (Darwin)
   */
  darwin?: CommandValue;
  /**
   * Command for Windows
   */
  win?: CommandValue;
}
