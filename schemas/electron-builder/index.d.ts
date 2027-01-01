/* eslint-disable */

export type AllPublishOptions =
  | GithubOptions
  | GitlabOptions
  | S3Options
  | SpacesOptions
  | GenericServerOptions
  | CustomPublishOptions
  | KeygenOptions
  | SnapStoreOptions
  | BitbucketOptions
  | string;
export type ArchType = 'arm64' | 'armv7l' | 'ia32' | 'universal' | 'x64';

export interface ElectronBuilder {
  /**
   * The function (or path to file or module id) to be run after all artifacts are built.
   * Receives a {@link BuildResult}. May return an array of additional file paths to publish.
   *
   * For file/module setup, see {@link beforePack}.
   */
  afterAllArtifactBuild?: unknown;
  /**
   * The function (or path to file or module id) to be run after the prebuilt Electron binary has been extracted to the output directory.
   * Receives an {@link AfterExtractContext}. For file/module setup, see {@link beforePack}.
   */
  afterExtract?: unknown;
  /**
   * The function (or path to file or module id) to be run after pack but before pack into distributable format and sign.
   * Receives an {@link AfterPackContext}. For file/module setup, see {@link beforePack}.
   */
  afterPack?: unknown;
  /**
   * The function (or path to file or module id) to be run after pack and sign but before pack into distributable format.
   * Receives an {@link AfterPackContext}. For file/module setup, see {@link beforePack}.
   */
  afterSign?: unknown;
  /**
   * Whether production dependencies that cannot be resolved during node-module collection are
   * allowed — i.e. whether the build should continue with a warning instead of failing.
   *
   * During collection every production dependency must resolve to an installed package on disk. A
   * dependency that does not resolve (`cannot find path for dependency` / `dependency not found on
   * disk`) is not bundled, which typically breaks the packaged app at runtime with
   * `MODULE_NOT_FOUND`.
   *
   * - `true` (or omitted — the v26 default): missing production dependencies are only logged as
   *   warnings, keeping the historical behavior of the stable 26.x line. (electron-builder 27+
   *   defaults to `false` and fails the build instead.)
   * - `false` or `null`: the build fails after dependency collection completes, reporting the
   *   **complete** list of missing production dependencies at once.
   * - `string[]`: the listed dependency names are allowed to be missing; any other missing
   *   production dependency fails the build. Entries match the package name of the reported
   *   `name@version` entry (e.g. `some-native-module`, `@scope/pkg`), or an exact `name@version`
   *   string to allow only that resolved version to be missing.
   *
   * Missing *optional* dependencies (declared in `optionalDependencies`, e.g. `fsevents` on
   * Linux/Windows, or platform-specific packages) are always allowed and never fail the build.
   *
   * @default true
   */
  allowMissingDependencies?: string[] | null | boolean;
  /**
   * Alpine Linux APK package options. Produces an `.apk` archive installable via `apk add`.
   */
  apk?: LinuxTargetSpecificOptions | null;
  /**
   * The application id. Used as [CFBundleIdentifier](https://developer.apple.com/library/ios/documentation/General/Reference/InfoPlistKeyReference/Articles/CoreFoundationKeys.html#//apple_ref/doc/uid/20001431-102070) for MacOS and as
   * [Application User Model ID](https://msdn.microsoft.com/en-us/library/windows/desktop/dd378459(v=vs.85).aspx) for Windows (NSIS target only, Squirrel.Windows not supported). It is strongly recommended that an explicit ID is set.
   *
   * @default "com.electron.${name}"
   */
  appId?: null | string;
  /**
   * AppImage options. AppImage is a portable application format that bundles the app
   * and its dependencies into a single self-contained executable that runs on most
   * Linux distributions without installation.
   */
  appImage?: AppImageOptions | null;
  /**
   * Windows Store (AppX) package options.
   */
  appx?: AppXOptions | null;
  /**
   * The function (or path to file or module id) to be run after Appx manifest created on disk - not packed into .appx package yet.
   */
  appxManifestCreated?: unknown;
  /**
   * The function (or path to file or module id) to be run when an individual artifact build completes.
   * Receives an {@link ArtifactCreated}. For file/module setup, see {@link beforePack}.
   */
  artifactBuildCompleted?: unknown;
  /**
   * The function (or path to file or module id) to be run when an individual artifact build starts.
   * Receives an {@link ArtifactBuildStarted}. For file/module setup, see {@link beforePack}.
   */
  artifactBuildStarted?: unknown;
  /**
   * The [artifact file name template](https://www.electron.build/configuration#artifact-file-name-template). Defaults to `${productName}-${version}.${ext}` (some target can have other defaults, see corresponding options).
   */
  artifactName?: null | string;
  /**
   * Whether to package the application's source code into an archive, using [Electron's archive format](http://electron.atom.io/docs/tutorial/application-packaging/).
   *
   * Node modules, that must be unpacked, will be detected automatically, you don't need to explicitly set [asarUnpack](#asarUnpack) - please file an issue if this doesn't work.
   *
   * @default true
   */
  asar?: AsarOptions | null | boolean;
  /**
   * A [glob patterns](https://www.electron.build/file-patterns) relative to the [app directory](#directories), which specifies which files to unpack when creating the [asar](http://electron.atom.io/docs/tutorial/application-packaging/) archive.
   */
  asarUnpack?: string[] | null | string;
  /**
   * The function (or path to file or module id) to be run before dependencies are installed or rebuilt. Works when `npmRebuild` is set to `true`. Resolving to `false` will skip dependencies install or rebuild.
   *
   * If provided and `node_modules` are missing, it will not invoke production dependencies check.
   */
  beforeBuild?: unknown;
  /**
   * The function (or path to file or module id) to be run before pack.
   * Receives a {@link BeforePackContext}.
   *
   * Can be specified inline as a function in JavaScript configs:
   * ```js
   * // electron-builder.config.js
   * module.exports = {
   *   beforePack: async (context) => {
   *     // your code
   *   }
   * }
   * ```
   *
   * Or as a path to a module that exports the function as its default export:
   * ```json
   * { "build": { "beforePack": "./myBeforePackHook.js" } }
   * ```
   * ```js
   * // myBeforePackHook.js
   * exports.default = async function(context) {
   *   // your custom code
   * }
   * ```
   */
  beforePack?: unknown;
  /**
   * Whether to build the application native dependencies from source.
   *
   * @default false
   */
  buildDependenciesFromSource?: boolean;
  /**
   * The build number. Maps to the `--iteration` flag for builds using FPM on Linux.
   * If not defined, then it will fallback to `BUILD_NUMBER` or `TRAVIS_BUILD_NUMBER` or `APPVEYOR_BUILD_NUMBER` or `CIRCLE_BUILD_NUM` or `BUILD_BUILDNUMBER` or `CI_PIPELINE_IID` env.
   */
  buildNumber?: null | string;
  /**
   * The build version. Maps to the `CFBundleVersion` on macOS, and `FileVersion` metadata property on Windows. Defaults to the `version`.
   * If `buildVersion` is not defined and `buildNumber` (or one of the `buildNumber` envs) is defined, it will be used as a build version (`version.buildNumber`).
   */
  buildVersion?: null | string;
  /**
   * The compression level. If you want to rapidly test build, `store` can reduce build time significantly. `maximum` doesn't lead to noticeable size difference, but increase build time.
   *
   * @default "normal"
   */
  compression?: 'maximum' | 'normal' | 'store' | null;
  /**
   * [Experimental] Configuration for concurrent builds.
   */
  concurrency?: Concurrency | null;
  /**
   * The human-readable copyright line for the app.
   *
   * @default "Copyright © year ${author}"
   */
  copyright?: null | string;
  cscKeyPassword?: null | string;
  cscLink?: null | string;
  /**
   * Debian package options. Targets Debian, Ubuntu, and Debian-based distributions.
   * Produces a `.deb` archive installable via `dpkg -i` or `apt install`.
   */
  deb?: DebOptions | null;
  /**
   * The default architecture to build for when no `--arch` flag is specified.
   * Defaults to the current machine's architecture.
   */
  defaultArch?: string;
  /**
   * Whether to infer update channel from application version pre-release components. e.g. if version `0.12.1-alpha.1`, channel will be set to `alpha`. Otherwise to `latest`.
   * This does *not* apply to github publishing, which will [never auto-detect the update channel](https://github.com/electron-userland/electron-builder/issues/8589).
   *
   * @default true
   */
  detectUpdateChannel?: boolean;
  /**
   * Directories for build resources
   */
  directories?: MetadataDirectories | null;
  /**
   * Whether to skip ASAR integrity hash computation. Useful for custom electron forks with encrypted ASAR support where the header is not readable by standard tools.
   *
   * @default false
   */
  disableAsarIntegrity?: boolean;
  /**
   * Whether to exclude all default ignored files(https://www.electron.build/contents#files) and options. Defaults to `false`.
   *
   * @default false
   */
  disableDefaultIgnoredFiles?: null | boolean;
  /**
   * Whether to disable sanity check asar package (useful for custom electron forks that implement their own encrypted integrity validation)
   *
   * @default false
   */
  disableSanityCheckAsar?: boolean;
  /**
   * macOS DMG options.
   */
  dmg?: DmgOptions | null;
  /**
   * Whether to download the alternate FFmpeg library from Electron's release assets and replace the default FFmpeg library prior to signing
   */
  downloadAlternateFFmpeg?: boolean;
  /**
   * The branding used by Electron's distributables. This is needed if a fork has modified Electron's BRANDING.json file.
   */
  electronBranding?: ElectronBrandingOptions;
  /**
   * Whether to use [electron-compile](http://github.com/electron/electron-compile) to compile app. Defaults to `true` if `electron-compile` in the dependencies. And `false` if in the `devDependencies` or doesn't specified.
   */
  electronCompile?: boolean;
  /**
   * The function (or path to file or module id) to be run when staging the electron artifact environment.
   * Returns the path to custom Electron build (e.g. `~/electron/out/R`) or folder of electron zips.
   *
   * Zip files must follow the pattern `electron-v${version}-${platformName}-${arch}.zip`, otherwise it will be assumed to be an unpacked Electron app directory
   */
  electronDist?: unknown;
  /**
   * The [electron-download](https://github.com/electron-userland/electron-download#usage) options. (legacy)
   * Alternatively, you can use [electron/get](https://github.com/electron/get#usage) options.
   *
   * `checksums` (a map of artifact file name → SHA-256 hex) makes checksum validation fully offline —
   * without it, `@electron/get` fetches `SHASUMS256.txt` from the network on every build, even when the
   * artifact itself is already cached. When `checksums` is not configured, electron-builder automatically
   * picks up a locally seeded `SHASUMS256.txt-<version>` (or `SHASUMS256.txt`) file at the root of the
   * Electron cache directory. See the
   * [air-gapped / offline builds guide](https://www.electron.build/tutorials/offline-air-gapped-builds).
   */
  electronDownload?:
    | (ElectronDownloadOptions & {
        force?: never;
        mirrorOptions?: never;
        unsafelyDisableChecksums?: never;
      })
    | (ElectronGetOptions & {
        arch?: never;
        cache?: never;
        customDir?: never;
        customFilename?: never;
        isVerifyChecksum?: never;
        mirror?: never;
        platform?: never;
        strictSSL?: never;
        version?: never;
      })
    | null;
  /**
   * Options to pass to `@electron/fuses`
   * Ref: https://github.com/electron/fuses
   */
  electronFuses?: FuseOptionsV1 | null;
  /**
   * The electron locales to keep. By default, all Electron locales used as-is.
   */
  electronLanguages?: string[] | string;
  /**
   * The [electron-updater compatibility](https://www.electron.build/auto-update#compatibility) semver range.
   */
  electronUpdaterCompatibility?: null | string;
  /**
   * The version of electron you are packaging for. Defaults to version of `electron`, `electron-prebuilt` or `electron-prebuilt-compile` dependency.
   */
  electronVersion?: null | string;
  /**
   * The executable name. Defaults to `productName`
   * Note: Except for Linux, where this would constitute a breaking change in previous behavior and lead to both invalid executable names and Desktop files. Ref comments in: https://github.com/electron-userland/electron-builder/pull/9068
   */
  executableName?: null | string;
  /**
   * The name of a built-in configuration preset (currently, only `react-cra` is supported) or any number of paths to config files (relative to project dir).
   *
   * The latter allows to mixin a config from multiple other configs, as if you `Object.assign` them, but properly combine `files` glob patterns.
   *
   * If `react-scripts` in the app dependencies, `react-cra` will be set automatically. Set to `null` to disable automatic detection.
   */
  extends?: string[] | null | string;
  /**
   * The same as [extraResources](#extraresources) but copy into the app's content directory (`Contents` for MacOS, root directory for Linux and Windows).
   */
  extraFiles?: FileSet | (FileSet | string)[] | null | string;
  /**
   * Inject properties to `package.json`.
   */
  extraMetadata?: unknown;
  /**
   * A [glob patterns](https://www.electron.build/file-patterns) relative to the project directory, when specified, copy the file or directory with matching names directly into the app's resources directory (`Contents/Resources` for MacOS, `resources` for Linux and Windows).
   *
   * File patterns (and support for `from` and `to` fields) the same as for [files](#files).
   */
  extraResources?: FileSet | (FileSet | string)[] | null | string;
  /**
   * The file associations.
   */
  fileAssociations?: FileAssociation | FileAssociation[];
  /**
   * A [glob patterns](https://www.electron.build/file-patterns) relative to the [app directory](https://www.electron.build/configuration#directories), which specifies which files to include when copying files to create the package.
   *
   * Defaults to:
   * ```json
   * [
   * "**\/*",
   * "!**\/node_modules/*\/{CHANGELOG.md,README.md,README,readme.md,readme}",
   * "!**\/node_modules/*\/{test,__tests__,tests,powered-test,example,examples}",
   * "!**\/node_modules/*.d.ts",
   * "!**\/node_modules/.bin",
   * "!**\/*.{iml,o,hprof,orig,pyc,pyo,rbc,swp,csproj,sln,xproj}",
   * "!.editorconfig",
   * "!**\/._*",
   * "!**\/{.DS_Store,.git,.hg,.svn,CVS,RCS,SCCS,.gitignore,.gitattributes}",
   * "!**\/{__pycache__,thumbs.db,.flowconfig,.idea,.vs,.nyc_output}",
   * "!**\/{appveyor.yml,.travis.yml,circle.yml}",
   * "!**\/{npm-debug.log,yarn.lock,.yarn-integrity,.yarn-metadata.json}"
   * ]
   * ```
   *
   * Development dependencies are never copied in any case. You don't need to ignore it explicitly. Hidden files are not ignored by default, but all files that should be ignored, are ignored by default.
   *
   * Default pattern \`**\/*\` **is not added to your custom** if some of your patterns is not ignore (i.e. not starts with `!`). `package.json` and \`**\/node_modules/**\/*` (only production dependencies will be copied) is added to your custom in any case. All default ignores are added in any case — you don't need to repeat it if you configure own patterns.
   *
   * May be specified in the platform options (e.g. in the [mac](https://www.electron.build/mac)).
   *
   * You may also specify custom source and destination directories by using `FileSet` objects instead of simple glob patterns.
   *
   * ```json
   * [
   * {
   * "from": "path/to/source",
   * "to": "path/to/destination",
   * "filter": ["**\/*", "!foo/*.js"]
   * }
   * ]
   * ```
   *
   * You can use [file macros](https://www.electron.build/file-patterns#file-macros) in the `from` and `to` fields as well. `from` and `to` can be files and you can use this to [rename](https://github.com/electron-userland/electron-builder/issues/1119) a file while packaging.
   */
  files?: FileSet | (FileSet | string)[] | null | string;
  /**
   * Flatpak options. Flatpak is a sandboxed application distribution format for Linux
   * that runs in a controlled environment and is distributed via [Flathub](https://flathub.org/)
   * or other Flatpak repositories.
   */
  flatpak?: FlatpakOptions | null;
  /**
   * Whether to fail if the application is not signed (to prevent unsigned app if code signing configuration is not correct).
   *
   * @default false
   */
  forceCodeSigning?: boolean;
  /**
   * The framework name. One of `electron`, `proton`, `libui`. Defaults to `electron`.
   */
  framework?: null | string;
  /**
   * FreeBSD package options. Produces a `.pkg` archive for the FreeBSD `pkg` package manager.
   */
  freebsd?: LinuxTargetSpecificOptions | null;
  /**
   * Please see [Building and Releasing using Channels](https://github.com/electron-userland/electron-builder/issues/1182#issuecomment-324947139).
   *
   * @default false
   */
  generateUpdatesFilesForAllChannels?: boolean;
  icon?: null | string;
  /**
   * Whether to include PDB files.
   *
   * @default false
   */
  includePdb?: boolean;
  /**
   * *libui-based frameworks only* The version of LaunchUI you are packaging for. Applicable for Windows only. Defaults to version suitable for used framework version.
   */
  launchUiVersion?: null | string | boolean;
  /**
   * General Linux build options shared across all Linux targets (icon, category, desktop entry,
   * executable name, etc.). Target-specific compression and packaging options live in the
   * per-format interfaces (`DebOptions`, `RpmOptions`, `PacmanOptions`, etc.).
   */
  linux?: LinuxConfiguration | null;
  /**
   * Options related to how build macOS targets.
   */
  mac?: MacConfiguration | null;
  /**
   * MAS (Mac Application Store) options.
   */
  mas?: MasConfiguration | null;
  /**
   * MAS (Mac Application Store) development options (`mas-dev` target).
   */
  masDev?: MasConfiguration | null;
  /**
   * MSI package options.
   */
  msi?: MsiOptions | null;
  /**
   * The function (or path to file or module id) to be run after MSI project created on disk - not packed into .msi package yet.
   */
  msiProjectCreated?: unknown;
  /**
   * MSI-wrapped installer options.
   */
  msiWrapped?: MsiWrappedOptions | null;
  /**
   * Use `legacy` app-builder binary for installing native dependencies, or `@electron/rebuild` in `sequential` or `parallel` compilation modes.
   *
   * @default "sequential"
   */
  nativeRebuilder?: 'legacy' | 'parallel' | 'sequential' | null;
  /**
   * Whether to execute `node-gyp rebuild` before starting to package the app.
   *
   * Don't [use](https://github.com/electron-userland/electron-builder/issues/683#issuecomment-241214075) [npm](http://electron.atom.io/docs/tutorial/using-native-node-modules/#using-npm) (neither `.npmrc`) for configuring electron headers. Use `electron-builder node-gyp-rebuild` instead.
   *
   * @default false
   */
  nodeGypRebuild?: boolean;
  /**
   * *libui-based frameworks only* The version of NodeJS you are packaging for.
   * You can set it to `current` to set the Node.js version that you use to run.
   */
  nodeVersion?: null | string;
  /**
   * Additional command line arguments to use when installing app native deps.
   */
  npmArgs?: string[] | null | string;
  /**
   * Whether to [rebuild](https://docs.npmjs.com/cli/rebuild) native dependencies before starting to package the app.
   *
   * @default true
   */
  npmRebuild?: boolean;
  /**
   * NSIS installer options.
   */
  nsis?: NsisOptions | null;
  /**
   * NSIS web installer options (downloads app package at install time).
   */
  nsisWeb?: NsisWebOptions | null;
  /**
   * The function (or path to file or module id) to be [run on each node module](#onnodemodulefile) file. Returning `true`/`false` will determine whether to force include or to use the default copier logic
   */
  onNodeModuleFile?: unknown;
  /**
   * Solaris IPS package options. Produces a `.p5p` archive for the Solaris Image Packaging
   * System (`pkg`).
   */
  p5p?: LinuxTargetSpecificOptions | null;
  /**
   * Pacman package options. Targets Arch Linux and Arch-based distributions
   * (Manjaro, EndeavourOS, etc.). Produces a `.pacman` archive installable via `pacman -U`.
   */
  pacman?: PacmanOptions | null;
  /**
   * macOS PKG options.
   */
  pkg?: PkgOptions | null;
  /**
   * Portable executable options (no installation required).
   */
  portable?: PortableOptions | null;
  /**
   * As [name](#metadata), but allows you to specify a product name for your executable which contains spaces and other special characters not allowed in the [name property](https://docs.npmjs.com/files/package.json#name).
   * If not specified inside of the `build` configuration, `productName` property defined at the top level of `package.json` is used. If not specified at the top level of `package.json`, [name property](https://docs.npmjs.com/files/package.json#name) is used.
   */
  productName?: null | string;
  /**
   * The URL protocol schemes.
   */
  protocols?: Protocol | Protocol[];
  /**
   * Publisher configuration. See [Auto Update](https://www.electron.build/publish) for more information.
   */
  publish?:
    | GithubOptions
    | GitlabOptions
    | S3Options
    | SpacesOptions
    | GenericServerOptions
    | CustomPublishOptions
    | KeygenOptions
    | SnapStoreOptions
    | BitbucketOptions
    | AllPublishOptions[]
    | null
    | string;
  /**
   * The release info. Intended for command line usage:
   *
   * ```
   * -c.releaseInfo.releaseNotes="new features"
   * ```
   */
  releaseInfo?: ReleaseInfo;
  /**
   * Whether to remove `keywords` field from `package.json` files.
   *
   * @default true
   */
  removePackageKeywords?: boolean;
  /**
   * Whether to remove `scripts` field from `package.json` files.
   *
   * @default true
   */
  removePackageScripts?: boolean;
  /**
   * RPM package options. Targets Fedora, Red Hat Enterprise Linux, SUSE, and related
   * distributions. Produces a `.rpm` archive installable via `rpm` or `dnf`.
   */
  rpm?: RpmOptions | null;
  /**
   * Flat snap configuration targeting core22 and older snap bases.
   */
  snap?: SnapOptions | null;
  /**
   * Snapcraft configuration. Prefer this over the deprecated `snap` field.
   *
   * Selects the snapcraft base and provides per-core options:
   * - `base: "core18" | "core20" | "core22"` — legacy builds; accepts the same options as `snap`
   * - `base: "core24"` — modern builds with the GNOME extension (recommended for new apps, requires Electron 25+)
   * - `base: "custom"` — pass an existing `snapcraft.yaml` through unchanged; no plugs, extensions,
   *   or desktop files are injected
   *
   * When both `snapcraft` and `snap` are set, `snapcraft` takes precedence.
   */
  snapcraft?: SnapcraftOptions | null;
  /**
   * Squirrel.Windows installer options. Requires the `electron-builder-squirrel-windows` dependency.
   */
  squirrelWindows?: SquirrelWindowsOptions | null;
  /**
   * The build target(s) for this platform. Can be a target name string, a {@link TargetConfiguration}
   * object, or an array of either. Available targets depend on the platform — see platform-specific
   * options (e.g. {@link MacConfiguration.target}, {@link WindowsConfiguration.target},
   * {@link LinuxConfiguration.target}).
   */
  target?: TargetConfiguration | (TargetConfiguration | string)[] | null | string;
  /**
   * Configuration of toolsets utilized by electron-builder
   */
  toolsets?: ToolsetConfig | null;
  /**
   * Options related to how build Windows targets.
   */
  win?: WindowsConfiguration | null;
  /**
   * JSON Schema for this document.
   */
  $schema?: null | string;
}
export interface LinuxTargetSpecificOptions {
  /**
   * File path to script to be passed to FPM for `--after-install` arg.
   */
  afterInstall?: null | string;
  /**
   * File path to script to be passed to FPM for `--after-remove` arg.
   */
  afterRemove?: null | string;
  /**
   * File path to custom AppArmor profile (Ubuntu 24+)
   */
  appArmorProfile?: null | string;
  /**
   * The [artifact file name template](https://www.electron.build/configuration#artifact-file-name-template).
   */
  artifactName?: null | string;
  /**
   * The [application category](https://specifications.freedesktop.org/menu-spec/latest/apa.html#main-category-registry).
   */
  category?: null | string;
  /**
   * The compression type passed to fpm. For `deb`, `rpm`, and `pacman` targets prefer the
   * typed per-format interfaces (`DebOptions`, `RpmOptions`, `PacmanOptions`) which narrow
   * this to only the values that fpm actually accepts for that format.
   *
   * @default "xz"
   */
  compression?: 'bzip2' | 'gz' | 'gzip' | 'xz' | 'xzmt' | 'zst' | 'zstd' | null;
  /**
   * Package dependencies.
   * `rpm` defaults to `["gtk3", "libnotify", "nss", "libXScrnSaver", "(libXtst or libXtst6)", "xdg-utils", "at-spi2-core", "(libuuid or libuuid1)"]`
   * `pacman` defaults to `["c-ares", "ffmpeg", "gtk3", "http-parser", "libevent", "libvpx", "libxslt", "libxss", "minizip", "nss", "re2", "snappy", "libnotify", "libappindicator-gtk3"]`
   */
  depends?: string[] | null;
  /**
   * As [description](https://www.electron.build/configuration#description) from application package.json, but allows you to specify different for Linux.
   */
  description?: null | string;
  /**
   * The [Desktop file](https://developer.gnome.org/documentation/guidelines/maintainer/integrating.html#desktop-files)
   */
  desktop?: LinuxDesktopFile | null;
  /**
   * The executable parameters. Pass to executableName
   */
  executableArgs?: string[] | null;
  /**
   * *Advanced only* The [fpm](https://fpm.readthedocs.io/en/latest/cli-reference.html) options.
   *
   * Example: `["--before-install=build/deb-preinstall.sh", "--after-upgrade=build/deb-postinstall.sh"]`
   */
  fpm?: string[] | null;
  icon?: string;
  maintainer?: null | string;
  /**
   * The mime types in addition to specified in the file associations. Use it if you don't want to register a new mime type, but reuse existing.
   */
  mimeTypes?: string[] | null;
  /**
   * The package category.
   */
  packageCategory?: null | string;
  /**
   * The name of the package.
   */
  packageName?: null | string;
  publish?:
    | GithubOptions
    | GitlabOptions
    | S3Options
    | SpacesOptions
    | GenericServerOptions
    | CustomPublishOptions
    | KeygenOptions
    | SnapStoreOptions
    | BitbucketOptions
    | AllPublishOptions[]
    | null
    | string;
  /**
   * The [short description](https://www.debian.org/doc/debian-policy/ch-controlfields.html#s-f-Description).
   */
  synopsis?: null | string;
  vendor?: null | string;
}
/**
 * Example Spec: https://specifications.freedesktop.org/desktop-entry-spec/latest/example.html
 */
export interface LinuxDesktopFile {
  /**
   * `[Desktop Actions <ActionName>]` metadata entries (name to value).
   *
   * Config Example:
   * ```js
   * desktopActions: {
   *    NewWindow: {
   *       Name: 'New Window',
   *       Exec: 'app --new-window',
   *    }
   * }
   * ```
   */
  desktopActions?: unknown;
  /**
   * `[Desktop Entry]` metadata entries (name to value). Overwrites default values calculated by electron-builder
   */
  entry?: unknown;
}
/**
 * [GitHub](https://help.github.com/articles/about-releases/) options.
 *
 * GitHub [personal access token](https://help.github.com/articles/creating-an-access-token-for-command-line-use/) is required. You can generate by going to [https://github.com/settings/tokens/new](https://github.com/settings/tokens/new). The access token should have the repo scope/permission.
 * Define `GH_TOKEN` environment variable.
 */
export interface GithubOptions {
  /**
   * The channel.
   *
   * @default "latest"
   */
  channel?: null | string;
  /**
   * The host (including the port if need).
   *
   * @default "github.com"
   */
  host?: null | string;
  /**
   * The owner.
   */
  owner?: null | string;
  /**
   * Whether to use private github auto-update provider if `GH_TOKEN` environment variable is defined. See [Private GitHub Update Repo](https://www.electron.build/auto-update#private-github-update-repo).
   */
  private?: null | boolean;
  /**
   * The protocol. GitHub Publisher supports only `https`.
   *
   * @default "https"
   */
  protocol?: 'http' | 'https' | null;
  /**
   * The provider. Must be `github`.
   */
  provider: 'github';
  /**
   * Whether to publish auto update info files.
   *
   * Auto update relies only on the first provider in the list (you can specify several publishers).
   * Thus, probably, there`s no need to upload the metadata files for the other configured providers. But by default will be uploaded.
   *
   * @default true
   */
  publishAutoUpdate?: boolean;
  publisherName?: string[] | null;
  /**
   * The type of release. By default `draft` release will be created.
   *
   * Also you can set release type using environment variable. If `EP_DRAFT`is set to `true` — `draft`, if `EP_PRE_RELEASE`is set to `true` — `prerelease`.
   *
   * @default "draft"
   */
  releaseType?: 'draft' | 'prerelease' | 'release' | null;
  /**
   * The repository name. [Detected automatically](#github-repository-and-bintray-package).
   */
  repo?: null | string;
  /**
   * Any custom request headers
   */
  requestHeaders?: OutgoingHttpHeaders;
  /**
   * If defined, sets the prefix of the tag name that comes before the semver number.
   * e.g. "v" in "v1.2.3" or "test" of "test1.2.3".
   * Overrides `vPrefixedTagName`
   */
  tagNamePrefix?: string;
  /**
   * Request timeout in milliseconds. (Default is 2 minutes; O is ignored)
   *
   * @default 120000
   */
  timeout?: null | number;
  /**
   * The access token to support auto-update from private github repositories. Never specify it in the configuration files. Only for [setFeedURL](https://www.electron.build/auto-update#appupdatersetfeedurloptions).
   */
  token?: null | string;
  updaterCacheDirName?: null | string;
  /**
   * Whether to use `v`-prefixed tag name.
   *
   * @default true
   */
  vPrefixedTagName?: boolean;
}
export interface OutgoingHttpHeaders {
  accept?: string[] | string;
  'accept-charset'?: string[] | string;
  'accept-encoding'?: string[] | string;
  'accept-language'?: string[] | string;
  'accept-ranges'?: string;
  'access-control-allow-credentials'?: string;
  'access-control-allow-headers'?: string;
  'access-control-allow-methods'?: string;
  'access-control-allow-origin'?: string;
  'access-control-expose-headers'?: string;
  'access-control-max-age'?: string;
  'access-control-request-headers'?: string;
  'access-control-request-method'?: string;
  age?: string;
  allow?: string;
  authorization?: string;
  'cache-control'?: string;
  'cdn-cache-control'?: string;
  connection?: string[] | string;
  'content-disposition'?: string;
  'content-encoding'?: string;
  'content-language'?: string;
  'content-length'?: string | number;
  'content-location'?: string;
  'content-range'?: string;
  'content-security-policy'?: string;
  'content-security-policy-report-only'?: string;
  'content-type'?: string;
  cookie?: string[] | string;
  date?: string;
  dav?: string[] | string;
  dnt?: string;
  etag?: string;
  expect?: string;
  expires?: string;
  forwarded?: string;
  from?: string;
  host?: string;
  'if-match'?: string;
  'if-modified-since'?: string;
  'if-none-match'?: string;
  'if-range'?: string;
  'if-unmodified-since'?: string;
  'last-modified'?: string;
  link?: string[] | string;
  location?: string;
  'max-forwards'?: string;
  origin?: string;
  pragma?: string[] | string;
  'proxy-authenticate'?: string[] | string;
  'proxy-authorization'?: string;
  'public-key-pins'?: string;
  'public-key-pins-report-only'?: string;
  range?: string;
  referer?: string;
  'referrer-policy'?: string;
  refresh?: string;
  'retry-after'?: string;
  'sec-websocket-accept'?: string;
  'sec-websocket-extensions'?: string[] | string;
  'sec-websocket-key'?: string;
  'sec-websocket-protocol'?: string[] | string;
  'sec-websocket-version'?: string;
  server?: string;
  'set-cookie'?: string[] | string;
  'strict-transport-security'?: string;
  te?: string;
  trailer?: string;
  'transfer-encoding'?: string;
  upgrade?: string;
  'upgrade-insecure-requests'?: string;
  'user-agent'?: string;
  vary?: string;
  via?: string[] | string;
  warning?: string;
  'www-authenticate'?: string[] | string;
  'x-content-type-options'?: string;
  'x-dns-prefetch-control'?: string;
  'x-frame-options'?: string;
  'x-xss-protection'?: string;
  [k: string]: string[] | string | number | undefined;
}
/**
 * [GitLab](https://docs.gitlab.com/ee/user/project/releases/) options.
 *
 * GitLab [personal access token](https://docs.gitlab.com/ee/user/profile/personal_access_tokens.html) is required for private repositories. You can generate one by going to your GitLab profile settings.
 * Define `GITLAB_TOKEN` environment variable.
 */
export interface GitlabOptions {
  /**
   * The channel.
   *
   * @default "latest"
   */
  channel?: null | string;
  /**
   * The GitLab host (including the port if need).
   *
   * @default "gitlab.com"
   */
  host?: null | string;
  /**
   * The GitLab project ID or path (e.g., "12345678" or "namespace/project").
   */
  projectId?: null | string | number;
  /**
   * The provider. Must be `gitlab`.
   */
  provider: 'gitlab';
  /**
   * Whether to publish auto update info files.
   *
   * Auto update relies only on the first provider in the list (you can specify several publishers).
   * Thus, probably, there`s no need to upload the metadata files for the other configured providers. But by default will be uploaded.
   *
   * @default true
   */
  publishAutoUpdate?: boolean;
  publisherName?: string[] | null;
  /**
   * Any custom request headers
   */
  requestHeaders?: OutgoingHttpHeaders;
  /**
   * Request timeout in milliseconds. (Default is 2 minutes; O is ignored)
   *
   * @default 120000
   */
  timeout?: null | number;
  /**
   * The access token to support auto-update from private GitLab repositories. Never specify it in the configuration files.
   */
  token?: null | string;
  updaterCacheDirName?: null | string;
  /**
   * Upload target method. Can be "project_upload" for GitLab project uploads or "generic_package" for GitLab generic packages.
   *
   * @default "project_upload"
   */
  uploadTarget?: 'generic_package' | 'project_upload' | null;
  /**
   * Whether to use `v`-prefixed tag name.
   *
   * @default true
   */
  vPrefixedTagName?: boolean;
}
/**
 * [Amazon S3](https://aws.amazon.com/s3/) options.
 * AWS credentials are required, please see [getting your credentials](http://docs.aws.amazon.com/sdk-for-javascript/v2/developer-guide/getting-your-credentials.html).
 * To set credentials define `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` [environment variables](http://docs.aws.amazon.com/sdk-for-javascript/v2/developer-guide/loading-node-credentials-environment.html) directly,
 * or use [~/.aws/credentials](http://docs.aws.amazon.com/sdk-for-javascript/v2/developer-guide/loading-node-credentials-shared.html) file,
 * or use [~/.aws/config](https://docs.aws.amazon.com/sdkref/latest/guide/file-format.html) file. For the last method to work you will also need to define `AWS_SDK_LOAD_CONFIG=1` environment variable.
 *
 * Example configuration:
 *
 * ```json
 * {
 * "build":
 *  "publish": {
 *    "provider": "s3",
 *    "bucket": "bucket-name"
 *  }
 * }
 * }
 * ```
 */
export interface S3Options {
  /**
   * If set to true, this will enable the s3 accelerated endpoint
   * These endpoints have a particular format of:
   *  ${bucketname}.s3-accelerate.amazonaws.com
   */
  accelerate?: boolean;
  /**
   * The ACL. Set to `null` to not [add](https://github.com/electron-userland/electron-builder/issues/1822).
   *
   * Please see [required permissions for the S3 provider](https://github.com/electron-userland/electron-builder/issues/1618#issuecomment-314679128).
   *
   * @default "public-read"
   */
  acl?: 'private' | 'public-read' | null;
  /**
   * The bucket name.
   */
  bucket: string;
  /**
   * The update channel.
   *
   * @default "latest"
   */
  channel?: null | string;
  /**
   * Server-side encryption algorithm to use for the object.
   */
  encryption?: 'AES256' | 'aws:kms' | null;
  /**
   * The endpoint URI to send requests to. The default endpoint is built from the configured region.
   * The endpoint should be a string like `https://{service}.{region}.amazonaws.com`.
   */
  endpoint?: null | string;
  /**
   * When true, force a path-style endpoint to be used where the bucket name is part of the path.
   * [Path-style Access](https://docs.aws.amazon.com/AmazonS3/latest/userguide/VirtualHosting.html#path-style-access)
   */
  forcePathStyle?: boolean;
  /**
   * The directory path.
   *
   * @default "/"
   */
  path?: null | string;
  /**
   * The provider. Must be `s3`.
   */
  provider: 's3';
  /**
   * Whether to publish auto update info files.
   *
   * Auto update relies only on the first provider in the list (you can specify several publishers).
   * Thus, probably, there`s no need to upload the metadata files for the other configured providers. But by default will be uploaded.
   *
   * @default true
   */
  publishAutoUpdate?: boolean;
  publisherName?: string[] | null;
  /**
   * The region. Is determined and set automatically when publishing.
   */
  region?: null | string;
  /**
   * Any custom request headers
   */
  requestHeaders?: OutgoingHttpHeaders;
  /**
   * The type of storage to use for the object.
   *
   * @default "STANDARD"
   */
  storageClass?: 'REDUCED_REDUNDANCY' | 'STANDARD' | 'STANDARD_IA' | null;
  /**
   * Request timeout in milliseconds. (Default is 2 minutes; O is ignored)
   *
   * @default 120000
   */
  timeout?: null | number;
  updaterCacheDirName?: null | string;
}
/**
 * [DigitalOcean Spaces](https://www.digitalocean.com/community/tutorials/an-introduction-to-digitalocean-spaces) options.
 * Access key is required, define `DO_KEY_ID` and `DO_SECRET_KEY` environment variables.
 */
export interface SpacesOptions {
  /**
   * The ACL. Set to `null` to not [add](https://github.com/electron-userland/electron-builder/issues/1822).
   *
   * @default "public-read"
   */
  acl?: 'private' | 'public-read' | null;
  /**
   * The update channel.
   *
   * @default "latest"
   */
  channel?: null | string;
  /**
   * The space name.
   */
  name: string;
  /**
   * The directory path.
   *
   * @default "/"
   */
  path?: null | string;
  /**
   * The provider. Must be `spaces`.
   */
  provider: 'spaces';
  /**
   * Whether to publish auto update info files.
   *
   * Auto update relies only on the first provider in the list (you can specify several publishers).
   * Thus, probably, there`s no need to upload the metadata files for the other configured providers. But by default will be uploaded.
   *
   * @default true
   */
  publishAutoUpdate?: boolean;
  publisherName?: string[] | null;
  /**
   * The region (e.g. `nyc3`).
   */
  region: string;
  /**
   * Any custom request headers
   */
  requestHeaders?: OutgoingHttpHeaders;
  /**
   * Request timeout in milliseconds. (Default is 2 minutes; O is ignored)
   *
   * @default 120000
   */
  timeout?: null | number;
  updaterCacheDirName?: null | string;
}
/**
 * Generic (any HTTP(S) server) options.
 * In all publish options [File Macros](https://www.electron.build/file-patterns#file-macros) are supported.
 */
export interface GenericServerOptions {
  /**
   * The channel.
   *
   * @default "latest"
   */
  channel?: null | string;
  /**
   * The provider. Must be `generic`.
   */
  provider: 'generic';
  /**
   * Whether to publish auto update info files.
   *
   * Auto update relies only on the first provider in the list (you can specify several publishers).
   * Thus, probably, there`s no need to upload the metadata files for the other configured providers. But by default will be uploaded.
   *
   * @default true
   */
  publishAutoUpdate?: boolean;
  publisherName?: string[] | null;
  /**
   * Any custom request headers
   */
  requestHeaders?: OutgoingHttpHeaders;
  /**
   * Request timeout in milliseconds. (Default is 2 minutes; O is ignored)
   *
   * @default 120000
   */
  timeout?: null | number;
  updaterCacheDirName?: null | string;
  /**
   * The base url. e.g. `https://bucket_name.s3.amazonaws.com`.
   */
  url: string;
  /**
   * Whether to use multiple range requests for differential update. Defaults to `true` if `url` doesn't contain `s3.amazonaws.com`.
   */
  useMultipleRangeRequest?: boolean;
}
export interface CustomPublishOptions {
  /**
   * The provider. Must be `custom`.
   */
  provider: 'custom';
  /**
   * Whether to publish auto update info files.
   *
   * Auto update relies only on the first provider in the list (you can specify several publishers).
   * Thus, probably, there`s no need to upload the metadata files for the other configured providers. But by default will be uploaded.
   *
   * @default true
   */
  publishAutoUpdate?: boolean;
  publisherName?: string[] | null;
  /**
   * Any custom request headers
   */
  requestHeaders?: OutgoingHttpHeaders;
  /**
   * Request timeout in milliseconds. (Default is 2 minutes; O is ignored)
   *
   * @default 120000
   */
  timeout?: null | number;
  /**
   * The Provider to provide UpdateInfo regarding available updates.  Required
   * to use custom providers with electron-updater.
   */
  updateProvider?: unknown;
  updaterCacheDirName?: null | string;
  [k: string]: unknown | undefined;
}
/**
 * Keygen options.
 * https://keygen.sh/
 * Define `KEYGEN_TOKEN` environment variable.
 */
export interface KeygenOptions {
  /**
   * Keygen account's UUID
   */
  account: string;
  /**
   * The channel.
   *
   * @default "stable"
   */
  channel?: 'alpha' | 'beta' | 'dev' | 'rc' | 'stable' | null;
  /**
   * Keygen host for self-hosted instances
   *
   * @default "api.keygen.sh"
   */
  host?: string;
  /**
   * The target Platform. Is set programmatically explicitly during publishing.
   */
  platform?: null | string;
  /**
   * Keygen product's UUID
   */
  product: string;
  /**
   * The provider. Must be `keygen`.
   */
  provider: 'keygen';
  /**
   * Whether to publish auto update info files.
   *
   * Auto update relies only on the first provider in the list (you can specify several publishers).
   * Thus, probably, there`s no need to upload the metadata files for the other configured providers. But by default will be uploaded.
   *
   * @default true
   */
  publishAutoUpdate?: boolean;
  publisherName?: string[] | null;
  /**
   * Any custom request headers
   */
  requestHeaders?: OutgoingHttpHeaders;
  /**
   * Request timeout in milliseconds. (Default is 2 minutes; O is ignored)
   *
   * @default 120000
   */
  timeout?: null | number;
  updaterCacheDirName?: null | string;
}
/**
 * [Snap Store](https://snapcraft.io/) options. To publish directly to Snapcraft, see <a href="https://snapcraft.io/docs/snapcraft-authentication">Snapcraft authentication options</a> for local or CI/CD authentication options.
 */
export interface SnapStoreOptions {
  /**
   * The list of channels the snap would be released.
   *
   * @default ["edge"]
   */
  channels?: string[] | null | string;
  /**
   * The provider. Must be `snapStore`.
   */
  provider: 'snapStore';
  /**
   * Whether to publish auto update info files.
   *
   * Auto update relies only on the first provider in the list (you can specify several publishers).
   * Thus, probably, there`s no need to upload the metadata files for the other configured providers. But by default will be uploaded.
   *
   * @default true
   */
  publishAutoUpdate?: boolean;
  publisherName?: string[] | null;
  /**
   * snapcraft repo name
   */
  repo?: string;
  /**
   * Any custom request headers
   */
  requestHeaders?: OutgoingHttpHeaders;
  /**
   * Request timeout in milliseconds. (Default is 2 minutes; O is ignored)
   *
   * @default 120000
   */
  timeout?: null | number;
  updaterCacheDirName?: null | string;
}
/**
 * Bitbucket options.
 * https://bitbucket.org/
 * Define `BITBUCKET_TOKEN` environment variable.
 *
 * For converting an app password to a usable token, you can utilize this
 * ```typescript
 * convertAppPassword(owner: string, appPassword: string) {
 * const base64encodedData = Buffer.from(`${owner}:${appPassword.trim()}`).toString("base64")
 * return `Basic ${base64encodedData}`
 * }
 * ```
 */
export interface BitbucketOptions {
  /**
   * The channel.
   *
   * @default "latest"
   */
  channel?: null | string;
  /**
   * Repository owner
   */
  owner: string;
  /**
   * The provider. Must be `bitbucket`.
   */
  provider: 'bitbucket';
  /**
   * Whether to publish auto update info files.
   *
   * Auto update relies only on the first provider in the list (you can specify several publishers).
   * Thus, probably, there`s no need to upload the metadata files for the other configured providers. But by default will be uploaded.
   *
   * @default true
   */
  publishAutoUpdate?: boolean;
  publisherName?: string[] | null;
  /**
   * Any custom request headers
   */
  requestHeaders?: OutgoingHttpHeaders;
  /**
   * Repository slug/name
   */
  slug: string;
  /**
   * Request timeout in milliseconds. (Default is 2 minutes; O is ignored)
   *
   * @default 120000
   */
  timeout?: null | number;
  /**
   * The [app password](https://bitbucket.org/account/settings/app-passwords) to support auto-update from private bitbucket repositories.
   */
  token?: null | string;
  updaterCacheDirName?: null | string;
  /**
   * The user name to support auto-update from private bitbucket repositories.
   */
  username?: null | string;
}
export interface AppImageOptions {
  /**
   * The [artifact file name template](https://www.electron.build/configuration#artifact-file-name-template).
   */
  artifactName?: null | string;
  /**
   * The [application category](https://specifications.freedesktop.org/menu-spec/latest/apa.html#main-category-registry).
   */
  category?: null | string;
  /**
   * The compression algorithm passed to the AppImage build tool.
   *
   * **FUSE2 toolset (`"0.0.0"` or unset):** only `"xz"` and `"gzip"` are forwarded
   * to mksquashfs (`-comp <value>`); `"xz"` additionally passes `-Xdict-size 100% -b 1048576`.
   * `"zstd"`, `null`, and unset fall through to the root-level `compression` option:
   * - `"maximum"` → `"xz"`
   * - anything else → flag omitted (mksquashfs defaults to gzip)
   *
   * **Static-runtime toolsets (`>= 1.0.0`):** `"gzip"` and `"zstd"` are forwarded
   * directly. `"xz"` is mapped to `"zstd"` (nearest supported equivalent). `null`
   * or unset falls through to the root-level `compression` option:
   * - `"store"` → `"gzip"`
   * - `"normal"` / `"maximum"` / unset → `"zstd"`
   */
  compression?: 'gzip' | 'xz' | 'zstd' | null;
  /**
   * As [description](https://www.electron.build/configuration#description) from application package.json, but allows you to specify different for Linux.
   */
  description?: null | string;
  /**
   * The [Desktop file](https://developer.gnome.org/documentation/guidelines/maintainer/integrating.html#desktop-files)
   */
  desktop?: LinuxDesktopFile | null;
  /**
   * The executable parameters. Pass to executableName
   */
  executableArgs?: string[] | null;
  /**
   * The path to EULA license file. Defaults to `license.txt` or `eula.txt` (or uppercase variants). Only plain text is supported.
   */
  license?: null | string;
  /**
   * The mime types in addition to specified in the file associations. Use it if you don't want to register a new mime type, but reuse existing.
   */
  mimeTypes?: string[] | null;
  publish?:
    | GithubOptions
    | GitlabOptions
    | S3Options
    | SpacesOptions
    | GenericServerOptions
    | CustomPublishOptions
    | KeygenOptions
    | SnapStoreOptions
    | BitbucketOptions
    | AllPublishOptions[]
    | null
    | string;
  /**
   * The [short description](https://www.debian.org/doc/debian-policy/ch-controlfields.html#s-f-Description).
   */
  synopsis?: null | string;
}
export interface AppXOptions {
  /**
   * Whether to add auto launch extension. Defaults to `true` if [electron-winstore-auto-launch](https://github.com/felixrieseberg/electron-winstore-auto-launch) in the dependencies.
   */
  addAutoLaunchExtension?: boolean;
  /**
   * The application id. Defaults to `identityName`. This string contains alpha-numeric fields separated by periods. Each field must begin with an ASCII alphabetic character.
   */
  applicationId?: string;
  /**
   * The [artifact file name template](https://www.electron.build/configuration#artifact-file-name-template).
   */
  artifactName?: null | string;
  /**
   * The background color of the app tile. See [Visual Elements](https://msdn.microsoft.com/en-us/library/windows/apps/br211471.aspx).
   *
   * @default "#464646"
   */
  backgroundColor?: null | string;
  /**
   * The list of [capabilities](https://learn.microsoft.com/en-us/windows/uwp/packaging/app-capability-declarations) to be added to an `appmanifest.xml`.
   * The `runFullTrust` capability is obligatory for electron apps and will be auto added if not specified here.
   * Defaults to `['runFullTrust']` if omitted
   * Example:  `['runFullTrust', 'privateNetworkClientServer', 'webcam']`
   */
  capabilities?: string[] | null;
  /**
   * Relative path to custom extensions xml to be included in an `appmanifest.xml`.
   */
  customExtensionsPath?: string;
  /**
   * (Advanced Option) Relative path to custom `appmanifest.xml` (file name doesn't matter, it'll be renamed) located in build resources directory.
   * Supports the following template macros:
   *
   * - ${publisher}
   * - ${publisherDisplayName}
   * - ${version}
   * - ${applicationId}
   * - ${identityName}
   * - ${executable}
   * - ${displayName}
   * - ${description}
   * - ${backgroundColor}
   * - ${logo}
   * - ${square150x150Logo}
   * - ${square44x44Logo}
   * - ${lockScreen}
   * - ${defaultTile}
   * - ${splashScreen}
   * - ${arch}
   * - ${resourceLanguages}
   * - ${capabilities}
   * - ${extensions}
   * - ${minVersion}
   * - ${maxVersionTested}
   */
  customManifestPath?: string;
  /**
   * A friendly name that can be displayed to users. Corresponds to [Properties.DisplayName](https://msdn.microsoft.com/en-us/library/windows/apps/br211432.aspx).
   * Defaults to the application product name.
   */
  displayName?: null | string;
  /**
   * @default false
   */
  electronUpdaterAware?: boolean;
  /**
   * The name. Corresponds to [Identity.Name](https://msdn.microsoft.com/en-us/library/windows/apps/br211441.aspx). Defaults to the [application name](https://www.electron.build/configuration#metadata).
   */
  identityName?: null | string;
  /**
   * The list of [supported languages](https://docs.microsoft.com/en-us/windows/uwp/globalizing/manage-language-and-region#specify-the-supported-languages-in-the-apps-manifest) that will be listed in the Windows Store.
   * The first entry (index 0) will be the default language.
   * Defaults to en-US if omitted.
   */
  languages?: string[] | null | string;
  makeappxArgs?: string[] | null;
  /**
   * Set the `MaxVersionTested` field in the appx manifest.xml
   *
   * @default "arch === Arch.arm64 ? \"10.0.16299.0\" : \"10.0.14316.0\""
   */
  maxVersionTested?: null | string;
  /**
   * Set the MinVersion field in the appx manifest.xml
   *
   * @default "arch === Arch.arm64 ? \"10.0.16299.0\" : \"10.0.14316.0\""
   */
  minVersion?: null | string;
  publish?:
    | GithubOptions
    | GitlabOptions
    | S3Options
    | SpacesOptions
    | GenericServerOptions
    | CustomPublishOptions
    | KeygenOptions
    | SnapStoreOptions
    | BitbucketOptions
    | AllPublishOptions[]
    | null
    | string;
  /**
   * The Windows Store publisher. Not used if AppX is build for testing. See [AppX Package Code Signing](#appx-package-code-signing) below.
   */
  publisher?: null | string;
  /**
   * A friendly name for the publisher that can be displayed to users. Corresponds to [Properties.PublisherDisplayName](https://msdn.microsoft.com/en-us/library/windows/apps/br211460.aspx).
   * Defaults to company name from the application metadata.
   */
  publisherDisplayName?: null | string;
  /**
   * Whether to set build number. See https://github.com/electron-userland/electron-builder/issues/3875
   *
   * @default false
   */
  setBuildNumber?: boolean;
  /**
   * Whether to overlay the app's name on top of tile images on the Start screen. Defaults to `false`. (https://docs.microsoft.com/en-us/uwp/schemas/appxpackage/uapmanifestschema/element-uap-shownameontiles) in the dependencies.
   *
   * @default false
   */
  showNameOnTiles?: boolean;
}
export interface AsarOptions {
  /**
   * Path to a file containing the order in which files should be packed into the asar archive.
   * Each line of the file is a relative path from the app directory. Files listed first are
   * packed first, which can improve app startup time by front-loading frequently accessed modules.
   * See the [asar documentation](https://github.com/electron/asar) for details.
   */
  ordering?: null | string;
  /**
   * Whether to automatically unpack executables files.
   *
   * @default true
   */
  smartUnpack?: boolean;
}
export interface Concurrency {
  /**
   * The maximum number of concurrent jobs to run.
   *
   * @default 1
   */
  jobs: number;
}
export interface DebOptions {
  /**
   * File path to script to be passed to FPM for `--after-install` arg.
   */
  afterInstall?: null | string;
  /**
   * File path to script to be passed to FPM for `--after-remove` arg.
   */
  afterRemove?: null | string;
  /**
   * File path to custom AppArmor profile (Ubuntu 24+)
   */
  appArmorProfile?: null | string;
  /**
   * The [artifact file name template](https://www.electron.build/configuration#artifact-file-name-template).
   */
  artifactName?: null | string;
  /**
   * The [application category](https://specifications.freedesktop.org/menu-spec/latest/apa.html#main-category-registry).
   */
  category?: null | string;
  /**
   * The compression type passed to fpm. For `deb`, `rpm`, and `pacman` targets prefer the
   * typed per-format interfaces (`DebOptions`, `RpmOptions`, `PacmanOptions`) which narrow
   * this to only the values that fpm actually accepts for that format.
   *
   * @default "xz"
   */
  compression?: 'bzip2' | 'gz' | 'xz' | 'zst' | null;
  /**
   * Package dependencies.
   * If need to support Debian, `libappindicator1` should be removed, it is [deprecated in Debian](https://bugs.debian.org/cgi-bin/bugreport.cgi?bug=895037).
   * If need to support KDE, `gconf2` and `gconf-service` should be removed as it's no longer used [by GNOME](https://packages.debian.org/bullseye/gconf2).
   */
  depends?: string[] | null;
  /**
   * As [description](https://www.electron.build/configuration#description) from application package.json, but allows you to specify different for Linux.
   */
  description?: null | string;
  /**
   * The [Desktop file](https://developer.gnome.org/documentation/guidelines/maintainer/integrating.html#desktop-files)
   */
  desktop?: LinuxDesktopFile | null;
  /**
   * The executable parameters. Pass to executableName
   */
  executableArgs?: string[] | null;
  /**
   * *Advanced only* The [fpm](https://fpm.readthedocs.io/en/latest/cli-reference.html) options.
   *
   * Example: `["--before-install=build/deb-preinstall.sh", "--after-upgrade=build/deb-postinstall.sh"]`
   */
  fpm?: string[] | null;
  icon?: string;
  maintainer?: null | string;
  /**
   * The mime types in addition to specified in the file associations. Use it if you don't want to register a new mime type, but reuse existing.
   */
  mimeTypes?: string[] | null;
  /**
   * The [package category](https://www.debian.org/doc/debian-policy/ch-controlfields.html#s-f-Section).
   */
  packageCategory?: null | string;
  /**
   * The name of the package.
   */
  packageName?: null | string;
  /**
   * The [Priority](https://www.debian.org/doc/debian-policy/ch-controlfields.html#s-f-Priority) attribute.
   */
  priority?: null | string;
  publish?:
    | GithubOptions
    | GitlabOptions
    | S3Options
    | SpacesOptions
    | GenericServerOptions
    | CustomPublishOptions
    | KeygenOptions
    | SnapStoreOptions
    | BitbucketOptions
    | AllPublishOptions[]
    | null
    | string;
  /**
   * The [recommended package dependencies](https://www.debian.org/doc/debian-policy/ch-relationships.html#s-binarydeps).
   *
   * @default ["libappindicator3-1"]
   */
  recommends?: string[] | null;
  /**
   * The [short description](https://www.debian.org/doc/debian-policy/ch-controlfields.html#s-f-Description).
   */
  synopsis?: null | string;
  vendor?: null | string;
}
export interface MetadataDirectories {
  /**
   * The application directory (containing the application package.json), defaults to `app`, `www` or working directory.
   */
  app?: null | string;
  /**
   * The path to build resources.
   *
   * Please note — build resources are not packed into the app. If you need to use some files, e.g. as tray icon, please include required files explicitly: `"files": ["**\/*", "build/icon.*"]`
   *
   * @default "build"
   */
  buildResources?: null | string;
  /**
   * The output directory. [File macros](https://www.electron.build/file-patterns#file-macros) are supported.
   *
   * @default "dist"
   */
  output?: null | string;
}
export interface DmgOptions {
  /**
   * The [artifact file name template](https://www.electron.build/configuration#artifact-file-name-template).
   */
  artifactName?: null | string;
  /**
   * The path to background image (default: `build/background.tiff` or `build/background.png` if exists). The resolution of this file determines the resolution of the installer window.
   * If background is not specified, use `window.size`. Default locations expected background size to be 540x380.
   */
  background?: null | string;
  /**
   * The background color (accepts css colors). Used when no background image is set.
   *
   * @default "#ffffff"
   */
  backgroundColor?: null | string;
  /**
   * The path to DMG icon (badge icon), which will be shown when mounted, relative to the [build resources](https://www.electron.build/contents#extraresources) or to the project directory.
   */
  badgeIcon?: null | string;
  /**
   * The content — to customize icon locations. The x and y coordinates refer to the position of the **center** of the icon (at 1x scale), and do not take the label into account.
   */
  contents?: DmgContent[];
  /**
   * The filesystem for the DMG volume (e.g. `"APFS"` or `"HFS+"`)
   * This will be changed to APFS in the next major release, so it is recommended to set it explicitly to HFS+ if you want to keep using HFS+ (e.g. for better compatibility with older macOS versions).
   *
   * @default "HFS+"
   */
  filesystem?: 'APFS' | 'HFS+' | null;
  /**
   * The disk image format. `ULFO` (lzfse-compressed image (OS X 10.11+ only)).
   *
   * @default "UDZO"
   */
  format?: 'UDBZ' | 'UDCO' | 'UDRO' | 'UDRW' | 'UDZO' | 'ULFO';
  /**
   * The path to DMG icon (volume icon), which will be shown when mounted, relative to the [build resources](https://www.electron.build/contents#extraresources) or to the project directory.
   * Defaults to the application icon (`build/icon.icns`).
   */
  icon?: null | string;
  /**
   * The size of all the icons inside the DMG.
   *
   * @default 80
   */
  iconSize?: null | number;
  /**
   * The size of all the icon texts inside the DMG.
   *
   * @default 12
   */
  iconTextSize?: null | number;
  /**
   * Whether to create internet-enabled disk image (when it is downloaded using a browser it will automatically decompress the image, put the application on the desktop, unmount and remove the disk image file).
   *
   * @default false
   */
  internetEnabled?: boolean;
  /**
   * License agreement to display when the DMG is mounted.
   *
   * Accepts a single file path (`.rtf`, `.txt`, or `.html`) used as the English/default license,
   * or a language-code → file-path map for multi-language builds.
   *
   * When set, this takes precedence over the file-naming convention
   * (`license_en.txt`, etc. in the build resources directory).
   * Paths are resolved relative to the build resources directory or project root.
   */
  license?: RecordStringString | null | string;
  publish?:
    | GithubOptions
    | GitlabOptions
    | S3Options
    | SpacesOptions
    | GenericServerOptions
    | CustomPublishOptions
    | KeygenOptions
    | SnapStoreOptions
    | BitbucketOptions
    | AllPublishOptions[]
    | null
    | string;
  /**
   * Whether to shrink the DMG filesystem to the minimum size after copying files.
   * Set to `false` to preserve the explicit `size` you specified.
   *
   * @default true
   */
  shrink?: boolean;
  /**
   * Whether to sign the DMG or not. Signing is not required and will lead to unwanted errors in combination with notarization requirements.
   *
   * @default false
   */
  sign?: boolean;
  /**
   * The initial size of the DMG filesystem. Accepts the same syntax as the `-size` argument to `hdiutil`, e.g. `"150m"`, `"4g"`.
   * If not specified, the size is calculated automatically.
   * Set this explicitly for large apps or apps with sparse files to avoid "No space left on device" errors.
   */
  size?: null | string;
  /**
   * The title of the produced DMG, which will be shown when mounted (volume name).
   *
   * Macro `${productName}`, `${version}` and `${name}` are supported.
   *
   * @default "${productName} ${version}"
   */
  title?: null | string;
  /**
   * The DMG window position and size. With y co-ordinates running from bottom to top.
   *
   * The Finder makes sure that the window will be on the user’s display, so if you want your window at the top left of the display you could use `"x": 0, "y": 100000` as the x, y co-ordinates.
   * It is not to be possible to position the window relative to the [top left](https://github.com/electron-userland/electron-builder/issues/3990#issuecomment-512960957) or relative to the center of the user’s screen.
   */
  window?: DmgWindow;
  /**
   * @default true
   */
  writeUpdateInfo?: boolean;
}
export interface DmgContent {
  /**
   * The name of the file within the DMG. Defaults to basename of `path`.
   */
  name?: string;
  /**
   * The path of the file within the DMG.
   */
  path?: string;
  type?: 'dir' | 'file' | 'link';
  /**
   * The device-independent pixel offset from the left of the window to the **center** of the icon.
   */
  x: number;
  /**
   * The device-independent pixel offset from the top of the window to the **center** of the icon.
   */
  y: number;
}
export interface RecordStringString {
  [k: string]: string | undefined;
}
export interface DmgWindow {
  /**
   * The height. Defaults to background image height or 380.
   */
  height?: number;
  /**
   * The width. Defaults to background image width or 540.
   */
  width?: number;
  /**
   * The X position relative to left of the screen.
   *
   * @default 400
   */
  x?: number;
  /**
   * The Y position relative to bottom of the screen.
   *
   * @default 100
   */
  y?: number;
}
/**
 * Electron distributables branding options.
 */
export interface ElectronBrandingOptions {
  productName?: string;
  projectName?: string;
}
export interface ElectronDownloadOptions {
  arch?: string;
  /**
   * The [cache location](https://github.com/electron-userland/electron-download#cache-location).
   */
  cache?: null | string;
  customDir?: null | string;
  customFilename?: null | string;
  isVerifyChecksum?: boolean;
  /**
   * The mirror.
   */
  mirror?: null | string;
  platform?: 'darwin' | 'linux' | 'mas' | 'win32';
  strictSSL?: boolean;
  version?: string;
  checksums?: {
    [k: string]: string | undefined;
  };
}
export interface ElectronGetOptions {
  /**
   * Provides checksums for the artifact as strings.
   * Can be used if you already know the checksums of the Electron artifact
   * you are downloading and want to skip the checksum file download
   * without skipping the checksum validation.
   *
   * This should be an object whose keys are the file names of the artifacts and
   * the values are their respective SHA256 checksums.
   */
  checksums?: RecordStringString;
  /**
   * Whether to download an artifact regardless of whether it's in the cache directory.
   */
  force?: boolean;
  /**
   * When set to `true`, disables checking that the artifact download completed successfully
   * with the correct payload.
   */
  unsafelyDisableChecksums?: boolean;
  /**
   * Mirror options passed directly to @electron/get. Omits customDir, customFilename, and customVersion which are controlled by electron-builder.
   */
  mirrorOptions?: {
    /**
     * The base mirror URL for downloading Electron artifacts.
     */
    mirror?: string;
    /**
     * The mirror URL to use for nightly Electron builds.
     */
    nightlyMirror?: string;
    /**
     * A custom function (serialised) to resolve the full asset URL.
     */
    resolveAssetURL?: string;
  };
}
/**
 * All options come from [@electron/fuses](https://github.com/electron/fuses)
 * Ref: https://raw.githubusercontent.com/electron/electron/refs/heads/main/docs/tutorial/fuses.md
 */
export interface FuseOptionsV1 {
  /**
   * The cookieEncryption fuse toggles whether the cookie store on disk is encrypted using OS level cryptography keys.  By default the sqlite database that Chromium uses to store cookies stores the values in plaintext.  If you wish to ensure your apps cookies are encrypted in the same way Chrome does then you should enable this fuse.  Please note it is a one-way transition, if you enable this fuse existing unencrypted cookies will be encrypted-on-write but if you then disable the fuse again your cookie store will effectively be corrupt and useless.  Most apps can safely enable this fuse.
   */
  enableCookieEncryption?: boolean;
  /**
   * The embeddedAsarIntegrityValidation fuse toggles an experimental feature on macOS that validates the content of the `app.asar` file when it is loaded.  This feature is designed to have a minimal performance impact but may marginally slow down file reads from inside the `app.asar` archive.
   * Currently, ASAR integrity checking is supported on:
   *
   *  - macOS as of electron>=16.0.0
   *  - Windows as of electron>=30.0.0
   *
   * For more information on how to use asar integrity validation please read the [Asar Integrity](https://github.com/electron/electron/blob/main/docs/tutorial/asar-integrity.md) documentation.
   */
  enableEmbeddedAsarIntegrityValidation?: boolean;
  /**
   * The nodeCliInspect fuse toggles whether the `--inspect`, `--inspect-brk`, etc. flags are respected or not.  When disabled it also ensures that `SIGUSR1` signal does not initialize the main process inspector.  Most apps can safely disable this fuse.
   */
  enableNodeCliInspectArguments?: boolean;
  /**
   * The nodeOptions fuse toggles whether the [`NODE_OPTIONS`](https://nodejs.org/api/cli.html#node_optionsoptions)  and [`NODE_EXTRA_CA_CERTS`](https://github.com/nodejs/node/blob/main/doc/api/cli.md#node_extra_ca_certsfile) environment variables are respected.  The `NODE_OPTIONS` environment variable can be used to pass all kinds of custom options to the Node.js runtime and isn't typically used by apps in production.  Most apps can safely disable this fuse.
   */
  enableNodeOptionsEnvironmentVariable?: boolean;
  /**
   * The grantFileProtocolExtraPrivileges fuse changes whether pages loaded from the `file://` protocol are given privileges beyond what they would receive in a traditional web browser.  This behavior was core to Electron apps in original versions of Electron but is no longer required as apps should be [serving local files from custom protocols](https://github.com/electron/electron/blob/main/docs/tutorial/security.md#18-avoid-usage-of-the-file-protocol-and-prefer-usage-of-custom-protocols) now instead.  If you aren't serving pages from `file://` you should disable this fuse.
   * The extra privileges granted to the `file://` protocol by this fuse are incompletely documented below:
   *
   *  - `file://` protocol pages can use `fetch` to load other assets over `file://`
   *  - `file://` protocol pages can use service workers
   *  - `file://` protocol pages have universal access granted to child frames also running on `file://` protocols regardless of sandbox settings
   */
  grantFileProtocolExtraPrivileges?: boolean;
  /**
   * The loadBrowserProcessSpecificV8Snapshot fuse changes which V8 snapshot file is used for the browser process.  By default Electron's processes will all use the same V8 snapshot file.  When this fuse is enabled the browser process uses the file called `browser_v8_context_snapshot.bin` for its V8 snapshot. The other processes will use the V8 snapshot file that they normally do.
   */
  loadBrowserProcessSpecificV8Snapshot?: boolean;
  /**
   * The onlyLoadAppFromAsar fuse changes the search system that Electron uses to locate your app code.  By default Electron will search in the following order `app.asar` -> `app` -> `default_app.asar`.  When this fuse is enabled the search order becomes a single entry `app.asar` thus ensuring that when combined with the `embeddedAsarIntegrityValidation` fuse it is impossible to load non-validated code.
   */
  onlyLoadAppFromAsar?: boolean;
  /**
   * Resets the app signature, specifically used for macOS.
   * Note: This should be unneeded since electron-builder signs the app directly after flipping the fuses.
   * Ref: https://github.com/electron/fuses?tab=readme-ov-file#apple-silicon
   */
  resetAdHocDarwinSignature?: boolean;
  /**
   * The runAsNode fuse toggles whether the `ELECTRON_RUN_AS_NODE` environment variable is respected or not.  Please note that if this fuse is disabled then `process.fork` in the main process will not function as expected as it depends on this environment variable to function. Instead, we recommend that you use [Utility Processes](https://github.com/electron/electron/blob/main/docs/api/utility-process.md), which work for many use cases where you need a standalone Node.js process (like a Sqlite server process or similar scenarios).
   */
  runAsNode?: boolean;
}
export interface FileSet {
  /**
   * The [glob patterns](https://www.electron.build/file-patterns). Defaults to "**\/*"
   */
  filter?: string[] | string;
  /**
   * The source path relative to and defaults to:
   *
   *  - the [app directory](https://www.electron.build/configuration#directories) for `files`,
   *  - the project directory for `extraResources` and `extraFiles`.
   * If you don't use two-package.json structure and don't set custom app directory, app directory equals to project directory.
   */
  from?: string;
  /**
   * The destination path relative to and defaults to:
   *
   *  - the asar archive root for `files`,
   *  - the app's content directory for `extraFiles`,
   *  - the app's resource directory for `extraResources`.
   */
  to?: string;
}
/**
 * File associations.
 *
 * macOS (corresponds to [CFBundleDocumentTypes](https://developer.apple.com/library/content/documentation/General/Reference/InfoPlistKeyReference/Articles/CoreFoundationKeys.html#//apple_ref/doc/uid/20001431-101685)), NSIS, and MSI only.
 *
 * On Windows (NSIS) works only if [nsis.perMachine](https://www.electron.build/nsis) is set to `true`.
 */
export interface FileAssociation {
  /**
   * *windows-only.* The description.
   */
  description?: null | string;
  /**
   * The extension (minus the leading period). e.g. `png`.
   */
  ext: string[] | string;
  /**
   * The path to icon (`.icns` for MacOS and `.ico` for Windows), relative to `build` (build resources directory). Defaults to `${firstExt}.icns`/`${firstExt}.ico` (if several extensions specified, first is used) or to application icon.
   *
   * Not supported on Linux, file issue if need (default icon will be `x-office-document`). Not supported on MSI.
   */
  icon?: null | string;
  /**
   * *macOS-only* Whether the document is distributed as a bundle. If set to true, the bundle directory is treated as a file. Corresponds to `LSTypeIsPackage`.
   */
  isPackage?: boolean;
  /**
   * *linux-only.* The mime-type.
   */
  mimeType?: null | string;
  /**
   * The name. e.g. `PNG`. Defaults to `ext`.
   */
  name?: null | string;
  /**
   * *macOS-only* The app’s rank with respect to the type. The value can be `Owner`, `Default`, `Alternate`, or `None`. Corresponds to `LSHandlerRank`.
   *
   * @default "Default"
   */
  rank?: string;
  /**
   * *macOS-only* The app’s role with respect to the type. The value can be `Editor`, `Viewer`, `Shell`, or `None`. Corresponds to `CFBundleTypeRole`.
   *
   * @default "Editor"
   */
  role?: string;
}
export interface FlatpakOptions {
  /**
   * The [artifact file name template](https://www.electron.build/configuration#artifact-file-name-template).
   */
  artifactName?: null | string;
  /**
   * Start with the files from the specified application. This can be used to create applications that extend another application.
   * Defaults to [org.electronjs.Electron2.BaseApp](https://github.com/flathub/org.electronjs.Electron2.BaseApp).
   *
   * See [flatpak manifest documentation](https://docs.flatpak.org/en/latest/flatpak-builder-command-reference.html#flatpak-manifest).
   */
  base?: string;
  /**
   * Use this specific version of the application specified in base. Defaults to `20.08`.
   *
   * See [flatpak manifest documentation](https://docs.flatpak.org/en/latest/flatpak-builder-command-reference.html#flatpak-manifest).
   */
  baseVersion?: string;
  /**
   * The branch to use when exporting the application. Defaults to `master`.
   *
   * See [flatpak manifest documentation](https://docs.flatpak.org/en/latest/flatpak-builder-command-reference.html#flatpak-manifest).
   */
  branch?: string;
  /**
   * The [application category](https://specifications.freedesktop.org/menu-spec/latest/apa.html#main-category-registry).
   */
  category?: null | string;
  /**
   * As [description](https://www.electron.build/configuration#description) from application package.json, but allows you to specify different for Linux.
   */
  description?: null | string;
  /**
   * The [Desktop file](https://developer.gnome.org/documentation/guidelines/maintainer/integrating.html#desktop-files)
   */
  desktop?: LinuxDesktopFile | null;
  /**
   * The executable parameters. Pass to executableName
   */
  executableArgs?: string[] | null;
  /**
   * Files to copy directly into the app. Should be a list of [source, dest] tuples. Source should be a relative/absolute path to a file/directory to copy into the flatpak, and dest should be the path inside the app install prefix (e.g. /share/applications/).
   *
   * See [@malept/flatpak-bundler documentation](https://github.com/malept/flatpak-bundler#build-options).
   */
  files?: [string, string][];
  /**
   * An array of arguments passed to the flatpak build-finish command. Defaults to:
   * ```json
   * [
   *   // Wayland/X11 Rendering
   *   "--socket=wayland",
   *   "--socket=x11",
   *   "--share=ipc",
   *   // Open GL
   *   "--device=dri",
   *   // Audio output
   *   "--socket=pulseaudio",
   *   // Read/write home directory access
   *   "--filesystem=home",
   *   // Allow communication with network
   *   "--share=network",
   *   // System notifications with libnotify
   *   "--talk-name=org.freedesktop.Notifications",
   * ]
   * ```
   *
   * See [flatpak manifest documentation](https://docs.flatpak.org/en/latest/flatpak-builder-command-reference.html#flatpak-manifest).
   */
  finishArgs?: string[];
  /**
   * The path to EULA license file. Defaults to `license.txt` or `eula.txt` (or uppercase variants). Only plain text is supported.
   */
  license?: null | string;
  /**
   * The mime types in addition to specified in the file associations. Use it if you don't want to register a new mime type, but reuse existing.
   */
  mimeTypes?: string[] | null;
  /**
   * An array of objects specifying the modules to be built in order.
   *
   * See [flatpak manifest documentation](https://docs.flatpak.org/en/latest/flatpak-builder-command-reference.html#flatpak-manifest).
   */
  modules?: unknown[];
  publish?:
    | GithubOptions
    | GitlabOptions
    | S3Options
    | SpacesOptions
    | GenericServerOptions
    | CustomPublishOptions
    | KeygenOptions
    | SnapStoreOptions
    | BitbucketOptions
    | AllPublishOptions[]
    | null
    | string;
  /**
   * The name of the runtime that the application uses. Defaults to `org.freedesktop.Platform`.
   *
   * See [flatpak manifest documentation](https://docs.flatpak.org/en/latest/flatpak-builder-command-reference.html#flatpak-manifest).
   */
  runtime?: string;
  /**
   * The version of the runtime that the application uses. Defaults to `20.08`.
   *
   * See [flatpak manifest documentation](https://docs.flatpak.org/en/latest/flatpak-builder-command-reference.html#flatpak-manifest).
   */
  runtimeVersion?: string;
  /**
   * The name of the development runtime that the application builds with. Defaults to `org.freedesktop.Sdk`.
   *
   * See [flatpak manifest documentation](https://docs.flatpak.org/en/latest/flatpak-builder-command-reference.html#flatpak-manifest).
   */
  sdk?: string;
  /**
   * Symlinks to create in the app files. Should be a list of [target, location] symlink tuples. Target can be either a relative or absolute path inside the app install prefix, and location should be a absolute path inside the prefix to create the symlink at.
   *
   * See [@malept/flatpak-bundler documentation](https://github.com/malept/flatpak-bundler#build-options).
   */
  symlinks?: [string, string][];
  /**
   * The [short description](https://www.debian.org/doc/debian-policy/ch-controlfields.html#s-f-Description).
   */
  synopsis?: null | string;
  /**
   * Whether to enable the Wayland specific flags (`--enable-features=UseOzonePlatform --ozone-platform=wayland`) in the wrapper script. These flags are only available starting with Electron version 12. Defaults to `false`.
   */
  useWaylandFlags?: boolean;
}
export interface LinuxConfiguration {
  /**
   * The application id. Used as [CFBundleIdentifier](https://developer.apple.com/library/ios/documentation/General/Reference/InfoPlistKeyReference/Articles/CoreFoundationKeys.html#//apple_ref/doc/uid/20001431-102070) for MacOS and as
   * [Application User Model ID](https://msdn.microsoft.com/en-us/library/windows/desktop/dd378459(v=vs.85).aspx) for Windows (NSIS target only, Squirrel.Windows not supported). It is strongly recommended that an explicit ID is set.
   *
   * @default "com.electron.${name}"
   */
  appId?: null | string;
  /**
   * The [artifact file name template](https://www.electron.build/configuration#artifact-file-name-template). Defaults to `${productName}-${version}.${ext}` (some target can have other defaults, see corresponding options).
   */
  artifactName?: null | string;
  /**
   * Whether to package the application's source code into an archive, using [Electron's archive format](http://electron.atom.io/docs/tutorial/application-packaging/).
   *
   * Node modules, that must be unpacked, will be detected automatically, you don't need to explicitly set [asarUnpack](#asarUnpack) - please file an issue if this doesn't work.
   *
   * @default true
   */
  asar?: AsarOptions | null | boolean;
  /**
   * A [glob patterns](https://www.electron.build/file-patterns) relative to the [app directory](#directories), which specifies which files to unpack when creating the [asar](http://electron.atom.io/docs/tutorial/application-packaging/) archive.
   */
  asarUnpack?: string[] | null | string;
  /**
   * The [application category](https://specifications.freedesktop.org/menu-spec/latest/apa.html#main-category-registry).
   */
  category?: null | string;
  /**
   * The compression level. If you want to rapidly test build, `store` can reduce build time significantly. `maximum` doesn't lead to noticeable size difference, but increase build time.
   *
   * @default "normal"
   */
  compression?: 'maximum' | 'normal' | 'store' | null;
  cscKeyPassword?: null | string;
  cscLink?: null | string;
  /**
   * The default architecture to build for when no `--arch` flag is specified.
   * Defaults to the current machine's architecture.
   */
  defaultArch?: string;
  /**
   * As [description](https://www.electron.build/configuration#description) from application package.json, but allows you to specify different for Linux.
   */
  description?: null | string;
  /**
   * The [Desktop file](https://developer.gnome.org/documentation/guidelines/maintainer/integrating.html#desktop-files)
   */
  desktop?: LinuxDesktopFile | null;
  /**
   * Whether to infer update channel from application version pre-release components. e.g. if version `0.12.1-alpha.1`, channel will be set to `alpha`. Otherwise to `latest`.
   * This does *not* apply to github publishing, which will [never auto-detect the update channel](https://github.com/electron-userland/electron-builder/issues/8589).
   *
   * @default true
   */
  detectUpdateChannel?: boolean;
  /**
   * Whether to exclude all default ignored files(https://www.electron.build/contents#files) and options. Defaults to `false`.
   *
   * @default false
   */
  disableDefaultIgnoredFiles?: null | boolean;
  /**
   * The electron locales to keep. By default, all Electron locales used as-is.
   */
  electronLanguages?: string[] | string;
  /**
   * The [electron-updater compatibility](https://www.electron.build/auto-update#compatibility) semver range.
   */
  electronUpdaterCompatibility?: null | string;
  /**
   * The executable parameters. Pass to executableName
   */
  executableArgs?: string[] | null;
  /**
   * The executable name. Defaults to `productName`
   * Note: Except for Linux, where this would constitute a breaking change in previous behavior and lead to both invalid executable names and Desktop files. Ref comments in: https://github.com/electron-userland/electron-builder/pull/9068
   */
  executableName?: null | string;
  /**
   * The same as [extraResources](#extraresources) but copy into the app's content directory (`Contents` for MacOS, root directory for Linux and Windows).
   */
  extraFiles?: FileSet | (FileSet | string)[] | null | string;
  /**
   * A [glob patterns](https://www.electron.build/file-patterns) relative to the project directory, when specified, copy the file or directory with matching names directly into the app's resources directory (`Contents/Resources` for MacOS, `resources` for Linux and Windows).
   *
   * File patterns (and support for `from` and `to` fields) the same as for [files](#files).
   */
  extraResources?: FileSet | (FileSet | string)[] | null | string;
  /**
   * The file associations.
   */
  fileAssociations?: FileAssociation | FileAssociation[];
  /**
   * A [glob patterns](https://www.electron.build/file-patterns) relative to the [app directory](https://www.electron.build/configuration#directories), which specifies which files to include when copying files to create the package.
   *
   * Defaults to:
   * ```json
   * [
   * "**\/*",
   * "!**\/node_modules/*\/{CHANGELOG.md,README.md,README,readme.md,readme}",
   * "!**\/node_modules/*\/{test,__tests__,tests,powered-test,example,examples}",
   * "!**\/node_modules/*.d.ts",
   * "!**\/node_modules/.bin",
   * "!**\/*.{iml,o,hprof,orig,pyc,pyo,rbc,swp,csproj,sln,xproj}",
   * "!.editorconfig",
   * "!**\/._*",
   * "!**\/{.DS_Store,.git,.hg,.svn,CVS,RCS,SCCS,.gitignore,.gitattributes}",
   * "!**\/{__pycache__,thumbs.db,.flowconfig,.idea,.vs,.nyc_output}",
   * "!**\/{appveyor.yml,.travis.yml,circle.yml}",
   * "!**\/{npm-debug.log,yarn.lock,.yarn-integrity,.yarn-metadata.json}"
   * ]
   * ```
   *
   * Development dependencies are never copied in any case. You don't need to ignore it explicitly. Hidden files are not ignored by default, but all files that should be ignored, are ignored by default.
   *
   * Default pattern \`**\/*\` **is not added to your custom** if some of your patterns is not ignore (i.e. not starts with `!`). `package.json` and \`**\/node_modules/**\/*` (only production dependencies will be copied) is added to your custom in any case. All default ignores are added in any case — you don't need to repeat it if you configure own patterns.
   *
   * May be specified in the platform options (e.g. in the [mac](https://www.electron.build/mac)).
   *
   * You may also specify custom source and destination directories by using `FileSet` objects instead of simple glob patterns.
   *
   * ```json
   * [
   * {
   * "from": "path/to/source",
   * "to": "path/to/destination",
   * "filter": ["**\/*", "!foo/*.js"]
   * }
   * ]
   * ```
   *
   * You can use [file macros](https://www.electron.build/file-patterns#file-macros) in the `from` and `to` fields as well. `from` and `to` can be files and you can use this to [rename](https://github.com/electron-userland/electron-builder/issues/1119) a file while packaging.
   */
  files?: FileSet | (FileSet | string)[] | null | string;
  /**
   * Whether to fail if app will be not code signed.
   *
   * @default false
   */
  forceCodeSigning?: boolean;
  /**
   * Please see [Building and Releasing using Channels](https://github.com/electron-userland/electron-builder/issues/1182#issuecomment-324947139).
   *
   * @default false
   */
  generateUpdatesFilesForAllChannels?: boolean;
  /**
   * The path to icon set directory or one png file, relative to the [build resources](https://www.electron.build/contents#extraresources) or to the project directory. The icon filename must contain the size (e.g. 32x32.png) of the icon.
   * By default will be generated automatically based on the macOS icns file.
   */
  icon?: string;
  /**
   * The maintainer. Defaults to [author](https://www.electron.build/configuration#author).
   */
  maintainer?: null | string;
  /**
   * The mime types in addition to specified in the file associations. Use it if you don't want to register a new mime type, but reuse existing.
   */
  mimeTypes?: string[] | null;
  packageCategory?: null | string;
  /**
   * The URL protocol schemes.
   */
  protocols?: Protocol | Protocol[];
  /**
   * Publisher configuration. See [Auto Update](https://www.electron.build/publish) for more information.
   */
  publish?:
    | GithubOptions
    | GitlabOptions
    | S3Options
    | SpacesOptions
    | GenericServerOptions
    | CustomPublishOptions
    | KeygenOptions
    | SnapStoreOptions
    | BitbucketOptions
    | AllPublishOptions[]
    | null
    | string;
  /**
   * The release info. Intended for command line usage:
   *
   * ```
   * -c.releaseInfo.releaseNotes="new features"
   * ```
   */
  releaseInfo?: ReleaseInfo;
  /**
   * When `true`, the installed `.desktop` filename is derived from `desktopName` in `package.json`
   * (minus the `.desktop` suffix) so that it matches `StartupWMClass` and Electron's `app_id`.
   * Falls back to `executableName` when `desktopName` is absent.
   *
   * @default false
   */
  syncDesktopName?: boolean;
  /**
   * The [short description](https://www.debian.org/doc/debian-policy/ch-controlfields.html#s-f-Description).
   */
  synopsis?: null | string;
  /**
   * Target package type: list of `AppImage`, `flatpak`, `snap`, `deb`, `rpm`, `freebsd`, `pacman`, `p5p`, `apk`, `7z`, `zip`, `tar.xz`, `tar.lz`, `tar.gz`, `tar.bz2`, `dir`.
   *
   * electron-builder [docker image](https://www.electron.build/multi-platform-build#docker) can be used to build Linux targets on any platform.
   *
   * Please [do not put an AppImage into another archive](https://github.com/probonopd/AppImageKit/wiki/Creating-AppImages#common-mistake) like a .zip or .tar.gz.
   *
   * @default "AppImage"
   */
  target?: TargetConfiguration | (TargetConfiguration | string)[] | null | string;
  /**
   * The vendor. Defaults to [author](https://www.electron.build/configuration#author).
   */
  vendor?: null | string;
}
/**
 * URL Protocol Schemes. Protocols to associate the app with. macOS only.
 *
 * Please note — on macOS [you need to register an `open-url` event handler](http://electron.atom.io/docs/api/app/#event-open-url-macos).
 */
export interface Protocol {
  /**
   * The name. e.g. `IRC server URL`.
   */
  name: string;
  /**
   * *macOS-only* The app’s role with respect to the type.
   *
   * @default "Editor"
   */
  role?: 'Editor' | 'None' | 'Shell' | 'Viewer';
  /**
   * The schemes. e.g. `["irc", "ircs"]`.
   */
  schemes: string[];
}
export interface ReleaseInfo {
  /**
   * The release date.
   */
  releaseDate?: string;
  /**
   * The release name.
   */
  releaseName?: null | string;
  /**
   * The release notes.
   */
  releaseNotes?: null | string;
  /**
   * The path to release notes file. Defaults to `release-notes-${platform}.md` (where `platform` it is current platform — `mac`, `linux` or `windows`) or `release-notes.md` in the [build resources](https://www.electron.build/contents#extraresources).
   */
  releaseNotesFile?: null | string;
  /**
   * Vendor specific information.
   */
  vendor?: unknown;
}
export interface TargetConfiguration {
  /**
   * The arch or list of archs.
   */
  arch?: ArchType[] | 'arm64' | 'armv7l' | 'ia32' | 'universal' | 'x64';
  /**
   * The target name. e.g. `snap`.
   */
  target: string;
}
export interface MacConfiguration {
  /**
   * Array of strings specifying additional arguments to pass to the `codesign` command used to sign a specific file.
   *
   * Some subresources that you may include in your Electron app may need to be signed with --deep, this is not typically safe to apply to the entire Electron app and therefore should be applied to just your file.
   * Usage Example: `['--deep']`
   */
  additionalArguments?: string[] | null;
  /**
   * The application id. Used as [CFBundleIdentifier](https://developer.apple.com/library/ios/documentation/General/Reference/InfoPlistKeyReference/Articles/CoreFoundationKeys.html#//apple_ref/doc/uid/20001431-102070) for MacOS and as
   * [Application User Model ID](https://msdn.microsoft.com/en-us/library/windows/desktop/dd378459(v=vs.85).aspx) for Windows (NSIS target only, Squirrel.Windows not supported). It is strongly recommended that an explicit ID is set.
   *
   * @default "com.electron.${name}"
   */
  appId?: null | string;
  /**
   * The [artifact file name template](https://www.electron.build/configuration#artifact-file-name-template). Defaults to `${productName}-${version}.${ext}` (some target can have other defaults, see corresponding options).
   */
  artifactName?: null | string;
  /**
   * Whether to package the application's source code into an archive, using [Electron's archive format](http://electron.atom.io/docs/tutorial/application-packaging/).
   *
   * Node modules, that must be unpacked, will be detected automatically, you don't need to explicitly set [asarUnpack](#asarUnpack) - please file an issue if this doesn't work.
   *
   * @default true
   */
  asar?: AsarOptions | null | boolean;
  /**
   * A [glob patterns](https://www.electron.build/file-patterns) relative to the [app directory](#directories), which specifies which files to unpack when creating the [asar](http://electron.atom.io/docs/tutorial/application-packaging/) archive.
   */
  asarUnpack?: string[] | null | string;
  /**
   * Paths of any extra binaries that need to be signed.
   */
  binaries?: string[] | null;
  /**
   * The `CFBundleShortVersionString`. Do not use it unless you need to.
   */
  bundleShortVersion?: null | string;
  /**
   * The `CFBundleVersion`. Do not use it unless [you need to](https://github.com/electron-userland/electron-builder/issues/565#issuecomment-230678643).
   */
  bundleVersion?: null | string;
  /**
   * The application category type, as shown in the Finder via *View -> Arrange by Application Category* when viewing the Applications directory.
   *
   * For example, `"category": "public.app-category.developer-tools"` will set the application category to *Developer Tools*.
   *
   * Valid values are listed in [Apple's documentation](https://developer.apple.com/library/ios/documentation/General/Reference/InfoPlistKeyReference/Articles/LaunchServicesKeys.html#//apple_ref/doc/uid/TP40009250-SW8).
   */
  category?: null | string;
  /**
   * The compression level. If you want to rapidly test build, `store` can reduce build time significantly. `maximum` doesn't lead to noticeable size difference, but increase build time.
   *
   * @default "normal"
   */
  compression?: 'maximum' | 'normal' | 'store' | null;
  cscInstallerKeyPassword?: null | string;
  cscInstallerLink?: null | string;
  cscKeyPassword?: null | string;
  cscLink?: null | string;
  /**
   * Whether a dark mode is supported. If your app does have a dark mode, you can make your app follow the system-wide dark mode setting.
   *
   * @default false
   */
  darkModeSupport?: boolean;
  /**
   * The default architecture to build for when no `--arch` flag is specified.
   * Defaults to the current machine's architecture.
   */
  defaultArch?: string;
  /**
   * Whether to infer update channel from application version pre-release components. e.g. if version `0.12.1-alpha.1`, channel will be set to `alpha`. Otherwise to `latest`.
   * This does *not* apply to github publishing, which will [never auto-detect the update channel](https://github.com/electron-userland/electron-builder/issues/8589).
   *
   * @default true
   */
  detectUpdateChannel?: boolean;
  /**
   * Whether to exclude all default ignored files(https://www.electron.build/contents#files) and options. Defaults to `false`.
   *
   * @default false
   */
  disableDefaultIgnoredFiles?: null | boolean;
  /**
   * The electron locales to keep. By default, all Electron locales used as-is.
   */
  electronLanguages?: string[] | string;
  /**
   * The [electron-updater compatibility](https://www.electron.build/auto-update#compatibility) semver range.
   */
  electronUpdaterCompatibility?: null | string;
  /**
   * The path to entitlements file for signing the app. `build/entitlements.mac.plist` will be used if exists (it is a recommended way to set).
   * MAS entitlements is specified in the [mas](https://www.electron.build/mas).
   * See [this folder in osx-sign's repository](https://github.com/electron/osx-sign/tree/main/entitlements) for examples.
   * Be aware that your app may crash if the right entitlements are not set like `com.apple.security.cs.allow-jit` for example on arm64 builds with Electron 20+.
   * See [Signing and Notarizing macOS Builds from the Electron documentation](https://www.electronjs.org/docs/latest/tutorial/code-signing#signing--notarizing-macos-builds) for more information.
   */
  entitlements?: null | string;
  /**
   * The path to child entitlements which inherit the security settings for signing frameworks and bundles of a distribution. `build/entitlements.mac.inherit.plist` will be used if exists (it is a recommended way to set).
   * See [this folder in osx-sign's repository](https://github.com/electron/osx-sign/tree/main/entitlements) for examples.
   *
   * This option only applies when signing with `entitlements` provided.
   */
  entitlementsInherit?: null | string;
  /**
   * Path to login helper entitlement file.
   * When using App Sandbox, the the `com.apple.security.inherit` key that is normally in the inherited entitlements cannot be inherited since the login helper is a standalone executable.
   * Defaults to the value provided for `entitlements`. This option only applies when signing with `entitlements` provided.
   */
  entitlementsLoginHelper?: null | string;
  /**
   * The executable name. Defaults to `productName`
   * Note: Except for Linux, where this would constitute a breaking change in previous behavior and lead to both invalid executable names and Desktop files. Ref comments in: https://github.com/electron-userland/electron-builder/pull/9068
   */
  executableName?: null | string;
  /**
   * The extra entries for `Info.plist`.
   */
  extendInfo?: unknown;
  /**
   * Extra files to put in archive. Not applicable for `tar.*`.
   */
  extraDistFiles?: string[] | null | string;
  /**
   * The same as [extraResources](#extraresources) but copy into the app's content directory (`Contents` for MacOS, root directory for Linux and Windows).
   */
  extraFiles?: FileSet | (FileSet | string)[] | null | string;
  /**
   * A [glob patterns](https://www.electron.build/file-patterns) relative to the project directory, when specified, copy the file or directory with matching names directly into the app's resources directory (`Contents/Resources` for MacOS, `resources` for Linux and Windows).
   *
   * File patterns (and support for `from` and `to` fields) the same as for [files](#files).
   */
  extraResources?: FileSet | (FileSet | string)[] | null | string;
  /**
   * The file associations.
   */
  fileAssociations?: FileAssociation | FileAssociation[];
  /**
   * A [glob patterns](https://www.electron.build/file-patterns) relative to the [app directory](https://www.electron.build/configuration#directories), which specifies which files to include when copying files to create the package.
   *
   * Defaults to:
   * ```json
   * [
   * "**\/*",
   * "!**\/node_modules/*\/{CHANGELOG.md,README.md,README,readme.md,readme}",
   * "!**\/node_modules/*\/{test,__tests__,tests,powered-test,example,examples}",
   * "!**\/node_modules/*.d.ts",
   * "!**\/node_modules/.bin",
   * "!**\/*.{iml,o,hprof,orig,pyc,pyo,rbc,swp,csproj,sln,xproj}",
   * "!.editorconfig",
   * "!**\/._*",
   * "!**\/{.DS_Store,.git,.hg,.svn,CVS,RCS,SCCS,.gitignore,.gitattributes}",
   * "!**\/{__pycache__,thumbs.db,.flowconfig,.idea,.vs,.nyc_output}",
   * "!**\/{appveyor.yml,.travis.yml,circle.yml}",
   * "!**\/{npm-debug.log,yarn.lock,.yarn-integrity,.yarn-metadata.json}"
   * ]
   * ```
   *
   * Development dependencies are never copied in any case. You don't need to ignore it explicitly. Hidden files are not ignored by default, but all files that should be ignored, are ignored by default.
   *
   * Default pattern \`**\/*\` **is not added to your custom** if some of your patterns is not ignore (i.e. not starts with `!`). `package.json` and \`**\/node_modules/**\/*` (only production dependencies will be copied) is added to your custom in any case. All default ignores are added in any case — you don't need to repeat it if you configure own patterns.
   *
   * May be specified in the platform options (e.g. in the [mac](https://www.electron.build/mac)).
   *
   * You may also specify custom source and destination directories by using `FileSet` objects instead of simple glob patterns.
   *
   * ```json
   * [
   * {
   * "from": "path/to/source",
   * "to": "path/to/destination",
   * "filter": ["**\/*", "!foo/*.js"]
   * }
   * ]
   * ```
   *
   * You can use [file macros](https://www.electron.build/file-patterns#file-macros) in the `from` and `to` fields as well. `from` and `to` can be files and you can use this to [rename](https://github.com/electron-userland/electron-builder/issues/1119) a file while packaging.
   */
  files?: FileSet | (FileSet | string)[] | null | string;
  /**
   * Whether to fail if app will be not code signed.
   *
   * @default false
   */
  forceCodeSigning?: boolean;
  /**
   * Whether to let `@electron/osx-sign` validate the signing or not.
   *
   * @default false
   */
  gatekeeperAssess?: boolean;
  /**
   * Please see [Building and Releasing using Channels](https://github.com/electron-userland/electron-builder/issues/1182#issuecomment-324947139).
   *
   * @default false
   */
  generateUpdatesFilesForAllChannels?: boolean;
  /**
   * Whether your app has to be signed with hardened runtime.
   *
   * When using ad-hoc signing (`identity: "-"`), hardened runtime enforces library validation which
   * will reject pre-signed Electron frameworks that carry a different Team ID. To resolve this either
   * set `hardenedRuntime: false` or add the
   * [`com.apple.security.cs.disable-library-validation`](https://developer.apple.com/documentation/BundleResources/Entitlements/com.apple.security.cs.disable-library-validation)
   * entitlement to your entitlements file.
   *
   * @default true
   */
  hardenedRuntime?: boolean;
  /**
   * The bundle identifier to use in the application helper's plist.
   *
   * @default "${appBundleIdentifier}.helper"
   */
  helperBundleId?: null | string;
  /**
   * The bundle identifier to use in the EH helper's plist.
   *
   * @default "${appBundleIdentifier}.helper.EH"
   */
  helperEHBundleId?: null | string;
  /**
   * The bundle identifier to use in the GPU helper's plist.
   *
   * @default "${appBundleIdentifier}.helper.GPU"
   */
  helperGPUBundleId?: null | string;
  /**
   * The bundle identifier to use in the NP helper's plist.
   *
   * @default "${appBundleIdentifier}.helper.NP"
   */
  helperNPBundleId?: null | string;
  /**
   * The bundle identifier to use in the Plugin helper's plist.
   *
   * @default "${appBundleIdentifier}.helper.Plugin"
   */
  helperPluginBundleId?: null | string;
  /**
   * The bundle identifier to use in the Renderer helper's plist.
   *
   * @default "${appBundleIdentifier}.helper.Renderer"
   */
  helperRendererBundleId?: null | string;
  /**
   * The path to application icon.
   * Accepts `.icns` (legacy) or `.icon` (Icon Composer asset).
   * If a `.icon` asset is provided, it will be preferred and compiled to an asset catalog.
   *
   * @default "build/icon.icns"
   */
  icon?: null | string;
  /**
   * The signing identity (certificate name) to use when signing. Consider using environment variables [CSC_LINK or CSC_NAME](https://www.electron.build/code-signing) instead of specifying this option.
   * MAS installer identity is specified in the [mas](https://www.electron.build/mas).
   *
   * - **Not set** (default): electron-builder searches the keychain for a valid signing certificate. If none is found, signing is skipped for all architectures — there is no automatic ad-hoc fallback.
   * - **`null`**: skip signing entirely.
   * - **`"-"`**: opt in to ad-hoc signing explicitly. Note that `hardenedRuntime: true` (the default) combined with ad-hoc signing requires
   *   the [`com.apple.security.cs.disable-library-validation`](https://developer.apple.com/documentation/BundleResources/Entitlements/com.apple.security.cs.disable-library-validation)
   *   entitlement to prevent app launch failures; otherwise set `hardenedRuntime: false`.
   */
  identity?: null | string;
  /**
   * Whether to merge ASAR files for different architectures or not.
   *
   * This option has no effect unless building for "universal" arch.
   *
   * @default true
   */
  mergeASARs?: boolean;
  /**
   * The minimum version of macOS required for the app to run. Corresponds to `LSMinimumSystemVersion`.
   */
  minimumSystemVersion?: null | string;
  /**
   * Whether to disable electron-builder's [@electron/notarize](https://github.com/electron/notarize) integration.
   *
   * Note: In order to activate the notarization step You MUST specify one of the following via environment variables:
   *
   * 1. `APPLE_API_KEY`, `APPLE_API_KEY_ID` and `APPLE_API_ISSUER`.
   * 2. `APPLE_ID`, `APPLE_APP_SPECIFIC_PASSWORD`, and `APPLE_TEAM_ID`
   * 3. `APPLE_KEYCHAIN` and `APPLE_KEYCHAIN_PROFILE`
   *
   * For security reasons it is recommended to use the first option (see https://github.com/electron-userland/electron-builder/issues/7859)
   */
  notarize?: boolean;
  /**
   * Whether to enable entitlements automation from `@electron/osx-sign`.
   *
   * @default true
   */
  preAutoEntitlements?: boolean;
  /**
   * The URL protocol schemes.
   */
  protocols?: Protocol | Protocol[];
  /**
   * The path to the provisioning profile to use when signing, absolute or relative to the app root.
   */
  provisioningProfile?: null | string;
  /**
   * Publisher configuration. See [Auto Update](https://www.electron.build/publish) for more information.
   */
  publish?:
    | GithubOptions
    | GitlabOptions
    | S3Options
    | SpacesOptions
    | GenericServerOptions
    | CustomPublishOptions
    | KeygenOptions
    | SnapStoreOptions
    | BitbucketOptions
    | AllPublishOptions[]
    | null
    | string;
  /**
   * The release info. Intended for command line usage:
   *
   * ```
   * -c.releaseInfo.releaseNotes="new features"
   * ```
   */
  releaseInfo?: ReleaseInfo;
  /**
   * Path of [requirements file](https://developer.apple.com/library/mac/documentation/Security/Conceptual/CodeSigningGuide/RequirementLang/RequirementLang.html) used in signing. Not applicable for MAS.
   */
  requirements?: null | string;
  /**
   * The custom function (or path to file or module id) to sign an app bundle.
   */
  sign?: unknown;
  /**
   * Regex or an array of regex's that signal skipping signing a file.
   */
  signIgnore?: string[] | null | string;
  /**
   * Minimatch pattern of paths that are allowed to be present in one of the
   * ASAR files, but not in the other.
   *
   * This option has no effect unless building for "universal" arch and applies
   * only if `mergeASARs` is `true`.
   */
  singleArchFiles?: null | string;
  /**
   * Whether to let `@electron/osx-sign` verify the contents or not.
   *
   * @default true
   */
  strictVerify?: boolean;
  /**
   * The target package type: list of `default`, `dmg`, `mas`, `mas-dev`, `pkg`, `7z`, `zip`, `tar.xz`, `tar.lz`, `tar.gz`, `tar.bz2`, `dir`.
   * Note: Squirrel.Mac auto update mechanism requires both `dmg` and `zip` to be enabled, even when only `dmg` is used. Disabling `zip` will break auto update in `dmg` packages.
   *
   * @default "default (dmg and zip for Squirrel.Mac)"
   */
  target?:
    | TargetConfiguration
    | (
        | TargetConfiguration
        | '7z'
        | 'default'
        | 'dir'
        | 'dmg'
        | 'mas'
        | 'mas-dev'
        | 'pkg'
        | 'tar.bz2'
        | 'tar.gz'
        | 'tar.lz'
        | 'tar.xz'
        | 'zip'
      )[]
    | '7z'
    | 'default'
    | 'dir'
    | 'dmg'
    | 'mas'
    | 'mas-dev'
    | 'pkg'
    | 'tar.bz2'
    | 'tar.gz'
    | 'tar.lz'
    | 'tar.xz'
    | 'zip'
    | null;
  /**
   * Specify the URL of the timestamp authority server
   */
  timestamp?: null | string;
  /**
   * Whether to sign app for development or for distribution.
   *
   * @default "distribution"
   */
  type?: 'development' | 'distribution' | null;
  /**
   * Minimatch pattern of paths that are allowed to be x64 binaries in both
   * ASAR files
   *
   * This option has no effect unless building for "universal" arch and applies
   * only if `mergeASARs` is `true`.
   */
  x64ArchFiles?: null | string;
}
export interface MasConfiguration {
  /**
   * Array of strings specifying additional arguments to pass to the `codesign` command used to sign a specific file.
   *
   * Some subresources that you may include in your Electron app may need to be signed with --deep, this is not typically safe to apply to the entire Electron app and therefore should be applied to just your file.
   * Usage Example: `['--deep']`
   */
  additionalArguments?: string[] | null;
  /**
   * The application id. Used as [CFBundleIdentifier](https://developer.apple.com/library/ios/documentation/General/Reference/InfoPlistKeyReference/Articles/CoreFoundationKeys.html#//apple_ref/doc/uid/20001431-102070) for MacOS and as
   * [Application User Model ID](https://msdn.microsoft.com/en-us/library/windows/desktop/dd378459(v=vs.85).aspx) for Windows (NSIS target only, Squirrel.Windows not supported). It is strongly recommended that an explicit ID is set.
   *
   * @default "com.electron.${name}"
   */
  appId?: null | string;
  /**
   * The [artifact file name template](https://www.electron.build/configuration#artifact-file-name-template). Defaults to `${productName}-${version}.${ext}` (some target can have other defaults, see corresponding options).
   */
  artifactName?: null | string;
  /**
   * Whether to package the application's source code into an archive, using [Electron's archive format](http://electron.atom.io/docs/tutorial/application-packaging/).
   *
   * Node modules, that must be unpacked, will be detected automatically, you don't need to explicitly set [asarUnpack](#asarUnpack) - please file an issue if this doesn't work.
   *
   * @default true
   */
  asar?: AsarOptions | null | boolean;
  /**
   * A [glob patterns](https://www.electron.build/file-patterns) relative to the [app directory](#directories), which specifies which files to unpack when creating the [asar](http://electron.atom.io/docs/tutorial/application-packaging/) archive.
   */
  asarUnpack?: string[] | null | string;
  /**
   * Paths of any extra binaries that need to be signed.
   */
  binaries?: string[] | null;
  /**
   * The `CFBundleShortVersionString`. Do not use it unless you need to.
   */
  bundleShortVersion?: null | string;
  /**
   * The `CFBundleVersion`. Do not use it unless [you need to](https://github.com/electron-userland/electron-builder/issues/565#issuecomment-230678643).
   */
  bundleVersion?: null | string;
  /**
   * The application category type, as shown in the Finder via *View -> Arrange by Application Category* when viewing the Applications directory.
   *
   * For example, `"category": "public.app-category.developer-tools"` will set the application category to *Developer Tools*.
   *
   * Valid values are listed in [Apple's documentation](https://developer.apple.com/library/ios/documentation/General/Reference/InfoPlistKeyReference/Articles/LaunchServicesKeys.html#//apple_ref/doc/uid/TP40009250-SW8).
   */
  category?: null | string;
  /**
   * The compression level. If you want to rapidly test build, `store` can reduce build time significantly. `maximum` doesn't lead to noticeable size difference, but increase build time.
   *
   * @default "normal"
   */
  compression?: 'maximum' | 'normal' | 'store' | null;
  cscInstallerKeyPassword?: null | string;
  cscInstallerLink?: null | string;
  cscKeyPassword?: null | string;
  cscLink?: null | string;
  /**
   * Whether a dark mode is supported. If your app does have a dark mode, you can make your app follow the system-wide dark mode setting.
   *
   * @default false
   */
  darkModeSupport?: boolean;
  /**
   * The default architecture to build for when no `--arch` flag is specified.
   * Defaults to the current machine's architecture.
   */
  defaultArch?: string;
  /**
   * Whether to infer update channel from application version pre-release components. e.g. if version `0.12.1-alpha.1`, channel will be set to `alpha`. Otherwise to `latest`.
   * This does *not* apply to github publishing, which will [never auto-detect the update channel](https://github.com/electron-userland/electron-builder/issues/8589).
   *
   * @default true
   */
  detectUpdateChannel?: boolean;
  /**
   * Whether to exclude all default ignored files(https://www.electron.build/contents#files) and options. Defaults to `false`.
   *
   * @default false
   */
  disableDefaultIgnoredFiles?: null | boolean;
  /**
   * The electron locales to keep. By default, all Electron locales used as-is.
   */
  electronLanguages?: string[] | string;
  /**
   * The [electron-updater compatibility](https://www.electron.build/auto-update#compatibility) semver range.
   */
  electronUpdaterCompatibility?: null | string;
  /**
   * The path to entitlements file for signing the app. `build/entitlements.mas.plist` will be used if exists (it is a recommended way to set).
   * See [this folder in osx-sign's repository](https://github.com/electron/osx-sign/tree/main/entitlements) for examples.
   * Be aware that your app may crash if the right entitlements are not set like `com.apple.security.cs.allow-jit` for example on arm64 builds with Electron 20+.
   * See [Signing and Notarizing macOS Builds from the Electron documentation](https://www.electronjs.org/docs/latest/tutorial/code-signing#signing--notarizing-macos-builds) for more information.
   */
  entitlements?: null | string;
  /**
   * The path to child entitlements which inherit the security settings for signing frameworks and bundles of a distribution. `build/entitlements.mas.inherit.plist` will be used if exists (it is a recommended way to set).
   * See [this folder in osx-sign's repository](https://github.com/electron/osx-sign/tree/main/entitlements) for examples.
   */
  entitlementsInherit?: null | string;
  /**
   * Path to login helper entitlement file.
   * When using App Sandbox, the the `com.apple.security.inherit` key that is normally in the inherited entitlements cannot be inherited since the login helper is a standalone executable.
   * Defaults to the value provided for `entitlements`. This option only applies when signing with `entitlements` provided.
   */
  entitlementsLoginHelper?: null | string;
  /**
   * The executable name. Defaults to `productName`
   * Note: Except for Linux, where this would constitute a breaking change in previous behavior and lead to both invalid executable names and Desktop files. Ref comments in: https://github.com/electron-userland/electron-builder/pull/9068
   */
  executableName?: null | string;
  /**
   * The extra entries for `Info.plist`.
   */
  extendInfo?: unknown;
  /**
   * Extra files to put in archive. Not applicable for `tar.*`.
   */
  extraDistFiles?: string[] | null | string;
  /**
   * The same as [extraResources](#extraresources) but copy into the app's content directory (`Contents` for MacOS, root directory for Linux and Windows).
   */
  extraFiles?: FileSet | (FileSet | string)[] | null | string;
  /**
   * A [glob patterns](https://www.electron.build/file-patterns) relative to the project directory, when specified, copy the file or directory with matching names directly into the app's resources directory (`Contents/Resources` for MacOS, `resources` for Linux and Windows).
   *
   * File patterns (and support for `from` and `to` fields) the same as for [files](#files).
   */
  extraResources?: FileSet | (FileSet | string)[] | null | string;
  /**
   * The file associations.
   */
  fileAssociations?: FileAssociation | FileAssociation[];
  /**
   * A [glob patterns](https://www.electron.build/file-patterns) relative to the [app directory](https://www.electron.build/configuration#directories), which specifies which files to include when copying files to create the package.
   *
   * Defaults to:
   * ```json
   * [
   * "**\/*",
   * "!**\/node_modules/*\/{CHANGELOG.md,README.md,README,readme.md,readme}",
   * "!**\/node_modules/*\/{test,__tests__,tests,powered-test,example,examples}",
   * "!**\/node_modules/*.d.ts",
   * "!**\/node_modules/.bin",
   * "!**\/*.{iml,o,hprof,orig,pyc,pyo,rbc,swp,csproj,sln,xproj}",
   * "!.editorconfig",
   * "!**\/._*",
   * "!**\/{.DS_Store,.git,.hg,.svn,CVS,RCS,SCCS,.gitignore,.gitattributes}",
   * "!**\/{__pycache__,thumbs.db,.flowconfig,.idea,.vs,.nyc_output}",
   * "!**\/{appveyor.yml,.travis.yml,circle.yml}",
   * "!**\/{npm-debug.log,yarn.lock,.yarn-integrity,.yarn-metadata.json}"
   * ]
   * ```
   *
   * Development dependencies are never copied in any case. You don't need to ignore it explicitly. Hidden files are not ignored by default, but all files that should be ignored, are ignored by default.
   *
   * Default pattern \`**\/*\` **is not added to your custom** if some of your patterns is not ignore (i.e. not starts with `!`). `package.json` and \`**\/node_modules/**\/*` (only production dependencies will be copied) is added to your custom in any case. All default ignores are added in any case — you don't need to repeat it if you configure own patterns.
   *
   * May be specified in the platform options (e.g. in the [mac](https://www.electron.build/mac)).
   *
   * You may also specify custom source and destination directories by using `FileSet` objects instead of simple glob patterns.
   *
   * ```json
   * [
   * {
   * "from": "path/to/source",
   * "to": "path/to/destination",
   * "filter": ["**\/*", "!foo/*.js"]
   * }
   * ]
   * ```
   *
   * You can use [file macros](https://www.electron.build/file-patterns#file-macros) in the `from` and `to` fields as well. `from` and `to` can be files and you can use this to [rename](https://github.com/electron-userland/electron-builder/issues/1119) a file while packaging.
   */
  files?: FileSet | (FileSet | string)[] | null | string;
  /**
   * Whether to fail if app will be not code signed.
   *
   * @default false
   */
  forceCodeSigning?: boolean;
  /**
   * Whether to let `@electron/osx-sign` validate the signing or not.
   *
   * @default false
   */
  gatekeeperAssess?: boolean;
  /**
   * Please see [Building and Releasing using Channels](https://github.com/electron-userland/electron-builder/issues/1182#issuecomment-324947139).
   *
   * @default false
   */
  generateUpdatesFilesForAllChannels?: boolean;
  /**
   * Whether your app has to be signed with hardened runtime.
   *
   * When using ad-hoc signing (`identity: "-"`), hardened runtime enforces library validation which
   * will reject pre-signed Electron frameworks that carry a different Team ID. To resolve this either
   * set `hardenedRuntime: false` or add the
   * [`com.apple.security.cs.disable-library-validation`](https://developer.apple.com/documentation/BundleResources/Entitlements/com.apple.security.cs.disable-library-validation)
   * entitlement to your entitlements file.
   *
   * @default true
   */
  hardenedRuntime?: boolean;
  /**
   * The bundle identifier to use in the application helper's plist.
   *
   * @default "${appBundleIdentifier}.helper"
   */
  helperBundleId?: null | string;
  /**
   * The bundle identifier to use in the EH helper's plist.
   *
   * @default "${appBundleIdentifier}.helper.EH"
   */
  helperEHBundleId?: null | string;
  /**
   * The bundle identifier to use in the GPU helper's plist.
   *
   * @default "${appBundleIdentifier}.helper.GPU"
   */
  helperGPUBundleId?: null | string;
  /**
   * The bundle identifier to use in the NP helper's plist.
   *
   * @default "${appBundleIdentifier}.helper.NP"
   */
  helperNPBundleId?: null | string;
  /**
   * The bundle identifier to use in the Plugin helper's plist.
   *
   * @default "${appBundleIdentifier}.helper.Plugin"
   */
  helperPluginBundleId?: null | string;
  /**
   * The bundle identifier to use in the Renderer helper's plist.
   *
   * @default "${appBundleIdentifier}.helper.Renderer"
   */
  helperRendererBundleId?: null | string;
  /**
   * The path to application icon.
   * Accepts `.icns` (legacy) or `.icon` (Icon Composer asset).
   * If a `.icon` asset is provided, it will be preferred and compiled to an asset catalog.
   *
   * @default "build/icon.icns"
   */
  icon?: null | string;
  /**
   * The signing identity (certificate name) to use when signing. Consider using environment variables [CSC_LINK or CSC_NAME](https://www.electron.build/code-signing) instead of specifying this option.
   * MAS installer identity is specified in the [mas](https://www.electron.build/mas).
   *
   * - **Not set** (default): electron-builder searches the keychain for a valid signing certificate. If none is found, signing is skipped for all architectures — there is no automatic ad-hoc fallback.
   * - **`null`**: skip signing entirely.
   * - **`"-"`**: opt in to ad-hoc signing explicitly. Note that `hardenedRuntime: true` (the default) combined with ad-hoc signing requires
   *   the [`com.apple.security.cs.disable-library-validation`](https://developer.apple.com/documentation/BundleResources/Entitlements/com.apple.security.cs.disable-library-validation)
   *   entitlement to prevent app launch failures; otherwise set `hardenedRuntime: false`.
   */
  identity?: null | string;
  /**
   * Whether to merge ASAR files for different architectures or not.
   *
   * This option has no effect unless building for "universal" arch.
   *
   * @default true
   */
  mergeASARs?: boolean;
  /**
   * The minimum version of macOS required for the app to run. Corresponds to `LSMinimumSystemVersion`.
   */
  minimumSystemVersion?: null | string;
  /**
   * Whether to disable electron-builder's [@electron/notarize](https://github.com/electron/notarize) integration.
   *
   * Note: In order to activate the notarization step You MUST specify one of the following via environment variables:
   *
   * 1. `APPLE_API_KEY`, `APPLE_API_KEY_ID` and `APPLE_API_ISSUER`.
   * 2. `APPLE_ID`, `APPLE_APP_SPECIFIC_PASSWORD`, and `APPLE_TEAM_ID`
   * 3. `APPLE_KEYCHAIN` and `APPLE_KEYCHAIN_PROFILE`
   *
   * For security reasons it is recommended to use the first option (see https://github.com/electron-userland/electron-builder/issues/7859)
   */
  notarize?: boolean;
  /**
   * Whether to enable entitlements automation from `@electron/osx-sign`.
   *
   * @default true
   */
  preAutoEntitlements?: boolean;
  /**
   * The URL protocol schemes.
   */
  protocols?: Protocol | Protocol[];
  /**
   * The path to the provisioning profile to use when signing, absolute or relative to the app root.
   */
  provisioningProfile?: null | string;
  /**
   * Publisher configuration. See [Auto Update](https://www.electron.build/publish) for more information.
   */
  publish?:
    | GithubOptions
    | GitlabOptions
    | S3Options
    | SpacesOptions
    | GenericServerOptions
    | CustomPublishOptions
    | KeygenOptions
    | SnapStoreOptions
    | BitbucketOptions
    | AllPublishOptions[]
    | null
    | string;
  /**
   * The release info. Intended for command line usage:
   *
   * ```
   * -c.releaseInfo.releaseNotes="new features"
   * ```
   */
  releaseInfo?: ReleaseInfo;
  /**
   * Path of [requirements file](https://developer.apple.com/library/mac/documentation/Security/Conceptual/CodeSigningGuide/RequirementLang/RequirementLang.html) used in signing. Not applicable for MAS.
   */
  requirements?: null | string;
  /**
   * The custom function (or path to file or module id) to sign an app bundle.
   */
  sign?: unknown;
  /**
   * Regex or an array of regex's that signal skipping signing a file.
   */
  signIgnore?: string[] | null | string;
  /**
   * Minimatch pattern of paths that are allowed to be present in one of the
   * ASAR files, but not in the other.
   *
   * This option has no effect unless building for "universal" arch and applies
   * only if `mergeASARs` is `true`.
   */
  singleArchFiles?: null | string;
  /**
   * Whether to let `@electron/osx-sign` verify the contents or not.
   *
   * @default true
   */
  strictVerify?: boolean;
  /**
   * The target package type: list of `default`, `dmg`, `mas`, `mas-dev`, `pkg`, `7z`, `zip`, `tar.xz`, `tar.lz`, `tar.gz`, `tar.bz2`, `dir`.
   * Note: Squirrel.Mac auto update mechanism requires both `dmg` and `zip` to be enabled, even when only `dmg` is used. Disabling `zip` will break auto update in `dmg` packages.
   *
   * @default "default (dmg and zip for Squirrel.Mac)"
   */
  target?:
    | TargetConfiguration
    | (
        | TargetConfiguration
        | '7z'
        | 'default'
        | 'dir'
        | 'dmg'
        | 'mas'
        | 'mas-dev'
        | 'pkg'
        | 'tar.bz2'
        | 'tar.gz'
        | 'tar.lz'
        | 'tar.xz'
        | 'zip'
      )[]
    | '7z'
    | 'default'
    | 'dir'
    | 'dmg'
    | 'mas'
    | 'mas-dev'
    | 'pkg'
    | 'tar.bz2'
    | 'tar.gz'
    | 'tar.lz'
    | 'tar.xz'
    | 'zip'
    | null;
  /**
   * Specify the URL of the timestamp authority server
   */
  timestamp?: null | string;
  /**
   * Whether to sign app for development or for distribution.
   *
   * @default "distribution"
   */
  type?: 'development' | 'distribution' | null;
  /**
   * Minimatch pattern of paths that are allowed to be x64 binaries in both
   * ASAR files
   *
   * This option has no effect unless building for "universal" arch and applies
   * only if `mergeASARs` is `true`.
   */
  x64ArchFiles?: null | string;
}
export interface MsiOptions {
  /**
   * Any additional arguments to be passed to the light.ext, such as `["-cultures:ja-jp"]`
   */
  additionalLightArgs?: string[] | null;
  /**
   * Any additional arguments to be passed to the WiX installer compiler, such as `["-ext", "WixUtilExtension"]`
   */
  additionalWixArgs?: string[] | null;
  /**
   * The [artifact file name template](https://www.electron.build/configuration#artifact-file-name-template).
   */
  artifactName?: null | string;
  /**
   * Whether to create desktop shortcut. Set to `always` if to recreate also on reinstall (even if removed by user).
   *
   * @default true
   */
  createDesktopShortcut?: 'always' | false | true;
  /**
   * Whether to create start menu shortcut.
   *
   * @default true
   */
  createStartMenuShortcut?: boolean;
  /**
   * Whether to create submenu for start menu shortcut and program files directory. If `true`, company name will be used. Or string value.
   *
   * @default false
   */
  menuCategory?: string | boolean;
  /**
   * One-click installation.
   *
   * @default true
   */
  oneClick?: boolean;
  /**
   * Whether to install per all users (per-machine).
   *
   * @default false
   */
  perMachine?: boolean;
  publish?:
    | GithubOptions
    | GitlabOptions
    | S3Options
    | SpacesOptions
    | GenericServerOptions
    | CustomPublishOptions
    | KeygenOptions
    | SnapStoreOptions
    | BitbucketOptions
    | AllPublishOptions[]
    | null
    | string;
  /**
   * Whether to run the installed application after finish. For assisted installer corresponding checkbox will be removed.
   *
   * @default true
   */
  runAfterFinish?: boolean;
  /**
   * The name that will be used for all shortcuts. Defaults to the application name.
   */
  shortcutName?: null | string;
  /**
   * The [upgrade code](https://msdn.microsoft.com/en-us/library/windows/desktop/aa372375(v=vs.85).aspx). Optional, by default generated using app id.
   */
  upgradeCode?: null | string;
  /**
   * If `warningsAsErrors` is `true` (default): treat warnings as errors. If `warningsAsErrors` is `false`: allow warnings.
   *
   * @default true
   */
  warningsAsErrors?: boolean;
}
export interface MsiWrappedOptions {
  /**
   * Any additional arguments to be passed to the WiX installer compiler, such as `["-ext", "WixUtilExtension"]`
   */
  additionalWixArgs?: string[] | null;
  /**
   * The [artifact file name template](https://www.electron.build/configuration#artifact-file-name-template).
   */
  artifactName?: null | string;
  /**
   * Whether to create desktop shortcut. Set to `always` if to recreate also on reinstall (even if removed by user).
   *
   * @default true
   */
  createDesktopShortcut?: 'always' | false | true;
  /**
   * Whether to create start menu shortcut.
   *
   * @default true
   */
  createStartMenuShortcut?: boolean;
  /**
   * Determines if the wrapped installer should be executed with impersonation
   *
   * @default false
   */
  impersonate?: boolean;
  /**
   * Whether to create submenu for start menu shortcut and program files directory. If `true`, company name will be used. Or string value.
   *
   * @default false
   */
  menuCategory?: string | boolean;
  oneClick?: boolean;
  /**
   * Whether to install per all users (per-machine).
   *
   * @default false
   */
  perMachine?: boolean;
  publish?:
    | GithubOptions
    | GitlabOptions
    | S3Options
    | SpacesOptions
    | GenericServerOptions
    | CustomPublishOptions
    | KeygenOptions
    | SnapStoreOptions
    | BitbucketOptions
    | AllPublishOptions[]
    | null
    | string;
  /**
   * Whether to run the installed application after finish. For assisted installer corresponding checkbox will be removed.
   *
   * @default true
   */
  runAfterFinish?: boolean;
  /**
   * The name that will be used for all shortcuts. Defaults to the application name.
   */
  shortcutName?: null | string;
  /**
   * The [upgrade code](https://msdn.microsoft.com/en-us/library/windows/desktop/aa372375(v=vs.85).aspx). Optional, by default generated using app id.
   */
  upgradeCode?: null | string;
  /**
   * If `warningsAsErrors` is `true` (default): treat warnings as errors. If `warningsAsErrors` is `false`: allow warnings.
   *
   * @default true
   */
  warningsAsErrors?: boolean;
  /**
   * Extra arguments to provide to the wrapped installer (ie: /S for silent install)
   */
  wrappedInstallerArgs?: null | string;
}
export interface NsisOptions {
  /**
   * *assisted installer only.* Allow requesting for elevation. If false, user will have to restart installer with elevated permissions.
   *
   * @default true
   */
  allowElevation?: boolean;
  /**
   * *assisted installer only.* Whether to allow user to change installation directory.
   *
   * @default false
   */
  allowToChangeInstallationDirectory?: boolean;
  /**
   * The [artifact file name template](https://www.electron.build/docs/configuration#artifact-file-name-template). Defaults to `${productName} Setup ${version}.${ext}`.
   */
  artifactName?: null | string;
  /**
   * Disable building an universal installer of the archs specified in the target configuration
   * *Not supported for nsis-web*
   *
   * @default true
   */
  buildUniversalInstaller?: boolean;
  /**
   * Whether to create desktop shortcut. Set to `always` if to recreate also on reinstall (even if removed by user).
   *
   * @default true
   */
  createDesktopShortcut?: 'always' | false | true;
  /**
   * Whether to create start menu shortcut.
   *
   * @default true
   */
  createStartMenuShortcut?: boolean;
  /**
   * Allows you to provide your own `makensis`, such as one with support for debug logging via LogSet and LogText. (Logging also requires option `debugLogging = true`)
   */
  customNsisBinary?: CustomNsisBinary | null;
  /**
   * Allows you to provide your own `nsis-resources`
   */
  customNsisResources?: CustomNsisResources | null;
  /**
   * *one-click installer only.* Whether to delete app data on uninstall.
   *
   * @default false
   */
  deleteAppDataOnUninstall?: boolean;
  /**
   * Marks the package as built with differential download support for the update server, and selects how the
   * app package is compressed:
   *
   * - `false` — no differential download support.
   * - `"store-asar"` — differential-aware, with the app's `resources/app.asar` stored uncompressed (7-Zip
   *   `Copy`) inside the package. The differential updater diffs the *compressed* package with a
   *   content-defined blockmap, and the asar is a single compressed member — so any change to app code
   *   re-downloads the entire compressed asar (~100% of the member; its header rewrite alone diverges every
   *   block). Storing it keeps unchanged regions byte-identical between releases, making the delta
   *   proportional to what actually changed (measured on a ~32 MB asar: a one-line source change cost 0.2%
   *   instead of 100%). The stored asar's byte range is also chunked with finer content-defined blocks
   *   (4/8/16 KiB instead of the 8/16/32 KiB used for the rest of the installer), so a small change costs
   *   proportionally fewer bytes still. Trade-off: the installer and full package grow by roughly what
   *   compressing the asar saved. Without an `app.asar` (e.g. `asar` is disabled) there is nothing to store,
   *   so it behaves like `true`. Upgrading from an electron-builder without the finer chunking changes the
   *   block boundaries once: the first differential update from an installer built before it re-downloads
   *   close to the whole asar, and updates between installers built with it are proportional again.
   * - anything else (`true`, `"compressed"`, unset) — differential-aware, whole package compressed.
   *
   * @default true
   */
  differentialPackage?: 'compressed' | false | 'store-asar' | true;
  /**
   * Whether to display a language selection dialog. Not recommended (by default will be detected using OS language).
   *
   * @default false
   */
  displayLanguageSelector?: boolean;
  /**
   * The GUID for the installer. Used to identify the application for upgrade and uninstall operations.
   * If not specified, a deterministic GUID is generated from the app ID (`appId`) — but this means
   * changing your `appId` will break silent upgrades of existing installs.
   */
  guid?: null | string;
  /**
   * The path to NSIS include script to customize installer. Defaults to `build/installer.nsh`. See [Custom NSIS script](#custom-nsis-script).
   */
  include?: null | string;
  /**
   * *assisted installer only.* `MUI_HEADERIMAGE`, relative to the [build resources](https://www.electron.build/docs/contents#extraresources) or to the project directory.
   *
   * @default "build/installerHeader.bmp"
   */
  installerHeader?: null | string;
  /**
   * *one-click installer only.* The path to header icon (above the progress bar), relative to the [build resources](https://www.electron.build/docs/contents#extraresources) or to the project directory.
   * Defaults to `build/installerHeaderIcon.ico` or application icon.
   */
  installerHeaderIcon?: null | string;
  /**
   * The path to installer icon, relative to the [build resources](https://www.electron.build/docs/contents#extraresources) or to the project directory.
   * Defaults to `build/installerIcon.ico` or application icon.
   */
  installerIcon?: null | string;
  /**
   * The installer languages (e.g. `en_US`, `de_DE`). Change only if you understand what do you do and for what.
   */
  installerLanguages?: string[] | null | string;
  /**
   * *assisted installer only.* `MUI_WELCOMEFINISHPAGE_BITMAP`, relative to the [build resources](https://www.electron.build/docs/contents#extraresources) or to the project directory.
   * Defaults to `build/installerSidebar.bmp` or `${NSISDIR}\\Contrib\\Graphics\\Wizard\\nsis3-metro.bmp`. Image size 164 × 314 pixels.
   */
  installerSidebar?: null | string;
  /**
   * [LCID Dec](https://msdn.microsoft.com/en-au/goglobal/bb964664.aspx), defaults to `1033`(`English - United States`).
   */
  language?: null | string;
  /**
   * The path to EULA license file. Defaults to `license.txt` or `eula.txt` (or uppercase variants). In addition to `txt`, `rtf` and `html` supported (don't forget to use `target="_blank"` for links).
   *
   * Multiple license files in different languages are supported — use lang postfix (e.g. `_de`, `_ru`). For example, create files `license_de.txt` and `license_en.txt` in the build resources.
   * If OS language is german, `license_de.txt` will be displayed. See map of [language code to name](https://github.com/meikidd/iso-639-1/blob/master/src/data.js).
   *
   * Appropriate license file will be selected by user OS language.
   */
  license?: null | string;
  /**
   * Whether to create submenu for start menu shortcut and program files directory. If `true`, company name will be used. Or string value.
   *
   * @default false
   */
  menuCategory?: string | boolean;
  /**
   * Whether to create multi-language installer. Defaults to `unicode` option value.
   */
  multiLanguageInstaller?: boolean;
  /**
   * Whether to create one-click installer or assisted.
   *
   * @default true
   */
  oneClick?: boolean;
  /**
   * Whether to pack the elevate executable (required for electron-updater if per-machine installer used or can be used in the future). Ignored if `perMachine` is set to `true`.
   *
   * @default true
   */
  packElevateHelper?: boolean;
  /**
   * Whether to show install mode installer page (choice per-machine or per-user) for assisted installer. Or whether installation always per all users (per-machine).
   *
   * If `oneClick` is `true` (default): Whether to install per all users (per-machine).
   *
   * If `oneClick` is `false` and `perMachine` is `true`: no install mode installer page, always install per-machine.
   *
   * If `oneClick` is `false` and `perMachine` is `false` (default): install mode installer page.
   *
   * @default false
   */
  perMachine?: boolean;
  /**
   * The file extension of files that will be not compressed. Applicable only for `extraResources` and `extraFiles` files.
   *
   * @default [".avi",".mov",".m4v",".mp4",".m4p",".qt",".mkv",".webm",".vmdk"]
   */
  preCompressedFileExtensions?: string[] | null | string;
  publish?:
    | GithubOptions
    | GitlabOptions
    | S3Options
    | SpacesOptions
    | GenericServerOptions
    | CustomPublishOptions
    | KeygenOptions
    | SnapStoreOptions
    | BitbucketOptions
    | AllPublishOptions[]
    | null
    | string;
  /**
   * *assisted installer only.* remove the default uninstall welcome page.
   *
   * @default false
   */
  removeDefaultUninstallWelcomePage?: boolean;
  /**
   * Whether to run the installed application after finish. For assisted installer corresponding checkbox will be removed.
   *
   * @default true
   */
  runAfterFinish?: boolean;
  /**
   * The path to NSIS script to customize installer. Defaults to `build/installer.nsi`. See [Custom NSIS script](#custom-nsis-script).
   */
  script?: null | string;
  /**
   * Whether to set per-machine or per-user installation as default selection on the install mode installer page.
   *
   * @default false
   */
  selectPerMachineByDefault?: boolean;
  /**
   * The name that will be used for all shortcuts. Defaults to the application name.
   */
  shortcutName?: null | string;
  /**
   * Whether to create [Unicode installer](http://nsis.sourceforge.net/Docs/Chapter1.html#intro-unicode).
   *
   * @default true
   */
  unicode?: boolean;
  /**
   * The uninstaller display name in the control panel.
   *
   * @default "${productName} ${version}"
   */
  uninstallDisplayName?: null | string;
  /**
   * The URL to the uninstaller help page in the control panel. Defaults to [homepage](https://www.electron.build/docs/configuration#homepage) from application package.json.
   */
  uninstallUrlHelp?: null | string;
  /**
   * The URL to the uninstaller info about page in the control panel. Defaults to [homepage](https://www.electron.build/docs/configuration#homepage) from application package.json.
   */
  uninstallUrlInfoAbout?: null | string;
  /**
   * The URL to the uninstaller readme page in the control panel. Defaults to [homepage](https://www.electron.build/docs/configuration#homepage) from application package.json.
   */
  uninstallUrlReadme?: null | string;
  /**
   * The URL to the uninstaller update info page in the control panel. Defaults to [homepage](https://www.electron.build/docs/configuration#homepage) from application package.json.
   */
  uninstallUrlUpdateInfo?: null | string;
  /**
   * The path to uninstaller icon, relative to the [build resources](https://www.electron.build/docs/contents#extraresources) or to the project directory.
   * Defaults to `build/uninstallerIcon.ico` or application icon.
   */
  uninstallerIcon?: null | string;
  /**
   * *assisted installer only.* `MUI_UNWELCOMEFINISHPAGE_BITMAP`, relative to the [build resources](https://www.electron.build/docs/contents#extraresources) or to the project directory.
   * Defaults to `installerSidebar` option or `build/uninstallerSidebar.bmp` or `build/installerSidebar.bmp` or `${NSISDIR}\\Contrib\\Graphics\\Wizard\\nsis3-metro.bmp`
   */
  uninstallerSidebar?: null | string;
  /**
   * Use zip instead of 7z (LZMA) for the embedded app package. Only applies to portable targets and to installers built with `differentialPackage: false`; ignored (with a warning) when `differentialPackage` is enabled and for `nsis-web`, which always use 7z.
   *
   * @default false
   */
  useZip?: boolean;
  /**
   * If `warningsAsErrors` is `true` (default): NSIS will treat warnings as errors. If `warningsAsErrors` is `false`: NSIS will allow warnings.
   *
   * @default true
   */
  warningsAsErrors?: boolean;
}
export interface CustomNsisBinary {
  /**
   * @default "VKMiizYdmNdJOWpRGz4trl4lD++BvYP2irAXpMilheUP0pc93iKlWAoP843Vlraj8YG19CVn0j+dCo/hURz9+Q=="
   */
  checksum?: null | string;
  /**
   * Whether or not to enable NSIS logging for debugging.
   * Note: Requires a debug-enabled NSIS build.
   * electron-builder's included `makensis` does not natively support debug-enabled NSIS installers currently, you must supply your own via `customNsisBinary?: CustomNsisBinary`
   * In your custom nsis scripts, you can leverage this functionality via `LogSet` and `LogText`
   */
  debugLogging?: null | boolean;
  /**
   * URL to a 7z archive containing the NSIS toolset to use.
   * Note: do not use the `nsis-3.0.4.2` bundle — it is known to be broken (see https://github.com/electron-userland/electron-builder/issues/6334). Use `nsis-3.0.4.1` instead.
   */
  url: null | string;
  /**
   * @default "3.0.4.1"
   */
  version?: null | string;
}
export interface CustomNsisResources {
  /**
   * @default "Dqd6g+2buwwvoG1Vyf6BHR1b+25QMmPcwZx40atOT57gH27rkjOei1L0JTldxZu4NFoEmW4kJgZ3DlSWVON3+Q=="
   */
  checksum: string;
  url: string;
  /**
   * @default "3.4.1"
   */
  version: string;
}
/**
 * Web Installer options.
 */
export interface NsisWebOptions {
  /**
   * *assisted installer only.* Allow requesting for elevation. If false, user will have to restart installer with elevated permissions.
   *
   * @default true
   */
  allowElevation?: boolean;
  /**
   * *assisted installer only.* Whether to allow user to change installation directory.
   *
   * @default false
   */
  allowToChangeInstallationDirectory?: boolean;
  /**
   * The application package download URL. Optional — by default computed using publish configuration.
   *
   * URL like `https://example.com/download/latest` allows web installer to be version independent (installer will download latest application package).
   * Please note — it is [full URL](https://github.com/electron-userland/electron-builder/issues/1810#issuecomment-317650878).
   *
   * Custom `X-Arch` http header is set to `32` or `64`.
   */
  appPackageUrl?: null | string;
  /**
   * The [artifact file name template](https://www.electron.build/docs/configuration#artifact-file-name-template). Defaults to `${productName} Web Setup ${version}.${ext}`.
   */
  artifactName?: null | string;
  /**
   * Override for `NsisOptions.buildUniversalInstaller`. nsis-web requires universal installer
   *
   * @default true
   */
  buildUniversalInstaller?: true;
  /**
   * Whether to create desktop shortcut. Set to `always` if to recreate also on reinstall (even if removed by user).
   *
   * @default true
   */
  createDesktopShortcut?: 'always' | false | true;
  /**
   * Whether to create start menu shortcut.
   *
   * @default true
   */
  createStartMenuShortcut?: boolean;
  /**
   * Allows you to provide your own `makensis`, such as one with support for debug logging via LogSet and LogText. (Logging also requires option `debugLogging = true`)
   */
  customNsisBinary?: CustomNsisBinary | null;
  /**
   * Allows you to provide your own `nsis-resources`
   */
  customNsisResources?: CustomNsisResources | null;
  /**
   * *one-click installer only.* Whether to delete app data on uninstall.
   *
   * @default false
   */
  deleteAppDataOnUninstall?: boolean;
  /**
   * Marks the package as built with differential download support for the update server, and selects how the
   * app package is compressed:
   *
   * - `false` — no differential download support.
   * - `"store-asar"` — differential-aware, with the app's `resources/app.asar` stored uncompressed (7-Zip
   *   `Copy`) inside the package. The differential updater diffs the *compressed* package with a
   *   content-defined blockmap, and the asar is a single compressed member — so any change to app code
   *   re-downloads the entire compressed asar (~100% of the member; its header rewrite alone diverges every
   *   block). Storing it keeps unchanged regions byte-identical between releases, making the delta
   *   proportional to what actually changed (measured on a ~32 MB asar: a one-line source change cost 0.2%
   *   instead of 100%). The stored asar's byte range is also chunked with finer content-defined blocks
   *   (4/8/16 KiB instead of the 8/16/32 KiB used for the rest of the installer), so a small change costs
   *   proportionally fewer bytes still. Trade-off: the installer and full package grow by roughly what
   *   compressing the asar saved. Without an `app.asar` (e.g. `asar` is disabled) there is nothing to store,
   *   so it behaves like `true`. Upgrading from an electron-builder without the finer chunking changes the
   *   block boundaries once: the first differential update from an installer built before it re-downloads
   *   close to the whole asar, and updates between installers built with it are proportional again.
   * - anything else (`true`, `"compressed"`, unset) — differential-aware, whole package compressed.
   *
   * @default true
   */
  differentialPackage?: 'compressed' | false | 'store-asar' | true;
  /**
   * Whether to display a language selection dialog. Not recommended (by default will be detected using OS language).
   *
   * @default false
   */
  displayLanguageSelector?: boolean;
  /**
   * The GUID for the installer. Used to identify the application for upgrade and uninstall operations.
   * If not specified, a deterministic GUID is generated from the app ID (`appId`) — but this means
   * changing your `appId` will break silent upgrades of existing installs.
   */
  guid?: null | string;
  /**
   * The path to NSIS include script to customize installer. Defaults to `build/installer.nsh`. See [Custom NSIS script](#custom-nsis-script).
   */
  include?: null | string;
  /**
   * *assisted installer only.* `MUI_HEADERIMAGE`, relative to the [build resources](https://www.electron.build/docs/contents#extraresources) or to the project directory.
   *
   * @default "build/installerHeader.bmp"
   */
  installerHeader?: null | string;
  /**
   * *one-click installer only.* The path to header icon (above the progress bar), relative to the [build resources](https://www.electron.build/docs/contents#extraresources) or to the project directory.
   * Defaults to `build/installerHeaderIcon.ico` or application icon.
   */
  installerHeaderIcon?: null | string;
  /**
   * The path to installer icon, relative to the [build resources](https://www.electron.build/docs/contents#extraresources) or to the project directory.
   * Defaults to `build/installerIcon.ico` or application icon.
   */
  installerIcon?: null | string;
  /**
   * The installer languages (e.g. `en_US`, `de_DE`). Change only if you understand what do you do and for what.
   */
  installerLanguages?: string[] | null | string;
  /**
   * *assisted installer only.* `MUI_WELCOMEFINISHPAGE_BITMAP`, relative to the [build resources](https://www.electron.build/docs/contents#extraresources) or to the project directory.
   * Defaults to `build/installerSidebar.bmp` or `${NSISDIR}\\Contrib\\Graphics\\Wizard\\nsis3-metro.bmp`. Image size 164 × 314 pixels.
   */
  installerSidebar?: null | string;
  /**
   * [LCID Dec](https://msdn.microsoft.com/en-au/goglobal/bb964664.aspx), defaults to `1033`(`English - United States`).
   */
  language?: null | string;
  /**
   * The path to EULA license file. Defaults to `license.txt` or `eula.txt` (or uppercase variants). In addition to `txt`, `rtf` and `html` supported (don't forget to use `target="_blank"` for links).
   *
   * Multiple license files in different languages are supported — use lang postfix (e.g. `_de`, `_ru`). For example, create files `license_de.txt` and `license_en.txt` in the build resources.
   * If OS language is german, `license_de.txt` will be displayed. See map of [language code to name](https://github.com/meikidd/iso-639-1/blob/master/src/data.js).
   *
   * Appropriate license file will be selected by user OS language.
   */
  license?: null | string;
  /**
   * Whether to create submenu for start menu shortcut and program files directory. If `true`, company name will be used. Or string value.
   *
   * @default false
   */
  menuCategory?: string | boolean;
  /**
   * Whether to create multi-language installer. Defaults to `unicode` option value.
   */
  multiLanguageInstaller?: boolean;
  /**
   * Whether to create one-click installer or assisted.
   *
   * @default true
   */
  oneClick?: boolean;
  /**
   * Whether to pack the elevate executable (required for electron-updater if per-machine installer used or can be used in the future). Ignored if `perMachine` is set to `true`.
   *
   * @default true
   */
  packElevateHelper?: boolean;
  /**
   * Whether to show install mode installer page (choice per-machine or per-user) for assisted installer. Or whether installation always per all users (per-machine).
   *
   * If `oneClick` is `true` (default): Whether to install per all users (per-machine).
   *
   * If `oneClick` is `false` and `perMachine` is `true`: no install mode installer page, always install per-machine.
   *
   * If `oneClick` is `false` and `perMachine` is `false` (default): install mode installer page.
   *
   * @default false
   */
  perMachine?: boolean;
  /**
   * The file extension of files that will be not compressed. Applicable only for `extraResources` and `extraFiles` files.
   *
   * @default [".avi",".mov",".m4v",".mp4",".m4p",".qt",".mkv",".webm",".vmdk"]
   */
  preCompressedFileExtensions?: string[] | null | string;
  publish?:
    | GithubOptions
    | GitlabOptions
    | S3Options
    | SpacesOptions
    | GenericServerOptions
    | CustomPublishOptions
    | KeygenOptions
    | SnapStoreOptions
    | BitbucketOptions
    | AllPublishOptions[]
    | null
    | string;
  /**
   * *assisted installer only.* remove the default uninstall welcome page.
   *
   * @default false
   */
  removeDefaultUninstallWelcomePage?: boolean;
  /**
   * Whether to run the installed application after finish. For assisted installer corresponding checkbox will be removed.
   *
   * @default true
   */
  runAfterFinish?: boolean;
  /**
   * The path to NSIS script to customize installer. Defaults to `build/installer.nsi`. See [Custom NSIS script](#custom-nsis-script).
   */
  script?: null | string;
  /**
   * Whether to set per-machine or per-user installation as default selection on the install mode installer page.
   *
   * @default false
   */
  selectPerMachineByDefault?: boolean;
  /**
   * The name that will be used for all shortcuts. Defaults to the application name.
   */
  shortcutName?: null | string;
  /**
   * Whether to create [Unicode installer](http://nsis.sourceforge.net/Docs/Chapter1.html#intro-unicode).
   *
   * @default true
   */
  unicode?: boolean;
  /**
   * The uninstaller display name in the control panel.
   *
   * @default "${productName} ${version}"
   */
  uninstallDisplayName?: null | string;
  /**
   * The URL to the uninstaller help page in the control panel. Defaults to [homepage](https://www.electron.build/docs/configuration#homepage) from application package.json.
   */
  uninstallUrlHelp?: null | string;
  /**
   * The URL to the uninstaller info about page in the control panel. Defaults to [homepage](https://www.electron.build/docs/configuration#homepage) from application package.json.
   */
  uninstallUrlInfoAbout?: null | string;
  /**
   * The URL to the uninstaller readme page in the control panel. Defaults to [homepage](https://www.electron.build/docs/configuration#homepage) from application package.json.
   */
  uninstallUrlReadme?: null | string;
  /**
   * The URL to the uninstaller update info page in the control panel. Defaults to [homepage](https://www.electron.build/docs/configuration#homepage) from application package.json.
   */
  uninstallUrlUpdateInfo?: null | string;
  /**
   * The path to uninstaller icon, relative to the [build resources](https://www.electron.build/docs/contents#extraresources) or to the project directory.
   * Defaults to `build/uninstallerIcon.ico` or application icon.
   */
  uninstallerIcon?: null | string;
  /**
   * *assisted installer only.* `MUI_UNWELCOMEFINISHPAGE_BITMAP`, relative to the [build resources](https://www.electron.build/docs/contents#extraresources) or to the project directory.
   * Defaults to `installerSidebar` option or `build/uninstallerSidebar.bmp` or `build/installerSidebar.bmp` or `${NSISDIR}\\Contrib\\Graphics\\Wizard\\nsis3-metro.bmp`
   */
  uninstallerSidebar?: null | string;
  /**
   * Use zip instead of 7z (LZMA) for the embedded app package. Only applies to portable targets and to installers built with `differentialPackage: false`; ignored (with a warning) when `differentialPackage` is enabled and for `nsis-web`, which always use 7z.
   *
   * @default false
   */
  useZip?: boolean;
  /**
   * If `warningsAsErrors` is `true` (default): NSIS will treat warnings as errors. If `warningsAsErrors` is `false`: NSIS will allow warnings.
   *
   * @default true
   */
  warningsAsErrors?: boolean;
}
export interface PacmanOptions {
  /**
   * File path to script to be passed to FPM for `--after-install` arg.
   */
  afterInstall?: null | string;
  /**
   * File path to script to be passed to FPM for `--after-remove` arg.
   */
  afterRemove?: null | string;
  /**
   * File path to custom AppArmor profile (Ubuntu 24+)
   */
  appArmorProfile?: null | string;
  /**
   * The [artifact file name template](https://www.electron.build/configuration#artifact-file-name-template).
   */
  artifactName?: null | string;
  /**
   * The [application category](https://specifications.freedesktop.org/menu-spec/latest/apa.html#main-category-registry).
   */
  category?: null | string;
  /**
   * The compression type passed to fpm. For `deb`, `rpm`, and `pacman` targets prefer the
   * typed per-format interfaces (`DebOptions`, `RpmOptions`, `PacmanOptions`) which narrow
   * this to only the values that fpm actually accepts for that format.
   *
   * @default "xz"
   */
  compression?: 'bzip2' | 'gz' | 'xz' | 'zstd' | null;
  /**
   * Package dependencies.
   * `rpm` defaults to `["gtk3", "libnotify", "nss", "libXScrnSaver", "(libXtst or libXtst6)", "xdg-utils", "at-spi2-core", "(libuuid or libuuid1)"]`
   * `pacman` defaults to `["c-ares", "ffmpeg", "gtk3", "http-parser", "libevent", "libvpx", "libxslt", "libxss", "minizip", "nss", "re2", "snappy", "libnotify", "libappindicator-gtk3"]`
   */
  depends?: string[] | null;
  /**
   * As [description](https://www.electron.build/configuration#description) from application package.json, but allows you to specify different for Linux.
   */
  description?: null | string;
  /**
   * The [Desktop file](https://developer.gnome.org/documentation/guidelines/maintainer/integrating.html#desktop-files)
   */
  desktop?: LinuxDesktopFile | null;
  /**
   * The executable parameters. Pass to executableName
   */
  executableArgs?: string[] | null;
  /**
   * *Advanced only* The [fpm](https://fpm.readthedocs.io/en/latest/cli-reference.html) options.
   *
   * Example: `["--before-install=build/deb-preinstall.sh", "--after-upgrade=build/deb-postinstall.sh"]`
   */
  fpm?: string[] | null;
  icon?: string;
  maintainer?: null | string;
  /**
   * The mime types in addition to specified in the file associations. Use it if you don't want to register a new mime type, but reuse existing.
   */
  mimeTypes?: string[] | null;
  /**
   * The package category.
   */
  packageCategory?: null | string;
  /**
   * The name of the package.
   */
  packageName?: null | string;
  publish?:
    | GithubOptions
    | GitlabOptions
    | S3Options
    | SpacesOptions
    | GenericServerOptions
    | CustomPublishOptions
    | KeygenOptions
    | SnapStoreOptions
    | BitbucketOptions
    | AllPublishOptions[]
    | null
    | string;
  /**
   * The [short description](https://www.debian.org/doc/debian-policy/ch-controlfields.html#s-f-Description).
   */
  synopsis?: null | string;
  vendor?: null | string;
}
/**
 * macOS product archive options.
 */
export interface PkgOptions {
  /**
   * Whether can be installed at the root of any volume, including non-system volumes. Otherwise, it cannot be installed at the root of a volume.
   *
   * Corresponds to [enable_anywhere](https://developer.apple.com/library/content/documentation/DeveloperTools/Reference/DistributionDefinitionRef/Chapters/Distribution_XML_Ref.html#//apple_ref/doc/uid/TP40005370-CH100-SW70).
   *
   * @default true
   */
  allowAnywhere?: null | boolean;
  /**
   * Whether can be installed into the current user’s home directory.
   * A home directory installation is done as the current user (not as root), and it cannot write outside of the home directory.
   * If the product cannot be installed in the user’s home directory and be not completely functional from user’s home directory.
   *
   * Corresponds to [enable_currentUserHome](https://developer.apple.com/library/content/documentation/DeveloperTools/Reference/DistributionDefinitionRef/Chapters/Distribution_XML_Ref.html#//apple_ref/doc/uid/TP40005370-CH100-SW70).
   *
   * @default true
   */
  allowCurrentUserHome?: null | boolean;
  /**
   * Whether can be installed into the root directory. Should usually be `true` unless the product can be installed only to the user’s home directory.
   *
   * Corresponds to [enable_localSystem](https://developer.apple.com/library/content/documentation/DeveloperTools/Reference/DistributionDefinitionRef/Chapters/Distribution_XML_Ref.html#//apple_ref/doc/uid/TP40005370-CH100-SW70).
   *
   * @default true
   */
  allowRootDirectory?: null | boolean;
  /**
   * The [artifact file name template](https://www.electron.build/configuration#artifact-file-name-template).
   */
  artifactName?: null | string;
  /**
   * Options for the background image for the installer.
   */
  background?: PkgBackgroundOptions | null;
  /**
   * The path to the conclusion file. This may be used to customize the text on the final "Summary" page of the installer.
   */
  conclusion?: null | string;
  /**
   * The extra component packages directory (relative to build resources directory) for MacOS product archive
   * Autoscans directory for any `.pkg` files and adds to `productbuild` command as `--package-path` and `--package` accordingly
   */
  extraPkgsDir?: null | string;
  /**
   * Require identical bundle identifiers at install path?
   *
   * @default true
   */
  hasStrictIdentifier?: null | boolean;
  /**
   * The name of certificate to use when signing. Consider using environment variables [CSC_LINK or CSC_NAME](https://www.electron.build/code-signing) instead of specifying this option.
   */
  identity?: null | string;
  /**
   * The install location. [Do not use it](https://stackoverflow.com/questions/12863944/how-do-you-specify-a-default-install-location-to-home-with-pkgbuild) to create per-user package.
   * Mostly never you will need to change this option. `/Applications` would install it as expected into `/Applications` if the local system domain is chosen, or into `$HOME/Applications` if the home installation is chosen.
   *
   * @default "/Applications"
   */
  installLocation?: null | string;
  /**
   * Install bundle over previous version if moved by user?
   *
   * @default true
   */
  isRelocatable?: null | boolean;
  /**
   * Don't install bundle if newer version on disk?
   *
   * @default true
   */
  isVersionChecked?: null | boolean;
  /**
   * The path to EULA license file. Defaults to `license.txt` or `eula.txt` (or uppercase variants). In addition to `txt`, `rtf` and `html` supported (don't forget to use `target="_blank"` for links).
   */
  license?: null | string;
  /**
   * Identifies applications that must be closed before the package is installed.
   *
   * Corresponds to [must-close](https://developer.apple.com/library/archive/documentation/DeveloperTools/Reference/DistributionDefinitionRef/Chapters/Distribution_XML_Ref.html#//apple_ref/doc/uid/TP40005370-CH100-SW77).
   */
  mustClose?: string[] | null;
  /**
   * Specifies how an existing version of the bundle on disk should be handled when the version in
   * the package is installed.
   *
   * If you specify upgrade, the bundle in the package atomi-cally replaces any version on disk;
   * this has the effect of deleting old paths that no longer exist in the new version of
   * the bundle.
   *
   * If you specify update, the bundle in the package overwrites the version on disk, and any files
   * not contained in the package will be left intact; this is appropriate when you are delivering
   * an update-only package.
   *
   * Another effect of update is that the package bundle will not be installed at all if there is
   * not already a version on disk; this allows a package to deliver an update for an app that
   * the user might have deleted.
   *
   * @default "upgrade"
   */
  overwriteAction?: 'update' | 'upgrade' | null;
  /**
   * should be not documented, only to experiment
   */
  productbuild?: string[] | null;
  publish?:
    | GithubOptions
    | GitlabOptions
    | S3Options
    | SpacesOptions
    | GenericServerOptions
    | CustomPublishOptions
    | KeygenOptions
    | SnapStoreOptions
    | BitbucketOptions
    | AllPublishOptions[]
    | null
    | string;
  /**
   * The scripts directory, relative to `build` (build resources directory).
   * The scripts can be in any language so long as the files are marked executable and have the appropriate shebang indicating the path to the interpreter.
   * Scripts are required to be executable (`chmod +x file`).
   *
   * @default "build/pkg-scripts"
   */
  scripts?: null | string;
  /**
   * The path to the welcome file. This may be used to customize the text on the Introduction page of the installer.
   */
  welcome?: null | string;
}
/**
 * Options for the background image in a PKG installer
 */
export interface PkgBackgroundOptions {
  /**
   * Alignment of the background image.
   * Options are: center, left, right, top, bottom, topleft, topright, bottomleft, bottomright
   *
   * @default "center"
   */
  alignment?:
    'bottom' | 'bottomleft' | 'bottomright' | 'center' | 'left' | 'right' | 'top' | 'topleft' | 'topright' | null;
  /**
   * Path to the image to use as an installer background.
   */
  file?: string;
  /**
   * Scaling of the background image.
   * Options are: tofit, none, proportional
   *
   * @default "tofit"
   */
  scaling?: 'none' | 'proportional' | 'tofit' | null;
}
/**
 * Portable options.
 */
export interface PortableOptions {
  /**
   * The [artifact file name template](https://www.electron.build/configuration#artifact-file-name-template).
   */
  artifactName?: null | string;
  /**
   * Disable building an universal installer of the archs specified in the target configuration
   *
   * @default true
   */
  buildUniversalInstaller?: boolean;
  /**
   * Allows you to provide your own `makensis`, such as one with support for debug logging via LogSet and LogText. (Logging also requires option `debugLogging = true`)
   */
  customNsisBinary?: CustomNsisBinary | null;
  /**
   * Allows you to provide your own `nsis-resources`
   */
  customNsisResources?: CustomNsisResources | null;
  /**
   * The GUID for the installer. Used to identify the application for upgrade and uninstall operations.
   * If not specified, a deterministic GUID is generated from the app ID (`appId`) — but this means
   * changing your `appId` will break silent upgrades of existing installs.
   */
  guid?: null | string;
  publish?:
    | GithubOptions
    | GitlabOptions
    | S3Options
    | SpacesOptions
    | GenericServerOptions
    | CustomPublishOptions
    | KeygenOptions
    | SnapStoreOptions
    | BitbucketOptions
    | AllPublishOptions[]
    | null
    | string;
  /**
   * The [requested execution level](http://nsis.sourceforge.net/Reference/RequestExecutionLevel) for Windows.
   *
   * @default "user"
   */
  requestExecutionLevel?: 'admin' | 'highest' | 'user';
  /**
   * The image to show while the portable executable is extracting. This image must be a bitmap (`.bmp`) image.
   */
  splashImage?: null | string;
  /**
   * Whether to create [Unicode installer](http://nsis.sourceforge.net/Docs/Chapter1.html#intro-unicode).
   *
   * @default true
   */
  unicode?: boolean;
  /**
   * The unpack directory for the portable app resources.
   *
   * If set to a string, it will be the name in [TEMP](https://www.askvg.com/where-does-windows-store-temporary-files-and-how-to-change-temp-folder-location/) directory
   * If set explicitly to `false`, it will use the Windows temp directory ($PLUGINSDIR) that is unique to each launch of the portable application.
   *
   * Defaults to [uuid](https://github.com/segmentio/ksuid) of build (changed on each build of portable executable).
   */
  unpackDirName?: string | boolean;
  /**
   * Use zip instead of 7z (LZMA) for the embedded app package. Only applies to portable targets and to installers built with `differentialPackage: false`; ignored (with a warning) when `differentialPackage` is enabled and for `nsis-web`, which always use 7z.
   *
   * @default false
   */
  useZip?: boolean;
  /**
   * If `warningsAsErrors` is `true` (default): NSIS will treat warnings as errors. If `warningsAsErrors` is `false`: NSIS will allow warnings.
   *
   * @default true
   */
  warningsAsErrors?: boolean;
}
export interface RpmOptions {
  /**
   * File path to script to be passed to FPM for `--after-install` arg.
   */
  afterInstall?: null | string;
  /**
   * File path to script to be passed to FPM for `--after-remove` arg.
   */
  afterRemove?: null | string;
  /**
   * File path to custom AppArmor profile (Ubuntu 24+)
   */
  appArmorProfile?: null | string;
  /**
   * The [artifact file name template](https://www.electron.build/configuration#artifact-file-name-template).
   */
  artifactName?: null | string;
  /**
   * The [application category](https://specifications.freedesktop.org/menu-spec/latest/apa.html#main-category-registry).
   */
  category?: null | string;
  /**
   * Passed to fpm via `--rpm-compression`. `"xzmt"` uses multi-threaded xz (fpm's RPM default).
   * `"xz"` is automatically promoted to `"xzmt"`. `"gzip"` and `"bzip2"` pass through as-is.
   *
   * @default "xzmt"
   */
  compression?: 'bzip2' | 'gzip' | 'xz' | 'xzmt' | null;
  /**
   * Package dependencies.
   * `rpm` defaults to `["gtk3", "libnotify", "nss", "libXScrnSaver", "(libXtst or libXtst6)", "xdg-utils", "at-spi2-core", "(libuuid or libuuid1)"]`
   * `pacman` defaults to `["c-ares", "ffmpeg", "gtk3", "http-parser", "libevent", "libvpx", "libxslt", "libxss", "minizip", "nss", "re2", "snappy", "libnotify", "libappindicator-gtk3"]`
   */
  depends?: string[] | null;
  /**
   * As [description](https://www.electron.build/configuration#description) from application package.json, but allows you to specify different for Linux.
   */
  description?: null | string;
  /**
   * The [Desktop file](https://developer.gnome.org/documentation/guidelines/maintainer/integrating.html#desktop-files)
   */
  desktop?: LinuxDesktopFile | null;
  /**
   * The executable parameters. Pass to executableName
   */
  executableArgs?: string[] | null;
  /**
   * *Advanced only* The [fpm](https://fpm.readthedocs.io/en/latest/cli-reference.html) options.
   *
   * Example: `["--before-install=build/deb-preinstall.sh", "--after-upgrade=build/deb-postinstall.sh"]`
   */
  fpm?: string[] | null;
  icon?: string;
  maintainer?: null | string;
  /**
   * The mime types in addition to specified in the file associations. Use it if you don't want to register a new mime type, but reuse existing.
   */
  mimeTypes?: string[] | null;
  /**
   * The package category.
   */
  packageCategory?: null | string;
  /**
   * The name of the package.
   */
  packageName?: null | string;
  publish?:
    | GithubOptions
    | GitlabOptions
    | S3Options
    | SpacesOptions
    | GenericServerOptions
    | CustomPublishOptions
    | KeygenOptions
    | SnapStoreOptions
    | BitbucketOptions
    | AllPublishOptions[]
    | null
    | string;
  /**
   * The [short description](https://www.debian.org/doc/debian-policy/ch-controlfields.html#s-f-Description).
   */
  synopsis?: null | string;
  vendor?: null | string;
}
/**
 * Flat snap options. Used via the `snap` key in your build config.
 */
export interface SnapOptions {
  /**
   * Names of snapcraft parts that must be built before the app part.
   * Defaults to `["desktop-gtk2"]`.
   *
   * Use `"default"` to keep the default and add extras:
   * `["default", "my-helper-part"]`.
   */
  after?: string[] | null;
  /**
   * Allow the snap to run with native Wayland support (`--ozone-platform=wayland`).
   * Defaults to `false` for Electron < 38 (legacy behaviour); `true` for Electron ≥ 38.
   * Set explicitly to override the version-based default.
   */
  allowNativeWayland?: null | boolean;
  /**
   * Filesets controlling which files from the app part are staged into the snap.
   * Supports individual files, directories, globs, globstars, and exclusions (prefix `!`).
   * See [Snapcraft filesets](https://snapcraft.io/docs/snapcraft-filesets).
   * When not set, the snap template's default stage list is used for legacy bases (core18/core20/core22).
   */
  appPartStage?: string[] | null;
  /**
   * The [artifact file name template](https://www.electron.build/configuration#artifact-file-name-template).
   */
  artifactName?: null | string;
  /**
   * [Snapd features](https://snapcraft.io/docs/snapcraft-yaml-reference#assumes) that must
   * be present on the host before the snap can be installed.
   */
  assumes?: string[] | null | string;
  /**
   * Whether the snap should automatically start on login.
   *
   * @default false
   */
  autoStart?: boolean;
  /**
   * The snap base to use as the execution environment.
   * Examples: `core18`, `core20`, `core22`.
   *
   * For new projects, use the `snapcraft` key with `base: "core24"` instead of
   * this legacy interface.
   */
  base?: null | string;
  /**
   * Debian packages required at **build** time (installed inside the build environment).
   */
  buildPackages?: string[] | null;
  /**
   * The [application category](https://specifications.freedesktop.org/menu-spec/latest/apa.html#main-category-registry).
   */
  category?: null | string;
  /**
   * Compression algorithm for the snap SquashFS image.
   * - `xz` — smaller file, slower decompression (good for distribution).
   * - `lzo` — larger file, faster decompression (good for development iteration).
   * Omit to use snapcraft's default (`xz`).
   *
   * When not set, `linux.compression` is mapped automatically:
   * `"store"` → `"lzo"`, `"maximum"` → `"xz"`, `"normal"` → snapcraft default.
   * Explicitly setting this field always overrides the mapped value.
   */
  compression?: 'lzo' | 'xz' | null;
  /**
   * The type of [snap confinement](https://snapcraft.io/docs/reference/confinement).
   * - `strict` — recommended; the snap runs in a fully isolated sandbox.
   * - `devmode` — sandbox violations are logged but not enforced; for development only.
   * - `classic` — no confinement; equivalent to a traditionally packaged application.
   *   Requires Snap Store approval before publishing.
   *
   * @default "strict"
   */
  confinement?: 'classic' | 'devmode' | 'strict' | null;
  /**
   * As [description](https://www.electron.build/configuration#description) from application package.json, but allows you to specify different for Linux.
   */
  description?: null | string;
  /**
   * The [Desktop file](https://developer.gnome.org/documentation/guidelines/maintainer/integrating.html#desktop-files)
   */
  desktop?: LinuxDesktopFile | null;
  /**
   * Environment variables injected into the snap's runtime environment.
   * Merged with the electron-builder default `{ TMPDIR: "$XDG_RUNTIME_DIR" }`.
   * User-supplied values take precedence.
   */
  environment?: {
    [k: string]: string | undefined;
  } | null;
  /**
   * The executable parameters. Pass to executableName
   */
  executableArgs?: string[] | null;
  /**
   * The quality grade of the snap.
   * - `stable` — suitable for all channels, including `stable` and `candidate`.
   * - `devel` — development snapshot; cannot be promoted to `stable` or `candidate`.
   *
   * @default "stable"
   */
  grade?: 'devel' | 'stable' | null;
  /**
   * Directory containing [snap hooks](https://snapcraft.io/docs/snap-hooks), relative to
   * the build resources directory (`build/`).
   *
   * @default "build/snap-hooks"
   */
  hooks?: null | string;
  /**
   * [Snap layouts](https://snapcraft.io/docs/snap-layouts) — bind-mount or symlink host paths
   * into the snap's namespace, making libraries or config at `/usr`, `/var`, `/etc`, etc.
   * accessible inside the confined environment.
   */
  layout?: unknown;
  /**
   * The mime types in addition to specified in the file associations. Use it if you don't want to register a new mime type, but reuse existing.
   */
  mimeTypes?: string[] | null;
  /**
   * [Plugs](https://snapcraft.io/docs/reference/interfaces) (consumed interfaces) to declare
   * for the app entry point.
   * Defaults to `["desktop", "desktop-legacy", "home", "x11", "wayland", "unity7",
   * "browser-support", "network", "gsettings", "audio-playback", "pulseaudio", "opengl"]`.
   *
   * Use `"default"` in the list to keep the defaults and append extras:
   * `["default", "camera"]` adds `camera` to the standard set.
   *
   * To configure plug attributes (e.g. `allow-sandbox` for Chromium's internal sandbox),
   * use a descriptor object:
   * ```json
   * [
   *   { "browser-sandbox": { "interface": "browser-support", "allow-sandbox": true } },
   *   "another-simple-plug-name"
   * ]
   * ```
   */
  plugs?: PlugDescriptor | (PlugDescriptor | string)[] | null;
  publish?:
    | GithubOptions
    | GitlabOptions
    | S3Options
    | SpacesOptions
    | GenericServerOptions
    | CustomPublishOptions
    | KeygenOptions
    | SnapStoreOptions
    | BitbucketOptions
    | AllPublishOptions[]
    | null
    | string;
  /**
   * [Slots](https://snapcraft.io/docs/reference/interfaces) (provided interfaces) to declare
   * for the app.
   *
   * To expose an MPRIS player under the Chromium bus name (required for strict confinement):
   * ```json
   * [{ "mpris": { "name": "chromium" } }]
   * ```
   * Chromium [hard-codes](https://source.chromium.org/chromium/chromium/src/+/master:components/system_media_controls/linux/system_media_controls_linux.cc;l=51;bpv=0;bpt=1)
   * the bus name `chromium`, so the slot name must match for snapd to
   * [allow it](https://forum.snapcraft.io/t/unable-to-use-mpris-interface/15360/7).
   */
  slots?: SlotDescriptor | (SlotDescriptor | string)[] | null;
  /**
   * Ubuntu packages to **stage** alongside the app (equivalent to `depends` for deb).
   * Defaults to `["libnspr4", "libnss3", "libxss1", "libappindicator3-1", "libsecret-1-0"]`.
   *
   * Use the `"default"` keyword to extend the default list:
   * `["default", "my-extra-lib"]` appends `my-extra-lib` to the defaults.
   */
  stagePackages?: string[] | null;
  /**
   * A short summary of the snap (max 78 characters).
   * Defaults to [productName](./configuration.md#productName).
   */
  summary?: null | string;
  /**
   * The [short description](https://www.debian.org/doc/debian-policy/ch-controlfields.html#s-f-Description).
   */
  synopsis?: null | string;
  /**
   * Display title for the snap (may contain uppercase letters and spaces).
   * Defaults to `productName`.
   * See [snap format](https://snapcraft.io/docs/snap-format).
   */
  title?: null | string;
  /**
   * Whether to use the pre-built Electron snap template for faster builds.
   * When `true`, electron-builder delegates snap assembly to the upstream Electron snap
   * template rather than running a full snapcraft build, significantly reducing build time.
   * Defaults to `true` when `stagePackages` is not customised.
   * Only applicable to x64 and armv7l builds.
   */
  useTemplateApp?: boolean;
}
/**
 * Maps a named plug to its attribute object.
 * `null` uses snapd defaults for that interface.
 */
export interface PlugDescriptor {
  [k: string]:
    | {
        [k: string]: unknown | undefined;
      }
    | null
    | undefined;
}
/**
 * Maps a named slot to its attribute object.
 * `null` uses snapd defaults for that interface.
 */
export interface SlotDescriptor {
  [k: string]: unknown | undefined;
}
/**
 * New-style snap configuration. Use this via the `snapcraft` key in your build config.
 * Selects the snapcraft core version and its per-core options.
 */
export interface SnapcraftOptions {
  /**
   * The [artifact file name template](https://www.electron.build/configuration#artifact-file-name-template).
   */
  artifactName?: null | string;
  /**
   * The snap base to use as the execution environment. Determines which set of per-core options
   * (`core18`, `core20`, `core22`, `core24`, `custom`) is active.
   *
   * Only one core may be selected per build target.
   */
  base: 'core18' | 'core20' | 'core22' | 'core24' | 'custom';
  /**
   * Configuration for a core18 build. Only active when `base` is `"core18"`.
   */
  core18?: SnapOptionsLegacy | null;
  /**
   * Configuration for a core20 build. Only active when `base` is `"core20"`.
   */
  core20?: SnapOptionsLegacy | null;
  /**
   * Configuration for a core22 build. Only active when `base` is `"core22"`.
   */
  core22?: SnapOptionsLegacy | null;
  /**
   * **[Beta]** Options for building a core24 snap. Uses the snapcraft CLI directly.
   * Inherits desktop-entry fields from `CommonLinuxOptions` and publish config from `TargetSpecificOptions`.
   */
  core24?: SnapOptions24 | null;
  /**
   * Snapcraft Store credentials — base64-encoded credentials string or file path.
   * Accepts the same formats as `WIN_CSC_LINK` / `CSC_LINK`: base64 data,
   * absolute/relative/`~/` file paths, and `file://` URIs.
   * Relative paths are resolved against the build resources directory.
   *
   * Injected as `SNAPCRAFT_STORE_CREDENTIALS` into every snapcraft subprocess
   * (core18/core20/core22/core24 builds and `snapcraft upload`).
   * Not applied for `base: "custom"` — inject credentials manually via environment variables.
   *
   * The `SNAP_CSC_LINK` environment variable is the CI-friendly alternative.
   * Generate with: `snapcraft export-login - | base64 -w0`
   */
  cscLink?: string;
  /**
   * **[Beta]** Pass-through custom snap configuration. electron-builder will read the
   * snapcraft.yaml at `yamlPath` and use it verbatim — no plugs, extensions,
   * organize mappings, or desktop files are injected.
   */
  custom?: SnapOptionsCustom | null;
  publish?:
    | GithubOptions
    | GitlabOptions
    | S3Options
    | SpacesOptions
    | GenericServerOptions
    | CustomPublishOptions
    | KeygenOptions
    | SnapStoreOptions
    | BitbucketOptions
    | AllPublishOptions[]
    | null
    | string;
}
export interface SnapOptionsLegacy {
  /**
   * Names of snapcraft parts that must be built before the app part.
   * Defaults to `["desktop-gtk2"]`.
   *
   * Use `"default"` to keep the default and add extras:
   * `["default", "my-helper-part"]`.
   */
  after?: string[] | null;
  /**
   * Allow the snap to run with native Wayland support (`--ozone-platform=wayland`).
   * Defaults to `false` for Electron < 38 (legacy behaviour); `true` for Electron ≥ 38.
   * Set explicitly to override the version-based default.
   */
  allowNativeWayland?: null | boolean;
  /**
   * Filesets controlling which files from the app part are staged into the snap.
   * Supports individual files, directories, globs, globstars, and exclusions (prefix `!`).
   * See [Snapcraft filesets](https://snapcraft.io/docs/snapcraft-filesets).
   * When not set, the snap template's default stage list is used for legacy bases (core18/core20/core22).
   */
  appPartStage?: string[] | null;
  /**
   * The [artifact file name template](https://www.electron.build/configuration#artifact-file-name-template).
   */
  artifactName?: null | string;
  /**
   * [Snapd features](https://snapcraft.io/docs/snapcraft-yaml-reference#assumes) that must
   * be present on the host before the snap can be installed.
   */
  assumes?: string[] | null | string;
  /**
   * Whether the snap should automatically start on login.
   *
   * @default false
   */
  autoStart?: boolean;
  /**
   * Debian packages required at **build** time (installed inside the build environment).
   */
  buildPackages?: string[] | null;
  /**
   * The [application category](https://specifications.freedesktop.org/menu-spec/latest/apa.html#main-category-registry).
   */
  category?: null | string;
  /**
   * Compression algorithm for the snap SquashFS image.
   * - `xz` — smaller file, slower decompression (good for distribution).
   * - `lzo` — larger file, faster decompression (good for development iteration).
   * Omit to use snapcraft's default (`xz`).
   *
   * When not set, `linux.compression` is mapped automatically:
   * `"store"` → `"lzo"`, `"maximum"` → `"xz"`, `"normal"` → snapcraft default.
   * Explicitly setting this field always overrides the mapped value.
   */
  compression?: 'lzo' | 'xz' | null;
  /**
   * The type of [snap confinement](https://snapcraft.io/docs/reference/confinement).
   * - `strict` — recommended; the snap runs in a fully isolated sandbox.
   * - `devmode` — sandbox violations are logged but not enforced; for development only.
   * - `classic` — no confinement; equivalent to a traditionally packaged application.
   *   Requires Snap Store approval before publishing.
   *
   * @default "strict"
   */
  confinement?: 'classic' | 'devmode' | 'strict' | null;
  /**
   * As [description](https://www.electron.build/configuration#description) from application package.json, but allows you to specify different for Linux.
   */
  description?: null | string;
  /**
   * The [Desktop file](https://developer.gnome.org/documentation/guidelines/maintainer/integrating.html#desktop-files)
   */
  desktop?: LinuxDesktopFile | null;
  /**
   * Environment variables injected into the snap's runtime environment.
   * Merged with the electron-builder default `{ TMPDIR: "$XDG_RUNTIME_DIR" }`.
   * User-supplied values take precedence.
   */
  environment?: unknown;
  /**
   * The executable parameters. Pass to executableName
   */
  executableArgs?: string[] | null;
  /**
   * The quality grade of the snap.
   * - `stable` — suitable for all channels, including `stable` and `candidate`.
   * - `devel` — development snapshot; cannot be promoted to `stable` or `candidate`.
   *
   * @default "stable"
   */
  grade?: 'devel' | 'stable' | null;
  /**
   * Directory containing [snap hooks](https://snapcraft.io/docs/snap-hooks), relative to
   * the build resources directory (`build/`).
   *
   * @default "build/snap-hooks"
   */
  hooks?: null | string;
  /**
   * [Snap layouts](https://snapcraft.io/docs/snap-layouts) — bind-mount or symlink host paths
   * into the snap's namespace, making libraries or config at `/usr`, `/var`, `/etc`, etc.
   * accessible inside the confined environment.
   */
  layout?: unknown;
  /**
   * The mime types in addition to specified in the file associations. Use it if you don't want to register a new mime type, but reuse existing.
   */
  mimeTypes?: string[] | null;
  /**
   * [Plugs](https://snapcraft.io/docs/reference/interfaces) (consumed interfaces) to declare
   * for the app entry point.
   * Defaults to `["desktop", "desktop-legacy", "home", "x11", "wayland", "unity7",
   * "browser-support", "network", "gsettings", "audio-playback", "pulseaudio", "opengl"]`.
   *
   * Use `"default"` in the list to keep the defaults and append extras:
   * `["default", "camera"]` adds `camera` to the standard set.
   *
   * To configure plug attributes (e.g. `allow-sandbox` for Chromium's internal sandbox),
   * use a descriptor object:
   * ```json
   * [
   *   { "browser-sandbox": { "interface": "browser-support", "allow-sandbox": true } },
   *   "another-simple-plug-name"
   * ]
   * ```
   */
  plugs?: PlugDescriptor | (PlugDescriptor | string)[] | null;
  publish?:
    | GithubOptions
    | GitlabOptions
    | S3Options
    | SpacesOptions
    | GenericServerOptions
    | CustomPublishOptions
    | KeygenOptions
    | SnapStoreOptions
    | BitbucketOptions
    | AllPublishOptions[]
    | null
    | string;
  /**
   * [Slots](https://snapcraft.io/docs/reference/interfaces) (provided interfaces) to declare
   * for the app.
   *
   * To expose an MPRIS player under the Chromium bus name (required for strict confinement):
   * ```json
   * [{ "mpris": { "name": "chromium" } }]
   * ```
   * Chromium [hard-codes](https://source.chromium.org/chromium/chromium/src/+/master:components/system_media_controls/linux/system_media_controls_linux.cc;l=51;bpv=0;bpt=1)
   * the bus name `chromium`, so the slot name must match for snapd to
   * [allow it](https://forum.snapcraft.io/t/unable-to-use-mpris-interface/15360/7).
   */
  slots?: SlotDescriptor | (SlotDescriptor | string)[] | null;
  /**
   * Ubuntu packages to **stage** alongside the app (equivalent to `depends` for deb).
   * Defaults to `["libnspr4", "libnss3", "libxss1", "libappindicator3-1", "libsecret-1-0"]`.
   *
   * Use the `"default"` keyword to extend the default list:
   * `["default", "my-extra-lib"]` appends `my-extra-lib` to the defaults.
   */
  stagePackages?: string[] | null;
  /**
   * A short summary of the snap (max 78 characters).
   * Defaults to [productName](./configuration.md#productName).
   */
  summary?: null | string;
  /**
   * The [short description](https://www.debian.org/doc/debian-policy/ch-controlfields.html#s-f-Description).
   */
  synopsis?: null | string;
  /**
   * Display title for the snap (may contain uppercase letters and spaces).
   * Defaults to `productName`.
   * See [snap format](https://snapcraft.io/docs/snap-format).
   */
  title?: null | string;
  /**
   * Whether to use the pre-built Electron snap template for faster builds.
   * When `true`, electron-builder delegates snap assembly to the upstream Electron snap
   * template rather than running a full snapcraft build, significantly reducing build time.
   * Defaults to `true` when `stagePackages` is not customised.
   * Only applicable to x64 and armv7l builds.
   */
  useTemplateApp?: boolean;
}
/**
 * **[Beta]** Options for building a core24 snap. This interface does not extend the legacy
 * `SnapBaseOptions` — it uses the snapcraft CLI directly.
 *
 * Fields inherited from {@link CommonLinuxOptions} (`description`, `category`, `mimeTypes`,
 * `executableArgs`, `desktop`, `synopsis`) are automatically populated from the root `linux.*`
 * configuration. You do not need to duplicate them here; values set directly on this interface
 * take precedence over the cascaded `linux.*` values.
 */
export interface SnapOptions24 {
  /**
   * Names of other snapcraft parts that must be built before the app part.
   */
  after?: string[] | null;
  /**
   * Filesets controlling which files from the app part are staged into the snap.
   * Supports glob patterns and exclusions. See [filesets](https://snapcraft.io/docs/snapcraft-filesets).
   */
  appPartStage?: string[] | null;
  /**
   * The [artifact file name template](https://www.electron.build/configuration#artifact-file-name-template).
   */
  artifactName?: null | string;
  /**
   * Features that must be supported by the host snapd before the snap can be installed.
   * See [assumes](https://snapcraft.io/docs/snapcraft-yaml-reference#assumes).
   */
  assumes?: string[] | null | string;
  /**
   * Whether the app should auto-start on login (creates an autostart desktop entry).
   *
   * @default false
   */
  autoStart?: boolean;
  /**
   * Debian packages required at **build** time (installed inside the build environment).
   */
  buildPackages?: string[] | null;
  /**
   * The [application category](https://specifications.freedesktop.org/menu-spec/latest/apa.html#main-category-registry).
   */
  category?: null | string;
  /**
   * Compression algorithm for the snap SquashFS image.
   * - `xz` — smaller file, slower decompression (recommended for distribution).
   * - `lzo` — larger file, faster decompression (useful for development iteration).
   * Omit to use snapcraft's default (`xz`).
   *
   * When not set, `linux.compression` is mapped automatically:
   * `"store"` → `"lzo"`, `"maximum"` → `"xz"`, `"normal"` → snapcraft default.
   * Explicitly setting this field always overrides the mapped value.
   */
  compression?: 'lzo' | 'xz' | null;
  /**
   * The type of [confinement](https://snapcraft.io/docs/reference/confinement) supported by the snap.
   *
   * @default "strict"
   */
  confinement?: 'classic' | 'devmode' | 'strict' | null;
  /**
   * As [description](https://www.electron.build/configuration#description) from application package.json, but allows you to specify different for Linux.
   */
  description?: null | string;
  /**
   * The [Desktop file](https://developer.gnome.org/documentation/guidelines/maintainer/integrating.html#desktop-files)
   */
  desktop?: LinuxDesktopFile | null;
  /**
   * Additional environment variables injected into the snap's runtime environment.
   * Merged with the electron-builder defaults (`TMPDIR=$XDG_RUNTIME_DIR`).
   * User-supplied values take precedence.
   */
  environment?: {
    [k: string]: string | undefined;
  } | null;
  /**
   * The executable parameters. Pass to executableName
   */
  executableArgs?: string[] | null;
  /**
   * [Snapcraft extensions](https://snapcraft.io/docs/snapcraft-extensions) to apply to the app.
   * Defaults to `["gnome"]` in normal builds (recommended for Electron apps on Ubuntu 24.04+).
   * Automatically set to `[]` in `useDestructiveMode` builds, where the gnome extension is
   * incompatible. Explicitly including `"gnome"` while `useDestructiveMode` is set will throw.
   * See: https://snapcraft.io/docs/gnome-extension
   */
  extensions?: string[] | null;
  /**
   * Set to `true` to force X11 by injecting `--ozone-platform=x11` into the snap command line.
   * When unset or `false`, no flag is injected and native Wayland is allowed.
   * Unlike the legacy `snap.allowNativeWayland`, there is no electron-version-based default here —
   * core24 always allows Wayland unless this is explicitly `true`.
   */
  forceX11?: null | boolean;
  /**
   * The quality grade of the snap.
   * `devel` — not publishable to stable/candidate channels.
   * `stable` — suitable for all channels.
   *
   * @default "stable"
   */
  grade?: 'devel' | 'stable' | null;
  /**
   * Directory containing [snap hooks](https://snapcraft.io/docs/snap-hooks), relative to
   * the build resources directory.
   *
   * @default "build/snap-hooks"
   */
  hooks?: null | string;
  /**
   * [Snap layouts](https://snapcraft.io/docs/snap-layouts) — bind-mount or symlink host paths
   * into the snap's namespace. User-provided layouts always override the extension defaults.
   */
  layout?: unknown;
  /**
   * The mime types in addition to specified in the file associations. Use it if you don't want to register a new mime type, but reuse existing.
   */
  mimeTypes?: string[] | null;
  /**
   * [Plugs](https://snapcraft.io/docs/reference/interfaces) (consumed interfaces) for the app.
   * When the `gnome` extension is active, content-snap plugs (themes, GNOME platform, GPU)
   * are added automatically — only list custom plugs here.
   * Without any extension, defaults to the standard Electron plug set.
   *
   * Supports descriptor objects for plugs with attributes:
   * ```json
   * [{ "browser-sandbox": { "interface": "browser-support", "allow-sandbox": true } }]
   * ```
   */
  plugs?: PlugDescriptor | (PlugDescriptor | string)[] | null;
  publish?:
    | GithubOptions
    | GitlabOptions
    | S3Options
    | SpacesOptions
    | GenericServerOptions
    | CustomPublishOptions
    | KeygenOptions
    | SnapStoreOptions
    | BitbucketOptions
    | AllPublishOptions[]
    | null
    | string;
  /**
   * Configuration for a remote build on [Launchpad](https://launchpad.net/).
   * Enables cross-architecture builds in CI without native hardware or nested virtualisation.
   * Each build invocation targets one arch; use `arch: ["x64", "arm64"]` to build for multiple.
   */
  remoteBuild?: RemoteBuildOptions | null;
  /**
   * [Slots](https://snapcraft.io/docs/reference/interfaces) (provided interfaces) for the app.
   * Use for MPRIS, D-Bus services, etc.
   *
   * Example — expose MPRIS under the Chromium bus name:
   * ```json
   * [{ "mpris": { "name": "chromium" } }]
   * ```
   */
  slots?: SlotDescriptor | (SlotDescriptor | string)[] | null;
  /**
   * Ubuntu packages to **stage** alongside the app (equivalent to `depends` for deb).
   * Defaults to `["libnspr4", "libnss3", "libxss1", "libappindicator3-1", "libsecret-1-0"]`.
   * Supports the `"default"` keyword to reference the default list:
   * `["default", "my-extra-lib"]` appends `my-extra-lib` to the defaults.
   */
  stagePackages?: string[] | null;
  /**
   * A short summary of the snap (max 78 characters). Defaults to `productName`.
   */
  summary?: null | string;
  /**
   * The [short description](https://www.debian.org/doc/debian-policy/ch-controlfields.html#s-f-Description).
   */
  synopsis?: null | string;
  /**
   * An optional display title (may contain uppercase letters and spaces). Defaults to `productName`.
   * See [snap format](https://snapcraft.io/docs/snap-format).
   */
  title?: null | string;
  /**
   * Build directly on the host without an isolated VM or container (snapcraft `--destructive-mode`).
   * Equivalent to setting `SNAPCRAFT_BUILD_ENVIRONMENT=host`.
   *
   * **Not recommended for most use cases.** Destructive mode pollutes the host environment
   * and produces builds that are difficult to reproduce — any library or tool present on the
   * host at build time can silently end up in the snap. Prefer `useLXD` or `useMultipass`
   * for clean, reproducible builds; use `remoteBuild` for multi-architecture CI.
   *
   * Valid reasons to enable this option:
   * - Building inside a Docker container where nested virtualisation (LXD / Multipass) is
   *   unavailable and a remote Launchpad build is not acceptable.
   * - Running test suites in CI where the environment is already fully controlled.
   *
   * The `gnome` extension is incompatible with this mode enabled — do not include it in `extensions`.
   */
  useDestructiveMode?: null | boolean;
  /**
   * Use [LXD](https://canonical.com/lxd) as the isolated build environment.
   * Preferred over Multipass on most Linux CI systems where nested virtualisation is unavailable.
   * Mutually exclusive with `useMultipass` and `useDestructiveMode`.
   */
  useLXD?: null | boolean;
  /**
   * Use [Multipass](https://multipass.run/) as the isolated build environment.
   * Mutually exclusive with `useLXD` and `useDestructiveMode`.
   */
  useMultipass?: null | boolean;
}
/**
 * Configuration for a remote snap build on [Launchpad](https://launchpad.net/).
 * Remote builds run on Canonical's infrastructure without requiring native hardware or nested virtualisation.
 *
 * Each electron-builder build invocation targets exactly one architecture — to build for multiple
 * architectures, configure the top-level `arch` option (e.g. `arch: ["x64", "arm64"]`); each arch
 * spawns a separate `snapcraft remote-build` job on Launchpad.
 *
 * Authentication is resolved in this order:
 * 1. `cscLink` config field — base64-encoded credentials or a file path
 * 2. `SNAP_CSC_LINK` environment variable — same format as `cscLink`
 *    (CI-recommended; follows the same pattern as `WIN_CSC_LINK` for Windows code signing)
 * 3. `SNAPCRAFT_STORE_CREDENTIALS` environment variable (read directly by snapcraft)
 * 4. An active interactive `snapcraft login` session
 *
 * **CI setup** (set once as a CI secret):
 * ```sh
 * export SNAP_CSC_LINK=$(snapcraft export-login - | base64 -w0)
 * ```
 * The resolved credentials are injected only into the spawned `snapcraft` subprocess
 * environment and never exposed through `process.env`.
 */
export interface RemoteBuildOptions {
  /**
   * Suppress the Launchpad public-upload consent prompt by automatically accepting it.
   * Your source code will be uploaded to a **public** Launchpad repository.
   * Set to `true` in CI once you understand the implications.
   */
  acceptPublicUpload?: boolean;
  /**
   * Target architecture for the remote build. Accepts a single snapcraft arch string
   * (e.g. `"amd64"`, `"arm64"`, `"armhf"`).
   *
   * To build for multiple architectures, configure electron-builder's top-level `arch` option
   * (e.g. `arch: ["x64", "arm64"]`) — each arch spawns a separate remote-build job on Launchpad,
   * keeping the one-build-per-artifact contract intact.
   */
  buildFor?: string;
  /**
   * Whether to enable remote build on Launchpad. Must be set explicitly to `true` to opt in.
   */
  enabled: boolean;
  /**
   * Your Launchpad username. Used to select the correct Launchpad account when more than
   * one set of credentials is available.
   */
  launchpadUsername?: string;
  /**
   * Launchpad project name to use for a **private** source upload.
   * The project must already exist and you must have write access.
   */
  privateProject?: string;
  /**
   * Resume a previously interrupted remote build rather than starting a new one.
   */
  recover?: boolean;
  /**
   * Controls whether snapcraft may fall back to a different remote build strategy.
   * - `"disable-fallback"` — always use the primary strategy, fail if unavailable.
   * - `"force-fallback"` — always use the fallback strategy.
   */
  strategy?: 'disable-fallback' | 'force-fallback';
  /**
   * Maximum time in seconds to wait for the remote build to complete before aborting.
   * Passed to `snapcraft remote-build` as `--timeout <seconds>`.
   */
  timeout?: number;
}
export interface SnapOptionsCustom {
  /**
   * Supports 2 routes:
   * - Path to an existing `snapcraft.yaml` file, relative to `buildResourcesDir`. electron-builder reads the file and passes it through without modification.
   * - A `SnapcraftYAML` object directly in the configuration. electron-builder uses the object to generate a `snapcraft.yaml` file, which is then passed through without modification.
   */
  yaml?: SnapcraftYAML | null | string;
}
/**
 * Latest TypeScript types for snapcraft.yaml
 * Focuses on the most common Core24 configuration
 * Based on https://snapcraft.io/docs/snapcraft-yaml-reference
 *    npm install -g json-schema-to-typescript
 *    curl -o snapcraft-schema.json https://raw.githubusercontent.com/canonical/snapcraft/refs/heads/main/schema/snapcraft.json
 *    npx json2ts -i snapcraft-schema.json -o snapcraft.ts
 * (manual edits to simplify and make more strict)
 */
export interface SnapcraftYAML {
  /**
   * Selects a part to inherit metadata from
   */
  'adopt-info'?: string;
  /**
   * The individual programs and services that the snap runs
   */
  apps?: RecordStringApp;
  /**
   * The architectures that the snap builds and runs on (core22 and earlier)
   */
  architectures?: (Architecture | string)[];
  /**
   * The minimum version of snapd and features the snap requires
   */
  assumes?: string[];
  /**
   * The baseline system that the snap is built in
   */
  base: 'bare' | 'core22' | 'core24' | 'core26' | 'devel';
  /**
   * The baseline system that the snap is built in
   */
  'build-base'?: string;
  /**
   * Components to build in conjunction with the snap
   */
  components?: RecordStringComponent;
  /**
   * Specifies the algorithm that compresses the snap
   */
  compression?: 'lzo' | 'xz';
  /**
   * The amount of isolation the snap has from the host system
   */
  confinement: 'classic' | 'devmode' | 'strict';
  /**
   * The snap author's contact links and email addresses
   */
  contact?: string[] | string;
  description?: string;
  /**
   * The snap's donation links
   */
  donation?: string[] | string;
  /**
   * The snap's runtime environment variables
   */
  environment?: RecordStringStringNull;
  /**
   * The epoch associated with this version of the snap
   */
  epoch?: string;
  grade?: 'devel' | 'stable';
  /**
   * Configures the snap's hooks
   */
  hooks?: RecordStringHook;
  /**
   * The path to the snap's icon file
   */
  icon?: string;
  /**
   * Links for submitting issues, bugs, and feature requests
   */
  issues?: string[] | string;
  /**
   * The file layouts in the execution environment
   */
  layout?: RecordStringRecordStringString;
  /**
   * The project's license as an SPDX expression
   */
  license?: string;
  /**
   * The linter configuration settings
   */
  lint?: unknown;
  /**
   * The identifying name of the snap
   */
  name: string;
  /**
   * The package repositories to use for build and stage packages
   */
  'package-repositories'?: RecordStringUnknown[];
  /**
   * The self-contained software pieces needed to create the final artifact
   */
  parts: RecordStringPart;
  /**
   * Attributes to pass to snap's metadata file
   */
  passthrough?: RecordStringUnknown;
  /**
   * The platforms where the snap can be built and run (core24+)
   */
  platforms?: RecordStringPlatform;
  /**
   * Declares the snap's plugs
   */
  plugs?: RecordStringUnknown;
  /**
   * Primary-key header for snaps signed by third parties
   */
  provenance?: string;
  /**
   * Declares the snap's slots
   */
  slots?: RecordStringUnknown;
  /**
   * Links to the source code
   */
  'source-code'?: string[] | string;
  /**
   * A short description of the project (max 78 chars)
   */
  summary?: string;
  /**
   * The system usernames the snap can use
   */
  'system-usernames'?: RecordStringUnknown;
  title?: string;
  /**
   * Snap type
   */
  type?: 'app' | 'base' | 'gadget' | 'kernel' | 'snapd';
  /**
   * Ubuntu Pro services to enable when building
   */
  'ua-services'?: string[];
  version?: string;
  /**
   * Links to the original software's web pages
   */
  website?: string[] | string;
}
export interface RecordStringApp {
  [k: string]: unknown | undefined;
}
export interface Architecture {
  /**
   * The target architecture for the build
   */
  'build-for'?: string[] | string;
  /**
   * The architectures to build the snap on
   */
  'build-on': string[] | string;
}
export interface RecordStringComponent {
  [k: string]: unknown | undefined;
}
export interface RecordStringStringNull {
  [k: string]: string | null | undefined;
}
export interface RecordStringHook {
  [k: string]: unknown | undefined;
}
export interface RecordStringRecordStringString {
  [k: string]:
    | {
        [k: string]: string | undefined;
      }
    | undefined;
}
export interface RecordStringUnknown {
  [k: string]: unknown | undefined;
}
export interface RecordStringPart {
  [k: string]: unknown | undefined;
}
export interface RecordStringPlatform {
  [k: string]: unknown | undefined;
}
export interface SquirrelWindowsOptions {
  /**
   * The [artifact file name template](https://www.electron.build/configuration#artifact-file-name-template).
   */
  artifactName?: null | string;
  /**
   * The custom squirrel vendor dir. If not specified will use the Squirrel.Windows that is shipped with electron-installer(https://github.com/electron/windows-installer/tree/main/vendor).
   * After https://github.com/electron-userland/electron-builder-binaries/pull/56 merged, will add `electron-builder-binaries` to get the latest version of squirrel.
   */
  customSquirrelVendorDir?: string;
  /**
   * A URL to an ICO file to use as the application icon (displayed in Control Panel > Programs and Features). Defaults to the Electron icon.
   *
   * Please note — [local icon file url is not accepted](https://github.com/atom/grunt-electron-installer/issues/73), must be https/http.
   *
   * If you don't plan to build windows installer, you can omit it.
   * If your project repository is public on GitHub, it will be `https://github.com/${u}/${p}/blob/master/build/icon.ico?raw=true` by default.
   */
  iconUrl?: null | string;
  /**
   * The path to a .gif file to display during install. `build/install-spinner.gif` will be used if exists (it is a recommended way to set)
   * (otherwise [default](https://github.com/electron/windows-installer/blob/master/resources/install-spinner.gif)).
   */
  loadingGif?: null | string;
  /**
   * Whether to create an MSI installer. Defaults to `false` (MSI is not created).
   */
  msi?: boolean;
  /**
   * https://github.com/electron-userland/electron-builder/issues/1743
   */
  name?: string;
  publish?:
    | GithubOptions
    | GitlabOptions
    | S3Options
    | SpacesOptions
    | GenericServerOptions
    | CustomPublishOptions
    | KeygenOptions
    | SnapStoreOptions
    | BitbucketOptions
    | AllPublishOptions[]
    | null
    | string;
  /**
   * A URL to your existing updates. Or `true` to automatically set to your GitHub repository. If given, these will be downloaded to create delta updates.
   */
  remoteReleases?: null | string | boolean;
  /**
   * Authentication token for remote updates
   */
  remoteToken?: null | string;
  /**
   * Use `appId` to identify package instead of `name`.
   */
  useAppIdAsId?: boolean;
}
/**
 * Configuration of toolsets utilized by electron-builder
 */
export interface ToolsetConfig {
  /**
   * `appimage` bundle version to use for Appimage packaging and runtime.
   * Located at https://github.com/electron-userland/electron-builder-binaries/releases?q=appimage&expanded=true
   * 0.0.0 - legacy toolset (appimage)
   *
   * Betas:
   * 1.0.2 - Runtime 20251108
   * 1.0.3 - Runtime 20251108 (Resolves GH issue #9598)
   *
   * @default "0.0.0"
   */
  appimage?: '0.0.0' | '1.0.2' | '1.0.3' | null;
  /**
   * `nsis` bundle version to use for NSIS installer compilation.
   * Located at https://github.com/electron-userland/electron-builder-binaries/releases?q=nsis&expanded=true
   * 0.0.0 - legacy toolset (nsis-3.0.4.1 + nsis-resources-3.4.1)
   *
   * Betas:
   * 1.2.1 - unified bundle (makensis 3.12 + plugins in one archive, entrypoint scripts auto-set NSISDIR)
   *
   * @default "0.0.0"
   */
  nsis?: '0.0.0' | '1.2.1' | null;
  /**
   * `win-codesign` version to use for signing Windows artifacts.
   * Located at https://github.com/electron-userland/electron-builder-binaries/releases?q=win-codesign&expanded=true
   *
   * Stable:
   * v0.0.0 (winCodeSign)
   *
   * Beta:
   * Windows Kits 10.0.26100.0
   * v1.0.0, v1.1.0
   *
   * @default "0.0.0"
   */
  winCodeSign?: '0.0.0' | '1.0.0' | '1.1.0' | null;
  /**
   * `wine` bundle version to use for running Windows tools on non-Windows platforms.
   * Located at https://github.com/electron-userland/electron-builder-binaries/releases?q=wine&expanded=true
   * 0.0.0 - legacy toolset (wine 4.0.1 portable; mac-only support)
   *
   * Beta:
   * 1.0.1 - Wine 11 bundle (unified wine binary, ia32 via WoW64)
   *
   * @default "0.0.0"
   */
  wine?: '0.0.0' | '1.0.1' | null;
}
export interface WindowsConfiguration {
  /**
   * The application id. Used as [CFBundleIdentifier](https://developer.apple.com/library/ios/documentation/General/Reference/InfoPlistKeyReference/Articles/CoreFoundationKeys.html#//apple_ref/doc/uid/20001431-102070) for MacOS and as
   * [Application User Model ID](https://msdn.microsoft.com/en-us/library/windows/desktop/dd378459(v=vs.85).aspx) for Windows (NSIS target only, Squirrel.Windows not supported). It is strongly recommended that an explicit ID is set.
   *
   * @default "com.electron.${name}"
   */
  appId?: null | string;
  /**
   * The [artifact file name template](https://www.electron.build/configuration#artifact-file-name-template). Defaults to `${productName}-${version}.${ext}` (some target can have other defaults, see corresponding options).
   */
  artifactName?: null | string;
  /**
   * Whether to package the application's source code into an archive, using [Electron's archive format](http://electron.atom.io/docs/tutorial/application-packaging/).
   *
   * Node modules, that must be unpacked, will be detected automatically, you don't need to explicitly set [asarUnpack](#asarUnpack) - please file an issue if this doesn't work.
   *
   * @default true
   */
  asar?: AsarOptions | null | boolean;
  /**
   * A [glob patterns](https://www.electron.build/file-patterns) relative to the [app directory](#directories), which specifies which files to unpack when creating the [asar](http://electron.atom.io/docs/tutorial/application-packaging/) archive.
   */
  asarUnpack?: string[] | null | string;
  /**
   * Options for usage of Azure Trusted Signing service
   * Cannot be used in conjunction with `signtoolOptions`, signing will default to Azure Trusted Signing
   */
  azureSignOptions?: WindowsAzureSigningConfiguration | null;
  /**
   * The compression level. If you want to rapidly test build, `store` can reduce build time significantly. `maximum` doesn't lead to noticeable size difference, but increase build time.
   *
   * @default "normal"
   */
  compression?: 'maximum' | 'normal' | 'store' | null;
  cscKeyPassword?: null | string;
  cscLink?: null | string;
  /**
   * The default architecture to build for when no `--arch` flag is specified.
   * Defaults to the current machine's architecture.
   */
  defaultArch?: string;
  /**
   * Whether to infer update channel from application version pre-release components. e.g. if version `0.12.1-alpha.1`, channel will be set to `alpha`. Otherwise to `latest`.
   * This does *not* apply to github publishing, which will [never auto-detect the update channel](https://github.com/electron-userland/electron-builder/issues/8589).
   *
   * @default true
   */
  detectUpdateChannel?: boolean;
  /**
   * Whether to exclude all default ignored files(https://www.electron.build/contents#files) and options. Defaults to `false`.
   *
   * @default false
   */
  disableDefaultIgnoredFiles?: null | boolean;
  /**
   * The electron locales to keep. By default, all Electron locales used as-is.
   */
  electronLanguages?: string[] | string;
  /**
   * The [electron-updater compatibility](https://www.electron.build/auto-update#compatibility) semver range.
   */
  electronUpdaterCompatibility?: null | string;
  /**
   * The executable name. Defaults to `productName`
   * Note: Except for Linux, where this would constitute a breaking change in previous behavior and lead to both invalid executable names and Desktop files. Ref comments in: https://github.com/electron-userland/electron-builder/pull/9068
   */
  executableName?: null | string;
  /**
   * The same as [extraResources](#extraresources) but copy into the app's content directory (`Contents` for MacOS, root directory for Linux and Windows).
   */
  extraFiles?: FileSet | (FileSet | string)[] | null | string;
  /**
   * A [glob patterns](https://www.electron.build/file-patterns) relative to the project directory, when specified, copy the file or directory with matching names directly into the app's resources directory (`Contents/Resources` for MacOS, `resources` for Linux and Windows).
   *
   * File patterns (and support for `from` and `to` fields) the same as for [files](#files).
   */
  extraResources?: FileSet | (FileSet | string)[] | null | string;
  /**
   * The file associations.
   */
  fileAssociations?: FileAssociation | FileAssociation[];
  /**
   * A [glob patterns](https://www.electron.build/file-patterns) relative to the [app directory](https://www.electron.build/configuration#directories), which specifies which files to include when copying files to create the package.
   *
   * Defaults to:
   * ```json
   * [
   * "**\/*",
   * "!**\/node_modules/*\/{CHANGELOG.md,README.md,README,readme.md,readme}",
   * "!**\/node_modules/*\/{test,__tests__,tests,powered-test,example,examples}",
   * "!**\/node_modules/*.d.ts",
   * "!**\/node_modules/.bin",
   * "!**\/*.{iml,o,hprof,orig,pyc,pyo,rbc,swp,csproj,sln,xproj}",
   * "!.editorconfig",
   * "!**\/._*",
   * "!**\/{.DS_Store,.git,.hg,.svn,CVS,RCS,SCCS,.gitignore,.gitattributes}",
   * "!**\/{__pycache__,thumbs.db,.flowconfig,.idea,.vs,.nyc_output}",
   * "!**\/{appveyor.yml,.travis.yml,circle.yml}",
   * "!**\/{npm-debug.log,yarn.lock,.yarn-integrity,.yarn-metadata.json}"
   * ]
   * ```
   *
   * Development dependencies are never copied in any case. You don't need to ignore it explicitly. Hidden files are not ignored by default, but all files that should be ignored, are ignored by default.
   *
   * Default pattern \`**\/*\` **is not added to your custom** if some of your patterns is not ignore (i.e. not starts with `!`). `package.json` and \`**\/node_modules/**\/*` (only production dependencies will be copied) is added to your custom in any case. All default ignores are added in any case — you don't need to repeat it if you configure own patterns.
   *
   * May be specified in the platform options (e.g. in the [mac](https://www.electron.build/mac)).
   *
   * You may also specify custom source and destination directories by using `FileSet` objects instead of simple glob patterns.
   *
   * ```json
   * [
   * {
   * "from": "path/to/source",
   * "to": "path/to/destination",
   * "filter": ["**\/*", "!foo/*.js"]
   * }
   * ]
   * ```
   *
   * You can use [file macros](https://www.electron.build/file-patterns#file-macros) in the `from` and `to` fields as well. `from` and `to` can be files and you can use this to [rename](https://github.com/electron-userland/electron-builder/issues/1119) a file while packaging.
   */
  files?: FileSet | (FileSet | string)[] | null | string;
  /**
   * Whether to fail if app will be not code signed.
   *
   * @default false
   */
  forceCodeSigning?: boolean;
  /**
   * Please see [Building and Releasing using Channels](https://github.com/electron-userland/electron-builder/issues/1182#issuecomment-324947139).
   *
   * @default false
   */
  generateUpdatesFilesForAllChannels?: boolean;
  /**
   * The path to application icon.
   *
   * @default "build/icon.ico"
   */
  icon?: null | string;
  /**
   * The trademarks and registered trademarks.
   */
  legalTrademarks?: null | string;
  /**
   * The URL protocol schemes.
   */
  protocols?: Protocol | Protocol[];
  /**
   * Publisher configuration. See [Auto Update](https://www.electron.build/publish) for more information.
   */
  publish?:
    | GithubOptions
    | GitlabOptions
    | S3Options
    | SpacesOptions
    | GenericServerOptions
    | CustomPublishOptions
    | KeygenOptions
    | SnapStoreOptions
    | BitbucketOptions
    | AllPublishOptions[]
    | null
    | string;
  /**
   * The release info. Intended for command line usage:
   *
   * ```
   * -c.releaseInfo.releaseNotes="new features"
   * ```
   */
  releaseInfo?: ReleaseInfo;
  /**
   * The [security level](https://msdn.microsoft.com/en-us/library/6ad1fshk.aspx#Anchor_9) at which the application requests to be executed.
   * Cannot be specified per target, allowed only in the `win`.
   *
   * @default "asInvoker"
   */
  requestedExecutionLevel?: 'asInvoker' | 'highestAvailable' | 'requireAdministrator' | null;
  /**
   * Whether to sign and add metadata to executable via [`resedit`](https://www.npmjs.com/package/resedit).
   * Metadata includes information about the app name/description/version, publisher, copyright, etc.
   * This property also is responsible for adding the app icon and setting execution level.
   * Set to `false` only if you need to fully disable resedit-based resource editing.
   * To skip only code signing while keeping resource editing, use `signExecutable: false` instead.
   *
   * @default true
   */
  signAndEditExecutable?: boolean;
  /**
   * Whether to sign Windows executables and any additional files matched by `signExts`.
   * Set to `false` to skip Windows code signing while still editing executable resources
   * (icon, metadata, etc. via [`resedit`](https://www.npmjs.com/package/resedit)).
   * This option is not limited to the main executable edit/sign flow and can also affect
   * signing of Windows installers or other artifacts that use the standard signing path.
   *
   * @default true
   */
  signExecutable?: boolean;
  /**
   * Explicit file name/extensions (`str.endsWith`) to also sign. Advanced option.
   * Supports negative patterns, e.g. example that excludes `.appx` files: `["somefilename", ".dll", "!.appx"]`.
   *
   * @default null
   */
  signExts?: string[] | null;
  /**
   * Options for usage with signtool.exe
   * Cannot be used in conjunction with `azureSignOptions`, signing will default to Azure Trusted Signing
   */
  signtoolOptions?: WindowsSigntoolConfiguration | null;
  /**
   * The target package type: list of `nsis`, `nsis-web` (Web installer), `portable` ([portable]https://www.electron.build/nsis#portable) app without installation), `appx`, `msi`, `msi-wrapped`, `squirrel`, `7z`, `zip`, `tar.xz`, `tar.lz`, `tar.gz`, `tar.bz2`, `dir`.
   * AppX package can be built only on Windows 10.
   *
   * To use Squirrel.Windows please install `electron-builder-squirrel-windows` dependency.
   *
   * @default "nsis"
   */
  target?: TargetConfiguration | (TargetConfiguration | string)[] | null | string;
  /**
   * Whether to verify the signature of an available update before installation.
   * The [publisher name](#publisherName) will be used for the signature verification.
   *
   * @default true
   */
  verifyUpdateCodeSignature?: boolean;
}
export interface WindowsAzureSigningConfiguration {
  /**
   * The Certificate Profile name. Translates to field: CertificateProfileName
   */
  certificateProfileName: string;
  /**
   * The Code Signing Signing Account name. Translates to field: CodeSigningAccountName
   */
  codeSigningAccountName: string;
  /**
   * The Trusted Signing Account endpoint. The URI value must have a URI that aligns to the
   * region your Trusted Signing Account and Certificate Profile you are specifying were created
   * in during the setup of these resources.
   *
   * Translates to field: Endpoint
   *
   * Requires one of environment variable configurations for authenticating to Microsoft Entra ID per [Microsoft's documentation](https://learn.microsoft.com/en-us/dotnet/api/azure.identity.environmentcredential?view=azure-dotnet#definition)
   */
  endpoint: string;
  /**
   * The File Digest for signing each file. Translates to field: FileDigest
   *
   * @default "SHA256"
   */
  fileDigest?: string;
  /**
   * [The publisher name](https://github.com/electron-userland/electron-builder/issues/1187#issuecomment-278972073), exactly as in your code signed certificate. Several names can be provided.
   */
  publisherName: string;
  /**
   * The Timestamp Digest. Translates to field: TimestampDigest
   *
   * @default "SHA256"
   */
  timestampDigest?: string;
  /**
   * The Timestamp rfc3161 server. Translates to field: TimestampRfc3161
   *
   * @default "http://timestamp.acs.microsoft.com"
   */
  timestampRfc3161?: string;
  [k: string]: null | string | undefined;
}
export interface WindowsSigntoolConfiguration {
  /**
   * The path to an additional certificate file you want to add to the signature block.
   */
  additionalCertificateFile?: null | string;
  /**
   * The path to the *.pfx certificate you want to sign with. Please use it only if you cannot use env variable `CSC_LINK` (`WIN_CSC_LINK`) for some reason.
   * Please see [Code Signing](https://www.electron.build/code-signing).
   */
  certificateFile?: null | string;
  /**
   * The password to the certificate provided in `certificateFile`. Please use it only if you cannot use env variable `CSC_KEY_PASSWORD` (`WIN_CSC_KEY_PASSWORD`) for some reason.
   * Please see [Code Signing](https://www.electron.build/code-signing).
   */
  certificatePassword?: null | string;
  /**
   * The SHA1 hash of the signing certificate. The SHA1 hash is commonly specified when multiple certificates satisfy the criteria specified by the remaining switches. Works only on Windows (or on macOS if [Parallels Desktop](https://www.parallels.com/products/desktop/) Windows 10 virtual machines exits).
   */
  certificateSha1?: null | string;
  /**
   * The name of the subject of the signing certificate, which is often labeled with the field name `issued to`. Required only for EV Code Signing and works only on Windows (or on macOS if [Parallels Desktop](https://www.parallels.com/products/desktop/) Windows 10 virtual machines exits).
   */
  certificateSubjectName?: null | string;
  /**
   * [The publisher name](https://github.com/electron-userland/electron-builder/issues/1187#issuecomment-278972073), exactly as in your code signed certificate. Several names can be provided.
   * Defaults to common name from your code signing certificate.
   */
  publisherName?: string[] | null | string;
  /**
   * The URL of the RFC 3161 time stamp server.
   *
   * @default "http://timestamp.digicert.com"
   */
  rfc3161TimeStampServer?: null | string;
  /**
   * The custom function (or path to file or module id) to sign Windows executables
   */
  sign?: unknown;
  /**
   * Array of signing algorithms used. For AppX `sha256` is always used.
   *
   * @default "['sha1', 'sha256']"
   */
  signingHashAlgorithms?: ('sha1' | 'sha256')[] | null;
  /**
   * The URL of the time stamp server.
   *
   * @default "http://timestamp.digicert.com"
   */
  timeStampServer?: null | string;
}
