/* eslint-disable */

/**
 * Render the activity report as JSON or JSON Lines.
 */
export type ActivityReport = 'json' | 'jsonl';
/**
 * Comma-separated list of approved agent marketplace sources (github:owner/repo, npm:name). Also read from CDXGEN_ALLOWED_AGENT_MARKETPLACES.
 */
export type AllowedAgentMarketplaces = string;
/**
 * Dependency track api key
 */
export type ApiKey = string;
/**
 * The person(s) who created the BOM. Set this value if you're intending the modify the BOM and claim authorship.
 */
export type Author = string | string[];
/**
 * Automatically set compositions when the BOM was filtered. Defaults to true
 */
export type AutoCompositions = boolean;
/**
 * Dependency track autoCreate value for BOM uploads
 */
export type AutoCreate = boolean;
/**
 * Perform post-generation security audit of BOM data
 */
export type BomAudit = boolean;
/**
 * Comma-separated list of rule categories to enable (default: all)
 */
export type BomAuditCategories = string;
/**
 * Severity threshold for secure mode failure (default: high)
 */
export type BomAuditFailSeverity = 'high' | 'medium' | 'low';
/**
 * Keep harness-bundled skills and plugins in the BOM audit. By default the audit skips content the harness itself ships.
 */
export type BomAuditIncludeBundled = boolean;
/**
 * Include packages already marked with trusted publishing metadata in predictive BOM audit target selection.
 */
export type BomAuditIncludeTrusted = boolean;
/**
 * Optional upper bound for predictive audit targets. By default cdxgen scans required dependencies first and expands to at least 50 targets.
 */
export type BomAuditMaxTargets = number;
/**
 * Minimum severity to report: low, medium, or high (default: low)
 */
export type BomAuditMinSeverity = 'low' | 'medium' | 'high';
/**
 * Restrict predictive BOM audit target selection to packages marked with trusted publishing metadata.
 */
export type BomAuditOnlyTrusted = boolean;
/**
 * Post-quantum rule profile for the cbom-pqc category.
 */
export type BomAuditPolicy = 'nist-ir-8547' | 'cnsa-2.0';
/**
 * Directory containing additional YAML audit rules (merged with built-in).
 */
export type BomAuditRulesDir = string;
/**
 * Predictive audit target scope. Use 'required' to scan only dependencies with scope=required (missing scope is treated as required).
 */
export type BomAuditScope = 'all' | 'required';
/**
 * Use the on-disk metadata cache for registry lookups. Pass --no-cache to bypass it for this run; answers are still remembered within the run.
 */
export type Cache = boolean;
/**
 * Override the metadata cache TTL in seconds. 0 means never expire. Default: 86400 (24h).
 */
export type CacheTtl = number;
/**
 * Path for the callsites slices file created by atom.
 */
export type CallsitesSlicesFile = string;
/**
 * Directory of the app a caxa binary extracts. With -t caxa, also records the native tools, the vendored PHP, Ruby and Java packages, and the npm integrity hashes found there. In a config file, the path must stay inside the directory of the config file and must not contain a `..` segment.
 */
export type CaxaAppDir = string;
/**
 * Path to the CMakeCache.txt of a configured C/C++ build. Overrides the lookup in the build directories of the CMake presets, build* /, out/, builddir/ and cmake-build-* /. In a config file, the path must stay inside the directory of the config file and must not contain a `..` segment.
 */
export type CmakeCache = string;
/**
 * When to colorize output. auto detects the terminal. (Env: CDXGEN_COLOR, NO_COLOR, FORCE_COLOR)
 */
export type Color = 'auto' | 'always' | 'never';
/**
 * Path to the compile_commands.json of a C/C++ build, or a directory holding one. atom then parses each file with its build's include paths, macros and language. Overrides the lookup in the project root and its build directories (those of the CMake presets, build* /, out/, builddir/, cmake-build-* /), which is skipped in secure mode. In a config file, the path must stay inside the directory of the config file and must not contain a `..` segment.
 */
export type CompileCommands = string;
/**
 * CycloneDX component type(s) to include. Choices are validated against --spec-version.
 */
export type ComponentType =
  | (
      | 'application'
      | 'framework'
      | 'library'
      | 'container'
      | 'platform'
      | 'operating-system'
      | 'device'
      | 'device-driver'
      | 'firmware'
      | 'file'
      | 'machine-learning-model'
      | 'data'
      | 'cryptographic-asset'
    )
  | (
      | 'application'
      | 'framework'
      | 'library'
      | 'container'
      | 'platform'
      | 'operating-system'
      | 'device'
      | 'device-driver'
      | 'firmware'
      | 'file'
      | 'machine-learning-model'
      | 'data'
      | 'cryptographic-asset'
    )[];
/**
 * Path for the data-flow slices file created by atom.
 */
export type DataFlowSlicesFile = string;
/**
 * Perform deep searches for components. Useful while scanning C/C++ apps, live OS and oci images.
 */
export type Deep = boolean;
/**
 * Path for the parsedeps slice file created by atom.
 */
export type DepsSlicesFile = string;
/**
 * Read-only mode. cdxgen only performs file reads and reports blocked writes, command execution, temp creation, network access, and submissions.
 */
export type DryRun = boolean;
/**
 * Display a pre-generation environment and configuration security assessment
 */
export type EnvAudit = boolean;
/**
 * Generate SBOM with evidence for supported languages.
 */
export type Evidence = boolean;
/**
 * Create bom with evidence as a separate file. Default bom.json In a config file, the path must stay inside the directory of the config file and must not contain a `..` segment.
 */
export type EvinseOutput = string;
/**
 * Additional glob pattern(s) to ignore
 */
export type Exclude = string | string[];
/**
 * Project types to exclude. Please refer to https://cdxgen.github.io/cdxgen/#/PROJECT_TYPES for supported languages/platforms.
 */
export type ExcludeType = string | string[];
/**
 * Experimental: record an explicit pinning state (cdx:mcp:pinning) and composition (cdx:mcp:composition) for MCP server components. Off by default; the emitted property names are subject to change until the CycloneDX agent-BOM proposal is ratified.
 */
export type ExperimentalMcpPinning = boolean;
/**
 * Serialize and export BOM as protobuf binary.
 */
export type ExportProto = boolean;
/**
 * Fail if any dependency extractor fails.
 */
export type FailOnError = boolean;
/**
 * Experimental feature flags to enable. Advanced users only.
 */
export type FeatureFlags =
  | (
      | 'safe-pip-install'
      | 'suggest-build-tools'
      | 'ruby-docker-install'
      | 'resolve-gradle-distribution'
      | 'gradle-prefer-lockfile'
      | 'gradle-verification-fallback'
      | 'jvm-tool-setup'
    )
  | (
      | 'safe-pip-install'
      | 'suggest-build-tools'
      | 'ruby-docker-install'
      | 'resolve-gradle-distribution'
      | 'gradle-prefer-lockfile'
      | 'gradle-verification-fallback'
      | 'jvm-tool-setup'
    )[];
/**
 * Filter components containing this word in purl or component.properties.value. Multiple values allowed. A config file may list at most 128 terms.
 */
export type Filter = string | string[];
/**
 * Export format(s). Supports cyclonedx, spdx, repeated --format flags, or a comma-separated list such as cyclonedx,spdx.
 */
export type Format = string | string[];
/**
 * Generate a public/private key pair for SBOM_SIGN_ALGORITHM and then sign the generated SBOM.
 */
export type GenerateKeyAndSign = boolean;
/**
 * Git branch to clone when the source is a git URL or purl
 */
export type GitBranch = string;
/**
 * Include crypto libraries as components.
 */
export type IncludeCrypto = boolean;
/**
 * Scan the JavaScript library internals under node_modules in the crypto source analysis, attributing what it finds to the package that owns it. Also read from CDXGEN_INCLUDE_CRYPTO_NODE_MODULES.
 */
export type IncludeCryptoNodeModules = boolean;
/**
 * Generate formulation section with git metadata, build tools and build inputs. On by default when CI=true, for BOM audits, the research and introspect profiles, OS project types and the cbom command; --no-include-formulation turns it off.
 */
export type IncludeFormulation = boolean;
/**
 * glob pattern to include. This overrides the default pattern used during auto-detection.
 */
export type IncludeRegex = string;
/**
 * Attach CycloneDX releaseNotes to the cdxgen tool component in metadata.
 */
export type IncludeReleaseNotes = boolean;
/**
 * For HBOM runs, also collect OBOM runtime inventory and emit a merged host view with strict hardware/runtime topology links.
 */
export type IncludeRuntime = boolean;
/**
 * Install dependencies automatically for some projects. Defaults to true but disabled for containers and oci scans. Use --no-install-deps to disable this feature.
 */
export type InstallDeps = boolean;
/**
 * Reflect on how the build environment limited BOM completeness and write an introspection report. Enabled by --profile introspect or CDXGEN_INTROSPECT=true. Pass --no-introspect to keep it off.
 */
export type Introspect = boolean;
/**
 * Carry the introspection verdict inside the BOM as metadata properties and annotations. Enabled with --introspect; pass --no-introspect-annotate to keep the BOM untouched.
 */
export type IntrospectAnnotate = boolean;
/**
 * CI gate: exit with status 4 after the BOM is written when the overall introspection score is below this 0-100 threshold. Absent means the gate never fails.
 */
export type IntrospectFailBelow = number;
/**
 * Path for the JSON introspection report consumed by remediation loops. Defaults to <output>.introspection.json. In a config file, the path must stay inside the directory of the config file and must not contain a `..` segment.
 */
export type IntrospectJson = string;
/**
 * Path for the markdown introspection report. Defaults to <output>.introspection.md; '-' writes the report to stderr. In a config file, the path must stay inside the directory of the config file and must not contain a `..` segment.
 */
export type IntrospectReport = string;
/**
 * Dependency track isLatest value for BOM uploads
 */
export type IsLatest = boolean;
/**
 * Pretty-print the generated BOM json.
 */
export type JsonPretty = boolean;
/**
 * Path to a license compliance policy YAML file. In a config file, the path must stay inside the directory of the config file and must not contain a `..` segment.
 */
export type LicensePolicy = string;
/**
 * Synthesize custom LicenseRef IDs for unresolved licenses.
 */
export type LicenseRef = boolean;
/**
 * Product lifecycle for the generated BOM.
 */
export type Lifecycle = 'pre-build' | 'build' | 'post-build';
/**
 * Diagnostic log format. json emits NDJSON records to stderr and disables the live region. (Env: CDXGEN_LOG_FORMAT)
 */
export type LogFormat = 'text' | 'json';
/**
 * With --evidence, write the memory-safety findings of the run as one combined SARIF 2.1.0 document to this path. In a config file, the path must stay inside the directory of the config file and must not contain a `..` segment.
 */
export type MemorySafetySarif = string;
export type MetadataProperty =
  | string
  | (
      | string
      | {
          /**
           * Property name.
           */
          name: string | number;
          /**
           * Property value.
           */
          value: string | number | boolean;
          [k: string]: unknown | undefined;
        }
    )[]
  | {
      [k: string]: string | number | boolean | (string | number | boolean)[] | undefined;
    };
/**
 * Minimum confidence needed for the identity of a component from 0 - 1, where 1 is 100% confidence.
 */
export type MinConfidence = number;
/**
 * Do not use babel to perform usage analysis for JavaScript/TypeScript projects.
 */
export type NoBabel = boolean;
/**
 * Do not show the donation banner. Set this attribute if you are an active sponsor for OWASP CycloneDX.
 */
export type NoBanner = boolean;
/**
 * Disable default ignore lists during scanning.
 */
export type NoIgnore = boolean;
/**
 * Include components only containing this word in purl. Useful to generate BOM with first party components alone. Multiple values allowed. A config file may list at most 128 terms.
 */
export type Only = string | string[];
/**
 * Path for the openapi specification file (SaaSBOM). In a config file, the path must stay inside the directory of the config file and must not contain a `..` segment.
 */
export type OpenapiSpecFile = string;
/**
 * Output file. Default bom.json. Use -o - to write the BOM to stdout. In a config file, the path must stay inside the directory of the config file and must not contain a `..` segment.
 */
export type Output = string;
/**
 * Apply npm packageExtensions manifest repairs on --deep scans. Defaults to true, matching npm. Pass --no-package-extensions to produce a BOM that reflects manifests as published.
 */
export type PackageExtensions = boolean;
/**
 * Dependency track parent project id
 */
export type ParentProjectId = string;
/**
 * Dependency track parent project name
 */
export type ParentProjectName = string;
/**
 * Dependency track parent project version
 */
export type ParentProjectVersion = string;
/**
 * Print the SBOM as a table with tree.
 */
export type Print = boolean;
/**
 * BOM profile to use for generation. Default generic.
 */
export type Profile =
  | 'appsec'
  | 'research'
  | 'operational'
  | 'threat-modeling'
  | 'license-compliance'
  | 'generic'
  | 'machine-learning'
  | 'ml'
  | 'deep-learning'
  | 'ml-deep'
  | 'ml-tiny'
  | 'introspect';
/**
 * Live progress region. Pass --no-progress to force static output. (Env: CDXGEN_NO_PROGRESS)
 */
export type Progress = boolean;
/**
 * Dependency track project group
 */
export type ProjectGroup = string;
/**
 * Dependency track project id. Either provide the id or the project name and version together
 */
export type ProjectId = string;
/**
 * Dependency track project name. Default use the directory name
 */
export type ProjectName = string;
/**
 * Dependency track project tag. Multiple values allowed.
 */
export type ProjectTag = string | string[];
/**
 * Dependency track project version
 */
export type ProjectVersion = string;
/**
 * Path for the serialized protobuf binary. In a config file, the path must stay inside the directory of the config file and must not contain a `..` segment.
 */
export type ProtoBinFile = string;
/**
 * How a purl source is scanned: artifact downloads, verifies and extracts the release the registry publishes for the version; repo clones the repository the registry points at.
 */
export type PurlSource = 'artifact' | 'repo';
/**
 * Silent mode: show errors only. (Env: CDXGEN_LOG_LEVEL=silent)
 */
export type Quiet = boolean;
/**
 * Path for the reachables slices file created by atom.
 */
export type ReachablesSlicesFile = string;
/**
 * Recurse mode suitable for mono-repos. Defaults to true. Pass --no-recurse to disable.
 */
export type Recurse = boolean;
/**
 * Current git tag used to build CycloneDX releaseNotes for cdxgen metadata.
 */
export type ReleaseNotesCurrentTag = string;
/**
 * Previous git tag used to build CycloneDX releaseNotes for cdxgen metadata.
 */
export type ReleaseNotesPreviousTag = string;
/**
 * Include only the packages with required scope on the SBOM. Would set compositions.aggregate to incomplete unless --no-auto-compositions is passed.
 */
export type RequiredOnly = boolean;
/**
 * Resolve class names for packages. jars only for now.
 */
export type ResolveClass = boolean;
/**
 * Use Rust-native (cdxrs) acceleration where available. Pass --no-rust to force the JS path.
 */
export type Rust = boolean;
/**
 * Run the Scala semantic analyzer for the evidence of Scala projects. Use --no-scalasem to skip it.
 */
export type Scalasem = boolean;
/**
 * Use a specific scalasem script for the Scala evidence. Defaults to SCALASEM_CMD.
 */
export type ScalasemCommand = string;
/**
 * Include test sources in the Scala evidence, tagged with their usage scope.
 */
export type ScalasemIncludeTests = boolean;
/**
 * Path for the semantics slices file.
 */
export type SemanticsSlicesFile = string;
/**
 * Run cdxgen as a server.
 */
export type Server = boolean;
/**
 * Listen address when running as a server.
 */
export type ServerHost = string;
/**
 * Listen port when running as a server.
 */
export type ServerPort = number;
/**
 * Dependency track url. Eg: https://deptrack.cyclonedx.io
 */
export type ServerUrl = string;
/**
 * Skip TLS certificate check when calling Dependency-Track.
 */
export type SkipDtTlsCheck = boolean;
/**
 * CycloneDX Specification version to use. Defaults to 1.7. Accepted generation targets: 1.6, 1.7, 2.0. (1.4 and 1.5 are rejected as generation targets; downgrade the serialized output if a legacy document is required.)
 */
export type SpecVersion = 1.6 | 1.7 | 2 | '1.6' | '1.7' | '2.0';
/**
 * The list of standards which may consist of regulations, industry or organizational-specific standards, maturity models, best practices, or any other requirements which can be evaluated against or attested to.
 */
export type Standard =
  | (
      | 'asvs-5.0'
      | 'asvs-4.0.3'
      | 'bsimm-v13'
      | 'masvs-2.0.0'
      | 'nist_ssdf-1.1'
      | 'pcissc-secure-slc-1.1'
      | 'scvs-1.0.0'
      | 'ssaf-DRAFT-2023-11'
    )
  | (
      | 'asvs-5.0'
      | 'asvs-4.0.3'
      | 'bsimm-v13'
      | 'masvs-2.0.0'
      | 'nist_ssdf-1.1'
      | 'pcissc-secure-slc-1.1'
      | 'scvs-1.0.0'
      | 'ssaf-DRAFT-2023-11'
    )[];
/**
 * Publicly reachable URL where the published BOM artifact can be downloaded. Defaults to the local output path, which a TEA server will usually not be able to fetch, so supply this whenever the BOM is hosted somewhere.
 */
export type TeaArtifactUrl = string;
/**
 * Author email recorded in the published TEA Collection.
 */
export type TeaAuthorEmail = string;
/**
 * Author name recorded in the published TEA Collection.
 */
export type TeaAuthorName = string;
/**
 * Artifact name used with --tea-publish. Defaults to '<project> sbom'.
 */
export type TeaCollectionName = string;
/**
 * Fetch upstream SBOMs for a Transparency Exchange Identifier (TEI, e.g. urn:tei:uuid:products.example.com:<uuid>) and merge them into the generated BOM.
 */
export type TeaFetch = string;
/**
 * UUID of the TEA leaf/release that the published Collection belongs to (required with --tea-publish).
 */
export type TeaLeafIdentifier = string;
/**
 * Publish the generated BOM as a TEA Artifact in a Collection at the given TEA server URL (draft publisher API).
 */
export type TeaPublish = string;
/**
 * Collection update reason with --tea-publish: INITIAL_RELEASE, ARTIFACT_UPDATED, ARTIFACT_ADDED, ARTIFACT_REMOVED, or VEX_UPDATED.
 */
export type TeaReason = 'INITIAL_RELEASE' | 'VEX_UPDATED' | 'ARTIFACT_UPDATED' | 'ARTIFACT_REMOVED' | 'ARTIFACT_ADDED';
/**
 * Bearer token for TEA authentication. Sent only as an Authorization header and never logged. May also be supplied via the TEA_TOKEN environment variable.
 */
export type TeaToken = string;
/**
 * Analysis technique to use
 */
export type Technique =
  | (
      | 'auto'
      | 'source-code-analysis'
      | 'binary-analysis'
      | 'manifest-analysis'
      | 'hash-comparison'
      | 'instrumentation'
      | 'filename'
    )
  | (
      | 'auto'
      | 'source-code-analysis'
      | 'binary-analysis'
      | 'manifest-analysis'
      | 'hash-comparison'
      | 'instrumentation'
      | 'filename'
    )[];
/**
 * Traffic Light Protocol (TLP) classification recorded under metadata.distributionConstraints.tlp (CycloneDX 1.7+). One of: CLEAR, GREEN, AMBER, AMBER_AND_STRICT, RED. See https://www.first.org/tlp/ for guidance.
 */
export type TlpClassification = 'CLEAR' | 'GREEN' | 'AMBER' | 'AMBER_AND_STRICT' | 'RED';
/**
 * Launch the terminal user interface (cdxui).
 */
export type Tui = boolean;
/**
 * Project type. Please refer to https://cdxgen.github.io/cdxgen/#/PROJECT_TYPES for supported languages/platforms.
 */
export type Type = string | string[];
/**
 * Path for the usages slices file created by atom.
 */
export type UsagesSlicesFile = string;
/**
 * Validate the generated SBOM using json schema. Defaults to true. Pass --no-validate to disable.
 */
export type Validate = boolean;
/**
 * Increase log verbosity. Repeat for more detail: --verbose shows per-file detail, --verbose --verbose enables debug output. (Env: CDXGEN_LOG_LEVEL, CDXGEN_DEBUG_MODE)
 */
export type Verbose = number | boolean;

/**
 * Configuration file for cdxgen, the CycloneDX SBOM generator. cdxgen reads `.cdxgenrc`, `.cdxgen.json`, `.cdxgen.yml` or `.cdxgen.yaml` from the directory it runs in. Keys are the command line option names, in kebab-case or camelCase. cdxgen ignores, with a warning, keys that are not options a config file can set. See https://cdxgen.github.io/cdxgen/
 */
export interface CdxgenProjectConfiguration {
  'activity-report'?: ActivityReport;
  activityReport?: ActivityReport;
  'allowed-agent-marketplaces'?: AllowedAgentMarketplaces;
  allowedAgentMarketplaces?: AllowedAgentMarketplaces;
  'api-key'?: ApiKey;
  apiKey?: ApiKey;
  author?: Author;
  'auto-compositions'?: AutoCompositions;
  autoCompositions?: AutoCompositions;
  'auto-create'?: AutoCreate;
  autoCreate?: AutoCreate;
  'bom-audit'?: BomAudit;
  bomAudit?: BomAudit;
  'bom-audit-categories'?: BomAuditCategories;
  bomAuditCategories?: BomAuditCategories;
  'bom-audit-fail-severity'?: BomAuditFailSeverity;
  bomAuditFailSeverity?: BomAuditFailSeverity;
  'bom-audit-include-bundled'?: BomAuditIncludeBundled;
  bomAuditIncludeBundled?: BomAuditIncludeBundled;
  'bom-audit-include-trusted'?: BomAuditIncludeTrusted;
  bomAuditIncludeTrusted?: BomAuditIncludeTrusted;
  'bom-audit-max-targets'?: BomAuditMaxTargets;
  bomAuditMaxTargets?: BomAuditMaxTargets;
  'bom-audit-min-severity'?: BomAuditMinSeverity;
  bomAuditMinSeverity?: BomAuditMinSeverity;
  'bom-audit-only-trusted'?: BomAuditOnlyTrusted;
  bomAuditOnlyTrusted?: BomAuditOnlyTrusted;
  'bom-audit-policy'?: BomAuditPolicy;
  bomAuditPolicy?: BomAuditPolicy;
  'bom-audit-rules-dir'?: BomAuditRulesDir;
  bomAuditRulesDir?: BomAuditRulesDir;
  'bom-audit-scope'?: BomAuditScope;
  bomAuditScope?: BomAuditScope;
  cache?: Cache;
  'cache-ttl'?: CacheTtl;
  cacheTtl?: CacheTtl;
  'callsites-slices-file'?: CallsitesSlicesFile;
  callsitesSlicesFile?: CallsitesSlicesFile;
  'caxa-app-dir'?: CaxaAppDir;
  caxaAppDir?: CaxaAppDir;
  'cmake-cache'?: CmakeCache;
  cmakeCache?: CmakeCache;
  color?: Color;
  'compile-commands'?: CompileCommands;
  compileCommands?: CompileCommands;
  'component-type'?: ComponentType;
  componentType?: ComponentType;
  'data-flow-slices-file'?: DataFlowSlicesFile;
  dataFlowSlicesFile?: DataFlowSlicesFile;
  deep?: Deep;
  'deps-slices-file'?: DepsSlicesFile;
  depsSlicesFile?: DepsSlicesFile;
  'dry-run'?: DryRun;
  dryRun?: DryRun;
  'env-audit'?: EnvAudit;
  envAudit?: EnvAudit;
  evidence?: Evidence;
  'evinse-output'?: EvinseOutput;
  evinseOutput?: EvinseOutput;
  exclude?: Exclude;
  'exclude-type'?: ExcludeType;
  excludeType?: ExcludeType;
  'experimental-mcp-pinning'?: ExperimentalMcpPinning;
  experimentalMcpPinning?: ExperimentalMcpPinning;
  'export-proto'?: ExportProto;
  exportProto?: ExportProto;
  'fail-on-error'?: FailOnError;
  failOnError?: FailOnError;
  'feature-flags'?: FeatureFlags;
  featureFlags?: FeatureFlags;
  filter?: Filter;
  format?: Format;
  'generate-key-and-sign'?: GenerateKeyAndSign;
  generateKeyAndSign?: GenerateKeyAndSign;
  'git-branch'?: GitBranch;
  gitBranch?: GitBranch;
  'include-crypto'?: IncludeCrypto;
  includeCrypto?: IncludeCrypto;
  'include-crypto-node-modules'?: IncludeCryptoNodeModules;
  includeCryptoNodeModules?: IncludeCryptoNodeModules;
  'include-formulation'?: IncludeFormulation;
  includeFormulation?: IncludeFormulation;
  'include-regex'?: IncludeRegex;
  includeRegex?: IncludeRegex;
  'include-release-notes'?: IncludeReleaseNotes;
  includeReleaseNotes?: IncludeReleaseNotes;
  'include-runtime'?: IncludeRuntime;
  includeRuntime?: IncludeRuntime;
  'install-deps'?: InstallDeps;
  installDeps?: InstallDeps;
  introspect?: Introspect;
  'introspect-annotate'?: IntrospectAnnotate;
  introspectAnnotate?: IntrospectAnnotate;
  'introspect-fail-below'?: IntrospectFailBelow;
  introspectFailBelow?: IntrospectFailBelow;
  'introspect-json'?: IntrospectJson;
  introspectJson?: IntrospectJson;
  'introspect-report'?: IntrospectReport;
  introspectReport?: IntrospectReport;
  'is-latest'?: IsLatest;
  isLatest?: IsLatest;
  'json-pretty'?: JsonPretty;
  jsonPretty?: JsonPretty;
  'license-policy'?: LicensePolicy;
  licensePolicy?: LicensePolicy;
  'license-ref'?: LicenseRef;
  licenseRef?: LicenseRef;
  lifecycle?: Lifecycle;
  'log-format'?: LogFormat;
  logFormat?: LogFormat;
  'memory-safety-sarif'?: MemorySafetySarif;
  memorySafetySarif?: MemorySafetySarif;
  'metadata-property'?: MetadataProperty;
  metadataProperty?: MetadataProperty;
  'min-confidence'?: MinConfidence;
  minConfidence?: MinConfidence;
  'no-babel'?: NoBabel;
  noBabel?: NoBabel;
  'no-banner'?: NoBanner;
  noBanner?: NoBanner;
  'no-ignore'?: NoIgnore;
  noIgnore?: NoIgnore;
  only?: Only;
  'openapi-spec-file'?: OpenapiSpecFile;
  openapiSpecFile?: OpenapiSpecFile;
  output?: Output;
  'package-extensions'?: PackageExtensions;
  packageExtensions?: PackageExtensions;
  'parent-project-id'?: ParentProjectId;
  parentProjectId?: ParentProjectId;
  'parent-project-name'?: ParentProjectName;
  parentProjectName?: ParentProjectName;
  'parent-project-version'?: ParentProjectVersion;
  parentProjectVersion?: ParentProjectVersion;
  print?: Print;
  profile?: Profile;
  progress?: Progress;
  'project-group'?: ProjectGroup;
  projectGroup?: ProjectGroup;
  'project-id'?: ProjectId;
  projectId?: ProjectId;
  'project-name'?: ProjectName;
  projectName?: ProjectName;
  'project-tag'?: ProjectTag;
  projectTag?: ProjectTag;
  'project-version'?: ProjectVersion;
  projectVersion?: ProjectVersion;
  'proto-bin-file'?: ProtoBinFile;
  protoBinFile?: ProtoBinFile;
  'purl-source'?: PurlSource;
  purlSource?: PurlSource;
  quiet?: Quiet;
  'reachables-slices-file'?: ReachablesSlicesFile;
  reachablesSlicesFile?: ReachablesSlicesFile;
  recurse?: Recurse;
  'release-notes-current-tag'?: ReleaseNotesCurrentTag;
  releaseNotesCurrentTag?: ReleaseNotesCurrentTag;
  'release-notes-previous-tag'?: ReleaseNotesPreviousTag;
  releaseNotesPreviousTag?: ReleaseNotesPreviousTag;
  'required-only'?: RequiredOnly;
  requiredOnly?: RequiredOnly;
  'resolve-class'?: ResolveClass;
  resolveClass?: ResolveClass;
  rust?: Rust;
  scalasem?: Scalasem;
  'scalasem-command'?: ScalasemCommand;
  scalasemCommand?: ScalasemCommand;
  'scalasem-include-tests'?: ScalasemIncludeTests;
  scalasemIncludeTests?: ScalasemIncludeTests;
  'semantics-slices-file'?: SemanticsSlicesFile;
  semanticsSlicesFile?: SemanticsSlicesFile;
  server?: Server;
  'server-host'?: ServerHost;
  serverHost?: ServerHost;
  'server-port'?: ServerPort;
  serverPort?: ServerPort;
  'server-url'?: ServerUrl;
  serverUrl?: ServerUrl;
  'skip-dt-tls-check'?: SkipDtTlsCheck;
  skipDtTlsCheck?: SkipDtTlsCheck;
  'spec-version'?: SpecVersion;
  specVersion?: SpecVersion;
  standard?: Standard;
  'tea-artifact-url'?: TeaArtifactUrl;
  teaArtifactUrl?: TeaArtifactUrl;
  'tea-author-email'?: TeaAuthorEmail;
  teaAuthorEmail?: TeaAuthorEmail;
  'tea-author-name'?: TeaAuthorName;
  teaAuthorName?: TeaAuthorName;
  'tea-collection-name'?: TeaCollectionName;
  teaCollectionName?: TeaCollectionName;
  'tea-fetch'?: TeaFetch;
  teaFetch?: TeaFetch;
  'tea-leaf-identifier'?: TeaLeafIdentifier;
  teaLeafIdentifier?: TeaLeafIdentifier;
  'tea-publish'?: TeaPublish;
  teaPublish?: TeaPublish;
  'tea-reason'?: TeaReason;
  teaReason?: TeaReason;
  'tea-token'?: TeaToken;
  teaToken?: TeaToken;
  technique?: Technique;
  'tlp-classification'?: TlpClassification;
  tlpClassification?: TlpClassification;
  tui?: Tui;
  type?: Type;
  'usages-slices-file'?: UsagesSlicesFile;
  usagesSlicesFile?: UsagesSlicesFile;
  validate?: Validate;
  verbose?: Verbose;
  'metadata-properties'?: MetadataProperty;
  metadataProperties?: MetadataProperty;
  c?: ResolveClass;
  'exclude-regex'?: Exclude;
  o?: Output;
  p?: Print;
  q?: Quiet;
  r?: Recurse;
  t?: Type;
  [k: string]: unknown | undefined;
}
