/* eslint-disable */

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
export type Color = ColorPreset | (ColorHex & {});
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
      labelColor?: Color;
      /**
       * badge value text (URL-encoding needed for spaces or special characters, default: duplication %)
       */
      status?: string;
      /**
       * badge color (name or RGB code without #, default: green if beneath threshold, red if above threshold, grey if threshold not set); see https://github.com/badgen/badgen/blob/master/src/color-presets.ts
       */
      color?: Color;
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
