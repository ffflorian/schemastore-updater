/* eslint-disable */

/**
 * The .clang-format file is a YAML file defining formatting styles used by clang-format.
 *
 * see https://clang.llvm.org/docs/ClangFormatStyleOptions.html
 */
export interface ClangFormatConfig {
  /**
   * The style used for all options not specifically set in the configuration.
   */
  BasedOnStyle?:
    | 'Chromium'
    | 'Google'
    | 'LLVM'
    | 'Mozilla'
    | 'WebKit'
    | 'Microsoft'
    | 'GNU'
    | 'InheritParentConfig'
    | 'chromium'
    | 'google'
    | 'llvm'
    | 'mozilla'
    | 'webkit'
    | 'microsoft'
    | 'gnu'
    | 'inheritparentconfig';
  /**
   * clang-format 3.3
   *
   * The extra indent or outdent of access modifiers, e.g. public:.
   */
  AccessModifierOffset?: number;
  /**
   * clang-format 3.8
   *
   * If true, horizontally aligns arguments after an open bracket.
   *
   * This applies to round brackets (parentheses), angle brackets and square brackets.
   */
  AlignAfterOpenBracket?:
    | boolean
    /**
     * Values from before clang-format 22, still accepted: Align is the same as true, DontAlign is the same as false. AlwaysBreak and BlockIndent set the BreakAfterOpenBracket* and BreakBeforeCloseBracket* options.
     */
    | ('Align' | 'DontAlign' | 'AlwaysBreak' | 'BlockIndent');
  /**
   * clang-format 13
   *
   * If not None, when using initialization for an array of structs aligns the fields into columns.
   *
   * NOTE: As of clang-format 15 this option only applied to arrays with equal number of columns per row.
   */
  AlignArrayOfStructures?: 'None' | 'Left' | 'Right';
  AlignConsecutiveMacros?:
    /**
     * clang-format 9
     *
     * Style of aligning consecutive macros.
     */
    | ('None' | 'Consecutive' | 'AcrossEmptyLines' | 'AcrossComments' | 'AcrossEmptyLinesAndComments')
    /**
     * clang-format 15
     *
     * Alignment options.
     */
    | {
        /**
         * Whether aligning is enabled.
         */
        Enabled?: boolean;
        /**
         * Whether to align across empty lines.
         */
        AcrossEmptyLines?: boolean;
        /**
         * Whether to align across comments.
         */
        AcrossComments?: boolean;
        [k: string]: unknown | undefined;
      }
    | boolean;
  AlignConsecutiveAssignments?:
    /**
     * clang-format 3.8
     *
     * Style of aligning consecutive assignments.
     */
    | ('None' | 'Consecutive' | 'AcrossEmptyLines' | 'AcrossComments' | 'AcrossEmptyLinesAndComments')
    /**
     * clang-format 15
     *
     * Alignment options.
     */
    | {
        /**
         * Whether aligning is enabled.
         */
        Enabled?: boolean;
        /**
         * Whether to align across empty lines.
         */
        AcrossEmptyLines?: boolean;
        /**
         * Whether to align across comments.
         */
        AcrossComments?: boolean;
        /**
         * Whether compound assignments like += are aligned along with =.
         */
        AlignCompound?: boolean;
        /**
         * Whether short assignment operators are left-padded to the same length as long ones in order to put all assignment operators to the right of the left hand side.
         */
        PadOperators?: boolean;
        /**
         * Whether enum assignments are aligned. If Enabled is false, setting this to true forces alignment for enum assignments only. If Enabled is true, enum assignments are always aligned.
         */
        EnumAssignments?: boolean;
        [k: string]: unknown | undefined;
      }
    | boolean;
  AlignConsecutiveBitFields?:
    /**
     * clang-format 11
     *
     * Style of aligning consecutive bit fields.
     */
    | ('None' | 'Consecutive' | 'AcrossEmptyLines' | 'AcrossComments' | 'AcrossEmptyLinesAndComments')
    /**
     * clang-format 15
     *
     * Alignment options.
     */
    | {
        /**
         * Whether aligning is enabled.
         */
        Enabled?: boolean;
        /**
         * Whether to align across empty lines.
         */
        AcrossEmptyLines?: boolean;
        /**
         * Whether to align across comments.
         */
        AcrossComments?: boolean;
        [k: string]: unknown | undefined;
      }
    | boolean;
  AlignConsecutiveDeclarations?:
    /**
     * clang-format 3.8
     *
     * Style of aligning consecutive declarations.
     */
    | ('None' | 'Consecutive' | 'AcrossEmptyLines' | 'AcrossComments' | 'AcrossEmptyLinesAndComments')
    /**
     * clang-format 15
     *
     * Alignment options.
     */
    | {
        /**
         * Whether aligning is enabled.
         */
        Enabled?: boolean;
        /**
         * Whether to align across empty lines.
         */
        AcrossEmptyLines?: boolean;
        /**
         * Whether to align across comments.
         */
        AcrossComments?: boolean;
        /**
         * Whether function pointers are aligned.
         */
        AlignFunctionPointers?: boolean;
        [k: string]: unknown | undefined;
      }
    | boolean;
  /**
   * clang-format 17
   *
   * Style of aligning consecutive short case labels.
   */
  AlignConsecutiveShortCaseStatements?: {
    /**
     * Whether aligning is enabled.
     */
    Enabled?: boolean;
    /**
     * Whether to align across empty lines.
     */
    AcrossEmptyLines?: boolean;
    /**
     * Whether to align across comments.
     */
    AcrossComments?: boolean;
    /**
     * Whether aligned case labels are aligned on the colon or on the tokens after the colon.
     */
    AlignCaseColons?: boolean;
    /**
     * Whether to align the case arrows when aligning short case expressions.
     */
    AlignCaseArrows?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * clang-format 5
   *
   * Options for aligning backslashes in escaped newlines.
   */
  AlignEscapedNewlines?: 'Left' | 'Right' | 'DontAlign' | 'LeftWithLastLine' | boolean;
  /**
   * clang-format 3.5
   *
   * If true, horizontally align operands of binary and ternary expressions.
   */
  AlignOperands?: 'Align' | 'DontAlign' | 'AlignAfterOperator' | boolean;
  /**
   * Control of trailing comments.
   */
  AlignTrailingComments?:
    | boolean
    /**
     * clang-format 16
     *
     * Shorthand for the object form with this Kind and OverEmptyLines: 0.
     */
    | ('Leave' | 'Always' | 'Never')
    /**
     * clang-format 16
     *
     * Alignment options.
     */
    | {
        /**
         * Specifies the way to align trailing comments.
         */
        Kind?: 'Leave' | 'Always' | 'Never';
        /**
         * How many empty lines to apply alignment.
         */
        OverEmptyLines?: number;
        /**
         * If comments following preprocessor directive should be aligned with comments that don't.
         */
        AlignPPAndNotPP?: boolean;
        [k: string]: unknown | undefined;
      };
  /**
   * clang-format 9
   *
   * If a function call or braced initializer list doesn't fit on a line, allow putting all arguments onto the next line, even if BinPackArguments is false.
   */
  AllowAllArgumentsOnNextLine?: boolean;
  /**
   * clang-format 9
   *
   * This option is deprecated in clang-format 15. See NextLine of PackConstructorInitializers.
   *
   * If a constructor definition with a member initializer list doesn't fit on a single line, allow putting all member initializers onto the next line, if `ConstructorInitializerAllOnOneLineOrOnePerLine` is true. Note that this parameter has no effect if `ConstructorInitializerAllOnOneLineOrOnePerLine` is false.
   */
  AllowAllConstructorInitializersOnNextLine?: boolean;
  /**
   * clang-format 3.3
   *
   * If the function declaration doesn't fit on a line, allow putting all parameters of a function declaration onto the next line even if BinPackParameters is false.
   */
  AllowAllParametersOfDeclarationOnNextLine?: boolean;
  /**
   * clang-format 18
   *
   * Controls if there could be a line break before a noexcept specifier.
   */
  AllowBreakBeforeNoexceptSpecifier?: 'Never' | 'OnlyWithParen' | 'Always';
  /**
   * clang-format 22
   *
   * Allow breaking before Q_Property keywords READ, WRITE, etc. as if they were preceded by a comma (,). This allows them to be formatted according to BinPackParameters.
   */
  AllowBreakBeforeQtProperty?: boolean;
  /**
   * clang-format 11
   *
   * Allow short enums on a single line.
   */
  AllowShortEnumsOnASingleLine?: boolean;
  /**
   * clang-format 3.5
   *
   * Dependent on the value, while (true) { continue; } can be put on a single line.
   */
  AllowShortBlocksOnASingleLine?: 'Never' | 'Empty' | 'Always' | boolean;
  /**
   * clang-format 3.6
   *
   * If true, short case labels will be contracted to a single line.
   */
  AllowShortCaseLabelsOnASingleLine?: boolean;
  /**
   * clang-format 18
   *
   * Allow short compound requirement on a single line.
   */
  AllowShortCompoundRequirementOnASingleLine?: boolean;
  /**
   * clang-format 3.5
   *
   * Dependent on the value, int f() { return 0; } can be put on a single line.
   */
  AllowShortFunctionsOnASingleLine?:
    | 'All'
    | 'None'
    | 'Inline'
    | 'Empty'
    | 'InlineOnly'
    /**
     * clang-format 22
     *
     * Nested configuration flags.
     */
    | {
        /**
         * Merge top-level empty functions.
         */
        Empty?: boolean;
        /**
         * Merge functions defined inside a class.
         */
        Inline?: boolean;
        /**
         * Merge all functions fitting on a single line. Please note that this control does not include Empty.
         */
        Other?: boolean;
        [k: string]: unknown | undefined;
      }
    | boolean;
  /**
   * clang-format 9
   *
   * Dependent on the value, auto lambda []() { return 0; } can be put on a single line.
   */
  AllowShortLambdasOnASingleLine?: 'None' | 'Empty' | 'Inline' | 'All' | boolean;
  /**
   * clang-format 3.3
   *
   * Dependent on the value, if (a) return; can be put on a single line.
   */
  AllowShortIfStatementsOnASingleLine?:
    | 'AllIfsAndElse'
    | 'Never'
    | 'WithoutElse'
    | 'OnlyFirstIf'
    | boolean
    /**
     * For backward compatibility: Always is the same as OnlyFirstIf.
     */
    | 'Always';
  /**
   * clang-format 3.7
   *
   * If true, while (true) continue; can be put on a single line.
   */
  AllowShortLoopsOnASingleLine?: boolean;
  /**
   * clang-format 3.7
   *
   * This option is deprecated and is retained for backwards compatibility.
   *
   * The function definition return type breaking style to use. This option is deprecated and is retained for backwards compatibility
   */
  AlwaysBreakAfterDefinitionReturnType?: 'None' | 'All' | 'TopLevel' | boolean;
  /**
   * clang-format 3.8
   *
   * Deprecated. This option is renamed to BreakAfterReturnType.
   *
   * The function declaration return type breaking style to use.
   */
  AlwaysBreakAfterReturnType?:
    /**
     * clang-format 19
     *
     * The function declaration return type breaking style to use.
     */
    'Automatic' | 'ExceptShortType' | 'None' | 'All' | 'TopLevel' | 'AllDefinitions' | 'TopLevelDefinitions';
  /**
   * clang-format 3.4
   *
   * If true, always break before multiline string literals.
   */
  AlwaysBreakBeforeMultilineStrings?: boolean;
  /**
   * clang-format 7
   *
   * Deprecated. This option is renamed to BreakTemplateDeclarations.
   *
   * The template declaration breaking style to use.
   */
  AlwaysBreakTemplateDeclarations?: 'Leave' | 'No' | 'MultiLine' | 'Yes' | boolean;
  /**
   * clang-format 12
   *
   * A vector of strings that should be interpreted as attributes/qualifiers instead of identifiers. This can be useful for language extensions or static analyzer annotations.
   */
  AttributeMacros?: string[];
  /**
   * clang-format 3.7
   *
   * This option is deprecated. See BinPack of PackArguments.
   */
  BinPackArguments?: 'BinPack' | 'OnePerLine' | 'UseBreakAfter' | boolean;
  /**
   * clang-format 3.7
   *
   * This option is deprecated. See BinPack of PackParameters.
   */
  BinPackParameters?: 'BinPack' | 'OnePerLine' | 'AlwaysOnePerLine' | 'UseBreakAfter' | boolean;
  /**
   * clang-format 12
   *
   * The BitFieldColonSpacingStyle to use for bitfields.
   */
  BitFieldColonSpacing?: 'Both' | 'None' | 'Before' | 'After';
  /**
   * clang-format 3.8
   *
   * Control of individual brace wrapping cases. If BreakBeforeBraces is set to Custom, use this to specify how each individual brace case should be handled. Otherwise, this is ignored.
   */
  BraceWrapping?: {
    /**
     * Wrap case labels.
     */
    AfterCaseLabel?: boolean;
    /**
     * Wrap class definitions.
     */
    AfterClass?: boolean;
    /**
     * Wrap control statements (if/for/while/switch/...).
     */
    AfterControlStatement?: 'Never' | 'MultiLine' | 'Always' | boolean;
    /**
     * Wrap enum definitions.
     */
    AfterEnum?: boolean;
    /**
     * Wrap function definitions.
     */
    AfterFunction?: boolean;
    /**
     * Wrap namespace definitions.
     */
    AfterNamespace?: boolean;
    /**
     * Wrap ObjC definitions (interfaces, implementations…). @autoreleasepool and @synchronized blocks are wrapped according to AfterControlStatement flag.
     */
    AfterObjCDeclaration?: boolean;
    /**
     * Wrap struct definitions.
     */
    AfterStruct?: boolean;
    /**
     * Wrap union definitions.
     */
    AfterUnion?: boolean;
    /**
     * Wrap extern blocks.
     */
    AfterExternBlock?: boolean;
    /**
     * Wrap before catch.
     */
    BeforeCatch?: boolean;
    /**
     * Wrap before else.
     */
    BeforeElse?: boolean;
    /**
     * Wrap lambda block.
     */
    BeforeLambdaBody?: boolean;
    /**
     * Wrap before while.
     */
    BeforeWhile?: boolean;
    /**
     * Indent the wrapped braces themselves.
     */
    IndentBraces?: boolean;
    /**
     * If false, empty function body can be put on a single line. This option is used only if the opening brace of the function has already been wrapped, i.e. the AfterFunction brace wrapping mode is set, and the function could/should not be put on a single line (as per AllowShortFunctionsOnASingleLine and constructor formatting options).
     */
    SplitEmptyFunction?: boolean;
    /**
     * If false, empty record (e.g. class, struct or union) body can be put on a single line. This option is used only if the opening brace of the record has already been wrapped, i.e. the AfterClass (for classes) brace wrapping mode is set.
     */
    SplitEmptyRecord?: boolean;
    /**
     * If false, empty namespace body can be put on a single line. This option is used only if the opening brace of the namespace has already been wrapped, i.e. the AfterNamespace brace wrapping mode is set.
     */
    SplitEmptyNamespace?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * clang-format 17
   *
   * The number of columns to use to indent the contents of braced init lists. If unset or negative, ContinuationIndentWidth is used.
   */
  BracedInitializerIndentWidth?: number;
  /**
   * clang-format 18
   *
   * Break between adjacent string literals.
   */
  BreakAdjacentStringLiterals?: boolean;
  /**
   * clang-format 16
   *
   * Break after a group of C++11 attributes before a function declaration/definition name.
   */
  BreakAfterAttributes?: 'Always' | 'Leave' | 'LeaveAll' | 'Never';
  /**
   * clang-format 3.8
   *
   * Break after each annotation on a field in Java files.
   */
  BreakAfterJavaFieldAnnotations?: boolean;
  /**
   * clang-format 22
   *
   * Force break after the left bracket of a braced initializer list (when Cpp11BracedListStyle is true) when the list exceeds the column limit.
   */
  BreakAfterOpenBracketBracedList?: boolean;
  /**
   * clang-format 22
   *
   * Force break after the left parenthesis of a function (declaration, definition, call) when the parameters exceed the column limit.
   */
  BreakAfterOpenBracketFunction?: boolean;
  /**
   * clang-format 22
   *
   * Force break after the left parenthesis of an if control statement when the expression exceeds the column limit.
   */
  BreakAfterOpenBracketIf?: boolean;
  /**
   * clang-format 22
   *
   * Force break after the left parenthesis of a loop control statement when the expression exceeds the column limit.
   */
  BreakAfterOpenBracketLoop?: boolean;
  /**
   * clang-format 22
   *
   * Force break after the left parenthesis of a switch control statement when the expression exceeds the column limit.
   */
  BreakAfterOpenBracketSwitch?: boolean;
  /**
   * clang-format 16
   *
   * If true, clang-format will always break after a Json array [ otherwise it will scan until the closing ] to determine if it should add newlines between elements (prettier compatible).
   */
  BreakArrays?: boolean;
  /**
   * clang-format 16
   *
   * The inline ASM colon style to use..
   */
  BreakBeforeInlineASMColon?: 'Never' | 'OnlyMultiline' | 'Always';
  /**
   * clang-format 23
   *
   * The function declaration/definition return type breaking style to use. Trailing return types (auto f() -> T) are not affected.
   */
  BreakBeforeReturnType?: 'None' | 'All' | 'TopLevel' | 'AllDefinitions' | 'TopLevelDefinitions';
  /**
   * clang-format 3.6
   *
   * The way to wrap binary operators.
   */
  BreakBeforeBinaryOperators?: 'None' | 'NonAssignment' | 'All' | boolean;
  /**
   * clang-format 3.7
   *
   * The brace breaking style to use.
   */
  BreakBeforeBraces?:
    'Attach' | 'Linux' | 'Mozilla' | 'Stroustrup' | 'Allman' | 'Whitesmiths' | 'GNU' | 'WebKit' | 'Custom';
  /**
   * clang-format 22
   *
   * Force break before the right bracket of a braced initializer list (when Cpp11BracedListStyle is true) when the list exceeds the column limit. The break before the right bracket is only made if there is a break after the opening bracket.
   */
  BreakBeforeCloseBracketBracedList?: boolean;
  /**
   * clang-format 22
   *
   * Force break before the right parenthesis of a function (declaration, definition, call) when the parameters exceed the column limit.
   */
  BreakBeforeCloseBracketFunction?: boolean;
  /**
   * clang-format 22
   *
   * Force break before the right parenthesis of an if control statement when the expression exceeds the column limit. The break before the closing parenthesis is only made if there is a break after the opening parenthesis.
   */
  BreakBeforeCloseBracketIf?: boolean;
  /**
   * clang-format 22
   *
   * Force break before the right parenthesis of a loop control statement when the expression exceeds the column limit. The break before the closing parenthesis is only made if there is a break after the opening parenthesis.
   */
  BreakBeforeCloseBracketLoop?: boolean;
  /**
   * clang-format 22
   *
   * Force break before the right parenthesis of a switch control statement when the expression exceeds the column limit. The break before the closing parenthesis is only made if there is a break after the opening parenthesis.
   */
  BreakBeforeCloseBracketSwitch?: boolean;
  /**
   * clang-format 12
   *
   * The concept declaration style to use.
   */
  BreakBeforeConceptDeclarations?: 'Never' | 'Allowed' | 'Always' | boolean;
  /**
   * clang-format 3.7
   *
   * If true, ternary operators will be placed after line breaks.
   */
  BreakBeforeTernaryOperators?: boolean;
  /**
   * clang-format 5
   *
   * The constructor initializers style to use.
   */
  BreakConstructorInitializers?: 'BeforeColon' | 'BeforeComma' | 'AfterColon' | 'AfterComma';
  /**
   * clang-format 23
   *
   * If true, always break before function declaration parameters.
   */
  BreakFunctionDeclarationParameters?: boolean;
  /**
   * clang-format 7
   *
   * The inheritance list style to use.
   */
  BreakInheritanceList?: 'BeforeColon' | 'BeforeComma' | 'AfterColon' | 'AfterComma';
  /**
   * clang-format 3.9
   *
   * Allow breaking string literals when formatting.
   */
  BreakStringLiterals?: boolean;
  /**
   * clang-format 3.7
   *
   * The column limit.
   */
  ColumnLimit?: number;
  /**
   * clang-format 3.7
   *
   * A regular expression that describes comments with special meaning, which should not be split into lines or otherwise changed.
   */
  CommentPragmas?: string;
  /**
   * clang-format 5
   *
   * If true, consecutive namespace declarations will be on the same line. If false, each namespace is declared on a new line.
   */
  CompactNamespaces?: boolean;
  /**
   * clang-format 3.7
   *
   * This option is deprecated. See CurrentLine of PackConstructorInitializers.
   */
  ConstructorInitializerAllOnOneLineOrOnePerLine?: boolean;
  /**
   * clang-format 3.7
   *
   * The number of characters to use for indentation of constructor initializer lists as well as inheritance lists.
   */
  ConstructorInitializerIndentWidth?: number;
  /**
   * clang-format 3.7
   *
   * Indent width for line continuations.
   */
  ContinuationIndentWidth?: number;
  /**
   * clang-format 3.4
   *
   * The style to handle braced lists.
   */
  Cpp11BracedListStyle?: 'Block' | 'FunctionCall' | 'AlignFirstComment' | boolean;
  /**
   * clang-format 10
   *
   * Deprecated. See DeriveLF and DeriveCRLF of LineEnding.
   */
  DeriveLineEnding?: boolean;
  /**
   * clang-format 3.7
   *
   * If true, analyze the formatted file for the most common alignment of & and *. Pointer and reference alignment styles are going to be updated according to the preferences found in the file. PointerAlignment is then used only as fallback.
   */
  DerivePointerAlignment?: boolean;
  /**
   * clang-format 3.7
   *
   * Disables formatting completely.
   */
  DisableFormat?: boolean;
  /**
   * clang-format 13
   *
   * Defines when to put an empty line after access modifiers. EmptyLineBeforeAccessModifier configuration handles the number of empty lines between two access modifiers.
   */
  EmptyLineAfterAccessModifier?: 'Never' | 'Leave' | 'Always';
  /**
   * clang-format 12
   *
   * Defines in which cases to put empty line before access modifiers.
   */
  EmptyLineBeforeAccessModifier?: 'LogicalBlock' | 'Never' | 'Leave' | 'Always';
  /**
   * clang-format 3.7
   *
   * If true, clang-format detects whether function calls and definitions are formatted with one parameter per line.
   */
  ExperimentalAutoDetectBinPacking?: boolean;
  /**
   * clang-format 5
   *
   * If true, clang-format adds missing namespace end comments for namespaces and fixes invalid existing ones. This doesn't affect short namespaces, which are controlled by ShortNamespaceLines.
   */
  FixNamespaceComments?: boolean;
  /**
   * clang-format 3.7
   *
   * A vector of macros that should be interpreted as foreach loops instead of as function calls.
   */
  ForEachMacros?: string[];
  /**
   * clang-format 13
   *
   * A vector of macros that should be interpreted as conditionals instead of as function calls.
   */
  IfMacros?: string[];
  /**
   * clang-format 6
   *
   * Dependent on the value, multiple #include blocks can be sorted as one and divided based on category.
   */
  IncludeBlocks?: 'Regroup' | 'Preserve' | 'Merge';
  /**
   * clang-format 3.8
   *
   * Regular expressions denoting the different #include categories used for ordering #includes.
   *
   * POSIX extended regular expressions are supported.
   *
   * These regular expressions are matched against the filename of an include (including the <> or "") in order. The value belonging to the first matching regular expression is assigned and #includes are sorted first according to increasing category number and then alphabetically within each category.
   *
   * If none of the regular expressions match, INT_MAX is assigned as category.The main header for a source file automatically gets category 0. so that it is generally kept at the beginning of the #includes (https://llvm.org/docs/CodingStandards.html#include-style). However, you can also assign negative priorities if you have certain headers that always need to be first.
   *  There is a third and optional field SortPriority which can used while IncludeBlocks = IBS_Regroup to define the priority in which #includes should be ordered. The value of Priority defines the order of #include blocks and also allows the grouping of #includes of different priority. SortPriority is set to the value of Priority as default if it is not assigned.
   *
   * Each regular expression can be marked as case sensitive with the field CaseSensitive, per default it is not.
   */
  IncludeCategories?: {
    Regex: string;
    Priority: number;
    SortPriority?: number;
    CaseSensitive?: boolean;
    [k: string]: unknown | undefined;
  }[];
  /**
   * clang-format 3.9
   *
   * Specify a regular expression of suffixes that are allowed in the file-to-main-include mapping.
   * When guessing whether a #include is the "main" include (to assign category 0, see above), use this regex of allowed suffixes to the header stem. A partial match is done, so that: - "" means "arbitrary suffix" - "$" means "no suffix"
   * For example, if configured to "(_test)?$", then a header a.h would be seen as the "main" include in both a.cc and a_test.cc.
   */
  IncludeIsMainRegex?: string;
  /**
   * clang-format 10
   *
   * Specify a regular expression for files being formatted that are allowed to be considered "main" in the file-to-main-include mapping.
   * By default, clang-format considers files as "main" only when they end with: .c, .cc, .cpp, .c++, .cxx, .m or .mm extensions. For these files a guessing of "main" include takes place (to assign category 0, see above). This config option allows for additional suffixes and extensions for files to be considered as "main".
   * By default, clang-format considers files as "main" only when they end with: .c, .cc, .cpp, .c++, .cxx, .m or .mm extensions. For these files a guessing of "main" include takes place (to assign category 0, see above). This config option allows for additional suffixes and extensions for files to be considered as "main".
   */
  IncludeIsMainSourceRegex?: string;
  /**
   * clang-format 13
   *
   * Specify whether access modifiers should have their own indentation level.
   * When false, access modifiers are indented (or outdented) relative to the record members, respecting the AccessModifierOffset. Record members are indented one level below the record. When true, access modifiers get their own indentation level. As a consequence, record members are always indented 2 levels below the record, regardless of the access modifier presence. Value of the AccessModifierOffset is ignored.
   */
  IndentAccessModifiers?: boolean;
  /**
   * clang-format 11
   *
   * Indent case label blocks one level from the case label.
   * When false, the block following the case label uses the same indentation level as for the case label, treating the case label the same as an if-statement. When true, the block gets indented as a scope block.
   */
  IndentCaseBlocks?: boolean;
  /**
   * clang-format 3.3
   *
   * Indent case labels one level from the switch statement.
   * When false, use the same indentation level as for the switch statement. Switch statement body is always indented one level more than case labels (except the first block following the case label, which itself indents the code - unless IndentCaseBlocks is enabled).
   */
  IndentCaseLabels?: boolean;
  /**
   * clang-format 11
   *
   * IndentExternBlockStyle is the type of indenting of extern blocks.
   */
  IndentExternBlock?: 'AfterExternBlock' | 'NoIndent' | 'Indent' | boolean;
  /**
   * clang-format 10
   *
   * The goto label indenting style to use.
   */
  IndentGotoLabels?: 'NoIndent' | 'OuterIndent' | 'InnerIndent' | 'HalfIndent' | boolean;
  /**
   * clang-format 6
   *
   * The preprocessor directive indenting style to use.
   */
  IndentPPDirectives?: 'None' | 'AfterHash' | 'BeforeHash' | 'Leave';
  /**
   * clang-format 15
   *
   * Indent the requires clause in a template. This only applies when RequiresClausePosition is OwnLine, or WithFollowing.
   */
  IndentRequiresClause?: boolean;
  /**
   * clang-format 12-14
   *
   * Indent the requires clause in a template. This only applies when RequiresClausePosition is OwnLine, or WithFollowing. In clang-format 12, 13 and 14 it was named IndentRequires.
   */
  IndentRequires?: boolean;
  /**
   * clang-format 3.7
   *
   * The number of columns to use for indentation.
   */
  IndentWidth?: number;
  /**
   * clang-format 3.7
   *
   * Indent if a function definition or declaration is wrapped after the type.
   */
  IndentWrappedFunctionNames?: boolean;
  /**
   * clang-format 15
   *
   * Insert braces after control statements (if, else, for, do, and while) in C++ unless the control statements are inside macro definitions or the braces would enclose preprocessor directives.
   *
   * Warning: Setting this option to true could lead to incorrect code formatting due to clang-format's lack of complete semantic information. As such, extra care should be taken to review code changes made by this option.
   */
  InsertBraces?: boolean;
  /**
   * clang-format 16
   *
   * Insert a newline at end of file if missing.
   */
  InsertNewlineAtEOF?: boolean;
  /**
   * clang-format 11
   *
   * If set to TCS_Wrapped will insert trailing commas in container literals (arrays and objects) that wrap across multiple lines. It is currently only available for JavaScript and disabled by default TCS_None. InsertTrailingCommas cannot be used together with BinPackArguments as inserting the comma disables bin-packing.
   */
  InsertTrailingCommas?: 'None' | 'Wrapped';
  /**
   * clang-format 16
   *
   * Format integer literal separators (' for C/C++ and _ for C#, Java, and JavaScript).
   *
   * Separator format of integer literals of different bases. If negative, remove separators. If 0, leave the literal as is. If positive, insert separators between digits starting from the rightmost digit.
   *
   * You can also specify a minimum number of digits (BinaryMinDigitsInsert, DecimalMinDigitsInsert, and HexMinDigitsInsert) the integer literal must have in order for the separators to be inserted, and a maximum number of digits (BinaryMaxDigitsRemove, DecimalMaxDigitsRemove, and HexMaxDigitsRemove) until the separators are removed.
   */
  IntegerLiteralSeparator?: {
    /**
     * Format separators in binary literals.
     */
    Binary?: number;
    /**
     * Format separators in binary literals with a minimum number of digits.
     */
    BinaryMinDigitsInsert?: number;
    /**
     * Remove separators in binary literals with a maximum number of digits.
     */
    BinaryMaxDigitsRemove?: number;
    /**
     * Deprecated. This option is renamed to BinaryMinDigitsInsert.
     */
    BinaryMinDigits?: number;
    /**
     * Format separators in decimal literals.
     */
    Decimal?: number;
    /**
     * Format separators in decimal literals with a minimum number of digits.
     */
    DecimalMinDigitsInsert?: number;
    /**
     * Remove separators in decimal literals with a maximum number of digits.
     */
    DecimalMaxDigitsRemove?: number;
    /**
     * Deprecated. This option is renamed to DecimalMinDigitsInsert.
     */
    DecimalMinDigits?: number;
    /**
     * Format separators in hexadecimal literals
     */
    Hex?: number;
    /**
     * Format separators in hexadecimal literals with a minimum number of digits.
     */
    HexMinDigitsInsert?: number;
    /**
     * Remove separators in hexadecimal literals with a maximum number of digits.
     */
    HexMaxDigitsRemove?: number;
    /**
     * Deprecated. This option is renamed to HexMinDigitsInsert.
     */
    HexMinDigits?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * clang-format 3.9
   *
   * The JavaScriptQuoteStyle to use for JavaScript strings.
   */
  JavaScriptQuotes?: 'Leave' | 'Single' | 'Double';
  /**
   * clang-format 3.9
   *
   * Whether to wrap JavaScript import/export statements.
   */
  JavaScriptWrapImports?: boolean;
  /**
   * clang-format 17
   *
   * This option is deprecated. See AtEndOfFile of KeepEmptyLines.
   */
  KeepEmptyLinesAtEOF?: boolean;
  /**
   * clang-format 3.7
   *
   * This option is deprecated. See AtStartOfBlock of KeepEmptyLines.
   */
  KeepEmptyLinesAtTheStartOfBlocks?: boolean;
  /**
   * clang-format 13
   *
   * The indentation style of lambda bodies. Signature (the default) causes the lambda body to be indented one additional level relative to the indentation level of the signature. OuterScope forces the lambda body to be indented one additional level relative to the parent scope containing the lambda signature.
   */
  LambdaBodyIndentation?: 'Signature' | 'OuterScope';
  /**
   * clang-format 3.5
   *
   * Language, this format style is targeted at.
   */
  Language?:
    | 'None'
    | 'C'
    | 'Cpp'
    | 'CSharp'
    | 'Java'
    | 'JavaScript'
    | 'Json'
    | 'ObjC'
    | 'Proto'
    | 'TableGen'
    | 'TextProto'
    | 'Verilog';
  /**
   * clang-format 16
   *
   * Line ending style (\n or \r\n) to use.
   */
  LineEnding?: 'LF' | 'CRLF' | 'DeriveLF' | 'DeriveCRLF';
  /**
   * clang-format 3.7
   *
   * A regular expression matching macros that start a block.
   */
  MacroBlockBegin?: string;
  /**
   * clang-format 3.7
   *
   * A regular expression matching macros that end a block.
   */
  MacroBlockEnd?: string;
  /**
   * clang-format 17
   *
   * A list of macros of the form <definition>=<expansion>.
   *
   * Code will be parsed with macros expanded, in order to determine how to interpret and format the macro arguments.
   */
  Macros?: string[];
  /**
   * clang-format 3.7
   *
   * The maximum number of consecutive empty lines to keep.
   *
   * @default 1
   */
  MaxEmptyLinesToKeep?: number;
  /**
   * clang-format 3.7
   *
   * The indentation used for namespaces.
   */
  NamespaceIndentation?: 'None' | 'Inner' | 'All';
  /**
   * clang-format 9
   *
   * A vector of macros which are used to open namespace blocks.
   */
  NamespaceMacros?: string[];
  /**
   * clang-format 22
   *
   * Capitalization style for numeric literals.
   */
  NumericLiteralCase?: {
    /**
     * Format floating point exponent separator letter case.
     */
    ExponentLetter?: 'Leave' | 'Upper' | 'Lower';
    /**
     * Format hexadecimal digit case.
     */
    HexDigit?: 'Leave' | 'Upper' | 'Lower';
    /**
     * Format integer prefix case.
     */
    Prefix?: 'Leave' | 'Upper' | 'Lower';
    /**
     * Format suffix case. This option excludes case-sensitive reserved suffixes, such as min in C++.
     */
    Suffix?: 'Leave' | 'Upper' | 'Lower';
    [k: string]: unknown | undefined;
  };
  /**
   * clang-format 7
   *
   * Controls bin-packing Objective-C protocol conformance list items into as few lines as possible when they go over ColumnLimit.If Auto (the default), delegates to the value in BinPackParameters. If that is true, bin-packs Objective-C protocol conformance list items into as few lines as possible whenever they go over ColumnLimit.
   * If Always, always bin-packs Objective-C protocol conformance list items into as few lines as possible whenever they go over ColumnLimit.
   * If Never, lays out Objective-C protocol conformance list items onto individual lines whenever they go over ColumnLimit.
   *
   * @default "Auto"
   */
  ObjCBinPackProtocolList?: 'Never' | 'Auto' | 'Always';
  /**
   * clang-format 3.7
   *
   * The number of characters to use for indentation of ObjC blocks.
   */
  ObjCBlockIndentWidth?: number;
  /**
   * clang-format 11
   *
   * Break parameters list into lines when there is nested block parameters in a function call.
   */
  ObjCBreakBeforeNestedBlockParam?: boolean;
  /**
   * clang-format 18
   *
   * The order in which ObjC property attributes should appear.
   *
   * Attributes in code will be sorted in the order specified. Any attributes encountered that are not mentioned in this array will be sorted last, in stable order. Comments between attributes will leave the attributes untouched.
   */
  ObjCPropertyAttributeOrder?: string[];
  /**
   * clang-format 23
   *
   * Add or remove a space between the '-'/'+' and the return type in Objective-C method declarations.
   */
  ObjCSpaceAfterMethodDeclarationPrefix?: boolean;
  /**
   * clang-format 3.7
   *
   * Add a space after @property in Objective-C, i.e. use @property (readonly) instead of @property(readonly).
   */
  ObjCSpaceAfterProperty?: boolean;
  /**
   * clang-format 3.7
   *
   * Add a space in front of an Objective-C protocol list, i.e. use Foo <Protocol> instead of Foo<Protocol>.
   */
  ObjCSpaceBeforeProtocolList?: boolean;
  /**
   * clang-format 13
   *
   * The number of columns to use for indentation of preprocessor statements. When set to -1 (default) IndentWidth is used also for preprocessor statements.
   *
   * @default -1
   */
  PPIndentWidth?: number;
  /**
   * clang-format 23
   *
   * Options related to packing arguments of function calls.
   */
  PackArguments?: {
    /**
     * The bin pack arguments style to use.
     */
    BinPack?: 'BinPack' | 'OnePerLine' | 'UseBreakAfter';
    /**
     * An argument list with more arguments than the specified number will be formatted with one argument per line. This option only applies with BinPack: UseBreakAfter.
     */
    BreakAfter?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * clang-format 14
   *
   * The pack constructor initializers style to use.
   */
  PackConstructorInitializers?: 'Never' | 'BinPack' | 'CurrentLine' | 'NextLine' | 'NextLineOnly';
  /**
   * clang-format 23
   *
   * Options related to packing parameters of function declarations and definitions.
   */
  PackParameters?: {
    /**
     * The bin pack parameters style to use.
     */
    BinPack?: 'BinPack' | 'OnePerLine' | 'AlwaysOnePerLine' | 'UseBreakAfter';
    /**
     * A parameter list with more parameters than the specified number will be formatted with one parameter per line. This option only applies with BinPack: UseBreakAfter.
     */
    BreakAfter?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * clang-format 5
   *
   * The penalty for breaking around an assignment operator.
   */
  PenaltyBreakAssignment?: number;
  /**
   * clang-format 3.7
   *
   * The penalty for breaking a function call after call(.
   */
  PenaltyBreakBeforeFirstCallParameter?: number;
  /**
   * clang-format 3.7
   *
   * The penalty for each line break introduced inside a comment.
   */
  PenaltyBreakComment?: number;
  /**
   * clang-format 3.7
   *
   * The penalty for breaking before the first <<.
   */
  PenaltyBreakFirstLessLess?: number;
  /**
   * clang-format 14
   *
   * The penalty for breaking after (.
   */
  PenaltyBreakOpenParenthesis?: number;
  /**
   * clang-format 18
   *
   * The penalty for breaking after ::.
   */
  PenaltyBreakScopeResolution?: number;
  /**
   * clang-format 3.7
   *
   * The penalty for each line break introduced inside a string literal.
   */
  PenaltyBreakString?: number;
  /**
   * clang-format 7
   *
   * The penalty for breaking after template declaration.
   */
  PenaltyBreakTemplateDeclaration?: number;
  /**
   * clang-format 3.7
   *
   * The penalty for each character outside of the column limit.
   */
  PenaltyExcessCharacter?: number;
  /**
   * clang-format 12
   *
   * Penalty for each character of whitespace indentation (counted relative to leading non-whitespace column).
   */
  PenaltyIndentedWhitespace?: number;
  /**
   * clang-format 3.7
   *
   * Penalty for putting the return type of a function onto its own line.
   */
  PenaltyReturnTypeOnItsOwnLine?: number;
  /**
   * clang-format 3.7
   *
   * Pointer and reference alignment style.
   */
  PointerAlignment?: 'Left' | 'Right' | 'Middle' | boolean;
  /**
   * clang-format 14
   *
   * Different ways to arrange specifiers and qualifiers (e.g. const/volatile).
   *
   * Warning: Setting QualifierAlignment to something other than Leave, COULD lead to incorrect code formatting due to incorrect decisions made due to clang-formats lack of complete semantic information. As such extra care should be taken to review code changes made by the use of this option.
   */
  QualifierAlignment?: 'Leave' | 'Left' | 'Right' | 'Custom';
  /**
   * clang-format 14
   *
   * The order in which the qualifiers appear. Order is an array that can contain any of the following.
   *
   * Note: it MUST contain 'type'. Items to the left of 'type' will be placed to the left of the type and aligned in the order supplied. Items to the right of 'type' will be placed to the right of the type and aligned in the order supplied.
   */
  QualifierOrder?: ('const' | 'inline' | 'static' | 'friend' | 'constexpr' | 'volatile' | 'restrict' | 'type')[];
  /**
   * clang-format 6
   *
   * Defines hints for detecting supported languages code blocks in raw strings.
   */
  RawStringFormats?: {
    /**
     * clang-format 3.5
     *
     * Language, this format style is targeted at.
     */
    Language?:
      | 'None'
      | 'C'
      | 'Cpp'
      | 'CSharp'
      | 'Java'
      | 'JavaScript'
      | 'Json'
      | 'ObjC'
      | 'Proto'
      | 'TableGen'
      | 'TextProto'
      | 'Verilog';
    Delimiters?: string[];
    CanonicalDelimiter?: string;
    /**
     * The style used for all options not specifically set in the configuration.
     */
    BasedOnStyle?:
      | 'Chromium'
      | 'Google'
      | 'LLVM'
      | 'Mozilla'
      | 'WebKit'
      | 'Microsoft'
      | 'GNU'
      | 'InheritParentConfig'
      | 'chromium'
      | 'google'
      | 'llvm'
      | 'mozilla'
      | 'webkit'
      | 'microsoft'
      | 'gnu'
      | 'inheritparentconfig';
    EnclosingFunctions?: string[];
    [k: string]: unknown | undefined;
  }[];
  /**
   * clang-format 13
   *
   * Reference alignment style (overrides PointerAlignment for references).
   */
  ReferenceAlignment?: 'Pointer' | 'Left' | 'Right' | 'Middle';
  /**
   * clang-format 3.8
   *
   * Comment reformatting style.
   */
  ReflowComments?: 'Never' | 'IndentOnly' | 'Always' | boolean;
  /**
   * clang-format 16
   *
   * Remove semicolons after the closing brace of a non-empty function.
   *
   * Warning: Setting this option to true could lead to incorrect code formatting due to clang-format's lack of complete semantic information. As such, extra care should be taken to review code changes made by this option.
   */
  RemoveSemicolon?: boolean;
  /**
   * clang-format 14
   *
   * Remove optional braces of control statements (if, else, for, and while) in C++ according to the LLVM coding style.
   *
   * Warning: This option will be renamed and expanded to support other styles.
   *
   * Setting this option to true could lead to incorrect code formatting due to clang-format's lack of complete semantic information. As such, extra care should be taken to review code changes made by this option.
   */
  RemoveBracesLLVM?: boolean;
  /**
   * clang-format 17
   *
   * Remove redundant parentheses.
   *
   * Warning: Setting this option to any value other than Leave could lead to incorrect code formatting due to clang-format’s lack of complete semantic information. As such, extra care should be taken to review code changes made by this option.
   */
  RemoveParentheses?: 'Leave' | 'MultipleParentheses' | 'ReturnStatement';
  /**
   * clang-format 15
   *
   * The position of the requires clause.
   */
  RequiresClausePosition?: 'OwnLine' | 'OwnLineWithBrace' | 'WithPreceding' | 'WithFollowing' | 'SingleLine';
  /**
   * clang-format 16
   *
   * The indentation used for requires expression bodies.
   */
  RequiresExpressionIndentation?: 'OuterScope' | 'Keyword';
  /**
   * clang-format 14
   *
   * Specifies the use of empty lines to separate definition blocks, including classes, structs, enums, and functions.
   */
  SeparateDefinitionBlocks?: 'Leave' | 'Always' | 'Never';
  /**
   * clang-format 13
   *
   * The maximal number of unwrapped lines that a short namespace spans. Defaults to 1.
   *
   * @default 1
   */
  ShortNamespaceLines?: number;
  /**
   * clang-format 18
   *
   * Do not format macro definition body.
   */
  SkipMacroDefinitionBody?: boolean;
  /**
   * clang-format 3.8
   *
   * Controls if and how clang-format will sort #includes.
   */
  SortIncludes?:
    | {
        /**
         * If true, includes are sorted based on the other suboptions.
         */
        Enabled?: boolean;
        /**
         * Whether or not includes are sorted in a case-insensitive fashion.
         */
        IgnoreCase?: boolean;
        /**
         * When sorting includes in each block, only take file extensions into account if two includes compare equal otherwise.
         */
        IgnoreExtension?: boolean;
        [k: string]: unknown | undefined;
      }
    /**
     * Values from before clang-format 21, still accepted: Never does not sort, CaseSensitive is the same as Enabled: true, CaseInsensitive is the same as Enabled: true with IgnoreCase: true.
     */
    | ('Never' | 'CaseSensitive' | 'CaseInsensitive')
    | boolean;
  /**
   * clang-format 12
   *
   * When sorting Java imports, by default static imports are placed before non-static imports. If JavaStaticImportAfterImport is After, static imports are placed after non-static imports.
   */
  SortJavaStaticImport?: 'Before' | 'After';
  /**
   * clang-format 5
   *
   * Controls if and how clang-format will sort using declarations.
   */
  SortUsingDeclarations?: 'Never' | 'Lexicographic' | 'LexicographicNumeric' | boolean;
  /**
   * clang-format 3.5
   *
   * If true, a space is inserted after C style casts.
   */
  SpaceAfterCStyleCast?: boolean;
  /**
   * clang-format 9
   *
   * If true, a space is inserted after the logical not operator (!).
   */
  SpaceAfterLogicalNot?: boolean;
  /**
   * clang-format 4
   *
   * If true, a space will be inserted after the template keyword.
   */
  SpaceAfterTemplateKeyword?: boolean;
  /**
   * clang-format 12
   *
   * Defines in which cases to put a space before or after pointer qualifiers
   */
  SpaceAroundPointerQualifiers?: 'Default' | 'Before' | 'After' | 'Both';
  /**
   * clang-format 3.7
   *
   * If false, spaces will be removed before assignment operators.
   */
  SpaceBeforeAssignmentOperators?: boolean;
  /**
   * clang-format 12
   *
   * If false, spaces will be removed before case colon.
   */
  SpaceBeforeCaseColon?: boolean;
  /**
   * clang-format 7
   *
   * If true, a space will be inserted before a C++11 braced list used to initialize an object (after the preceding identifier or type).
   */
  SpaceBeforeCpp11BracedList?: boolean;
  /**
   * clang-format 7
   *
   * If false, spaces will be removed before constructor initializer colon.
   */
  SpaceBeforeCtorInitializerColon?: boolean;
  /**
   * clang-format 23
   *
   * If false, spaces will be removed before enum underlying type colon.
   */
  SpaceBeforeEnumUnderlyingTypeColon?: boolean;
  /**
   * clang-format 7
   *
   * If false, spaces will be removed before inheritance colon.
   */
  SpaceBeforeInheritanceColon?: boolean;
  /**
   * clang-format 17
   *
   * If true, a space will be added before a JSON colon. For other languages, e.g. JavaScript, use SpacesInContainerLiterals instead.
   */
  SpaceBeforeJsonColon?: boolean;
  /**
   * clang-format 3.5
   *
   * Defines in which cases to put a space before opening parentheses.
   */
  SpaceBeforeParens?:
    | 'ControlStatements'
    | 'Never'
    | 'ControlStatementsExceptControlMacros'
    | 'NonEmptyParentheses'
    | 'Always'
    | 'Custom'
    | boolean
    /**
     * For backward compatibility: ControlStatementsExceptForEachMacros is the same as ControlStatementsExceptControlMacros.
     */
    | 'ControlStatementsExceptForEachMacros';
  /**
   * clang-format 14
   *
   * Control of individual space before parentheses.
   *
   * If SpaceBeforeParens is set to Custom, use this to specify how each individual space before parentheses case should be handled. Otherwise, this is ignored.
   */
  SpaceBeforeParensOptions?: {
    /**
     * If true, put space between control statement keywords (for/if/while…) and opening parentheses.
     */
    AfterControlStatements?: boolean;
    /**
     * If true, put space between foreach macros and opening parentheses.
     */
    AfterForeachMacros?: boolean;
    /**
     * If true, put a space between function declaration name and opening parentheses.
     */
    AfterFunctionDeclarationName?: boolean;
    /**
     * If true, put a space between function definition name and opening parentheses.
     */
    AfterFunctionDefinitionName?: boolean;
    /**
     * If true, put space between if macros and opening parentheses.
     */
    AfterIfMacros?: boolean;
    /**
     * If true, put a space between operator overloading and opening parentheses.
     */
    AfterOverloadedOperator?: boolean;
    /**
     * If true, put a space between operator new/delete and opening parenthesis.
     */
    AfterPlacementOperator?: boolean;
    /**
     * If true, put space between requires keyword in a requires clause and opening parentheses, if there is one.
     */
    AfterRequiresInClause?: boolean;
    /**
     * If true, put space between requires keyword in a requires expression and opening parentheses.
     */
    AfterRequiresInExpression?: boolean;
    /**
     * If true, put a space before opening parentheses only if the parentheses are not empty.
     */
    BeforeNonEmptyParentheses?: boolean;
    /**
     * If true, put a space between alternative operator not and the opening parenthesis.
     */
    AfterNot?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * clang-format 7
   *
   * If false, spaces will be removed before range-based for loop colon.
   */
  SpaceBeforeRangeBasedForLoopColon?: boolean;
  /**
   * clang-format 10
   *
   * If true, spaces will be before [. Lambdas will not be affected. Only the first [ will get a space added.
   */
  SpaceBeforeSquareBrackets?: boolean;
  /**
   * clang-format 10
   *
   * This option is deprecated. See Block of SpaceInEmptyBraces.
   */
  SpaceInEmptyBlock?: boolean;
  /**
   * clang-format 22
   *
   * Specifies when to insert a space in empty braces.
   */
  SpaceInEmptyBraces?: 'Always' | 'Block' | 'Never';
  /**
   * clang-format 3.7
   *
   * If true, spaces may be inserted into (). This option is deprecated in clang-format 17. See InEmptyParentheses of SpacesInParensOptions.
   */
  SpaceInEmptyParentheses?: boolean;
  /**
   * clang-format 3.7
   *
   * The number of spaces before trailing line comments (// - comments).
   *
   * This does not affect trailing block comments (/* - comments) as those commonly have different usage patterns and a number of special cases. In the case of Verilog, it doesn't affect a comment right after the opening parenthesis in the port or parameter list in a module header, because it is probably for the port on the following line instead of the parenthesis it follows.
   */
  SpacesBeforeTrailingComments?: number;
  /**
   * clang-format 3.4
   *
   * The SpacesInAnglesStyle to use for template argument lists.
   */
  SpacesInAngles?: 'Never' | 'Always' | 'Leave' | boolean;
  /**
   * clang-format 3.7
   *
   * If true, spaces may be inserted into C style casts. This option is deprecated in clang-format 17. See InCStyleCasts of SpacesInParensOptions.
   */
  SpacesInCStyleCastParentheses?: boolean;
  /**
   * clang-format 10
   *
   * If true, spaces will be inserted around if/for/switch/while conditions. This option is deprecated in clang-format 17. See InConditionalStatements of SpacesInParensOptions.
   */
  SpacesInConditionalStatement?: boolean;
  /**
   * clang-format 3.7
   *
   * If true, spaces are inserted inside container literals (e.g. ObjC and Javascript array and dict literals). For JSON, use SpaceBeforeJsonColon instead.
   */
  SpacesInContainerLiterals?: boolean;
  /**
   * clang-format 13
   *
   * How many spaces are allowed at the start of a line comment. To disable the maximum set it to -1, apart from that the maximum takes precedence over the minimum.
   *
   * In clang-format 16, this option has only effect if ReflowComments is set to true.
   */
  SpacesInLineCommentPrefix?: {
    /**
     * @default 1
     */
    Minimum?: number;
    /**
     * @default 1
     */
    Maximum?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * clang-format 17
   *
   * Defines in which cases spaces will be inserted after ( and before ).
   */
  SpacesInParens?: 'Never' | 'Custom';
  /**
   * clang-format 17
   *
   * Control of individual spaces in parentheses.
   *
   * If SpacesInParens is set to Custom, use this to specify how each individual space in parentheses case should be handled. Otherwise, this is ignored.
   */
  SpacesInParensOptions?: {
    InConditionalStatements?: boolean;
    InCStyleCasts?: boolean;
    InEmptyParentheses?: boolean;
    Other?: boolean;
    /**
     * Override any of the following options to prevent addition of space when both opening and closing parentheses use multiple parentheses.
     */
    ExceptDoubleParentheses?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * clang-format 3.7
   *
   * If true, spaces will be inserted after ( and before ). This option is deprecated in clang-format 17. The previous behavior is preserved by using SpacesInParens with Custom and by setting all SpacesInParensOptions to true except for InCStyleCasts and InEmptyParentheses.
   */
  SpacesInParentheses?: boolean;
  /**
   * clang-format 3.7
   *
   * If true, spaces will be inserted after [ and before ]. Lambdas without arguments or unspecified size array declarations will not be affected.
   */
  SpacesInSquareBrackets?: boolean;
  /**
   * clang-format 3.7
   *
   * Parse and format C++ constructs compatible with this standard.
   */
  Standard?:
    | 'Auto'
    | 'Latest'
    | 'c++03'
    | 'c++11'
    | 'c++14'
    | 'c++17'
    | 'c++20'
    | 'c++23'
    | 'c++26'
    /**
     * For backward compatibility: C++03 is the same as c++03, Cpp03 is the same as c++03, C++11 is the same as c++11, Cpp11 is the same as Latest.
     */
    | ('C++03' | 'Cpp03' | 'C++11' | 'Cpp11');
  /**
   * clang-format 12
   *
   * Macros which are ignored in front of a statement, as if they were an attribute. So that they are not parsed as identifier, for example for Qts emit.
   */
  StatementAttributeLikeMacros?: string[];
  /**
   * clnag-format 8
   *
   * A vector of macros that should be interpreted as complete statements.
   *
   * Typical macros are expressions, and require a semi-colon to be added; sometimes this is not the case, and this allows to make clang-format aware of such cases.
   */
  StatementMacros?: string[];
  /**
   * clang-format 3.7
   *
   * The number of columns used for tab stops.
   */
  TabWidth?: number;
  /**
   * clang-format 17
   *
   * A vector of non-keyword identifiers that should be interpreted as type names.
   *
   * A *, &, or && between a type name and another non-keyword identifier is annotated as a pointer or reference token instead of a binary operator.
   */
  TypeNames?: string[];
  /**
   * clang-format 9
   *
   * A vector of macros that should be interpreted as type declarations instead of as function calls.
   *
   * For example: OpenSSL STACK_OF, BSD LIST_ENTRY.
   */
  TypenameMacros?: string[];
  /**
   * clang-format 10
   *
   * Use
   *  instead of
   *  for line breaks. Also used as fallback if DeriveLineEnding is true.
   *
   * This option is deprecated in clang-format 16. See LF and CRLF of LineEnding.
   */
  UseCRLF?: boolean;
  /**
   * clang-format 3.7
   *
   * The way to use tab characters in the resulting file.
   */
  UseTab?: 'Never' | 'ForIndentation' | 'ForContinuationAndIndentation' | 'AlignWithSpaces' | 'Always' | boolean;
  /**
   * clang-format 17
   *
   * For Verilog, put each port on its own line in module instantiations.
   */
  VerilogBreakBetweenInstancePorts?: boolean;
  /**
   * clang-format 11
   *
   * A vector of macros which are whitespace-sensitive and should not be touched.
   *
   * For example: BOOST_PP_STRINGIZE
   */
  WhitespaceSensitiveMacros?: string[];
  /**
   * clang-format 19
   *
   * Style of aligning consecutive TableGen DAGArg operator colons. If enabled, align the colon inside DAGArg which have line break inside. This works only when TableGenBreakInsideDAGArg is BreakElements or BreakAll and the DAGArg is not excepted by TableGenBreakingDAGArgOperators’s effect.
   */
  AlignConsecutiveTableGenBreakingDAGArgColons?:
    | 'None'
    | 'Consecutive'
    | 'AcrossEmptyLines'
    | 'AcrossComments'
    | 'AcrossEmptyLinesAndComments'
    | {
        /**
         * Whether to align across comments.
         */
        AcrossComments?: boolean;
        /**
         * Whether to align across empty lines.
         */
        AcrossEmptyLines?: boolean;
        /**
         * Whether aligning is enabled.
         */
        Enabled?: boolean;
        [k: string]: unknown | undefined;
      }
    | boolean;
  /**
   * clang-format 19
   *
   * Style of aligning consecutive TableGen cond operator colons. Align the colons of cases inside !cond operators.
   */
  AlignConsecutiveTableGenCondOperatorColons?:
    | 'None'
    | 'Consecutive'
    | 'AcrossEmptyLines'
    | 'AcrossComments'
    | 'AcrossEmptyLinesAndComments'
    | {
        /**
         * Whether to align across comments.
         */
        AcrossComments?: boolean;
        /**
         * Whether to align across empty lines.
         */
        AcrossEmptyLines?: boolean;
        /**
         * Whether aligning is enabled.
         */
        Enabled?: boolean;
        [k: string]: unknown | undefined;
      }
    | boolean;
  /**
   * clang-format 19
   *
   * Style of aligning consecutive TableGen definition colons. This aligns the inheritance colons of consecutive definitions.
   */
  AlignConsecutiveTableGenDefinitionColons?:
    | 'None'
    | 'Consecutive'
    | 'AcrossEmptyLines'
    | 'AcrossComments'
    | 'AcrossEmptyLinesAndComments'
    | {
        /**
         * Whether to align across comments.
         */
        AcrossComments?: boolean;
        /**
         * Whether to align across empty lines.
         */
        AcrossEmptyLines?: boolean;
        /**
         * Whether aligning is enabled.
         */
        Enabled?: boolean;
        [k: string]: unknown | undefined;
      }
    | boolean;
  /**
   * clang-format 19
   *
   * Whether to merge a short switch labeled rule into a single line.
   */
  AllowShortCaseExpressionOnASingleLine?: boolean;
  /**
   * clang-format 20
   *
   * If true, namespace a { class b; } can be put on a single line.
   */
  AllowShortNamespacesOnASingleLine?: boolean;
  /**
   * clang-format 23
   *
   * Dependent on the value, struct bar { int i; }; can be put on a single line.
   */
  AllowShortRecordOnASingleLine?: 'Never' | 'EmptyAndAttached' | 'Empty' | 'Always';
  /**
   * clang-format 21
   *
   * If BinPackLongBracedList is true it overrides BinPackArguments if there are 20 or more items in a braced initializer list.
   */
  BinPackLongBracedList?: boolean;
  /**
   * clang-format 19
   *
   * The function declaration return type breaking style to use.
   */
  BreakAfterReturnType?:
    'Automatic' | 'ExceptShortType' | 'None' | 'All' | 'TopLevel' | 'AllDefinitions' | 'TopLevelDefinitions';
  /**
   * clang-format 21
   *
   * If true, break before a template closing bracket (>) when there is a line break after the matching opening bracket (<).
   */
  BreakBeforeTemplateCloser?: boolean;
  /**
   * clang-format 20
   *
   * The break binary operations style to use.
   */
  BreakBinaryOperations?:
    | 'Never'
    | 'OnePerLine'
    | 'RespectPrecedence'
    /**
     * clang-format 23
     *
     * Default style and per-operator overrides.
     */
    | {
        /**
         * The default break style for operators not covered by PerOperator.
         */
        Default?: 'Never' | 'OnePerLine' | 'RespectPrecedence';
        /**
         * Per-operator override rules.
         */
        PerOperator?: {
          /**
           * The list of operators this rule applies to, e.g. &&, ||, |. Alternative spellings (e.g. and for &&) are accepted.
           */
          Operators?: string[];
          /**
           * The break style for these operators (defaults to OnePerLine).
           */
          Style?: 'Never' | 'OnePerLine' | 'RespectPrecedence';
          /**
           * Minimum number of operands in a chain before the rule triggers. For example, a && b && c is a chain of length 3. 0 means always break (when the line is too long).
           */
          MinChainLength?: number;
          [k: string]: unknown | undefined;
        }[];
        [k: string]: unknown | undefined;
      };
  /**
   * clang-format 19
   *
   * If true, clang-format will always break before function definition parameters.
   */
  BreakFunctionDefinitionParameters?: boolean;
  /**
   * clang-format 19
   *
   * The template declaration breaking style to use.
   */
  BreakTemplateDeclarations?: 'Leave' | 'No' | 'MultiLine' | 'Yes' | boolean;
  /**
   * clang-format 21
   *
   * Insert a comma (if missing) or remove the comma at the end of an enum enumerator list.
   *
   * Warning: Setting this option to any value other than Leave could lead to incorrect code formatting due to clang-format’s lack of complete semantic information. As such, extra care should be taken to review code changes made by this option.
   */
  EnumTrailingComma?: 'Leave' | 'Insert' | 'Remove';
  /**
   * clang-format 20
   *
   * If true, clang-format will indent the body of an export { ... } block. This doesn’t affect the formatting of anything else related to exported declarations.
   */
  IndentExportBlock?: boolean;
  /**
   * clang-format 8
   *
   * A vector of prefixes ordered by the desired groups for Java imports.
   */
  JavaImportGroups?: string[];
  /**
   * clang-format 19
   *
   * Which empty lines are kept. See MaxEmptyLinesToKeep for how many consecutive empty lines are kept.
   */
  KeepEmptyLines?: {
    /**
     * Keep empty lines at end of file.
     */
    AtEndOfFile?: boolean;
    /**
     * Keep empty lines at start of a block.
     */
    AtStartOfBlock?: boolean;
    /**
     * Keep empty lines at start of file.
     */
    AtStartOfFile?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * clang-format 20
   *
   * Keep the form feed character if it's immediately preceded and followed by a newline.
   */
  KeepFormFeed?: boolean;
  /**
   * clang-format 21
   *
   * A vector of function-like macros whose invocations should be skipped by RemoveParentheses.
   */
  MacrosSkippedByRemoveParentheses?: string[];
  /**
   * clang-format 19
   *
   * When guessing whether a #include is the "main" include, only the include directives that use the specified character are considered.
   */
  MainIncludeChar?: 'Quote' | 'AngleBracket' | 'Any';
  /**
   * clang-format 21
   *
   * A regular expression that describes markers for turning formatting off for one line.
   */
  OneLineFormatOffRegex?: string;
  /**
   * clang-format 20
   *
   * The penalty for breaking before a member access operator (., ->).
   */
  PenaltyBreakBeforeMemberAccess?: number;
  /**
   * clang-format 20
   *
   * Remove empty lines within unwrapped lines.
   */
  RemoveEmptyLinesInUnwrappedLines?: boolean;
  /**
   * clang-format 21
   *
   * If true, a space will be inserted after the operator keyword.
   */
  SpaceAfterOperatorKeyword?: boolean;
  /**
   * clang-format 19
   *
   * The styles of the line break inside the DAGArg in TableGen.
   */
  TableGenBreakInsideDAGArg?: 'DontBreak' | 'BreakElements' | 'BreakAll';
  /**
   * clang-format 19
   *
   * Works only when TableGenBreakInsideDAGArg is not DontBreak. If any identifier is specified, this limits the line breaks by TableGenBreakInsideDAGArg option only on DAGArg values beginning with the specified identifiers.
   */
  TableGenBreakingDAGArgOperators?: string[];
  /**
   * clang-format 20
   *
   * A vector of non-keyword identifiers that should be interpreted as template names.
   *
   * A < after a template name is annotated as a template opener instead of a binary operator.
   */
  TemplateNames?: string[];
  /**
   * clang-format 20
   *
   * A vector of non-keyword identifiers that should be interpreted as variable template names.
   *
   * A ) after a variable template instantiation is not annotated as the closing parenthesis of C-style cast operator.
   */
  VariableTemplates?: string[];
  /**
   * clang-format 20
   *
   * Wrap namespace body with empty lines.
   */
  WrapNamespaceBodyWithEmptyLines?: 'Never' | 'Always' | 'Leave';
  [k: string]: unknown | undefined;
}
