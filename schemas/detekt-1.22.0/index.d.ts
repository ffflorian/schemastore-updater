/* eslint-disable */

export interface Detekt1220 {
  build?: {
    maxIssues?: number;
    excludeCorrectable?: boolean;
    weights?: {
      [k: string]: number | undefined;
    };
    [k: string]: unknown | undefined;
  };
  config?: {
    validation?: boolean;
    warningsAsErrors?: boolean;
    checkExhaustiveness?: boolean;
    excludes?: string;
    [k: string]: unknown | undefined;
  };
  processors?: {
    active?: boolean;
    exclude?: string[];
    [k: string]: unknown | undefined;
  };
  'console-reports'?: {
    active?: boolean;
    exclude?: string[];
    [k: string]: unknown | undefined;
  };
  'output-reports'?: {
    active?: boolean;
    exclude?: string[];
    [k: string]: unknown | undefined;
  };
  comments?: {
    active?: boolean;
    AbsentOrWrongFileLicense?: RuleProperties & {
      licenseTemplateFile?: string;
      licenseTemplateIsRegex?: boolean;
      [k: string]: unknown | undefined;
    };
    CommentOverPrivateFunction?: RuleProperties;
    CommentOverPrivateProperty?: RuleProperties;
    DeprecatedBlockTag?: RuleProperties;
    EndOfSentenceFormat?: RuleProperties & {
      endOfSentenceFormat?: string;
      [k: string]: unknown | undefined;
    };
    KDocReferencesNonPublicProperty?: RuleProperties;
    OutdatedDocumentation?: RuleProperties & {
      matchTypeParameters?: boolean;
      matchDeclarationsOrder?: boolean;
      allowParamOnConstructorProperties?: boolean;
      [k: string]: unknown | undefined;
    };
    UndocumentedPublicClass?: RuleProperties & {
      searchInNestedClass?: boolean;
      searchInInnerClass?: boolean;
      searchInInnerObject?: boolean;
      searchInInnerInterface?: boolean;
      searchInProtectedClass?: boolean;
      [k: string]: unknown | undefined;
    };
    UndocumentedPublicFunction?: RuleProperties & {
      searchProtectedFunction?: boolean;
      [k: string]: unknown | undefined;
    };
    UndocumentedPublicProperty?: RuleProperties & {
      searchProtectedProperty?: boolean;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  complexity?: {
    active?: boolean;
    CognitiveComplexMethod?: RuleProperties & {
      threshold?: number;
      [k: string]: unknown | undefined;
    };
    ComplexCondition?: RuleProperties & {
      threshold?: number;
      [k: string]: unknown | undefined;
    };
    ComplexInterface?: RuleProperties & {
      threshold?: number;
      includeStaticDeclarations?: boolean;
      includePrivateDeclarations?: boolean;
      ignoreOverloaded?: boolean;
      [k: string]: unknown | undefined;
    };
    CyclomaticComplexMethod?: RuleProperties & {
      threshold?: number;
      ignoreSingleWhenExpression?: boolean;
      ignoreSimpleWhenEntries?: boolean;
      ignoreNestingFunctions?: boolean;
      nestingFunctions?: string[];
      [k: string]: unknown | undefined;
    };
    LabeledExpression?: RuleProperties & {
      ignoredLabels?: string[];
      [k: string]: unknown | undefined;
    };
    LargeClass?: RuleProperties & {
      threshold?: number;
      [k: string]: unknown | undefined;
    };
    LongMethod?: RuleProperties & {
      threshold?: number;
      [k: string]: unknown | undefined;
    };
    LongParameterList?: RuleProperties & {
      functionThreshold?: number;
      constructorThreshold?: number;
      ignoreDefaultParameters?: boolean;
      ignoreDataClasses?: boolean;
      ignoreAnnotatedParameter?: string[];
      [k: string]: unknown | undefined;
    };
    MethodOverloading?: RuleProperties & {
      threshold?: number;
      [k: string]: unknown | undefined;
    };
    NamedArguments?: RuleProperties & {
      threshold?: number;
      ignoreArgumentsMatchingNames?: boolean;
      [k: string]: unknown | undefined;
    };
    NestedBlockDepth?: RuleProperties & {
      threshold?: number;
      [k: string]: unknown | undefined;
    };
    NestedScopeFunctions?: RuleProperties & {
      threshold?: number;
      functions?: string[];
      [k: string]: unknown | undefined;
    };
    ReplaceSafeCallChainWithRun?: RuleProperties;
    StringLiteralDuplication?: RuleProperties & {
      threshold?: number;
      ignoreAnnotation?: boolean;
      excludeStringsWithLessThan5Characters?: boolean;
      ignoreStringsRegex?: string;
      [k: string]: unknown | undefined;
    };
    TooManyFunctions?: RuleProperties & {
      thresholdInFiles?: number;
      thresholdInClasses?: number;
      thresholdInInterfaces?: number;
      thresholdInObjects?: number;
      thresholdInEnums?: number;
      ignoreDeprecated?: boolean;
      ignorePrivate?: boolean;
      ignoreOverridden?: boolean;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  coroutines?: {
    active?: boolean;
    GlobalCoroutineUsage?: RuleProperties;
    InjectDispatcher?: RuleProperties & {
      dispatcherNames?: string[];
      [k: string]: unknown | undefined;
    };
    RedundantSuspendModifier?: RuleProperties;
    SleepInsteadOfDelay?: RuleProperties;
    SuspendFunWithCoroutineScopeReceiver?: RuleProperties;
    SuspendFunWithFlowReturnType?: RuleProperties;
    [k: string]: unknown | undefined;
  };
  'empty-blocks'?: {
    active?: boolean;
    EmptyCatchBlock?: RuleProperties & {
      allowedExceptionNameRegex?: string;
      [k: string]: unknown | undefined;
    };
    EmptyClassBlock?: RuleProperties;
    EmptyDefaultConstructor?: RuleProperties;
    EmptyDoWhileBlock?: RuleProperties;
    EmptyElseBlock?: RuleProperties;
    EmptyFinallyBlock?: RuleProperties;
    EmptyForBlock?: RuleProperties;
    EmptyFunctionBlock?: RuleProperties & {
      ignoreOverridden?: boolean;
      [k: string]: unknown | undefined;
    };
    EmptyIfBlock?: RuleProperties;
    EmptyInitBlock?: RuleProperties;
    EmptyKtFile?: RuleProperties;
    EmptySecondaryConstructor?: RuleProperties;
    EmptyTryBlock?: RuleProperties;
    EmptyWhenBlock?: RuleProperties;
    EmptyWhileBlock?: RuleProperties;
    [k: string]: unknown | undefined;
  };
  exceptions?: {
    active?: boolean;
    ExceptionRaisedInUnexpectedLocation?: RuleProperties & {
      methodNames?: string[];
      [k: string]: unknown | undefined;
    };
    InstanceOfCheckForException?: RuleProperties;
    NotImplementedDeclaration?: RuleProperties;
    ObjectExtendsThrowable?: RuleProperties;
    PrintStackTrace?: RuleProperties;
    RethrowCaughtException?: RuleProperties;
    ReturnFromFinally?: RuleProperties & {
      ignoreLabeled?: boolean;
      [k: string]: unknown | undefined;
    };
    SwallowedException?: RuleProperties & {
      ignoredExceptionTypes?: string[];
      allowedExceptionNameRegex?: string;
      [k: string]: unknown | undefined;
    };
    ThrowingExceptionFromFinally?: RuleProperties;
    ThrowingExceptionInMain?: RuleProperties;
    ThrowingExceptionsWithoutMessageOrCause?: RuleProperties & {
      exceptions?: string[];
      [k: string]: unknown | undefined;
    };
    ThrowingNewInstanceOfSameException?: RuleProperties;
    TooGenericExceptionCaught?: RuleProperties & {
      exceptionNames?: string[];
      allowedExceptionNameRegex?: string;
      [k: string]: unknown | undefined;
    };
    TooGenericExceptionThrown?: RuleProperties & {
      exceptionNames?: string[];
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  naming?: {
    active?: boolean;
    BooleanPropertyNaming?: RuleProperties & {
      allowedPattern?: string;
      ignoreOverridden?: boolean;
      [k: string]: unknown | undefined;
    };
    ClassNaming?: RuleProperties & {
      classPattern?: string;
      [k: string]: unknown | undefined;
    };
    ConstructorParameterNaming?: RuleProperties & {
      parameterPattern?: string;
      privateParameterPattern?: string;
      excludeClassPattern?: string;
      ignoreOverridden?: boolean;
      [k: string]: unknown | undefined;
    };
    EnumNaming?: RuleProperties & {
      enumEntryPattern?: string;
      [k: string]: unknown | undefined;
    };
    ForbiddenClassName?: RuleProperties & {
      forbiddenName?: string[];
      [k: string]: unknown | undefined;
    };
    FunctionMaxLength?: RuleProperties & {
      maximumFunctionNameLength?: number;
      [k: string]: unknown | undefined;
    };
    FunctionMinLength?: RuleProperties & {
      minimumFunctionNameLength?: number;
      [k: string]: unknown | undefined;
    };
    FunctionNaming?: RuleProperties & {
      functionPattern?: string;
      excludeClassPattern?: string;
      ignoreOverridden?: boolean;
      [k: string]: unknown | undefined;
    };
    FunctionParameterNaming?: RuleProperties & {
      parameterPattern?: string;
      excludeClassPattern?: string;
      ignoreOverridden?: boolean;
      [k: string]: unknown | undefined;
    };
    InvalidPackageDeclaration?: RuleProperties & {
      rootPackage?: string;
      requireRootInDeclaration?: boolean;
      [k: string]: unknown | undefined;
    };
    LambdaParameterNaming?: RuleProperties & {
      parameterPattern?: string;
      [k: string]: unknown | undefined;
    };
    MatchingDeclarationName?: RuleProperties & {
      mustBeFirst?: boolean;
      [k: string]: unknown | undefined;
    };
    MemberNameEqualsClassName?: RuleProperties & {
      ignoreOverridden?: boolean;
      [k: string]: unknown | undefined;
    };
    NoNameShadowing?: RuleProperties;
    NonBooleanPropertyPrefixedWithIs?: RuleProperties;
    ObjectPropertyNaming?: RuleProperties & {
      constantPattern?: string;
      propertyPattern?: string;
      privatePropertyPattern?: string;
      [k: string]: unknown | undefined;
    };
    PackageNaming?: RuleProperties & {
      packagePattern?: string;
      [k: string]: unknown | undefined;
    };
    TopLevelPropertyNaming?: RuleProperties & {
      constantPattern?: string;
      propertyPattern?: string;
      privatePropertyPattern?: string;
      [k: string]: unknown | undefined;
    };
    VariableMaxLength?: RuleProperties & {
      maximumVariableNameLength?: number;
      [k: string]: unknown | undefined;
    };
    VariableMinLength?: RuleProperties & {
      minimumVariableNameLength?: number;
      [k: string]: unknown | undefined;
    };
    VariableNaming?: RuleProperties & {
      variablePattern?: string;
      privateVariablePattern?: string;
      excludeClassPattern?: string;
      ignoreOverridden?: boolean;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  performance?: {
    active?: boolean;
    ArrayPrimitive?: RuleProperties;
    CouldBeSequence?: RuleProperties & {
      threshold?: number;
      [k: string]: unknown | undefined;
    };
    ForEachOnRange?: RuleProperties;
    SpreadOperator?: RuleProperties;
    UnnecessaryPartOfBinaryExpression?: RuleProperties;
    UnnecessaryTemporaryInstantiation?: RuleProperties;
    [k: string]: unknown | undefined;
  };
  'potential-bugs'?: {
    active?: boolean;
    AvoidReferentialEquality?: RuleProperties & {
      forbiddenTypePatterns?: string[];
      [k: string]: unknown | undefined;
    };
    CastToNullableType?: RuleProperties;
    Deprecation?: RuleProperties;
    DontDowncastCollectionTypes?: RuleProperties;
    DoubleMutabilityForCollection?: RuleProperties & {
      mutableTypes?: string[];
      [k: string]: unknown | undefined;
    };
    ElseCaseInsteadOfExhaustiveWhen?: RuleProperties;
    EqualsAlwaysReturnsTrueOrFalse?: RuleProperties;
    EqualsWithHashCodeExist?: RuleProperties;
    ExitOutsideMain?: RuleProperties;
    ExplicitGarbageCollectionCall?: RuleProperties;
    HasPlatformType?: RuleProperties;
    IgnoredReturnValue?: RuleProperties & {
      restrictToConfig?: boolean;
      returnValueAnnotations?: string[];
      ignoreReturnValueAnnotations?: string[];
      returnValueTypes?: string[];
      ignoreFunctionCall?: string[];
      [k: string]: unknown | undefined;
    };
    ImplicitDefaultLocale?: RuleProperties;
    ImplicitUnitReturnType?: RuleProperties & {
      allowExplicitReturnType?: boolean;
      [k: string]: unknown | undefined;
    };
    InvalidRange?: RuleProperties;
    IteratorHasNextCallsNextMethod?: RuleProperties;
    IteratorNotThrowingNoSuchElementException?: RuleProperties;
    LateinitUsage?: RuleProperties & {
      ignoreOnClassesPattern?: string;
      [k: string]: unknown | undefined;
    };
    MapGetWithNotNullAssertionOperator?: RuleProperties;
    MissingPackageDeclaration?: RuleProperties;
    NullCheckOnMutableProperty?: RuleProperties;
    NullableToStringCall?: RuleProperties;
    UnconditionalJumpStatementInLoop?: RuleProperties;
    UnnecessaryNotNullCheck?: RuleProperties;
    UnnecessaryNotNullOperator?: RuleProperties;
    UnnecessarySafeCall?: RuleProperties;
    UnreachableCatchBlock?: RuleProperties;
    UnreachableCode?: RuleProperties;
    UnsafeCallOnNullableType?: RuleProperties;
    UnsafeCast?: RuleProperties;
    UnusedUnaryOperator?: RuleProperties;
    UselessPostfixExpression?: RuleProperties;
    WrongEqualsTypeParameter?: RuleProperties;
    [k: string]: unknown | undefined;
  };
  style?: {
    active?: boolean;
    AlsoCouldBeApply?: RuleProperties;
    CanBeNonNullable?: RuleProperties;
    CascadingCallWrapping?: RuleProperties & {
      includeElvis?: boolean;
      [k: string]: unknown | undefined;
    };
    ClassOrdering?: RuleProperties;
    CollapsibleIfStatements?: RuleProperties;
    DataClassContainsFunctions?: RuleProperties & {
      conversionFunctionPrefix?: string[];
      [k: string]: unknown | undefined;
    };
    DataClassShouldBeImmutable?: RuleProperties;
    DestructuringDeclarationWithTooManyEntries?: RuleProperties & {
      maxDestructuringEntries?: number;
      [k: string]: unknown | undefined;
    };
    EqualsNullCall?: RuleProperties;
    EqualsOnSignatureLine?: RuleProperties;
    ExplicitCollectionElementAccessMethod?: RuleProperties;
    ExplicitItLambdaParameter?: RuleProperties;
    ExpressionBodySyntax?: RuleProperties & {
      includeLineWrapping?: boolean;
      [k: string]: unknown | undefined;
    };
    ForbiddenComment?: RuleProperties & {
      values?: string[];
      allowedPatterns?: string;
      customMessage?: string;
      [k: string]: unknown | undefined;
    };
    ForbiddenImport?: RuleProperties & {
      imports?: {
        value: string;
        reason?: string;
        [k: string]: unknown | undefined;
      }[];
      forbiddenPatterns?: string;
      [k: string]: unknown | undefined;
    };
    ForbiddenMethodCall?: RuleProperties & {
      methods?: {
        value: string;
        reason?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    };
    ForbiddenSuppress?: RuleProperties & {
      rules?: string[];
      [k: string]: unknown | undefined;
    };
    ForbiddenVoid?: RuleProperties & {
      ignoreOverridden?: boolean;
      ignoreUsageInGenerics?: boolean;
      [k: string]: unknown | undefined;
    };
    FunctionOnlyReturningConstant?: RuleProperties & {
      ignoreOverridableFunction?: boolean;
      ignoreActualFunction?: boolean;
      excludedFunctions?: string[];
      [k: string]: unknown | undefined;
    };
    LoopWithTooManyJumpStatements?: RuleProperties & {
      maxJumpCount?: number;
      [k: string]: unknown | undefined;
    };
    MagicNumber?: RuleProperties & {
      ignoreNumbers?: string[];
      ignoreHashCodeFunction?: boolean;
      ignorePropertyDeclaration?: boolean;
      ignoreLocalVariableDeclaration?: boolean;
      ignoreConstantDeclaration?: boolean;
      ignoreCompanionObjectPropertyDeclaration?: boolean;
      ignoreAnnotation?: boolean;
      ignoreNamedArgument?: boolean;
      ignoreEnums?: boolean;
      ignoreRanges?: boolean;
      ignoreExtensionFunctions?: boolean;
      [k: string]: unknown | undefined;
    };
    MandatoryBracesIfStatements?: RuleProperties;
    MandatoryBracesLoops?: RuleProperties;
    MaxChainedCallsOnSameLine?: RuleProperties & {
      maxChainedCalls?: number;
      [k: string]: unknown | undefined;
    };
    MaxLineLength?: RuleProperties & {
      maxLineLength?: number;
      excludePackageStatements?: boolean;
      excludeImportStatements?: boolean;
      excludeCommentStatements?: boolean;
      excludeRawStrings?: boolean;
      [k: string]: unknown | undefined;
    };
    MayBeConst?: RuleProperties;
    ModifierOrder?: RuleProperties;
    MultilineLambdaItParameter?: RuleProperties;
    MultilineRawStringIndentation?: RuleProperties & {
      indentSize?: number;
      [k: string]: unknown | undefined;
    };
    NestedClassesVisibility?: RuleProperties;
    NewLineAtEndOfFile?: RuleProperties;
    NoTabs?: RuleProperties;
    NullableBooleanCheck?: RuleProperties;
    ObjectLiteralToLambda?: RuleProperties;
    OptionalAbstractKeyword?: RuleProperties;
    OptionalUnit?: RuleProperties;
    OptionalWhenBraces?: RuleProperties;
    PreferToOverPairSyntax?: RuleProperties;
    ProtectedMemberInFinalClass?: RuleProperties;
    RedundantExplicitType?: RuleProperties;
    RedundantHigherOrderMapUsage?: RuleProperties;
    RedundantVisibilityModifierRule?: RuleProperties;
    ReturnCount?: RuleProperties & {
      max?: number;
      excludedFunctions?: string[];
      excludeLabeled?: boolean;
      excludeReturnFromLambda?: boolean;
      excludeGuardClauses?: boolean;
      [k: string]: unknown | undefined;
    };
    SafeCast?: RuleProperties;
    SerialVersionUIDInSerializableClass?: RuleProperties;
    SpacingBetweenPackageAndImports?: RuleProperties;
    ThrowsCount?: RuleProperties & {
      max?: number;
      excludeGuardClauses?: boolean;
      [k: string]: unknown | undefined;
    };
    TrailingWhitespace?: RuleProperties;
    TrimMultilineRawString?: RuleProperties;
    UnderscoresInNumericLiterals?: RuleProperties & {
      acceptableLength?: number;
      allowNonStandardGrouping?: boolean;
      [k: string]: unknown | undefined;
    };
    UnnecessaryAbstractClass?: RuleProperties;
    UnnecessaryAnnotationUseSiteTarget?: RuleProperties;
    UnnecessaryApply?: RuleProperties;
    UnnecessaryBackticks?: RuleProperties;
    UnnecessaryFilter?: RuleProperties;
    UnnecessaryInheritance?: RuleProperties;
    UnnecessaryInnerClass?: RuleProperties;
    UnnecessaryLet?: RuleProperties;
    UnnecessaryParentheses?: RuleProperties & {
      allowForUnclearPrecedence?: boolean;
      [k: string]: unknown | undefined;
    };
    UntilInsteadOfRangeTo?: RuleProperties;
    UnusedImports?: RuleProperties;
    UnusedPrivateClass?: RuleProperties;
    UnusedPrivateMember?: RuleProperties & {
      allowedNames?: string;
      [k: string]: unknown | undefined;
    };
    UseAnyOrNoneInsteadOfFind?: RuleProperties;
    UseArrayLiteralsInAnnotations?: RuleProperties;
    UseCheckNotNull?: RuleProperties;
    UseCheckOrError?: RuleProperties;
    UseDataClass?: RuleProperties & {
      allowVars?: boolean;
      [k: string]: unknown | undefined;
    };
    UseEmptyCounterpart?: RuleProperties;
    UseIfEmptyOrIfBlank?: RuleProperties;
    UseIfInsteadOfWhen?: RuleProperties;
    UseIsNullOrEmpty?: RuleProperties;
    UseOrEmpty?: RuleProperties;
    UseRequire?: RuleProperties;
    UseRequireNotNull?: RuleProperties;
    UseSumOfInsteadOfFlatMapSize?: RuleProperties;
    UselessCallOnNotNull?: RuleProperties;
    UtilityClassWithPublicConstructor?: RuleProperties;
    VarCouldBeVal?: RuleProperties & {
      ignoreLateinitVar?: boolean;
      [k: string]: unknown | undefined;
    };
    WildcardImport?: RuleProperties & {
      excludeImports?: string[];
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  formatting?: {
    active?: boolean;
    android?: boolean;
    autoCorrect?: boolean;
    AnnotationOnSeparateLine?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    AnnotationSpacing?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    ArgumentListWrapping?: RuleProperties & {
      autoCorrect?: boolean;
      indentSize?: number;
      maxLineLength?: number;
      [k: string]: unknown | undefined;
    };
    BlockCommentInitialStarAlignment?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    ChainWrapping?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    CommentSpacing?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    CommentWrapping?: RuleProperties & {
      autoCorrect?: boolean;
      indentSize?: number;
      [k: string]: unknown | undefined;
    };
    DiscouragedCommentLocation?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    EnumEntryNameCase?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    Filename?: RuleProperties;
    FinalNewline?: RuleProperties & {
      autoCorrect?: boolean;
      insertFinalNewLine?: boolean;
      [k: string]: unknown | undefined;
    };
    FunKeywordSpacing?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    FunctionReturnTypeSpacing?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    FunctionSignature?: RuleProperties & {
      autoCorrect?: boolean;
      forceMultilineWhenParameterCountGreaterOrEqualThan?: number;
      functionBodyExpressionWrapping?: string;
      maxLineLength?: number;
      indentSize?: number;
      [k: string]: unknown | undefined;
    };
    FunctionStartOfBodySpacing?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    FunctionTypeReferenceSpacing?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    ImportOrdering?: RuleProperties & {
      autoCorrect?: boolean;
      layout?: string;
      [k: string]: unknown | undefined;
    };
    Indentation?: RuleProperties & {
      autoCorrect?: boolean;
      indentSize?: number;
      [k: string]: unknown | undefined;
    };
    KdocWrapping?: RuleProperties & {
      autoCorrect?: boolean;
      indentSize?: number;
      [k: string]: unknown | undefined;
    };
    MaximumLineLength?: RuleProperties & {
      maxLineLength?: number;
      ignoreBackTickedIdentifier?: boolean;
      [k: string]: unknown | undefined;
    };
    ModifierListSpacing?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    ModifierOrdering?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    MultiLineIfElse?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    NoBlankLineBeforeRbrace?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    NoBlankLinesInChainedMethodCalls?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    NoConsecutiveBlankLines?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    NoEmptyClassBody?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    NoEmptyFirstLineInMethodBlock?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    NoLineBreakAfterElse?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    NoLineBreakBeforeAssignment?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    NoMultipleSpaces?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    NoSemicolons?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    NoTrailingSpaces?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    NoUnitReturn?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    NoUnusedImports?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    NoWildcardImports?: RuleProperties & {
      packagesToUseImportOnDemandProperty?: string;
      [k: string]: unknown | undefined;
    };
    NullableTypeSpacing?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    PackageName?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    ParameterListSpacing?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    ParameterListWrapping?: RuleProperties & {
      autoCorrect?: boolean;
      maxLineLength?: number;
      [k: string]: unknown | undefined;
    };
    SpacingAroundAngleBrackets?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    SpacingAroundColon?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    SpacingAroundComma?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    SpacingAroundCurly?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    SpacingAroundDot?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    SpacingAroundDoubleColon?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    SpacingAroundKeyword?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    SpacingAroundOperators?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    SpacingAroundParens?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    SpacingAroundRangeOperator?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    SpacingAroundUnaryOperator?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    SpacingBetweenDeclarationsWithAnnotations?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    SpacingBetweenDeclarationsWithComments?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    SpacingBetweenFunctionNameAndOpeningParenthesis?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    StringTemplate?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    TrailingCommaOnCallSite?: RuleProperties & {
      autoCorrect?: boolean;
      useTrailingCommaOnCallSite?: boolean;
      [k: string]: unknown | undefined;
    };
    TrailingCommaOnDeclarationSite?: RuleProperties & {
      autoCorrect?: boolean;
      useTrailingCommaOnDeclarationSite?: boolean;
      [k: string]: unknown | undefined;
    };
    TypeArgumentListSpacing?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    TypeParameterListSpacing?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    UnnecessaryParenthesesBeforeTrailingLambda?: RuleProperties & {
      autoCorrect?: boolean;
      [k: string]: unknown | undefined;
    };
    Wrapping?: RuleProperties & {
      autoCorrect?: boolean;
      indentSize?: number;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  libraries?: {
    active?: boolean;
    ForbiddenPublicDataClass?: RuleProperties & {
      ignorePackages?: string[];
      [k: string]: unknown | undefined;
    };
    LibraryCodeMustSpecifyReturnType?: RuleProperties;
    LibraryEntitiesShouldNotBePublic?: RuleProperties;
    [k: string]: unknown | undefined;
  };
  ruleauthors?: {
    active?: boolean;
    UseEntityAtName?: RuleProperties;
    ViolatesTypeResolutionRequirements?: RuleProperties;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface RuleProperties {
  active?: boolean;
  excludes?: string[];
  ignoreAnnotated?: string[];
  ignoreFunction?: string[];
  [k: string]: unknown | undefined;
}
