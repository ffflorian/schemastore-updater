/* eslint-disable */

export interface Omnisharp {
  /**
   * Used to control C# formatting
   */
  FormattingOptions?: {
    /**
     * @default false
     */
    EnableEditorConfigSupport?: boolean;
    /**
     * @default "\n"
     */
    NewLine?: string;
    /**
     * @default false
     */
    UseTabs?: boolean;
    /**
     * @default 4
     */
    TabSize?: number;
    /**
     * @default 4
     */
    IndentationSize?: number;
    /**
     * @default false
     */
    SpacingAfterMethodDeclarationName?: boolean;
    /**
     * @default false
     */
    SpaceWithinMethodDeclarationParenthesis?: boolean;
    /**
     * @default false
     */
    SpaceBetweenEmptyMethodDeclarationParentheses?: boolean;
    /**
     * @default false
     */
    SpaceAfterMethodCallName?: boolean;
    /**
     * @default false
     */
    SpaceWithinMethodCallParentheses?: boolean;
    /**
     * @default false
     */
    SpaceBetweenEmptyMethodCallParentheses?: boolean;
    /**
     * @default true
     */
    SpaceAfterControlFlowStatementKeyword?: boolean;
    /**
     * @default false
     */
    SpaceWithinExpressionParentheses?: boolean;
    /**
     * @default false
     */
    SpaceWithinCastParentheses?: boolean;
    /**
     * @default false
     */
    SpaceWithinOtherParentheses?: boolean;
    /**
     * @default false
     */
    SpaceAfterCast?: boolean;
    /**
     * @default false
     */
    SpacesIgnoreAroundVariableDeclaration?: boolean;
    /**
     * @default false
     */
    SpaceBeforeOpenSquareBracket?: boolean;
    /**
     * @default false
     */
    SpaceBetweenEmptySquareBrackets?: boolean;
    /**
     * @default false
     */
    SpaceWithinSquareBrackets?: boolean;
    /**
     * @default true
     */
    SpaceAfterColonInBaseTypeDeclaration?: boolean;
    /**
     * @default true
     */
    SpaceAfterComma?: boolean;
    /**
     * @default false
     */
    SpaceAfterDot?: boolean;
    /**
     * @default true
     */
    SpaceAfterSemicolonsInForStatement?: boolean;
    /**
     * @default true
     */
    SpaceBeforeColonInBaseTypeDeclaration?: boolean;
    /**
     * @default false
     */
    SpaceBeforeComma?: boolean;
    /**
     * @default false
     */
    SpaceBeforeDot?: boolean;
    /**
     * @default false
     */
    SpaceBeforeSemicolonsInForStatement?: boolean;
    /**
     * @default "single"
     */
    SpacingAroundBinaryOperator?: string;
    /**
     * @default false
     */
    IndentBraces?: boolean;
    /**
     * @default true
     */
    IndentBlock?: boolean;
    /**
     * @default true
     */
    IndentSwitchSection?: boolean;
    /**
     * @default true
     */
    IndentSwitchCaseSection?: boolean;
    /**
     * @default true
     */
    IndentSwitchCaseSectionWhenBlock?: boolean;
    /**
     * @default "oneLess"
     */
    LabelPositioning?: string;
    /**
     * @default true
     */
    WrappingPreserveSingleLine?: boolean;
    /**
     * @default true
     */
    WrappingKeepStatementsOnSingleLine?: boolean;
    /**
     * @default true
     */
    NewLinesForBracesInTypes?: boolean;
    /**
     * @default true
     */
    NewLinesForBracesInMethods?: boolean;
    /**
     * @default true
     */
    NewLinesForBracesInProperties?: boolean;
    /**
     * @default true
     */
    NewLinesForBracesInAccessors?: boolean;
    /**
     * @default true
     */
    NewLinesForBracesInAnonymousMethods?: boolean;
    /**
     * @default true
     */
    NewLinesForBracesInControlBlocks?: boolean;
    /**
     * @default true
     */
    NewLinesForBracesInAnonymousTypes?: boolean;
    /**
     * @default true
     */
    NewLinesForBracesInObjectCollectionArrayInitializers?: boolean;
    /**
     * @default true
     */
    NewLinesForBracesInLambdaExpressionBody?: boolean;
    /**
     * @default true
     */
    NewLineForElse?: boolean;
    /**
     * @default true
     */
    NewLineForCatch?: boolean;
    /**
     * @default true
     */
    NewLineForFinally?: boolean;
    /**
     * @default true
     */
    NewLineForMembersInObjectInit?: boolean;
    /**
     * @default true
     */
    NewLineForMembersInAnonymousTypes?: boolean;
    /**
     * @default true
     */
    NewLineForClausesInQuery?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Used to define refactorings, code actions and analyzer locations that OmniSharp should use (i.e. Roslynator)
   */
  RoslynExtensionsOptions?: {
    /**
     * @default false
     */
    EnableDecompilationSupport?: boolean;
    /**
     * If set to false, only refactorings are available
     *
     * @default false
     */
    EnableAnalyzersSupport?: boolean;
    /**
     * @default 10000
     */
    DocumentAnalysisTimeoutMs?: number;
    /**
     * @default null
     */
    LocationPaths?: string[];
    [k: string]: unknown | undefined;
  };
  /**
   * Used to define which directories and files should be included in OmniSharp's project file / solution file discovery process. Not individual .cs files.
   */
  FileOptions?: {
    /**
     * Recommended for manual editing
     *
     * @default ["**\/node_modules/**\/*","**\/bin/**\/*","**\/obj/**\/*","**\/.git/**\/*"]
     */
    SystemExcludeSearchPatterns?: string[];
    /**
     * Can be used by tools such as VS Code to automatically share its exclusion settings with OmniSharp
     *
     * @default []
     */
    ExcludeSearchPatterns?: string[];
    [k: string]: unknown | undefined;
  };
  RenameOptions?: {
    /**
     * @default false
     */
    RenameOverloads?: boolean;
    /**
     * @default false
     */
    RenameInStrings?: boolean;
    /**
     * @default false
     */
    RenameInComments?: boolean;
    [k: string]: unknown | undefined;
  };
  ImplementTypeOptions?: {
    /**
     * @default "WithOtherMembersOfTheSameKind"
     */
    InsertionBehavior?: 'WithOtherMembersOfTheSameKind' | 'AtTheEnd';
    /**
     * @default "PreferThrowingProperties"
     */
    PropertyGenerationBehavior?: 'PreferThrowingProperties' | 'PreferAutoProperties';
    [k: string]: unknown | undefined;
  };
  Plugins?: {
    /**
     * @default []
     */
    LocationPaths?: string[];
    [k: string]: unknown | undefined;
  };
  /**
   * Used to configure MSBuild solutions and projects
   */
  msbuild?: {
    /**
     * @default true
     */
    enabled?: boolean;
    /**
     * Value of ToolsVersion to use when building projects passed to this task
     *
     * @default null
     */
    ToolsVersion?: 'Current' | '2.0' | '3.5' | '4.0' | '15.0' | (string & {});
    /**
     * @default null
     */
    VisualStudioVersion?: string;
    /**
     * Build configuration used for project evaluation
     *
     * @default null
     */
    Configuration?: 'Debug' | 'Release' | (string & {});
    /**
     * Specifies which version of the Common Language Runtime (CLR) use for project evaluation
     *
     * @default "AnyCPU"
     */
    Platform?: 'AnyCPU' | 'x86' | 'x64' | 'ARM' | 'ARM64' | 'Itanium' | (string & {});
    /**
     * @default false
     */
    EnablePackageAutoRestore?: boolean;
    /**
     * MSBuild extensions path. On Standalone this defaults to the MSBuild folder. In VisualStudio mode this folder will be %VSINSTALLDIR%\MSBuild
     *
     * @default null
     */
    MSBuildExtensionsPath?: string;
    /**
     * Root directory where the target framework will be looked for. Uses default path if this is null
     *
     * @default null
     */
    TargetFrameworkRootPath?: string;
    /**
     * Path to the Sdks folder for this MSBuild instance
     *
     * @default null
     */
    MSBuildSDKsPath?: string;
    /**
     * @default null
     */
    RoslynTargetsPath?: string;
    /**
     * Local Roslyn path (e.g. <MSBuildPath>/Current/Bin/Roslyn)
     *
     * @default null
     */
    CscToolPath?: string;
    /**
     * FileName of C# compiler
     *
     * @default "csc.exe"
     */
    CscToolExe?: string;
    /**
     * If true, MSBuild project system will only be loading projects for files that were opened in the editor as well as referenced projects, recursively
     *
     * @default false
     */
    loadProjectsOnDemand?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Used to configure C# scripting (CSX files)
   */
  script?: {
    /**
     * @default true
     */
    enabled?: boolean;
    /**
     * @default "net461"
     */
    defaultTargetFramework?:
      | 'netstandard1.0'
      | 'netstandard1.1'
      | 'netstandard1.2'
      | 'netstandard1.3'
      | 'netstandard1.4'
      | 'netstandard1.5'
      | 'netstandard1.6'
      | 'netstandard2.0'
      | 'netstandard2.1'
      | 'netcoreapp1.0'
      | 'netcoreapp1.1'
      | 'netcoreapp2.0'
      | 'netcoreapp2.1'
      | 'netcoreapp2.2'
      | 'netcoreapp3.0'
      | 'netcoreapp3.1'
      | 'net11'
      | 'net20'
      | 'net35'
      | 'net40'
      | 'net403'
      | 'net45'
      | 'net451'
      | 'net452'
      | 'net46'
      | 'net461'
      | 'net462'
      | 'net47'
      | 'net471'
      | 'net472'
      | 'net48'
      | (string & {});
    /**
     * @default false
     */
    enableScriptNuGetReferences?: boolean;
    /**
     * A response file (.rsp) is used to provide the command line arguments that are used to run the roslyn script compiler process. You can use this to override the default namespace includes among other things.
     *
     * @default ""
     */
    rspFilePath?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Used to configure Cake (cake files)
   */
  cake?: {
    /**
     * @default true
     */
    enabled?: boolean;
    /**
     * @default null
     */
    bakeryPath?: string;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
