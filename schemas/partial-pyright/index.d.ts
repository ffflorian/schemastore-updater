/* eslint-disable */

export type ValueOfConstantBooleanOrString = string;
export type ValueOfConstantBooleanOrString1 = boolean;
/**
 * Specifies the default rule set to use. Some rules can be overridden using additional configuration flags documented below. If set to `off`, all type-checking rules are disabled, but Python syntax and semantic errors are still reported.
 */
export type SpecifiesTheDefaultRuleSetToUseForTypeChecking = 'off' | 'basic' | 'standard' | 'strict';
/**
 * Disables legacy behavior where `bytearray` and `memoryview` are considered subtypes of bytes. PEP 688 deprecates this behavior, but this switch is provided to restore the older behavior.
 */
export type DoNotTreatBytearrayAndMemoryviewAsImplicitSubtypesOfBytes = boolean;
/**
 * When inferring the type of a list, use strict type assumptions. For example, the expression `[1, 'a', 3.4]` could be inferred to be of type `list[Any]` or `list[int | str | float]`. If this setting is `true`, it will use the latter (stricter) type.
 */
export type InferStrictTypesForListExpressions = boolean;
/**
 * When inferring the type of a set, use strict type assumptions. For example, the expression `{1, 'a', 3.4}` could be inferred to be of type `set[Any]` or `set[int | str | float]`. If this setting is `true`, it will use the latter (stricter) type.
 */
export type InferStrictTypesForSetExpressions = boolean;
/**
 * When inferring the type of a dictionary's keys and values, use strict type assumptions. For example, the expression `{'a': 1, 'b': 'a'}` could be inferred to be of type `dict[str, Any]` or `dict[str, int | str]`. If this setting is `true`, it will use the latter (stricter) type.
 */
export type InferStrictTypesForDictionaryExpressions = boolean;
/**
 * Analyze and report errors for functions and methods that have no type annotations for input parameters or return types.
 */
export type AnalyzeAndReportDiagnosticsForFunctionsThatHaveNoAnnotations = boolean;
/**
 * PEP 484 indicates that when a function parameter is assigned a default value of `None`, its type should implicitly be `Optional` even if the explicit type is not. When enabled, this rule requires that parameter type annotations use `Optional` explicitly in this case.
 */
export type AllowImplicitOptionalWhenDefaultParameterValueIsNone = boolean;
/**
 * Enables a set of experimental (mostly undocumented) features that correspond to proposed or exploratory changes to the Python typing standard. These features will likely change or be removed, so they should not be used except for experimentation purposes.
 */
export type EnableTheUseOfExperimentalFeaturesThatAreNotPartOfThePythonTypingSpec = boolean;
/**
 * PEP 484 defines support for `# type: ignore` comments. This switch enables or disables support for these comments. This does not affect `# pyright: ignore` comments.
 */
export type AllowTypeIgnoreComments = boolean;
/**
 * If enabled, code that is determined to be unreachable by type analysis is reported using a tagged hint. This setting does not affect code that is determined to be unreachable independent of type analysis; such code is always reported as unreachable using a tagged hint. This setting also has no effect when using the command-line version of pyright because it never emits tagged hints for unreachable code.
 */
export type IdentifyCodeDeterminedToBeUnreachableThroughTypeAnalysis = boolean;
/**
 * PEP 585 indicates that aliases to types in standard collections that were introduced solely to support generics are deprecated as of Python 3.9. This switch controls whether these are treated as deprecated. This applies only when `pythonVersion` is 3.9 or newer. The default value for this setting is `false` but may be switched to `true` in the future.
 */
export type TreatTypingSpecificAliasesToStandardTypesAsDeprecated = boolean;
/**
 * Generate or suppress diagnostics for general type inconsistencies, unsupported operations, argument/parameter mismatches, etc. This covers all of the basic type-checking rules not covered by other rules. It does not include syntax errors.
 */
export type ReportGeneralTypeIssues = Diagnostic;
export type Diagnostic = 'none' | 'information' | 'warning' | 'error' | true | false;
/**
 * Generate or suppress diagnostics for properties where the type of the value passed to the setter is not assignable to the value returned by the getter. Such mismatches violate the intended use of properties, which are meant to act like variables.
 */
export type ReportPropertyTypeMismatch = Diagnostic;
/**
 * Generate or suppress diagnostics for non-standard member accesses for functions.
 */
export type ReportFunctionMemberAccess = Diagnostic;
/**
 * Generate or suppress diagnostics for imports that have no corresponding imported python file or type stub file.
 */
export type ReportMissingImports = Diagnostic;
/**
 * Generate or suppress diagnostics for imports that have no corresponding source file. This happens when a type stub is found, but the module source file was not found, indicating that the code may fail at runtime when using this execution environment. Type checking will be done using the type stub.
 */
export type ReportMissingModuleSource = Diagnostic;
/**
 * Generate or suppress diagnostics for type annotations that use invalid type expression forms or are semantically invalid.
 */
export type ReportInvalidTypeForm = Diagnostic;
/**
 * Generate or suppress diagnostics for imports that have no corresponding type stub file (either a typeshed file or a custom type stub). The type checker requires type stubs to do its best job at analysis.
 */
export type ReportMissingTypeStubs = Diagnostic;
/**
 * Generate or suppress diagnostics for cyclical import chains. These are not errors in Python, but they do slow down type analysis and often hint at architectural layering issues. Generally, they should be avoided. Note that there are import cycles in the typeshed stdlib typestub files that are ignored by this setting.
 */
export type ReportImportCycles = Diagnostic;
/**
 * Generate or suppress diagnostics for an imported symbol that is not referenced within that file.
 */
export type ReportUnusedImport = Diagnostic;
/**
 * Generate or suppress diagnostics for a class with a private name (starting with an underscore) that is not accessed.
 */
export type ReportUnusedClass = Diagnostic;
/**
 * Generate or suppress diagnostics for a function or method with a private name (starting with an underscore) that is not accessed.
 */
export type ReportUnusedFunction = Diagnostic;
/**
 * Generate or suppress diagnostics for a variable that is not accessed. Variables whose names begin with an underscore are exempt from this check.
 */
export type ReportUnusedVariable = Diagnostic;
/**
 * Generate or suppress diagnostics for an imported symbol or module that is imported more than once.
 */
export type ReportDuplicateImport = Diagnostic;
/**
 * Generate or suppress diagnostics for a wildcard import from an external library. The use of this language feature is highly discouraged and can result in bugs when the library is updated.
 */
export type ReportWildcardImportFromLibrary = Diagnostic;
/**
 * Generate or suppress diagnostics for the attempted instantiate an abstract or protocol class or use of an abstract method.
 */
export type ReportAbstractUsage = Diagnostic;
/**
 * Generate or suppress diagnostics for argument type incompatibilities when evaluating a call expression.
 */
export type ReportArgumentType = Diagnostic;
/**
 * Generate or suppress diagnostics for a type mismatch detected by the `typing.assert_type` call.
 */
export type ReportAssertTypeFailure = Diagnostic;
/**
 * Generate or suppress diagnostics for assignment type incompatibility.
 */
export type ReportAssignmentType = Diagnostic;
/**
 * Generate or suppress diagnostics related to attribute accesses.
 */
export type ReportAttributeAccessIssue = Diagnostic;
/**
 * Generate or suppress diagnostics related to call expressions and arguments passed to a call target.
 */
export type ReportCallIssue = Diagnostic;
/**
 * Generate or suppress diagnostics for an overloaded function that has overload signatures that are inconsistent with each other or with the implementation.
 */
export type ReportInconsistentOverload = Diagnostic;
/**
 * Generate or suppress diagnostics related to index operations and expressions.
 */
export type ReportIndexIssue = Diagnostic;
/**
 * Generate or suppress diagnostics for invalid type argument usage.
 */
export type ReportInvalidTypeArguments = Diagnostic;
/**
 * Generate or suppress diagnostics for an overloaded function or method if the implementation is not provided.
 */
export type ReportNoOverloadImplementation = Diagnostic;
/**
 * Generate or suppress diagnostics related to the use of unary or binary operators (like `*` or `not`).
 */
export type ReportOperatorIssue = Diagnostic;
/**
 * Generate or suppress diagnostics for an attempt to subscript (index) a variable with an `Optional` type.
 */
export type ReportOptionalSubscript = Diagnostic;
/**
 * Generate or suppress diagnostics for an attempt to access a member of a variable with an `Optional` type.
 */
export type ReportOptionalMemberAccess = Diagnostic;
/**
 * Generate or suppress diagnostics for an attempt to call a variable with an `Optional` type.
 */
export type ReportOptionalCall = Diagnostic;
/**
 * Generate or suppress diagnostics for an attempt to use an `Optional` type as an iterable value (e.g. within a `for` statement).
 */
export type ReportOptionalIterable = Diagnostic;
/**
 * Generate or suppress diagnostics for an attempt to use an `Optional` type as a context manager (as a parameter to a `with` statement).
 */
export type ReportOptionalContextManager = Diagnostic;
/**
 * Generate or suppress diagnostics for an attempt to use an `Optional` type as an operand to a unary operator (like `~`) or the left-hand operator of a binary operator (like `*` or `<<`).
 */
export type ReportOptionalOperand = Diagnostic;
/**
 * Generate or suppress diagnostics for a symbol that has more than one type declaration.
 */
export type ReportRedeclaration = Diagnostic;
/**
 * Generate or suppress diagnostics related to function return type compatibility.
 */
export type ReportReturnType = Diagnostic;
/**
 * Generate or suppress diagnostics for an attempt to access a non-required field within a `TypedDict` without first checking whether it is present.
 */
export type ReportTypedDictNotRequiredAccess = Diagnostic;
/**
 * Generate or suppress diagnostics for function decorators that have no type annotations. These obscure the function type, defeating many type analysis features.
 */
export type ReportUntypedFunctionDecorator = Diagnostic;
/**
 * Generate or suppress diagnostics for class decorators that have no type annotations. These obscure the class type, defeating many type analysis features.
 */
export type ReportUntypedClassDecorator = Diagnostic;
/**
 * Generate or suppress diagnostics for base classes whose type cannot be determined statically. These obscure the class type, defeating many type analysis features.
 */
export type ReportUntypedBaseClass = Diagnostic;
/**
 * Generate or suppress diagnostics when `namedtuple` is used rather than `NamedTuple`. The former contains no type information, whereas the latter does.
 */
export type ReportUntypedNamedTuple = Diagnostic;
/**
 * Generate or suppress diagnostics for incorrect usage of private or protected variables or functions. Protected class members begin with a single underscore (`_`) and can be accessed only by subclasses. Private class members begin with a double underscore but do not end in a double underscore and can be accessed only within the declaring class. Variables and functions declared outside of a class are considered private if their names start with either a single or double underscore, and they cannot be accessed outside of the declaring module.
 */
export type ReportPrivateUsage = Diagnostic;
/**
 * Prior to Python 3.5, the grammar did not support type annotations, so types needed to be specified using type comments. Python 3.5 eliminated the need for function type comments, and Python 3.6 eliminated the need for variable type comments. Future versions of Python will likely deprecate all support for type comments. If enabled, this check will flag any type comment usage unless it is required for compatibility with the specified language version.
 */
export type ReportTypeCommentUsage = Diagnostic;
/**
 * Generate or suppress diagnostics for use of a symbol from a `py.typed` module that is not meant to be exported from that module.
 */
export type ReportPrivateImportUsage = Diagnostic;
/**
 * Generate or suppress diagnostics for attempts to redefine variables whose names are all-caps with underscores and numerals.
 */
export type ReportConstantRedefinition = Diagnostic;
/**
 * Generate or suppress diagnostics for use of a class or function that has been marked as deprecated.
 */
export type ReportDeprecated = Diagnostic;
/**
 * Generate or suppress diagnostics for methods that override a method of the same name in a base class in an incompatible manner (wrong number of parameters, incompatible parameter types, or incompatible return type).
 */
export type ReportIncompatibleMethodOverride = Diagnostic;
/**
 * Generate or suppress diagnostics for class variable declarations that override a symbol of the same name in a base class with a type that is incompatible with the base class symbol type.
 */
export type ReportIncompatibleVariableOverride = Diagnostic;
/**
 * Generate or suppress diagnostics when an `__init__` method signature is inconsistent with a `__new__` signature.
 */
export type ReportInconsistentConstructor = Diagnostic;
/**
 * Generate or suppress diagnostics for function overloads that overlap in signature and obscure each other or have incompatible return types.
 */
export type ReportOverlappingOverload = Diagnostic;
/**
 * Generate or suppress diagnostics for variables that are possibly unbound on some code paths.
 */
export type ReportPossiblyUnboundVariable = Diagnostic;
/**
 * Generate or suppress diagnostics for `__init__`, `__init_subclass__`, `__enter__` and `__exit__` methods in a subclass that fail to call through to the same-named method on a base class.
 */
export type ReportMissingSuperCall = Diagnostic;
/**
 * Generate or suppress diagnostics for instance variables within a class that are not initialized or declared within the class body or the `__init__` method.
 */
export type ReportUninitializedInstanceVariable = Diagnostic;
/**
 * Generate or suppress diagnostics for invalid escape sequences used within string literals. The Python specification indicates that such sequences will generate a syntax error in future versions.
 */
export type ReportInvalidStringEscapeSequence = Diagnostic;
/**
 * Generate or suppress diagnostics for input or return parameters for functions or methods that have an unknown type.
 */
export type ReportUnknownParameterType = Diagnostic;
/**
 * Generate or suppress diagnostics for call arguments for functions or methods that have an unknown type.
 */
export type ReportUnknownArgumentType = Diagnostic;
/**
 * Generate or suppress diagnostics for input or return parameters for lambdas that have an unknown type.
 */
export type ReportUnknownLambdaType = Diagnostic;
/**
 * Generate or suppress diagnostics for variables that have an unknown type.
 */
export type ReportUnknownVariableType = Diagnostic;
/**
 * Generate or suppress diagnostics for class or instance variables that have an unknown type.
 */
export type ReportUnknownMemberType = Diagnostic;
/**
 * Generate or suppress diagnostics for input parameters for functions or methods that are missing a type annotation. The `self` and `cls` parameters used within methods are exempt from this check.
 */
export type ReportMissingParameterType = Diagnostic;
/**
 * Generate or suppress diagnostics when a generic class is used without providing explicit or implicit type arguments.
 */
export type ReportMissingTypeArgument = Diagnostic;
/**
 * Generate or suppress diagnostics when a `TypeVar` is used inappropriately (e.g. if a `TypeVar` appears only once) within a generic function signature.
 */
export type ReportInvalidTypeVarUse = Diagnostic;
/**
 * Generate or suppress diagnostics for function calls, list expressions, set expressions, or dictionary expressions within a default value initialization expression. Such calls can mask expensive operations that are performed at module initialization time.
 */
export type ReportCallInDefaultInitializer = Diagnostic;
/**
 * Generate or suppress diagnostics for `isinstance` or `issubclass` calls where the result is statically determined to be always true or always false. Such calls are often indicative of a programming error.
 */
export type ReportUnnecessaryIsInstance = Diagnostic;
/**
 * Generate or suppress diagnostics for `cast` calls that are statically determined to be unnecessary. Such calls are sometimes indicative of a programming error.
 */
export type ReportUnnecessaryCast = Diagnostic;
/**
 * Generate or suppress diagnostics for `==` or `!=` comparisons or other conditional expressions that are statically determined to always evaluate to `False` or `True`. Such comparisons are sometimes indicative of a programming error. Also reports `case` clauses in a `match` statement that can be statically determined to never match (with exception of the `_` wildcard pattern, which is exempted).
 */
export type ReportUnnecessaryComparison = Diagnostic;
/**
 * Generate or suppress diagnostics for `in` operations that are statically determined to always evaluate to `False` or `True`. Such operations are sometimes indicative of a programming error.
 */
export type ReportUnnecessaryContains = Diagnostic;
/**
 * Generate or suppress diagnostics for `assert` statement that will provably always assert because its first argument is a parenthesized tuple (for example, `assert (v > 0, "Bad value")` when the intent was probably `assert v > 0, "Bad value"`). This is a common programming error.
 */
export type ReportAssertAlwaysTrue = Diagnostic;
/**
 * Generate or suppress diagnostics for a missing or misnamed `self` parameter in instance methods and `cls` parameter in class methods. Instance methods in metaclasses (classes that derive from `type`) are allowed to use `cls` for instance methods.
 */
export type ReportSelfClsParameterName = Diagnostic;
/**
 * Generate or suppress diagnostics for two or more string literals that follow each other, indicating an implicit concatenation. This is considered a bad practice and often masks bugs such as missing commas.
 */
export type ReportImplicitStringConcatenation = Diagnostic;
/**
 * Generate or suppress diagnostics for unbound variables.
 */
export type ReportUnboundVariable = Diagnostic;
/**
 * Generate or suppress diagnostics for the use of an unhashable object in a container that requires hashability.
 */
export type ReportUnhashable = Diagnostic;
/**
 * Generate or suppress diagnostics for undefined variables.
 */
export type ReportUndefinedVariable = Diagnostic;
/**
 * Generate or suppress diagnostics for statements that are syntactically correct but have no purpose within a type stub file.
 */
export type ReportInvalidStubStatement = Diagnostic;
/**
 * Generate or suppress diagnostics for a module-level `__getattr__` call in a type stub file, indicating that it is incomplete.
 */
export type ReportIncompleteStub = Diagnostic;
/**
 * Generate or suppress diagnostics for statements that define or manipulate `__all__` in a way that is not allowed by a static type checker, thus rendering the contents of `__all__` to be unknown or incorrect. Also reports names within the `__all__` list that are not present in the module namespace.
 */
export type ReportUnsupportedDunderAll = Diagnostic;
/**
 * Generate or suppress diagnostics for call statements whose return value is not used in any way and is not `None`.
 */
export type ReportUnusedCallResult = Diagnostic;
/**
 * Generate or suppress diagnostics for call statements whose return value is not used in any way and is a `Coroutine`. This identifies a common error where an `await` keyword is mistakenly omitted.
 */
export type ReportUnusedCoroutine = Diagnostic;
/**
 * Generate or suppress diagnostics for an `except` clause that will never be reached.
 */
export type ReportUnusedExcept = Diagnostic;
/**
 * Generate or suppress diagnostics for simple expressions whose results are not used in any way.
 */
export type ReportUnusedExpression = Diagnostic;
/**
 * Generate or suppress diagnostics for a `# type: ignore` or `# pyright: ignore` comment that would have no effect if removed.
 */
export type ReportUnnecessaryTypeIgnoreComment = Diagnostic;
/**
 * Generate or suppress diagnostics for a `match` statement that does not provide cases that exhaustively match against all potential types of the target expression.
 */
export type ReportMatchNotExhaustive = Diagnostic;
/**
 * Generate or suppress diagnostics for code that is determined to be structurally unreachable or unreachable by type analysis.
 */
export type ReportUnreachable = Diagnostic;
/**
 * Generate or suppress diagnostics for overridden methods in a class that are missing an explicit `@override` decorator.
 */
export type ReportImplicitOverride = Diagnostic;
/**
 * Additional search paths that will be used when searching for modules imported by files. Each entry may contain glob patterns (`*`, `**`, `?`), which are expanded to matching directories in a deterministic order; see Extra path glob expansion (https://microsoft.github.io/pyright/#/import-resolution?id=extra-path-glob-expansion).
 *
 * Items: Additional import search resolution path
 */
export type AdditionalImportSearchResolutionPaths = string[];
/**
 * Specifies the version of Python that will be used to execute the source code. The version should be specified as a string in the format `M.m` where `M` is the major version and `m` is the minor (e.g. `3.0` or `3.6`). If a version is provided, pyright will generate errors if the source code makes use of language features that are not supported in that version. It will also tailor its use of type stub files, which conditionalizes type definitions based on the version. If no version is specified, pyright will use the version of the current python interpreter, if one is present.
 */
export type PythonVersionToAssumeDuringTypeAnalysis = string;
/**
 * Specifies the target platform that will be used to execute the source code. Should be one of `Windows`, `Darwin`, `Linux`, `iOS`, `Android`, or `All`. If specified, pyright will tailor its use of type stub files, which conditionalize type definitions based on the platform. If no platform is specified, pyright will use the current platform.
 */
export type PythonPlatformToAssumeDuringTypeAnalysis = 'Windows' | 'Darwin' | 'Linux' | 'iOS' | 'Android' | 'All';
/**
 * Specifies a list of execution environments. Execution environments are searched from start to finish by comparing the path of a source file with the root path specified in the execution environment.
 */
export type AnalysisSettingsToUseForSpecifiedSubdirectoriesOfCode =
  AnalysisSettingsToUseForSpecifiedSubdirectoriesOfCode1[];

/**
 * Pyright Configuration Schema
 */
export interface PartialPyright {
  /**
   * Path to configuration file that this configuration extends
   *
   * Path to another `.json` or `.toml` file that is used as a "base configuration", allowing this configuration to inherit configuration settings. Top-level keys within this configuration overwrite top-level keys in the base configuration. Multiple levels of inheritance are supported. Relative paths specified in a configuration file are resolved relative to the location of that configuration file.
   */
  extends?: string;
  /**
   * Files and directories included in type analysis
   *
   * Paths of directories or files that should be considered part of the project. If no paths are specified, pyright defaults to the directory that contains the config file. Paths may contain wildcard characters: `**` (a directory or multiple levels of directories), `*` (a sequence of zero or more characters), or `?` (a single character). If no include paths are specified, the root path for the workspace is assumed.
   *
   * Items: File or directory to include in type analysis
   */
  include?: string[];
  /**
   * Files and directories excluded from type analysis
   *
   * Paths of directories or files that should not be considered part of the project. These override the directories and files that `include` matched, allowing specific subdirectories to be excluded. Note that files in the exclude paths may still be included in the analysis if they are referenced (imported) by source files that are not excluded. Paths may contain wildcard characters `**` (a directory or multiple levels of directories), `*` (a sequence of zero or more characters), or `?` (a single character). By default Pyright also excludes the following: `** /node_modules`, `** /__pycache__`, `** /.*` (hidden directories); Pylance additionally excludes auto-detected virtual environment directories. Any paths you specify here are added on top of these defaults rather than replacing them, and the defaults take precedence over `include` (so a directory auto-detected as a virtual environment stays excluded even if it is explicitly included). In Pylance these built-in excludes can be turned off with the `python.analysis.useDefaultExcludes` setting. For more detail on Python environment specification and discovery, refer to the import resolution (https://microsoft.github.io/pyright/#/import-resolution?id=configuring-your-python-environment) documentation.
   *
   * Items: File or directory to exclude from type analysis
   */
  exclude?: string[];
  /**
   * Apply built-in excludes and automatically exclude virtual environment directories
   *
   * Controls whether built-in exclude patterns and virtual-environment auto-detection are applied. Set this to `false` to allow explicitly included hidden directories or other automatically excluded directories to be checked. User-specified `exclude` paths still apply.
   *
   * @default true
   */
  useDefaultExcludes?: boolean;
  /**
   * Files and directories whose diagnostics are suppressed
   *
   * Paths of directories or files whose diagnostic output (errors and warnings) should be suppressed even if they are an included file or within the transitive closure of an included file. Paths may contain wildcard characters: `**` (a directory or multiple levels of directories), `*` (a sequence of zero or more characters), or `?` (a single character).
   *
   * Items: File or directory where diagnostics should be suppressed
   */
  ignore?: string[];
  /**
   * Files and directories that should use "strict" type checking rules
   *
   * Paths of directories or files that should use "strict" analysis if they are included. This is the same as manually adding a `# pyright: strict` comment. In strict mode, most type-checking rules are enabled. Paths may contain wildcard characters: `**` (a directory or multiple levels of directories), `*` (a sequence of zero or more characters), or `?` (a single character).
   *
   * Items: File or directory that should use "strict" type checking rules
   */
  strict?: string[];
  defineConstant?: IdentifiersThatShouldBeTreatedAsConstants;
  /**
   * @default "standard"
   */
  typeCheckingMode?: SpecifiesTheDefaultRuleSetToUseForTypeChecking;
  /**
   * Use library implementations to extract type information when type stub is not present
   *
   * Determines whether pyright reads, parses and analyzes library code to extract type information in the absence of type stub files. Type information will typically be incomplete. We recommend using type stubs where possible.
   *
   * @default true
   */
  useLibraryCodeForTypes?: boolean;
  /**
   * Path to directory containing `typeshed` type stub files
   *
   * Path to a directory that contains `typeshed` type stub files. Pyright ships with a bundled copy of `typeshed` type stubs. If you want to use a different version of `typeshed` stubs, you can clone the `typeshed` GitHub repo (https://github.com/python/typeshed) to a local directory and reference the location with this path. This option is useful if you're actively contributing updates to `typeshed`.
   *
   * @default ""
   */
  typeshedPath?: string;
  /**
   * Path to directory containing custom type stub files
   *
   * Path to a directory that contains custom type stubs. Each package's type stub file(s) are expected to be in its own subdirectory.
   *
   * @default "./typings"
   */
  stubPath?: string;
  /**
   * @default true
   */
  disableBytesTypePromotions?: DoNotTreatBytearrayAndMemoryviewAsImplicitSubtypesOfBytes;
  /**
   * @default false
   */
  strictListInference?: InferStrictTypesForListExpressions;
  /**
   * @default false
   */
  strictSetInference?: InferStrictTypesForSetExpressions;
  /**
   * @default false
   */
  strictDictionaryInference?: InferStrictTypesForDictionaryExpressions;
  /**
   * @default true
   */
  analyzeUnannotatedFunctions?: AnalyzeAndReportDiagnosticsForFunctionsThatHaveNoAnnotations;
  /**
   * @default true
   */
  strictParameterNoneValue?: AllowImplicitOptionalWhenDefaultParameterValueIsNone;
  /**
   * @default false
   */
  enableExperimentalFeatures?: EnableTheUseOfExperimentalFeaturesThatAreNotPartOfThePythonTypingSpec;
  /**
   * @default true
   */
  enableTypeIgnoreComments?: AllowTypeIgnoreComments;
  /**
   * @default true
   */
  enableReachabilityAnalysis?: IdentifyCodeDeterminedToBeUnreachableThroughTypeAnalysis;
  /**
   * @default false
   */
  deprecateTypingAliases?: TreatTypingSpecificAliasesToStandardTypesAsDeprecated;
  /**
   * @default "error"
   */
  reportGeneralTypeIssues?: ReportGeneralTypeIssues;
  /**
   * @default "none"
   */
  reportPropertyTypeMismatch?: ReportPropertyTypeMismatch;
  /**
   * @default "error"
   */
  reportFunctionMemberAccess?: ReportFunctionMemberAccess;
  /**
   * @default "error"
   */
  reportMissingImports?: ReportMissingImports;
  /**
   * @default "warning"
   */
  reportMissingModuleSource?: ReportMissingModuleSource;
  /**
   * @default "error"
   */
  reportInvalidTypeForm?: ReportInvalidTypeForm;
  /**
   * @default "none"
   */
  reportMissingTypeStubs?: ReportMissingTypeStubs;
  /**
   * @default "none"
   */
  reportImportCycles?: ReportImportCycles;
  /**
   * @default "none"
   */
  reportUnusedImport?: ReportUnusedImport;
  /**
   * @default "none"
   */
  reportUnusedClass?: ReportUnusedClass;
  /**
   * @default "none"
   */
  reportUnusedFunction?: ReportUnusedFunction;
  /**
   * @default "none"
   */
  reportUnusedVariable?: ReportUnusedVariable;
  /**
   * @default "none"
   */
  reportDuplicateImport?: ReportDuplicateImport;
  /**
   * @default "warning"
   */
  reportWildcardImportFromLibrary?: ReportWildcardImportFromLibrary;
  /**
   * @default "error"
   */
  reportAbstractUsage?: ReportAbstractUsage;
  /**
   * @default "error"
   */
  reportArgumentType?: ReportArgumentType;
  /**
   * @default "error"
   */
  reportAssertTypeFailure?: ReportAssertTypeFailure;
  /**
   * @default "error"
   */
  reportAssignmentType?: ReportAssignmentType;
  /**
   * @default "error"
   */
  reportAttributeAccessIssue?: ReportAttributeAccessIssue;
  /**
   * @default "error"
   */
  reportCallIssue?: ReportCallIssue;
  /**
   * @default "error"
   */
  reportInconsistentOverload?: ReportInconsistentOverload;
  /**
   * @default "error"
   */
  reportIndexIssue?: ReportIndexIssue;
  /**
   * @default "error"
   */
  reportInvalidTypeArguments?: ReportInvalidTypeArguments;
  /**
   * @default "error"
   */
  reportNoOverloadImplementation?: ReportNoOverloadImplementation;
  /**
   * @default "error"
   */
  reportOperatorIssue?: ReportOperatorIssue;
  /**
   * @default "error"
   */
  reportOptionalSubscript?: ReportOptionalSubscript;
  /**
   * @default "error"
   */
  reportOptionalMemberAccess?: ReportOptionalMemberAccess;
  /**
   * @default "error"
   */
  reportOptionalCall?: ReportOptionalCall;
  /**
   * @default "error"
   */
  reportOptionalIterable?: ReportOptionalIterable;
  /**
   * @default "error"
   */
  reportOptionalContextManager?: ReportOptionalContextManager;
  /**
   * @default "error"
   */
  reportOptionalOperand?: ReportOptionalOperand;
  /**
   * @default "error"
   */
  reportRedeclaration?: ReportRedeclaration;
  /**
   * @default "error"
   */
  reportReturnType?: ReportReturnType;
  /**
   * @default "error"
   */
  reportTypedDictNotRequiredAccess?: ReportTypedDictNotRequiredAccess;
  /**
   * @default "none"
   */
  reportUntypedFunctionDecorator?: ReportUntypedFunctionDecorator;
  /**
   * @default "none"
   */
  reportUntypedClassDecorator?: ReportUntypedClassDecorator;
  /**
   * @default "none"
   */
  reportUntypedBaseClass?: ReportUntypedBaseClass;
  /**
   * @default "none"
   */
  reportUntypedNamedTuple?: ReportUntypedNamedTuple;
  /**
   * @default "none"
   */
  reportPrivateUsage?: ReportPrivateUsage;
  /**
   * @default "none"
   */
  reportTypeCommentUsage?: ReportTypeCommentUsage;
  /**
   * @default "error"
   */
  reportPrivateImportUsage?: ReportPrivateImportUsage;
  /**
   * @default "none"
   */
  reportConstantRedefinition?: ReportConstantRedefinition;
  /**
   * @default "none"
   */
  reportDeprecated?: ReportDeprecated;
  /**
   * @default "error"
   */
  reportIncompatibleMethodOverride?: ReportIncompatibleMethodOverride;
  /**
   * @default "error"
   */
  reportIncompatibleVariableOverride?: ReportIncompatibleVariableOverride;
  /**
   * @default "none"
   */
  reportInconsistentConstructor?: ReportInconsistentConstructor;
  /**
   * @default "error"
   */
  reportOverlappingOverload?: ReportOverlappingOverload;
  /**
   * @default "error"
   */
  reportPossiblyUnboundVariable?: ReportPossiblyUnboundVariable;
  /**
   * @default "none"
   */
  reportMissingSuperCall?: ReportMissingSuperCall;
  /**
   * @default "none"
   */
  reportUninitializedInstanceVariable?: ReportUninitializedInstanceVariable;
  /**
   * @default "warning"
   */
  reportInvalidStringEscapeSequence?: ReportInvalidStringEscapeSequence;
  /**
   * @default "none"
   */
  reportUnknownParameterType?: ReportUnknownParameterType;
  /**
   * @default "none"
   */
  reportUnknownArgumentType?: ReportUnknownArgumentType;
  /**
   * @default "none"
   */
  reportUnknownLambdaType?: ReportUnknownLambdaType;
  /**
   * @default "none"
   */
  reportUnknownVariableType?: ReportUnknownVariableType;
  /**
   * @default "none"
   */
  reportUnknownMemberType?: ReportUnknownMemberType;
  /**
   * @default "none"
   */
  reportMissingParameterType?: ReportMissingParameterType;
  /**
   * @default "none"
   */
  reportMissingTypeArgument?: ReportMissingTypeArgument;
  /**
   * @default "warning"
   */
  reportInvalidTypeVarUse?: ReportInvalidTypeVarUse;
  /**
   * @default "none"
   */
  reportCallInDefaultInitializer?: ReportCallInDefaultInitializer;
  /**
   * @default "none"
   */
  reportUnnecessaryIsInstance?: ReportUnnecessaryIsInstance;
  /**
   * @default "none"
   */
  reportUnnecessaryCast?: ReportUnnecessaryCast;
  /**
   * @default "none"
   */
  reportUnnecessaryComparison?: ReportUnnecessaryComparison;
  /**
   * @default "none"
   */
  reportUnnecessaryContains?: ReportUnnecessaryContains;
  /**
   * @default "warning"
   */
  reportAssertAlwaysTrue?: ReportAssertAlwaysTrue;
  /**
   * @default "warning"
   */
  reportSelfClsParameterName?: ReportSelfClsParameterName;
  /**
   * @default "none"
   */
  reportImplicitStringConcatenation?: ReportImplicitStringConcatenation;
  /**
   * @default "error"
   */
  reportUnboundVariable?: ReportUnboundVariable;
  /**
   * @default "error"
   */
  reportUnhashable?: ReportUnhashable;
  /**
   * @default "error"
   */
  reportUndefinedVariable?: ReportUndefinedVariable;
  /**
   * @default "none"
   */
  reportInvalidStubStatement?: ReportInvalidStubStatement;
  /**
   * @default "none"
   */
  reportIncompleteStub?: ReportIncompleteStub;
  /**
   * @default "warning"
   */
  reportUnsupportedDunderAll?: ReportUnsupportedDunderAll;
  /**
   * @default "none"
   */
  reportUnusedCallResult?: ReportUnusedCallResult;
  /**
   * @default "error"
   */
  reportUnusedCoroutine?: ReportUnusedCoroutine;
  /**
   * @default "error"
   */
  reportUnusedExcept?: ReportUnusedExcept;
  /**
   * @default "warning"
   */
  reportUnusedExpression?: ReportUnusedExpression;
  /**
   * @default "none"
   */
  reportUnnecessaryTypeIgnoreComment?: ReportUnnecessaryTypeIgnoreComment;
  /**
   * @default "none"
   */
  reportMatchNotExhaustive?: ReportMatchNotExhaustive;
  /**
   * @default "none"
   */
  reportUnreachable?: ReportUnreachable;
  /**
   * @default "none"
   */
  reportImplicitOverride?: ReportImplicitOverride;
  extraPaths?: AdditionalImportSearchResolutionPaths;
  /**
   * @default ""
   */
  pythonVersion?: PythonVersionToAssumeDuringTypeAnalysis;
  /**
   * @default ""
   */
  pythonPlatform?: PythonPlatformToAssumeDuringTypeAnalysis;
  /**
   * Path to directory containing a folder of virtual environments
   *
   * Path to a directory containing one or more subdirectories, each of which contains a virtual environment. When used in conjunction with a `venv` setting, pyright will search for imports in the virtual environment's site-packages directory rather than the paths specified by the default Python interpreter. If you are working on a project with other developers, it is best not to specify this setting in the config file, since this path will typically differ for each developer. Instead, it can be specified on the command line or in a per-user setting.
   *
   * @default ""
   */
  venvPath?: string;
  /**
   * Name of virtual environment subdirectory within `venvPath`
   *
   * Used in conjunction with the `venvPath`, specifies the virtual environment to use.
   *
   * @default ""
   */
  venv?: string;
  /**
   * Output verbose logging
   *
   * Specifies whether output logs should be verbose. This is useful when diagnosing certain problems like import resolution issues.
   *
   * @default false
   */
  verboseOutput?: boolean;
  /**
   * Maximum code complexity for type evaluation
   *
   * Specifies the maximum code flow complexity that Pyright will analyze for a module or function. The default and minimum value is 768. Increasing this limit allows more complex code to be analyzed but can cause long analysis times or stack overflows.
   *
   * @default 768
   */
  maxCodeComplexity?: number;
  executionEnvironments?: AnalysisSettingsToUseForSpecifiedSubdirectoriesOfCode;
  [k: string]: unknown | undefined;
}
/**
 * Set of identifiers that should be assumed to contain a constant value wherever used within this program. For example, `{ "DEBUG": true }` indicates that pyright should assume that the identifier `DEBUG` will always be equal to `True`. If this identifier is used within a conditional expression (such as `if not DEBUG:`) pyright will use the indicated value to determine whether the guarded block is reachable or not. Member expressions that reference one of these constants (e.g. `my_module.DEBUG`) are also supported.
 */
export interface IdentifiersThatShouldBeTreatedAsConstants {
  [k: string]: ValueOfConstantBooleanOrString | ValueOfConstantBooleanOrString1 | undefined;
}
export interface AnalysisSettingsToUseForSpecifiedSubdirectoriesOfCode1 {
  /**
   * Path to code subdirectory to which these settings apply
   *
   * Root path for the code that will execute within this execution environment.
   *
   * @default ""
   */
  root: string;
  /**
   * @default true
   */
  disableBytesTypePromotions?: DoNotTreatBytearrayAndMemoryviewAsImplicitSubtypesOfBytes;
  /**
   * @default false
   */
  strictListInference?: InferStrictTypesForListExpressions;
  /**
   * @default false
   */
  strictSetInference?: InferStrictTypesForSetExpressions;
  /**
   * @default false
   */
  strictDictionaryInference?: InferStrictTypesForDictionaryExpressions;
  /**
   * @default true
   */
  analyzeUnannotatedFunctions?: AnalyzeAndReportDiagnosticsForFunctionsThatHaveNoAnnotations;
  /**
   * @default true
   */
  strictParameterNoneValue?: AllowImplicitOptionalWhenDefaultParameterValueIsNone;
  /**
   * @default false
   */
  enableExperimentalFeatures?: EnableTheUseOfExperimentalFeaturesThatAreNotPartOfThePythonTypingSpec;
  /**
   * @default true
   */
  enableTypeIgnoreComments?: AllowTypeIgnoreComments;
  /**
   * @default true
   */
  enableReachabilityAnalysis?: IdentifyCodeDeterminedToBeUnreachableThroughTypeAnalysis;
  /**
   * @default false
   */
  deprecateTypingAliases?: TreatTypingSpecificAliasesToStandardTypesAsDeprecated;
  /**
   * @default "error"
   */
  reportGeneralTypeIssues?: ReportGeneralTypeIssues;
  /**
   * @default "none"
   */
  reportPropertyTypeMismatch?: ReportPropertyTypeMismatch;
  /**
   * @default "error"
   */
  reportFunctionMemberAccess?: ReportFunctionMemberAccess;
  /**
   * @default "error"
   */
  reportMissingImports?: ReportMissingImports;
  /**
   * @default "warning"
   */
  reportMissingModuleSource?: ReportMissingModuleSource;
  /**
   * @default "error"
   */
  reportInvalidTypeForm?: ReportInvalidTypeForm;
  /**
   * @default "none"
   */
  reportMissingTypeStubs?: ReportMissingTypeStubs;
  /**
   * @default "none"
   */
  reportImportCycles?: ReportImportCycles;
  /**
   * @default "none"
   */
  reportUnusedImport?: ReportUnusedImport;
  /**
   * @default "none"
   */
  reportUnusedClass?: ReportUnusedClass;
  /**
   * @default "none"
   */
  reportUnusedFunction?: ReportUnusedFunction;
  /**
   * @default "none"
   */
  reportUnusedVariable?: ReportUnusedVariable;
  /**
   * @default "none"
   */
  reportDuplicateImport?: ReportDuplicateImport;
  /**
   * @default "warning"
   */
  reportWildcardImportFromLibrary?: ReportWildcardImportFromLibrary;
  /**
   * @default "error"
   */
  reportAbstractUsage?: ReportAbstractUsage;
  /**
   * @default "error"
   */
  reportArgumentType?: ReportArgumentType;
  /**
   * @default "error"
   */
  reportAssertTypeFailure?: ReportAssertTypeFailure;
  /**
   * @default "error"
   */
  reportAssignmentType?: ReportAssignmentType;
  /**
   * @default "error"
   */
  reportAttributeAccessIssue?: ReportAttributeAccessIssue;
  /**
   * @default "error"
   */
  reportCallIssue?: ReportCallIssue;
  /**
   * @default "error"
   */
  reportInconsistentOverload?: ReportInconsistentOverload;
  /**
   * @default "error"
   */
  reportIndexIssue?: ReportIndexIssue;
  /**
   * @default "error"
   */
  reportInvalidTypeArguments?: ReportInvalidTypeArguments;
  /**
   * @default "error"
   */
  reportNoOverloadImplementation?: ReportNoOverloadImplementation;
  /**
   * @default "error"
   */
  reportOperatorIssue?: ReportOperatorIssue;
  /**
   * @default "error"
   */
  reportOptionalSubscript?: ReportOptionalSubscript;
  /**
   * @default "error"
   */
  reportOptionalMemberAccess?: ReportOptionalMemberAccess;
  /**
   * @default "error"
   */
  reportOptionalCall?: ReportOptionalCall;
  /**
   * @default "error"
   */
  reportOptionalIterable?: ReportOptionalIterable;
  /**
   * @default "error"
   */
  reportOptionalContextManager?: ReportOptionalContextManager;
  /**
   * @default "error"
   */
  reportOptionalOperand?: ReportOptionalOperand;
  /**
   * @default "error"
   */
  reportRedeclaration?: ReportRedeclaration;
  /**
   * @default "error"
   */
  reportReturnType?: ReportReturnType;
  /**
   * @default "error"
   */
  reportTypedDictNotRequiredAccess?: ReportTypedDictNotRequiredAccess;
  /**
   * @default "none"
   */
  reportUntypedFunctionDecorator?: ReportUntypedFunctionDecorator;
  /**
   * @default "none"
   */
  reportUntypedClassDecorator?: ReportUntypedClassDecorator;
  /**
   * @default "none"
   */
  reportUntypedBaseClass?: ReportUntypedBaseClass;
  /**
   * @default "none"
   */
  reportUntypedNamedTuple?: ReportUntypedNamedTuple;
  /**
   * @default "none"
   */
  reportPrivateUsage?: ReportPrivateUsage;
  /**
   * @default "none"
   */
  reportTypeCommentUsage?: ReportTypeCommentUsage;
  /**
   * @default "error"
   */
  reportPrivateImportUsage?: ReportPrivateImportUsage;
  /**
   * @default "none"
   */
  reportConstantRedefinition?: ReportConstantRedefinition;
  /**
   * @default "none"
   */
  reportDeprecated?: ReportDeprecated;
  /**
   * @default "error"
   */
  reportIncompatibleMethodOverride?: ReportIncompatibleMethodOverride;
  /**
   * @default "error"
   */
  reportIncompatibleVariableOverride?: ReportIncompatibleVariableOverride;
  /**
   * @default "none"
   */
  reportInconsistentConstructor?: ReportInconsistentConstructor;
  /**
   * @default "error"
   */
  reportOverlappingOverload?: ReportOverlappingOverload;
  /**
   * @default "error"
   */
  reportPossiblyUnboundVariable?: ReportPossiblyUnboundVariable;
  /**
   * @default "none"
   */
  reportMissingSuperCall?: ReportMissingSuperCall;
  /**
   * @default "none"
   */
  reportUninitializedInstanceVariable?: ReportUninitializedInstanceVariable;
  /**
   * @default "warning"
   */
  reportInvalidStringEscapeSequence?: ReportInvalidStringEscapeSequence;
  /**
   * @default "none"
   */
  reportUnknownParameterType?: ReportUnknownParameterType;
  /**
   * @default "none"
   */
  reportUnknownArgumentType?: ReportUnknownArgumentType;
  /**
   * @default "none"
   */
  reportUnknownLambdaType?: ReportUnknownLambdaType;
  /**
   * @default "none"
   */
  reportUnknownVariableType?: ReportUnknownVariableType;
  /**
   * @default "none"
   */
  reportUnknownMemberType?: ReportUnknownMemberType;
  /**
   * @default "none"
   */
  reportMissingParameterType?: ReportMissingParameterType;
  /**
   * @default "none"
   */
  reportMissingTypeArgument?: ReportMissingTypeArgument;
  /**
   * @default "warning"
   */
  reportInvalidTypeVarUse?: ReportInvalidTypeVarUse;
  /**
   * @default "none"
   */
  reportCallInDefaultInitializer?: ReportCallInDefaultInitializer;
  /**
   * @default "none"
   */
  reportUnnecessaryIsInstance?: ReportUnnecessaryIsInstance;
  /**
   * @default "none"
   */
  reportUnnecessaryCast?: ReportUnnecessaryCast;
  /**
   * @default "none"
   */
  reportUnnecessaryComparison?: ReportUnnecessaryComparison;
  /**
   * @default "none"
   */
  reportUnnecessaryContains?: ReportUnnecessaryContains;
  /**
   * @default "warning"
   */
  reportAssertAlwaysTrue?: ReportAssertAlwaysTrue;
  /**
   * @default "warning"
   */
  reportSelfClsParameterName?: ReportSelfClsParameterName;
  /**
   * @default "none"
   */
  reportImplicitStringConcatenation?: ReportImplicitStringConcatenation;
  /**
   * @default "error"
   */
  reportUnboundVariable?: ReportUnboundVariable;
  /**
   * @default "error"
   */
  reportUnhashable?: ReportUnhashable;
  /**
   * @default "error"
   */
  reportUndefinedVariable?: ReportUndefinedVariable;
  /**
   * @default "none"
   */
  reportInvalidStubStatement?: ReportInvalidStubStatement;
  /**
   * @default "none"
   */
  reportIncompleteStub?: ReportIncompleteStub;
  /**
   * @default "warning"
   */
  reportUnsupportedDunderAll?: ReportUnsupportedDunderAll;
  /**
   * @default "none"
   */
  reportUnusedCallResult?: ReportUnusedCallResult;
  /**
   * @default "error"
   */
  reportUnusedCoroutine?: ReportUnusedCoroutine;
  /**
   * @default "error"
   */
  reportUnusedExcept?: ReportUnusedExcept;
  /**
   * @default "warning"
   */
  reportUnusedExpression?: ReportUnusedExpression;
  /**
   * @default "none"
   */
  reportUnnecessaryTypeIgnoreComment?: ReportUnnecessaryTypeIgnoreComment;
  /**
   * @default "none"
   */
  reportMatchNotExhaustive?: ReportMatchNotExhaustive;
  /**
   * @default "none"
   */
  reportUnreachable?: ReportUnreachable;
  /**
   * @default "none"
   */
  reportImplicitOverride?: ReportImplicitOverride;
  extraPaths?: AdditionalImportSearchResolutionPaths;
  /**
   * @default ""
   */
  pythonVersion?: PythonVersionToAssumeDuringTypeAnalysis;
  /**
   * @default ""
   */
  pythonPlatform?: PythonPlatformToAssumeDuringTypeAnalysis;
  [k: string]: unknown | undefined;
}
