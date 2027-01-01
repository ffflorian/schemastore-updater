/* eslint-disable */

export type PreCommitHooks = [
  {
    /**
     * id of the hook - used in pre-commit-config.yaml.
     */
    id: string;
    /**
     * name of the hook - shown during hook execution.
     */
    name: string;
    /**
     * entry point - the executable to run. Can also contain arguments that will not be overridden such as `entry: autopep8 -i`.
     */
    entry: string;
    /**
     * language of the hook - tells pre-commit how to install the hook.
     */
    language: Language;
    /**
     * (optional) allows the hook to be referenced using an additional id.
     */
    alias?: string;
    /**
     * (optional) the pattern of files to run on.
     *
     * @default ""
     */
    files?: string;
    /**
     * (optional) exclude files that were matched by files.
     *
     * @default "^$"
     */
    exclude?: string;
    /**
     * (optional) list of file types to run on (AND).
     *
     * @default ["file"]
     */
    types?: FileTypes;
    /**
     * (optional) list of file types to run on (OR).
     *
     * @default []
     */
    types_or?: FileTypes;
    /**
     * (optional) pattern of files to exclude.
     *
     * @default []
     */
    exclude_types?: FileTypes;
    /**
     * (optional) a list of dependencies that will be installed in the environment where this hook gets run. One useful application is to install plugins for hooks such as eslint.
     */
    additional_dependencies?: string[];
    /**
     * (optional) if true this hook will run even if there are no matching files.
     *
     * @default false
     */
    always_run?: boolean;
    /**
     * (optional) if true pre-commit will stop running hooks if this hook fails.
     *
     * @default false
     */
    fail_fast?: boolean;
    /**
     * (optional) if true, forces the output of the hook to be printed even when the hook passes.
     *
     * @default false
     */
    verbose?: boolean;
    /**
     * (optional) if false no filenames will be passed to the hook.
     *
     * @default true
     */
    pass_filenames?: boolean;
    /**
     * (optional) if true this hook will execute using a single process instead of in parallel.
     *
     * @default false
     */
    require_serial?: boolean;
    /**
     * (optional) description of the hook. Used for metadata purposes only.
     *
     * @default ""
     */
    description?: string;
    /**
     * (optional) see Overriding language version at https://pre-commit.com/#overriding-language-version
     *
     * @default "default"
     */
    language_version?: string;
    /**
     * (optional) if present, the hook output will additionally be written to a file.
     */
    log_file?: string;
    /**
     * (optional) allows one to indicate a minimum compatible pre-commit version.
     *
     * @default "0"
     */
    minimum_pre_commit_version?: string;
    /**
     * (optional) list of additional parameters to pass to the hook.
     *
     * @default []
     */
    args?: string[];
    /**
     * (optional) confines the hook to the commit, merge-commit, push, prepare-commit-msg, commit-msg, post-checkout, post-commit, post-merge, post-rewrite, or manual stage. See Confining hooks to run at certain stages in https://pre-commit.com/#confining-hooks-to-run-at-certain-stages
     */
    stages?: Stages;
  },
  ...{
    /**
     * id of the hook - used in pre-commit-config.yaml.
     */
    id: string;
    /**
     * name of the hook - shown during hook execution.
     */
    name: string;
    /**
     * entry point - the executable to run. Can also contain arguments that will not be overridden such as `entry: autopep8 -i`.
     */
    entry: string;
    /**
     * language of the hook - tells pre-commit how to install the hook.
     */
    language: Language;
    /**
     * (optional) allows the hook to be referenced using an additional id.
     */
    alias?: string;
    /**
     * (optional) the pattern of files to run on.
     *
     * @default ""
     */
    files?: string;
    /**
     * (optional) exclude files that were matched by files.
     *
     * @default "^$"
     */
    exclude?: string;
    /**
     * (optional) list of file types to run on (AND).
     *
     * @default ["file"]
     */
    types?: FileTypes;
    /**
     * (optional) list of file types to run on (OR).
     *
     * @default []
     */
    types_or?: FileTypes;
    /**
     * (optional) pattern of files to exclude.
     *
     * @default []
     */
    exclude_types?: FileTypes;
    /**
     * (optional) a list of dependencies that will be installed in the environment where this hook gets run. One useful application is to install plugins for hooks such as eslint.
     */
    additional_dependencies?: string[];
    /**
     * (optional) if true this hook will run even if there are no matching files.
     *
     * @default false
     */
    always_run?: boolean;
    /**
     * (optional) if true pre-commit will stop running hooks if this hook fails.
     *
     * @default false
     */
    fail_fast?: boolean;
    /**
     * (optional) if true, forces the output of the hook to be printed even when the hook passes.
     *
     * @default false
     */
    verbose?: boolean;
    /**
     * (optional) if false no filenames will be passed to the hook.
     *
     * @default true
     */
    pass_filenames?: boolean;
    /**
     * (optional) if true this hook will execute using a single process instead of in parallel.
     *
     * @default false
     */
    require_serial?: boolean;
    /**
     * (optional) description of the hook. Used for metadata purposes only.
     *
     * @default ""
     */
    description?: string;
    /**
     * (optional) see Overriding language version at https://pre-commit.com/#overriding-language-version
     *
     * @default "default"
     */
    language_version?: string;
    /**
     * (optional) if present, the hook output will additionally be written to a file.
     */
    log_file?: string;
    /**
     * (optional) allows one to indicate a minimum compatible pre-commit version.
     *
     * @default "0"
     */
    minimum_pre_commit_version?: string;
    /**
     * (optional) list of additional parameters to pass to the hook.
     *
     * @default []
     */
    args?: string[];
    /**
     * (optional) confines the hook to the commit, merge-commit, push, prepare-commit-msg, commit-msg, post-checkout, post-commit, post-merge, post-rewrite, or manual stage. See Confining hooks to run at certain stages in https://pre-commit.com/#confining-hooks-to-run-at-certain-stages
     */
    stages?: Stages;
  }[]
];
export type Language =
  | 'conda'
  | 'coursier'
  | 'dart'
  | 'docker'
  | 'docker_image'
  | 'dotnet'
  | 'fail'
  | 'golang'
  | 'haskell'
  | 'julia'
  | 'lua'
  | 'node'
  | 'perl'
  | 'python'
  | 'python_venv'
  | 'r'
  | 'ruby'
  | 'rust'
  | 'swift'
  | 'pygrep'
  | 'script'
  | 'system'
  | 'unsupported'
  | 'unsupported_script'
  | (string & {});
export type FileType =
  | 'adobe-illustrator'
  | 'alpm'
  | 'apinotes'
  | 'asar'
  | 'asciidoc'
  | 'ash'
  | 'asm'
  | 'aspectj'
  | 'astro'
  | 'audio'
  | 'avif'
  | 'avro-schema'
  | 'awk'
  | 'babelrc'
  | 'bash'
  | 'batch'
  | 'bats'
  | 'bazel'
  | 'bazelrc'
  | 'beancount'
  | 'bib'
  | 'binary'
  | 'bitbake'
  | 'bitmap'
  | 'bowerrc'
  | 'browserslistrc'
  | 'bzip2'
  | 'bzip3'
  | 'c'
  | 'c#'
  | 'c#script'
  | 'c++'
  | 'c2hs'
  | 'cargo'
  | 'cargo-lock'
  | 'cbsd'
  | 'clojure'
  | 'clojurescript'
  | 'cmake'
  | 'codespellrc'
  | 'coffee'
  | 'coveragerc'
  | 'crystal'
  | 'csh'
  | 'cson'
  | 'csproj'
  | 'css'
  | 'csslintrc'
  | 'csv'
  | 'cuda'
  | 'cue'
  | 'cylc'
  | 'cython'
  | 'dart'
  | 'dash'
  | 'dbc'
  | 'def'
  | 'diff'
  | 'directory'
  | 'dockerfile'
  | 'dockerignore'
  | 'dotenv'
  | 'dtd'
  | 'editorconfig'
  | 'edn'
  | 'ejs'
  | 'ejson'
  | 'elixir'
  | 'elm'
  | 'entitlements'
  | 'eot'
  | 'eps'
  | 'erb'
  | 'erlang'
  | 'executable'
  | 'expect'
  | 'f#'
  | 'f#script'
  | 'file'
  | 'fish'
  | 'fits'
  | 'flake8'
  | 'fortran'
  | 'fsproj'
  | 'gdscript'
  | 'gemfile-lock'
  | 'geojson'
  | 'ggb'
  | 'gherkin'
  | 'gif'
  | 'gitattributes'
  | 'gitconfig'
  | 'gitignore'
  | 'gitlint'
  | 'gitmodules'
  | 'gleam'
  | 'go'
  | 'go-mod'
  | 'go-sum'
  | 'gotmpl'
  | 'gpx'
  | 'graphql'
  | 'groovy'
  | 'gyb'
  | 'gyp'
  | 'gzip'
  | 'handlebars'
  | 'haskell'
  | 'hcl'
  | 'header'
  | 'hgrc'
  | 'hlsl'
  | 'html'
  | 'icalendar'
  | 'icns'
  | 'icon'
  | 'idl'
  | 'idris'
  | 'image'
  | 'inc'
  | 'ini'
  | 'inl'
  | 'ino'
  | 'inx'
  | 'ipxe'
  | 'isort'
  | 'jade'
  | 'jar'
  | 'java'
  | 'java-properties'
  | 'javascript'
  | 'jbuilder'
  | 'jenkins'
  | 'jinja'
  | 'jpeg'
  | 'jshintrc'
  | 'json'
  | 'json5'
  | 'jsonld'
  | 'jsonnet'
  | 'jsx'
  | 'julia'
  | 'jupyter'
  | 'kml'
  | 'kotlin'
  | 'ksh'
  | 'lazarus'
  | 'lazarus-form'
  | 'lean'
  | 'lektor'
  | 'lektorproject'
  | 'less'
  | 'liquid'
  | 'literate-haskell'
  | 'lua'
  | 'luau'
  | 'm4'
  | 'magik'
  | 'mailmap'
  | 'makefile'
  | 'manifest'
  | 'map'
  | 'markdown'
  | 'mdx'
  | 'mention-bot'
  | 'meson'
  | 'meson-options'
  | 'metal'
  | 'mib'
  | 'modulemap'
  | 'msbuild'
  | 'musescore'
  | 'mustache'
  | 'myst'
  | 'ngdoc'
  | 'nim'
  | 'nimble'
  | 'nix'
  | 'non-executable'
  | 'npmignore'
  | 'nunjucks'
  | 'nushell'
  | 'objective-c'
  | 'objective-c++'
  | 'ocaml'
  | 'otf'
  | 'p12'
  | 'pascal'
  | 'pdbrc'
  | 'pdf'
  | 'pem'
  | 'perl'
  | 'php'
  | 'php7'
  | 'php8'
  | 'pipfile-lock'
  | 'piskel'
  | 'pkgbuild'
  | 'plain-text'
  | 'plantuml'
  | 'plist'
  | 'png'
  | 'poetry-lock'
  | 'pofile'
  | 'pom'
  | 'powershell'
  | 'ppm'
  | 'prettierignore'
  | 'prisma'
  | 'proto'
  | 'pug'
  | 'puppet'
  | 'purescript'
  | 'pyi'
  | 'pylintrc'
  | 'pypirc'
  | 'pyproj'
  | 'pyproject'
  | 'python'
  | 'python2'
  | 'python3'
  | 'pyz'
  | 'qml'
  | 'quarto'
  | 'r'
  | 'relax-ng'
  | 'resx'
  | 'robot'
  | 'rst'
  | 'ruby'
  | 'rust'
  | 'salt'
  | 'salt-lint'
  | 'sas'
  | 'sass'
  | 'sbt'
  | 'scala'
  | 'scheme'
  | 'scons'
  | 'scss'
  | 'sh'
  | 'shell'
  | 'sln'
  | 'slnx'
  | 'socket'
  | 'solidity'
  | 'spec'
  | 'sql'
  | 'stylus'
  | 'svelte'
  | 'svg'
  | 'swf'
  | 'swift'
  | 'swiftdeps'
  | 'symlink'
  | 'system-verilog'
  | 'tar'
  | 'tcsh'
  | 'templ'
  | 'terraform'
  | 'tex'
  | 'text'
  | 'textproto'
  | 'thrift'
  | 'tiff'
  | 'tiltfile'
  | 'toml'
  | 'ts'
  | 'tsv'
  | 'tsx'
  | 'ttf'
  | 'twig'
  | 'twisted'
  | 'txsprofile'
  | 'urdf'
  | 'uv-lock'
  | 'vala'
  | 'vb'
  | 'vbproj'
  | 'vcxproj'
  | 'vdx'
  | 'verilog'
  | 'vhdl'
  | 'vim'
  | 'vtl'
  | 'vue'
  | 'wav'
  | 'webp'
  | 'wheel'
  | 'wixproj'
  | 'wkt'
  | 'woff'
  | 'woff2'
  | 'wsdl'
  | 'wsgi'
  | 'wxi'
  | 'wxl'
  | 'wxs'
  | 'xacro'
  | 'xaml'
  | 'xcconfig'
  | 'xcodebuild'
  | 'xcprivacy'
  | 'xcscheme'
  | 'xcsettings'
  | 'xctestplan'
  | 'xcworkspacedata'
  | 'xhtml'
  | 'xliff'
  | 'xml'
  | 'xquery'
  | 'xsd'
  | 'xsl'
  | 'yaml'
  | 'yamlld'
  | 'yamllint'
  | 'yang'
  | 'yin'
  | 'zcml'
  | 'zig'
  | 'zip'
  | 'zpt'
  | 'zsh'
  | (string & {});
export type FileTypes = FileType[];
export type Stage =
  | 'commit'
  | 'merge-commit'
  | 'push'
  | 'prepare-commit-msg'
  | 'commit-msg'
  | 'post-checkout'
  | 'post-commit'
  | 'post-merge'
  | 'post-rewrite'
  | 'pre-commit'
  | 'pre-merge-commit'
  | 'pre-push'
  | 'pre-rebase'
  | 'manual';
export type Stages = Stage[];
