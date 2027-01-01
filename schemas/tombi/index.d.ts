/* eslint-disable */

/**
 * TOML version to use if not specified in the schema and comment directive.
 */
export type TomlVersionTOMLVersion = TOMLVersion | null;
export type TOMLVersion =
  | 'v1.0.0'
  | 'v1.1.0'
  /**
   * @deprecated
   */
  | 'v1.1.0-preview';
/**
 * The file match pattern to include in formatting and linting.
 * Supports glob pattern.
 */
export type FilesOptionsIncludeFilePatternsToInclude = [GlobPattern, ...GlobPattern[]] | null;
/**
 * Glob pattern used by config include/exclude lists.
 */
export type GlobPattern = string;
/**
 * The file match pattern to exclude from formatting and linting.
 * Supports glob pattern.
 */
export type FilePatternsToExclude = GlobPattern[] | null;
/**
 * Whether to respect `.ignore`, `.gitignore`, and `.git/info/exclude` while discovering files.
 */
export type RespectRepositoryIgnoreFiles = BoolDefaultTrue;
export type BoolDefaultTrue = boolean;
export type FormatterOptionsRulesFormatRules = FormatRules | null;
/**
 * ```toml
 * key = [ 1, 2, 3 ]
 * #      ^       ^  <- this
 * ```
 */
export type TheNumberOfSpacesInsideTheBracketsOfASingleLineArray = ArrayBracketSpaceWidth | null;
export type ArrayBracketSpaceWidth = number;
/**
 * ```toml
 * key = [ 1, 2, 3 ]
 * #         ^  ^    <- this
 * ```
 */
export type TheNumberOfSpacesAfterTheCommaInASingleLineArray = ArrayCommaSpaceWidth | null;
export type ArrayCommaSpaceWidth = number;
/**
 * - `normalize`: Normalize comment text according to Tombi's formatting rules.
 * - `preserve`: Preserve the original comment text while formatting its placement normally.
 */
export type TheStyleUsedToFormatComments = CommentStyle | null;
/**
 * The style used to format comments.
 */
export type CommentStyle =
  /**
   * Normalize comment text according to Tombi's formatting rules.
   */
  | 'normalize'
  /**
   * Preserve the original comment text while formatting its placement normally.
   */
  | 'preserve';
/**
 * In accordance with [RFC 3339](https://datatracker.ietf.org/doc/html/rfc3339), you can use `T` or space character between date and time.
 *
 * - `T`: Use `T` between date and time like `2001-01-01T00:00:00`
 * - `space`: Use space between date and time like `2001-01-01 00:00:00`
 * - `preserve`: Preserve the original delimiter.
 */
export type TheDelimiterBetweenDateAndTime = DateTimeDelimiter | null;
/**
 * DateTime delimiter
 */
export type DateTimeDelimiter =
  /**
   * Example: `2021-01-01T00:00:00`
   */
  | 'T'
  /**
   * Example: `2021-01-01 00:00:00`
   */
  | 'space'
  /**
   * Preserve the source delimiter
   */
  | 'preserve';
/**
 * Consecutive groups remain separate for sorting purposes,
 * and existing blank lines between them are preserved up to this limit.
 *
 * ```toml
 * # BEFORE
 * key1 = "value1"
 * key2 = "value2"
 *
 * key3 = "value3"
 *
 *
 * key4 = "value4"
 *
 * # AFTER (`group-blank-lines-limit = 1`)
 * key1 = "value1"
 * key2 = "value2"
 *
 * key3 = "value3"
 *
 * key4 = "value4"
 * ```
 */
export type TheBlankLinesLimitBetweenGroups = BlankLinesLimit | null;
export type BlankLinesLimit = number;
/**
 * Whether to use spaces or tabs for indentation.
 *
 * - `space`: Use spaces for indentation.
 * - `tab`: Use tabs for indentation.
 */
export type TheStyleOfIndentation = IndentStyle | null;
export type IndentStyle = 'space' | 'tab';
/**
 * ⚠️ **WARNING** ⚠️\
 * This option is only used when the indentation style is `space`.
 */
export type TheNumberOfSpacesPerIndentationLevel = IndentWidth | null;
export type IndentWidth = number;
/**
 * ```toml
 * key = { a = 1, b = 2 }
 * #      ^            ^  <- this
 * ```
 */
export type TheNumberOfSpacesInsideTheBracketsOfASingleLineInlineTable = InlineTableBraceSpaceWidth | null;
export type InlineTableBraceSpaceWidth = number;
/**
 * ```toml
 * key = { a = 1, b = 2 }
 * #             ^  <- this
 * ```
 */
export type TheNumberOfSpacesAfterTheCommaInASingleLineInlineTable = InlineTableCommaSpaceWidth | null;
export type InlineTableCommaSpaceWidth = number;
/**
 * Choose which quote style the formatter prefers for quoted keys.
 * If unspecified, `string-quote-style` is used.
 */
export type ThePreferredQuoteCharacterForKeys = StringQuoteStyle | null;
/**
 * The preferred quote character for strings.
 */
export type StringQuoteStyle =
  /**
   * Prefer the double quote
   */
  | 'double'
  /**
   * Prefer the single quote
   */
  | 'single'
  /**
   * Preserve the source quote
   */
  | 'preserve';
/**
 * Choose which quote style the formatter prefers for basic strings.
 */
export type ThePreferredQuoteCharacterForStrings = StringQuoteStyle | null;
/**
 * ```toml
 * key = "value"
 * #  ^ ^  <- this
 * ```
 */
export type TheNumberOfSpacesAroundTheEqualsSignInAKeyValuePair = KeyValueEqualsSignSpaceWidth | null;
export type KeyValueEqualsSignSpaceWidth = number;
/**
 * In TOML, the line ending must be either `LF` or `CRLF`.
 *
 * - `lf`: Line Feed only (`\n`), common on Linux and macOS as well as inside git repos.
 * - `crlf`: Carriage Return Line Feed (`\r\n`), common on Windows.
 */
export type TheTypeOfLineEnding = LineEnding | null;
export type LineEnding =
  | 'lf'
  | 'crlf'
  /**
   * Automatically detects the line ending style from the source file.
   */
  | 'auto';
/**
 * The formatter will try to keep lines within this width when specified.
 * If omitted, there is no line-width limit.
 */
export type TheMaximumLineWidth = LineWidth | null;
export type LineWidth = number;
/**
 * This applies when the formatter inserts spacing between table or array-of-table blocks.
 *
 * ```toml
 * # BEFORE
 * [aaa]
 * key1 = "value1"
 * [bbb]
 * key2 = "value2"
 *
 * # AFTER (`table-blank-lines = 2`)
 * [aaa]
 * key1 = "value1"
 *
 *
 * [bbb]
 * key2 = "value2"
 * ```
 *
 * Tight parent/child table adjacency is controlled separately, so this does not apply
 * when a child table follows a parent table that has no key-value pairs.
 *
 * ```toml
 * # BEFORE
 * [aaa]
 *
 * [aaa.bbb]
 *
 * # AFTER
 * [aaa]
 * [aaa.bbb]
 * ```
 */
export type TheNumberOfBlankLinesBetweenTables = BlankLines | null;
export type BlankLines = number;
/**
 * ```toml
 * key = "value"  # trailing comment
 * #            ^^  <- this
 * ```
 */
export type TheNumberOfSpacesBeforeTheTrailingComment = TrailingCommentSpaceWidth | null;
export type TrailingCommentSpaceWidth = number;
export type LinterOptionsRulesLintRules = LintRules | null;
/**
 * Check if the key is empty.
 *
 * ```toml
 * # VALID BUT DISCOURAGED
 * "" = true
 * ```
 */
export type KeyEmpty = SeverityLevelDefaultWarn | null;
export type SeverityLevelDefaultWarn = SeverityLevel;
export type SeverityLevel = 'off' | 'warn' | 'error';
/**
 * Check if dotted keys are defined out of order.
 *
 * ```toml
 * # VALID BUT DISCOURAGED
 * apple.type = "fruit"
 * orange.type = "fruit"
 * apple.skin = "thin"
 * orange.skin = "thick"
 *
 * # RECOMMENDED
 * apple.type = "fruit"
 * apple.skin = "thin"
 * orange.type = "fruit"
 * orange.skin = "thick"
 * ```
 */
export type DottedKeysOutOfOrder = SeverityLevelDefaultWarn | null;
/**
 * Check if tables are defined out of order.
 *
 * ```toml
 * # VALID BUT DISCOURAGED
 * [fruit.apple]
 * [animal]
 * [fruit.orange]
 *
 * # RECOMMENDED
 * [fruit.apple]
 * [fruit.orange]
 * [animal]
 * ```
 */
export type TablesOutOfOrder = SeverityLevelDefaultWarn | null;
export type LanguageServerOptionsCodeActionFeatureOptions = LspCodeAction | null;
/**
 * Whether to enable code action.
 */
export type EnableCodeActionFeature = BoolDefaultTrue | null;
export type LanguageServerOptionsCompletionFeatureOptions = LspCompletion | null;
/**
 * Whether to enable completion.
 */
export type EnableCompletionFeature = BoolDefaultTrue | null;
export type DiagnosticFeatureOptions = LspDiagnostic | null;
/**
 * Whether to enable diagnostic.
 */
export type EnableDiagnosticFeature = BoolDefaultTrue | null;
export type LanguageServerOptionsDocumentLinkFeatureOptions = LspDocumentLink | null;
/**
 * Whether to enable document link.
 */
export type EnableDocumentLinkFeature = BoolDefaultTrue | null;
export type FormattingFeatureOptions = LspFormatting | null;
/**
 * Whether to enable formatting.
 */
export type EnableFormattingFeature = BoolDefaultTrue | null;
export type LanguageServerOptionsGotoDeclarationFeatureOptions = LspGotoDefinition | null;
/**
 * Whether to enable goto definition.
 */
export type EnableGotoDefinitionFeature = BoolDefaultTrue | null;
export type LanguageServerOptionsGotoDefinitionFeatureOptions = LspGotoDefinition | null;
export type LanguageServerOptionsReferencesFeatureOptions = LspReferences | null;
/**
 * Whether to enable references.
 */
export type EnableReferencesFeature = BoolDefaultTrue | null;
export type GotoTypeDefinitionFeatureOptions = LspGotoDefinition | null;
export type LanguageServerOptionsHoverFeatureOptions = LspHover | null;
/**
 * Whether to enable hover.
 */
export type EnableHoverFeature = BoolDefaultTrue | null;
export type WorkspaceDiagnosticsFeatureOptions = LspWorkspaceDiagnostic | null;
/**
 * Whether to enable workspace diagnostic.
 */
export type EnableWorkspaceDiagnosticFeature = BoolDefaultTrue | null;
export type EnableTheSchemaValidation = BoolDefaultTrue | null;
export type EnableStrictSchemaValidation = BoolDefaultTrue | null;
export type SchemaFormatOptions = GlobalSchemaFormatOptions | null;
/**
 * Used when neither a matching `[[schemas]]` entry nor a comment directive
 * specifies the same rule.
 */
export type GlobalSchemaFormatRules = SchemaSpecificFormatRules | null;
export type ArrayValuesOrderWhetherSchemaDefinedArrayValuesOrderingIsEnabled = SchemaDefinedArrayValuesOrdering | null;
export type EnabledWhetherSchemaDefinedArrayValuesOrderingIsEnabled = BoolDefaultTrue | null;
export type TableKeysOrderWhetherSchemaDefinedTableKeyOrderingIsEnabled = SchemaDefinedTableKeyOrdering | null;
export type EnabledWhetherSchemaDefinedTableKeyOrderingIsEnabled = BoolDefaultTrue | null;
export type SchemaLintOptions = SchemaOverviewLintOptions | null;
/**
 * Severity supported by the global schema deprecation rule.
 */
export type SchemaDeprecatedSeverity = 'warn' | 'error';
export type SchemaCatalogOptions = SchemaCatalog | null;
/**
 * The catalog is evaluated after the schemas specified by [[schemas]].\
 * Schemas are loaded in order from the beginning of the catalog list.
 */
export type TheSchemaCatalogPathUrlArray = SchemaCatalogPath[] | null;
/**
 * Schema catalog path or URL
 */
export type SchemaCatalogPath = string;
export type SchemaItems = SchemaItem[] | null;
export type SchemaItem =
  | (TheSchemaForTheRootTable & {
      root?: never;
    })
  | (TheSchemaForTheSubValue & {
      'toml-version'?: never;
    });
export type TheTOMLVersionThatTheSchemaIsAvailable = TOMLVersion | null;
/**
 * The file match pattern to include the target to apply the schema.
 * Supports glob pattern.
 */
export type TheFileMatchPatternOfTheSchema = [GlobPattern, ...GlobPattern[]];
/**
 * The file match pattern to exclude the target from applying the schema.
 * Supports glob pattern.
 */
export type TheFileMatchPatternToExcludeTheSchema = GlobPattern[] | null;
export type TheSchemaForTheRootTableFormatSchemaSpecificFormatOptions = SchemaSpecificFormatOptions | null;
export type RulesSchemaSpecificFormatRules = SchemaSpecificFormatRules | null;
export type TheSchemaForTheRootTableLintSchemaSpecificLintOptions = SchemaSpecificLintOptions | null;
export type RulesSchemaSpecificLintRules = SchemaSpecificLintRules | null;
/**
 * Override the deprecated diagnostic level for this schema.
 */
export type Deprecated = SeverityLevelDefaultWarn | null;
export type SchemaSpecificOverrides = SchemaSpecificOverrideItem[] | null;
export type AccessorPatternsToOverride = [AccessorPattern, ...AccessorPattern[]];
/**
 * To apply it to the Root Table, use `""`.
 *
 * Use `[*]` to match any array element, or a numeric index such as `[1]`
 * to match a specific tuple position.
 *
 * **Example**:
 *   - `""`
 *   - `"tool.*"`
 *   - `"items[*].name"`
 *   - `"items[1].name"`
 */
export type AccessorPattern = string;
export type SchemaSpecificOverrideItemFormatOptionsToOverride = SchemaSpecificOverrideFormatOptions | null;
export type RulesSchemaSpecificOverrideFormatRules = SchemaSpecificOverrideFormatRules | null;
export type ArrayValuesOrderOverrideArrayValuesOrderingForMatchedRoots =
  OverrideArrayValuesOrderingForMatchedRoots | null;
export type OverrideArrayValuesOrderingForMatchedRoots = ArrayValuesOrder | SchemaDefinedArrayValuesOrdering;
export type ArrayValuesOrder = 'ascending' | 'descending' | 'version-sort';
export type TableKeysOrderOverrideTableKeyOrderingForMatchedRoots = OverrideTableKeyOrderingForMatchedRoots | null;
export type OverrideTableKeyOrderingForMatchedRoots = TableKeysOrder | SchemaDefinedTableKeyOrdering;
export type TableKeysOrder = 'ascending' | 'descending' | 'schema' | 'version-sort';
export type SchemaSpecificOverrideItemLintOptionsToOverride = SchemaSpecificOverrideLintOptions | null;
export type RulesSchemaSpecificOverrideLintRules = SchemaSpecificOverrideLintRules | null;
export type OverrideDeprecatedDiagnosticsForMatchedRoots = SeverityLevelDefaultWarn | null;
/**
 * The file match pattern to include the target to apply the sub schema.
 * Supports glob pattern.
 */
export type TheFileMatchPatternOfTheSubSchema = [GlobPattern, ...GlobPattern[]];
/**
 * The file match pattern to exclude the target from applying the sub schema.
 * Supports glob pattern.
 */
export type TheFileMatchPatternToExcludeTheSubSchema = GlobPattern[] | null;
export type TheSchemaForTheSubValueFormatSchemaSpecificFormatOptions = SchemaSpecificFormatOptions | null;
export type TheSchemaForTheSubValueLintSchemaSpecificLintOptions = SchemaSpecificLintOptions | null;
export type OverrideConfigItems = OverrideConfigItem[] | null;
export type OverrideConfigItemFilesOptionsToOverride = FilesOptionsToOverride;
/**
 * The file match pattern to include in formatting and linting.
 * Supports glob pattern.
 */
export type FilesOptionsToOverrideIncludeFilePatternsToInclude = [GlobPattern, ...GlobPattern[]];
export type OverrideConfigItemFormatOptionsToOverride = OverrideFormatOptions | null;
export type FormatEnabled = BoolDefaultTrue | null;
export type OverrideFormatOptionsRulesFormatRules = FormatRules | null;
export type OverrideConfigItemLintOptionsToOverride = OverrideLintOptions | null;
export type LintEnabled = BoolDefaultTrue | null;
export type OverrideLintOptionsRulesLintRules = LintRules | null;
/**
 * Configure built-in support for `Cargo.toml`.
 */
export type CargoExtension = CargoExtensionFeatures | null;
export type CargoExtensionFeatures =
  | (EnabledOnly & {
      lsp?: never;
    })
  | (CargoExtensionFeatureTree & {
      enabled?: never;
    });
/**
 * Whether this feature is enabled.
 */
export type EnabledOnlyEnabledEnableFeature = BoolDefaultTrue;
export type CargoLSPFeatureOptions = CargoLspFeatures | null;
export type CargoLspFeatures =
  | (EnabledOnly & {
      'code-action'?: never;
      completion?: never;
      'document-link'?: never;
      'goto-declaration'?: never;
      'goto-definition'?: never;
      hover?: never;
      'inlay-hint'?: never;
      references?: never;
    })
  | (CargoLspFeatureTree & {
      enabled?: never;
    });
export type CargoLspFeatureTreeCodeActionFeatureOptions = CargoCodeActionFeatures | null;
export type CargoCodeActionFeatures =
  | (EnabledOnly & {
      'add-to-workspace-and-inherit-dependency'?: never;
      'convert-dependency-to-table-format'?: never;
      'inherit-dependency-from-workspace'?: never;
      'inherit-from-workspace'?: never;
      'update-dependency-to-latest-version'?: never;
    })
  | (CargoCodeActionFeatureTree & {
      enabled?: never;
    });
/**
 * Whether code actions can replace a value with `workspace = true`.
 */
export type InheritFromWorkspaceCodeActionFeature = ToggleFeatureDefaultTrue | null;
/**
 * Whether this nested feature is enabled.
 */
export type ToggleFeatureDefaultTrueEnabledEnableFeature = BoolDefaultTrue | null;
/**
 * Whether code actions can inherit dependency settings from the workspace.
 */
export type InheritDependencyFromWorkspaceCodeActionFeature = ToggleFeatureDefaultTrue | null;
/**
 * Whether code actions can rewrite inline dependencies to table format.
 */
export type ConvertDependencyToTableFormatCodeActionFeature = ToggleFeatureDefaultTrue | null;
/**
 * Whether code actions can add a dependency to the workspace and inherit it.
 */
export type AddToWorkspaceAndInheritDependencyCodeActionFeature = ToggleFeatureDefaultTrue | null;
/**
 * Whether code actions can rewrite dependency versions to the latest published version.
 */
export type UpdateDependencyToLatestVersionCodeActionFeature = ToggleFeatureDefaultTrue | null;
export type CargoLspFeatureTreeCompletionFeatureOptions = CargoCompletionFeatures | null;
export type CargoCompletionFeatures =
  | (EnabledOnly & {
      'dependency-feature'?: never;
      'dependency-version'?: never;
      path?: never;
    })
  | (CargoCompletionFeatureTree & {
      enabled?: never;
    });
/**
 * Whether completion suggests dependency versions.
 */
export type DependencyVersionCompletionFeature = ToggleFeatureDefaultTrue | null;
/**
 * Whether completion suggests dependency features.
 */
export type DependencyFeatureCompletionFeature = ToggleFeatureDefaultTrue | null;
/**
 * Whether completion suggests filesystem paths.
 */
export type PathCompletionFeature = ToggleFeatureDefaultTrue | null;
export type CargoLspFeatureTreeDocumentLinkFeatureOptions = CargoDocumentLinkFeatures | null;
export type CargoDocumentLinkFeatures =
  | (EnabledOnly & {
      'cargo-toml'?: never;
      'crates-io'?: never;
      git?: never;
      path?: never;
      workspace?: never;
    })
  | (CargoDocumentLinkFeatureTree & {
      enabled?: never;
    });
/**
 * Deprecated. This setting is accepted for backward compatibility and will be removed in a future release.
 * @deprecated
 */
export type DeprecatedCargoTomlDocumentLinkFeature = ToggleFeatureDefaultFalse | null;
/**
 * Whether this nested feature is enabled.
 */
export type ToggleFeatureDefaultFalseEnabledEnableFeature = BoolDefaultFalse | null;
export type BoolDefaultFalse = boolean;
/**
 * Whether document links are created for crates.io package references.
 */
export type CratesIoDocumentLinkFeature = ToggleFeatureDefaultTrue | null;
/**
 * Deprecated. This setting is accepted for backward compatibility and will be removed in a future release.
 * @deprecated
 */
export type DeprecatedGitDocumentLinkFeature = ToggleFeatureDefaultFalse | null;
/**
 * Deprecated. This setting is accepted for backward compatibility and will be removed in a future release.
 * @deprecated
 */
export type DeprecatedPathDocumentLinkFeature = ToggleFeatureDefaultFalse | null;
/**
 * Deprecated. This setting is accepted for backward compatibility and will be removed in a future release.
 * @deprecated
 */
export type DeprecatedWorkspaceDocumentLinkFeature = ToggleFeatureDefaultFalse | null;
export type CargoLspFeatureTreeGotoDeclarationFeatureOptions = CargoGotoDeclarationFeatures | null;
export type CargoGotoDeclarationFeatures =
  | (EnabledOnly & {
      dependency?: never;
      member?: never;
      path?: never;
    })
  | (CargoGotoDeclarationFeatureTree & {
      enabled?: never;
    });
/**
 * Whether declaration navigation resolves dependency declarations.
 */
export type DependencyDeclarationNavigationFeature = ToggleFeatureDefaultTrue | null;
/**
 * Deprecated. This setting is accepted for backward compatibility but ignored.
 * @deprecated
 */
export type DeprecatedMemberDeclarationNavigationFeature = ToggleFeatureDefaultTrue | null;
/**
 * Deprecated. This setting is accepted for backward compatibility but ignored.
 * @deprecated
 */
export type DeprecatedPathDeclarationNavigationFeature = ToggleFeatureDefaultTrue | null;
export type CargoLspFeatureTreeGotoDefinitionFeatureOptions = CargoGotoDefinitionFeatures | null;
export type CargoGotoDefinitionFeatures =
  | (EnabledOnly & {
      dependency?: never;
      member?: never;
      path?: never;
    })
  | (CargoGotoDefinitionFeatureTree & {
      enabled?: never;
    });
/**
 * Whether definition navigation resolves dependency targets.
 */
export type DependencyDefinitionNavigationFeature = ToggleFeatureDefaultTrue | null;
/**
 * Whether definition navigation resolves workspace member targets.
 */
export type MemberDefinitionNavigationFeature = ToggleFeatureDefaultTrue | null;
/**
 * Whether definition navigation resolves filesystem paths.
 */
export type PathDefinitionNavigationFeature = ToggleFeatureDefaultTrue | null;
export type CargoLspFeatureTreeHoverFeatureOptions = CargoHoverFeatures | null;
export type CargoHoverFeatures =
  | (EnabledOnly & {
      'default-features'?: never;
      'dependency-detail'?: never;
      'feature-dependencies'?: never;
    })
  | (CargoHoverFeatureTree & {
      enabled?: never;
    });
/**
 * Whether hover shows detailed dependency metadata.
 */
export type DependencyDetailHoverFeature = ToggleFeatureDefaultTrue | null;
/**
 * Whether hover shows default Cargo dependency features.
 */
export type DefaultFeaturesHoverFeature = ToggleFeatureDefaultTrue | null;
/**
 * Whether hover shows dependencies of the selected Cargo feature.
 */
export type FeatureDependenciesHoverFeature = ToggleFeatureDefaultTrue | null;
export type CargoLspFeatureTreeInlayHintFeatureOptions = CargoInlayHintFeatures | null;
export type CargoInlayHintFeatures =
  | (EnabledOnly & {
      'default-features'?: never;
      'dependency-version'?: never;
      'workspace-value'?: never;
    })
  | (CargoInlayHintFeatureTree & {
      enabled?: never;
    });
export type DependencyVersionInlayHintFeature = ToggleFeatureDefaultTrue | null;
/**
 * Whether inlay hints show `default-features` values.
 */
export type DefaultFeaturesInlayHintFeature = ToggleFeatureDefaultTrue | null;
/**
 * Whether inlay hints show values inherited from the Cargo workspace.
 */
export type WorkspaceValueInlayHintFeature = ToggleFeatureDefaultTrue | null;
export type CargoLspFeatureTreeReferencesFeatureOptions = CargoReferencesFeatures | null;
export type CargoReferencesFeatures =
  | (EnabledOnly & {
      dependency?: never;
    })
  | (CargoReferencesFeatureTree & {
      enabled?: never;
    });
/**
 * Whether references list dependency-related usages.
 */
export type DependencyReferencesFeature = ToggleFeatureDefaultTrue | null;
/**
 * Configure built-in support for `pyproject.toml`.
 */
export type PyprojectExtension = PyprojectExtensionFeatures | null;
export type PyprojectExtensionFeatures =
  | (EnabledOnly & {
      lsp?: never;
    })
  | (PyprojectExtensionFeatureTree & {
      enabled?: never;
    });
export type PyprojectLSPFeatureOptions = PyprojectLspFeatures | null;
export type PyprojectLspFeatures =
  | (EnabledOnly & {
      'code-action'?: never;
      completion?: never;
      'document-link'?: never;
      'goto-declaration'?: never;
      'goto-definition'?: never;
      hover?: never;
      'inlay-hint'?: never;
      references?: never;
    })
  | (PyprojectLspFeatureTree & {
      enabled?: never;
    });
/**
 * Configure pyproject code action features.
 */
export type PyprojectLspFeatureTreeCodeActionFeatureOptions = PyprojectCodeActionFeatures | null;
export type PyprojectCodeActionFeatures =
  | (EnabledOnly & {
      'add-to-workspace-and-use-workspace-dependency'?: never;
      'update-dependency-to-latest-version'?: never;
      'use-workspace-dependency'?: never;
    })
  | (PyprojectCodeActionFeatureTree & {
      enabled?: never;
    });
/**
 * Whether code actions can reuse a dependency declared in the workspace.
 */
export type UseWorkspaceDependencyCodeActionFeature = ToggleFeatureDefaultTrue | null;
/**
 * Whether code actions can add a dependency to the workspace and reuse it.
 */
export type AddToWorkspaceAndUseWorkspaceDependencyCodeActionFeature = ToggleFeatureDefaultTrue | null;
/**
 * Configure pyproject completion features.
 */
export type PyprojectLspFeatureTreeCompletionFeatureOptions = PyprojectCompletionFeatures | null;
export type PyprojectCompletionFeatures =
  | (EnabledOnly & {
      path?: never;
    })
  | (PyprojectCompletionFeatureTree & {
      enabled?: never;
    });
/**
 * Configure pyproject document link features.
 */
export type PyprojectLspFeatureTreeDocumentLinkFeatureOptions = PyprojectDocumentLinkFeatures | null;
export type PyprojectDocumentLinkFeatures =
  | (EnabledOnly & {
      'pypi-org'?: never;
      'pyproject-toml'?: never;
    })
  | (PyprojectDocumentLinkFeatureTree & {
      enabled?: never;
    });
/**
 * Deprecated. This setting is accepted for backward compatibility and will be removed in a future release.
 * @deprecated
 */
export type DeprecatedPyprojectTomlDocumentLinkFeature = ToggleFeatureDefaultFalse | null;
/**
 * Whether document links are created for `pypi.org` package references.
 */
export type PyPIDocumentLinkFeature = ToggleFeatureDefaultTrue | null;
/**
 * Configure pyproject go-to-declaration features.
 */
export type PyprojectLspFeatureTreeGotoDeclarationFeatureOptions = PyprojectGotoDeclarationFeatures | null;
export type PyprojectGotoDeclarationFeatures =
  | (EnabledOnly & {
      dependency?: never;
      member?: never;
      path?: never;
    })
  | (PyprojectGotoDeclarationFeatureTree & {
      enabled?: never;
    });
/**
 * Whether declaration navigation resolves workspace member declarations.
 */
export type MemberDeclarationNavigationFeature = ToggleFeatureDefaultTrue | null;
/**
 * Configure pyproject go-to-definition features.
 */
export type PyprojectLspFeatureTreeGotoDefinitionFeatureOptions = PyprojectGotoDefinitionFeatures | null;
export type PyprojectGotoDefinitionFeatures =
  | (EnabledOnly & {
      dependency?: never;
      member?: never;
      path?: never;
    })
  | (PyprojectGotoDefinitionFeatureTree & {
      enabled?: never;
    });
/**
 * Configure pyproject hover features.
 */
export type PyprojectLspFeatureTreeHoverFeatureOptions = PyprojectHoverFeatures | null;
export type PyprojectHoverFeatures =
  | (EnabledOnly & {
      'dependency-detail'?: never;
    })
  | (PyprojectHoverFeatureTree & {
      enabled?: never;
    });
/**
 * Configure pyproject inlay hint features.
 */
export type PyprojectLspFeatureTreeInlayHintFeatureOptions = PyprojectInlayHintFeatures | null;
export type PyprojectInlayHintFeatures =
  | (EnabledOnly & {
      'dependency-version'?: never;
    })
  | (PyprojectInlayHintFeatureTree & {
      enabled?: never;
    });
/**
 * Configure pyproject references features.
 */
export type PyprojectLspFeatureTreeReferencesFeatureOptions = PyprojectReferencesFeatures | null;
export type PyprojectReferencesFeatures =
  | (EnabledOnly & {
      dependency?: never;
    })
  | (PyprojectReferencesFeatureTree & {
      enabled?: never;
    });
/**
 * Configure built-in support for `tombi.toml`.
 */
export type TombiExtension = TombiExtensionFeatures | null;
export type TombiExtensionFeatures =
  | (EnabledOnly & {
      lsp?: never;
    })
  | (TombiExtensionFeatureTree & {
      enabled?: never;
    });
export type TombiLSPFeatureOptions = TombiLspFeatures | null;
export type TombiLspFeatures =
  | (EnabledOnly & {
      completion?: never;
      'document-link'?: never;
      'goto-definition'?: never;
      hover?: never;
    })
  | (TombiLspFeatureTree & {
      enabled?: never;
    });
/**
 * Configure Tombi completion features.
 */
export type TombiLspFeatureTreeCompletionFeatureOptions = TombiCompletionFeatures | null;
export type TombiCompletionFeatures =
  | (EnabledOnly & {
      path?: never;
    })
  | (TombiCompletionFeatureTree & {
      enabled?: never;
    });
/**
 * Configure Tombi document link features.
 */
export type TombiLspFeatureTreeDocumentLinkFeatureOptions = TombiDocumentLinkFeatures | null;
export type TombiDocumentLinkFeatures =
  | (EnabledOnly & {
      path?: never;
    })
  | (TombiDocumentLinkFeatureTree & {
      enabled?: never;
    });
/**
 * Configure Tombi go-to-definition features.
 */
export type TombiLspFeatureTreeGotoDefinitionFeatureOptions = TombiGotoDefinitionFeatures | null;
export type TombiGotoDefinitionFeatures =
  | (EnabledOnly & {
      path?: never;
    })
  | (TombiGotoDefinitionFeatureTree & {
      enabled?: never;
    });
/**
 * Whether go-to-definition resolves filesystem paths.
 */
export type PathGotoDefinitionFeature = ToggleFeatureDefaultTrue | null;
/**
 * Configure Tombi hover features.
 */
export type TombiLspFeatureTreeHoverFeatureOptions = TombiHoverFeatures | null;
export type TombiHoverFeatures = EnabledOnly | TombiHoverFeatureTree;

/**
 * **Tombi** (鳶 `/toɴbi/`) is a toolkit for TOML; providing a formatter/linter and language server.
 * See the [GitHub repository](https://github.com/tombi-toml/tombi) for more information.
 */
export interface Tombi {
  /**
   * @default "v1.0.0"
   */
  'toml-version'?: TomlVersionTOMLVersion;
  files?: FilesOptions | null;
  format?: FormatterOptions | null;
  lint?: LinterOptions | null;
  lsp?: LanguageServerOptions | null;
  schema?: SchemaOverviewOptions | null;
  schemas?: SchemaItems;
  overrides?: OverrideConfigItems;
  extensions?: ExtensionOptions | null;
}
export interface FilesOptions {
  /**
   * @default ["**\/*.toml"]
   */
  include?: FilesOptionsIncludeFilePatternsToInclude;
  exclude?: FilePatternsToExclude;
  /**
   * @default true
   */
  'respect-ignore-files'?: RespectRepositoryIgnoreFiles;
}
export interface FormatterOptions {
  rules?: FormatterOptionsRulesFormatRules;
}
export interface FormatRules {
  /**
   * @default 0
   */
  'array-bracket-space-width'?: TheNumberOfSpacesInsideTheBracketsOfASingleLineArray;
  /**
   * @default 1
   */
  'array-comma-space-width'?: TheNumberOfSpacesAfterTheCommaInASingleLineArray;
  /**
   * @default "normalize"
   */
  'comment-style'?: TheStyleUsedToFormatComments;
  /**
   * @default "T"
   */
  'date-time-delimiter'?: TheDelimiterBetweenDateAndTime;
  /**
   * @default 1
   */
  'group-blank-lines-limit'?: TheBlankLinesLimitBetweenGroups;
  /**
   * @default "space"
   */
  'indent-style'?: TheStyleOfIndentation;
  /**
   * Whether to indent the sub-tables
   *
   * If `true`, the sub-table will be indented.
   *
   * ```toml
   * [table]
   *     [table.sub-table]
   *     key = "value"
   * # ^^  <- this
   * ```
   *
   * @default false
   */
  'indent-sub-tables'?: boolean | null;
  /**
   * Whether to indent the table key-value pairs
   *
   * If `true`, the table key-value pairs will be indented.
   *
   * ```toml
   * [table]
   *     key = "value"
   * # ^^  <- this
   * ```
   *
   * @default false
   */
  'indent-table-key-value-pairs'?: boolean | null;
  /**
   * @default 2
   */
  'indent-width'?: TheNumberOfSpacesPerIndentationLevel;
  /**
   * @default 1
   */
  'inline-table-brace-space-width'?: TheNumberOfSpacesInsideTheBracketsOfASingleLineInlineTable;
  /**
   * @default 1
   */
  'inline-table-comma-space-width'?: TheNumberOfSpacesAfterTheCommaInASingleLineInlineTable;
  /**
   * Whether to align the equals sign in the key-value pairs.
   *
   * If `true`, the equals sign in the key-value pairs will be aligned.
   *
   * ⚠️ **WARNING** ⚠️\
   * This feature does **not** apply to key-value pairs inside single line inline tables.
   *
   * ```toml
   * # BEFORE
   * key = "value1"
   * key2 = "value2"
   * key3.key4 = "value3"
   *
   * # AFTER
   * key       = "value1"
   * key2      = "value2"
   * key3.key4 = "value3"
   * ```
   *
   * @default false
   */
  'key-value-equals-sign-alignment'?: boolean | null;
  /**
   * @default null
   */
  'key-quote-style'?: ThePreferredQuoteCharacterForKeys;
  /**
   * @default "double"
   */
  'string-quote-style'?: ThePreferredQuoteCharacterForStrings;
  /**
   * Whether to align the trailing comments in the key-value pairs.
   *
   * If `true`, the trailing comments in value/key-value pairs will be aligned.
   *
   * **📝 NOTE 📝**\
   * The trailing comments of table header are not targeted by alignment.
   *
   * ```toml
   * # BEFORE
   * key = "value1"  # comment 1
   * key2 = "value2"  # comment 2
   * key3.key4 = "value3"  # comment 3
   *
   * # AFTER
   * key = "value1"        # comment 1
   * key2 = "value2"       # comment 2
   * key3.key4 = "value3"  # comment 3
   * ```
   *
   * @default false
   */
  'trailing-comment-alignment'?: boolean | null;
  /**
   * @default 1
   */
  'key-value-equals-sign-space-width'?: TheNumberOfSpacesAroundTheEqualsSignInAKeyValuePair;
  /**
   * @default "auto"
   */
  'line-ending'?: TheTypeOfLineEnding;
  'line-width'?: TheMaximumLineWidth;
  /**
   * @default 1
   */
  'table-blank-lines'?: TheNumberOfBlankLinesBetweenTables;
  /**
   * @default 2
   */
  'trailing-comment-space-width'?: TheNumberOfSpacesBeforeTheTrailingComment;
}
export interface LinterOptions {
  rules?: LinterOptionsRulesLintRules;
}
export interface LintRules {
  /**
   * @default "warn"
   */
  'key-empty'?: KeyEmpty;
  /**
   * @default "warn"
   */
  'dotted-keys-out-of-order'?: DottedKeysOutOfOrder;
  /**
   * @default "warn"
   */
  'tables-out-of-order'?: TablesOutOfOrder;
}
export interface LanguageServerOptions {
  'code-action'?: LanguageServerOptionsCodeActionFeatureOptions;
  completion?: LanguageServerOptionsCompletionFeatureOptions;
  diagnostic?: DiagnosticFeatureOptions;
  'document-link'?: LanguageServerOptionsDocumentLinkFeatureOptions;
  formatting?: FormattingFeatureOptions;
  'goto-declaration'?: LanguageServerOptionsGotoDeclarationFeatureOptions;
  'goto-definition'?: LanguageServerOptionsGotoDefinitionFeatureOptions;
  references?: LanguageServerOptionsReferencesFeatureOptions;
  'goto-type-definition'?: GotoTypeDefinitionFeatureOptions;
  hover?: LanguageServerOptionsHoverFeatureOptions;
  'workspace-diagnostic'?: WorkspaceDiagnosticsFeatureOptions;
}
export interface LspCodeAction {
  /**
   * @default true
   */
  enabled?: EnableCodeActionFeature;
}
export interface LspCompletion {
  /**
   * @default true
   */
  enabled?: EnableCompletionFeature;
}
export interface LspDiagnostic {
  /**
   * @default true
   */
  enabled?: EnableDiagnosticFeature;
}
export interface LspDocumentLink {
  /**
   * @default true
   */
  enabled?: EnableDocumentLinkFeature;
}
export interface LspFormatting {
  /**
   * @default true
   */
  enabled?: EnableFormattingFeature;
}
export interface LspGotoDefinition {
  /**
   * @default true
   */
  enabled?: EnableGotoDefinitionFeature;
}
export interface LspReferences {
  /**
   * @default true
   */
  enabled?: EnableReferencesFeature;
}
export interface LspHover {
  /**
   * @default true
   */
  enabled?: EnableHoverFeature;
}
export interface LspWorkspaceDiagnostic {
  /**
   * @default true
   */
  enabled?: EnableWorkspaceDiagnosticFeature;
}
export interface SchemaOverviewOptions {
  /**
   * @default true
   */
  enabled?: EnableTheSchemaValidation;
  /**
   * If `additionalProperties` is not specified in the JSON Schema,
   * the strict mode treats it as `additionalProperties: false`,
   * which is different from the JSON Schema specification.
   *
   * @default true
   */
  strict?: EnableStrictSchemaValidation;
  format?: SchemaFormatOptions;
  lint?: SchemaLintOptions;
  catalog?: SchemaCatalogOptions;
}
export interface GlobalSchemaFormatOptions {
  rules?: GlobalSchemaFormatRules;
}
export interface SchemaSpecificFormatRules {
  'array-values-order'?: ArrayValuesOrderWhetherSchemaDefinedArrayValuesOrderingIsEnabled;
  'table-keys-order'?: TableKeysOrderWhetherSchemaDefinedTableKeyOrderingIsEnabled;
}
export interface SchemaDefinedArrayValuesOrdering {
  /**
   * @default true
   */
  enabled?: EnabledWhetherSchemaDefinedArrayValuesOrderingIsEnabled;
}
export interface SchemaDefinedTableKeyOrdering {
  /**
   * @default true
   */
  enabled?: EnabledWhetherSchemaDefinedTableKeyOrderingIsEnabled;
}
export interface SchemaOverviewLintOptions {
  rules?: SchemaOverviewLintRules | null;
}
export interface SchemaOverviewLintRules {
  deprecated?: SchemaDeprecatedSeverity | null;
}
export interface SchemaCatalog {
  paths?: TheSchemaCatalogPathUrlArray;
}
export interface TheSchemaForTheRootTable {
  'toml-version'?: TheTOMLVersionThatTheSchemaIsAvailable;
  /**
   * The schema path
   */
  path: string;
  include: TheFileMatchPatternOfTheSchema;
  exclude?: TheFileMatchPatternToExcludeTheSchema;
  /**
   * If `additionalProperties` is not specified in the JSON Schema,
   * the strict mode treats it as `additionalProperties: false`,
   * which is different from the JSON Schema specification.
   * If omitted, the global `schema.strict` setting is used.
   *
   * @default true
   */
  strict?: EnableStrictSchemaValidation;
  format?: TheSchemaForTheRootTableFormatSchemaSpecificFormatOptions;
  lint?: TheSchemaForTheRootTableLintSchemaSpecificLintOptions;
  overrides?: SchemaSpecificOverrides;
}
export interface SchemaSpecificFormatOptions {
  rules?: RulesSchemaSpecificFormatRules;
}
export interface SchemaSpecificLintOptions {
  rules?: RulesSchemaSpecificLintRules;
}
export interface SchemaSpecificLintRules {
  /**
   * @default "warn"
   */
  deprecated?: Deprecated;
}
export interface SchemaSpecificOverrideItem {
  targets: AccessorPatternsToOverride;
  format?: SchemaSpecificOverrideItemFormatOptionsToOverride;
  lint?: SchemaSpecificOverrideItemLintOptionsToOverride;
}
export interface SchemaSpecificOverrideFormatOptions {
  rules?: RulesSchemaSpecificOverrideFormatRules;
}
export interface SchemaSpecificOverrideFormatRules {
  'array-values-order'?: ArrayValuesOrderOverrideArrayValuesOrderingForMatchedRoots;
  'table-keys-order'?: TableKeysOrderOverrideTableKeyOrderingForMatchedRoots;
}
export interface SchemaSpecificOverrideLintOptions {
  rules?: RulesSchemaSpecificOverrideLintRules;
}
export interface SchemaSpecificOverrideLintRules {
  /**
   * @default "warn"
   */
  deprecated?: OverrideDeprecatedDiagnosticsForMatchedRoots;
}
export interface TheSchemaForTheSubValue {
  /**
   * The accessors to apply the sub schema
   */
  root: string;
  /**
   * The sub schema path
   */
  path: string;
  include: TheFileMatchPatternOfTheSubSchema;
  exclude?: TheFileMatchPatternToExcludeTheSubSchema;
  /**
   * If `additionalProperties` is not specified in the JSON Schema,
   * the strict mode treats it as `additionalProperties: false`,
   * which is different from the JSON Schema specification.
   * This setting takes precedence over the matching root schema setting.
   * If omitted, the matching root schema or global `schema.strict` setting is used.
   *
   * @default true
   */
  strict?: EnableStrictSchemaValidation;
  format?: TheSchemaForTheSubValueFormatSchemaSpecificFormatOptions;
  lint?: TheSchemaForTheSubValueLintSchemaSpecificLintOptions;
  overrides?: SchemaSpecificOverrides;
}
export interface OverrideConfigItem {
  files: OverrideConfigItemFilesOptionsToOverride;
  format?: OverrideConfigItemFormatOptionsToOverride;
  lint?: OverrideConfigItemLintOptionsToOverride;
}
export interface FilesOptionsToOverride {
  include: FilesOptionsToOverrideIncludeFilePatternsToInclude;
  exclude?: FilePatternsToExclude;
}
export interface OverrideFormatOptions {
  /**
   * @default true
   */
  enabled?: FormatEnabled;
  rules?: OverrideFormatOptionsRulesFormatRules;
}
export interface OverrideLintOptions {
  /**
   * @default true
   */
  enabled?: LintEnabled;
  rules?: OverrideLintOptionsRulesLintRules;
}
/**
 * 🚧 Currently, third-party extensions are not supported,
 * and only built-in extensions are provided. 🚧
 */
export interface ExtensionOptions {
  'tombi-toml/cargo'?: CargoExtension;
  'tombi-toml/pyproject'?: PyprojectExtension;
  'tombi-toml/tombi'?: TombiExtension;
}
export interface EnabledOnly {
  /**
   * @default true
   */
  enabled: EnabledOnlyEnabledEnableFeature;
}
export interface CargoExtensionFeatureTree {
  lsp?: CargoLSPFeatureOptions;
}
export interface CargoLspFeatureTree {
  'code-action'?: CargoLspFeatureTreeCodeActionFeatureOptions;
  completion?: CargoLspFeatureTreeCompletionFeatureOptions;
  'document-link'?: CargoLspFeatureTreeDocumentLinkFeatureOptions;
  'goto-declaration'?: CargoLspFeatureTreeGotoDeclarationFeatureOptions;
  'goto-definition'?: CargoLspFeatureTreeGotoDefinitionFeatureOptions;
  hover?: CargoLspFeatureTreeHoverFeatureOptions;
  'inlay-hint'?: CargoLspFeatureTreeInlayHintFeatureOptions;
  references?: CargoLspFeatureTreeReferencesFeatureOptions;
}
export interface CargoCodeActionFeatureTree {
  'inherit-from-workspace'?: InheritFromWorkspaceCodeActionFeature;
  'inherit-dependency-from-workspace'?: InheritDependencyFromWorkspaceCodeActionFeature;
  'convert-dependency-to-table-format'?: ConvertDependencyToTableFormatCodeActionFeature;
  'add-to-workspace-and-inherit-dependency'?: AddToWorkspaceAndInheritDependencyCodeActionFeature;
  'update-dependency-to-latest-version'?: UpdateDependencyToLatestVersionCodeActionFeature;
}
export interface ToggleFeatureDefaultTrue {
  /**
   * @default true
   */
  enabled?: ToggleFeatureDefaultTrueEnabledEnableFeature;
}
export interface CargoCompletionFeatureTree {
  'dependency-version'?: DependencyVersionCompletionFeature;
  'dependency-feature'?: DependencyFeatureCompletionFeature;
  path?: PathCompletionFeature;
}
export interface CargoDocumentLinkFeatureTree {
  'cargo-toml'?: DeprecatedCargoTomlDocumentLinkFeature;
  'crates-io'?: CratesIoDocumentLinkFeature;
  git?: DeprecatedGitDocumentLinkFeature;
  path?: DeprecatedPathDocumentLinkFeature;
  workspace?: DeprecatedWorkspaceDocumentLinkFeature;
}
export interface ToggleFeatureDefaultFalse {
  /**
   * @default false
   */
  enabled?: ToggleFeatureDefaultFalseEnabledEnableFeature;
}
export interface CargoGotoDeclarationFeatureTree {
  dependency?: DependencyDeclarationNavigationFeature;
  member?: DeprecatedMemberDeclarationNavigationFeature;
  path?: DeprecatedPathDeclarationNavigationFeature;
}
export interface CargoGotoDefinitionFeatureTree {
  dependency?: DependencyDefinitionNavigationFeature;
  member?: MemberDefinitionNavigationFeature;
  path?: PathDefinitionNavigationFeature;
}
export interface CargoHoverFeatureTree {
  'dependency-detail'?: DependencyDetailHoverFeature;
  'default-features'?: DefaultFeaturesHoverFeature;
  'feature-dependencies'?: FeatureDependenciesHoverFeature;
}
export interface CargoInlayHintFeatureTree {
  /**
   * Whether inlay hints show dependency versions.
   */
  'dependency-version'?: DependencyVersionInlayHintFeature;
  'default-features'?: DefaultFeaturesInlayHintFeature;
  'workspace-value'?: WorkspaceValueInlayHintFeature;
}
export interface CargoReferencesFeatureTree {
  dependency?: DependencyReferencesFeature;
}
export interface PyprojectExtensionFeatureTree {
  lsp?: PyprojectLSPFeatureOptions;
}
export interface PyprojectLspFeatureTree {
  'code-action'?: PyprojectLspFeatureTreeCodeActionFeatureOptions;
  completion?: PyprojectLspFeatureTreeCompletionFeatureOptions;
  'document-link'?: PyprojectLspFeatureTreeDocumentLinkFeatureOptions;
  'goto-declaration'?: PyprojectLspFeatureTreeGotoDeclarationFeatureOptions;
  'goto-definition'?: PyprojectLspFeatureTreeGotoDefinitionFeatureOptions;
  hover?: PyprojectLspFeatureTreeHoverFeatureOptions;
  'inlay-hint'?: PyprojectLspFeatureTreeInlayHintFeatureOptions;
  references?: PyprojectLspFeatureTreeReferencesFeatureOptions;
}
export interface PyprojectCodeActionFeatureTree {
  'use-workspace-dependency'?: UseWorkspaceDependencyCodeActionFeature;
  'add-to-workspace-and-use-workspace-dependency'?: AddToWorkspaceAndUseWorkspaceDependencyCodeActionFeature;
  'update-dependency-to-latest-version'?: UpdateDependencyToLatestVersionCodeActionFeature;
}
export interface PyprojectCompletionFeatureTree {
  path?: PathCompletionFeature;
}
export interface PyprojectDocumentLinkFeatureTree {
  'pyproject-toml'?: DeprecatedPyprojectTomlDocumentLinkFeature;
  'pypi-org'?: PyPIDocumentLinkFeature;
}
export interface PyprojectGotoDeclarationFeatureTree {
  dependency?: DependencyDeclarationNavigationFeature;
  member?: MemberDeclarationNavigationFeature;
  path?: DeprecatedPathDeclarationNavigationFeature;
}
export interface PyprojectGotoDefinitionFeatureTree {
  dependency?: DependencyDefinitionNavigationFeature;
  member?: MemberDefinitionNavigationFeature;
  path?: PathDefinitionNavigationFeature;
}
export interface PyprojectHoverFeatureTree {
  'dependency-detail'?: DependencyDetailHoverFeature;
}
export interface PyprojectInlayHintFeatureTree {
  /**
   * Whether inlay hints show resolved dependency versions.
   */
  'dependency-version'?: DependencyVersionInlayHintFeature;
}
export interface PyprojectReferencesFeatureTree {
  dependency?: DependencyReferencesFeature;
}
export interface TombiExtensionFeatureTree {
  lsp?: TombiLSPFeatureOptions;
}
export interface TombiLspFeatureTree {
  completion?: TombiLspFeatureTreeCompletionFeatureOptions;
  'document-link'?: TombiLspFeatureTreeDocumentLinkFeatureOptions;
  'goto-definition'?: TombiLspFeatureTreeGotoDefinitionFeatureOptions;
  hover?: TombiLspFeatureTreeHoverFeatureOptions;
}
export interface TombiCompletionFeatureTree {
  path?: PathCompletionFeature;
}
export interface TombiDocumentLinkFeatureTree {
  path?: DeprecatedPathDocumentLinkFeature;
}
export interface TombiGotoDefinitionFeatureTree {
  path?: PathGotoDefinitionFeature;
}
export interface TombiHoverFeatureTree {
  [k: string]: never | undefined;
}
