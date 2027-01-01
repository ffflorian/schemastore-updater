/* eslint-disable */

/**
 * Static Analysis Results Format (SARIF) Version 2.0.0-csd.2.beta-2019-01-09 JSON Schema: a standard format for the output of static analysis tools.
 */
export interface StaticAnalysisResultsFormatSARIFVersion200Csd2Beta20190109JSONSchema {
  /**
   * The URI of the JSON schema corresponding to the version.
   */
  $schema?: string;
  /**
   * The SARIF format version of this log file.
   */
  version: '2.0.0-csd.2.beta.2019-01-09';
  /**
   * The set of runs contained in this log file.
   */
  runs: Run[];
  /**
   * Key/value pairs that provide additional information about the log file.
   */
  properties?: PropertyBag;
}
/**
 * Describes a single run of an analysis tool, and contains the output of that run.
 */
export interface Run {
  /**
   * Information about the tool or tool pipeline that generated the results in this run. A run can only contain results produced by a single tool or tool pipeline. A run can aggregate results from multiple log files, as long as context around the tool run (tool command-line arguments and the like) is identical for all aggregated files.
   */
  tool: Tool;
  /**
   * Describes the invocation of the analysis tool.
   *
   * @default []
   */
  invocations?: Invocation[];
  /**
   * A conversion object that describes how a converter transformed an analysis tool's native output format into the SARIF format.
   */
  conversion?: Conversion;
  /**
   * Specifies the revision in version control of the files that were scanned.
   *
   * @default []
   */
  versionControlProvenance?: VersionControlDetails[];
  /**
   * The file location specified by each uriBaseId symbol on the machine where the tool originally ran.
   */
  originalUriBaseIds?: {
    [k: string]: FileLocation | undefined;
  };
  /**
   * An array of file objects relevant to the run.
   */
  files?: File[];
  /**
   * An array of logical locations such as namespaces, types or functions.
   *
   * @default []
   */
  logicalLocations?: LogicalLocation[];
  /**
   * A dictionary, each of whose keys is the id of a graph and each of whose values is a 'graph' object with that id.
   */
  graphs?: {
    [k: string]: Graph | undefined;
  };
  /**
   * The set of results contained in an SARIF log. The results array can be omitted when a run is solely exporting rules metadata. It must be present (but may be empty) if a log file represents an actual scan.
   */
  results?: Result[];
  /**
   * Items that can be localized, such as message strings and rule metadata.
   */
  resources?: Resources;
  /**
   * Automation details that describe this run.
   */
  id?: RunAutomationDetails;
  /**
   * Automation details that describe the aggregate of runs to which this run belongs.
   *
   * @default []
   */
  aggregateIds?: RunAutomationDetails[];
  /**
   * The 'instanceGuid' property of a previous SARIF 'run' that comprises the baseline that was used to compute result 'baselineState' properties for the run.
   */
  baselineInstanceGuid?: string;
  /**
   * The MIME type of all rich text message properties in the run. Default: "text/markdown;variant=GFM"
   *
   * @default "text/markdown;variant=GFM"
   */
  richMessageMimeType?: string;
  /**
   * The string used to replace sensitive information in a redaction-aware property.
   */
  redactionToken?: string;
  /**
   * Specifies the default encoding for any file object that refers to a text file.
   */
  defaultFileEncoding?: string;
  /**
   * Specifies the default source language for any file object that refers to a text file that contains source code.
   */
  defaultSourceLanguage?: string;
  /**
   * An ordered list of character sequences that were treated as line breaks when computing region information for the run.
   *
   * @default ["\r\n","\n"]
   */
  newlineSequences?: [string, ...string[]];
  /**
   * Specifies the unit in which the tool measures columns.
   *
   * @default "unicodeCodePoints"
   */
  columnKind?: 'utf16CodeUnits' | 'unicodeCodePoints';
  /**
   * References to external property files that should be inlined with the content of a root log file.
   */
  externalPropertyFiles?: ExternalPropertyFiles;
  /**
   * Key/value pairs that provide additional information about the run.
   */
  properties?: PropertyBag;
}
/**
 * The analysis tool that was run.
 */
export interface Tool {
  /**
   * The name of the tool.
   */
  name: string;
  /**
   * The name of the tool along with its version and any other useful identifying information, such as its locale.
   */
  fullName?: string;
  /**
   * The tool version, in whatever format the tool natively provides.
   */
  version?: string;
  /**
   * The tool version in the format specified by Semantic Versioning 2.0.
   */
  semanticVersion?: string;
  /**
   * The binary version of the tool's primary executable file expressed as four non-negative integers separated by a period (for operating systems that express file versions in this way).
   */
  dottedQuadFileVersion?: string;
  /**
   * The absolute URI from which the tool can be downloaded.
   */
  downloadUri?: string;
  /**
   * A version that uniquely identifies the SARIF logging component that generated this file, if it is versioned separately from the tool.
   */
  sarifLoggerVersion?: string;
  /**
   * The tool language (expressed as an ISO 649 two-letter lowercase culture code) and region (expressed as an ISO 3166 two-letter uppercase subculture code associated with a country or region).
   *
   * @default "en-US"
   */
  language?: string;
  /**
   * Key/value pairs that provide additional information about the tool.
   */
  properties?: PropertyBag;
}
/**
 * Key/value pairs that provide additional information about the object.
 */
export interface PropertyBag {
  /**
   * A set of distinct strings that provide additional information.
   *
   * @default []
   */
  tags?: string[];
  [k: string]: unknown | undefined;
}
/**
 * The runtime environment of the analysis tool run.
 */
export interface Invocation {
  /**
   * The command line used to invoke the tool.
   */
  commandLine?: string;
  /**
   * An array of strings, containing in order the command line arguments passed to the tool from the operating system.
   */
  arguments?: string[];
  /**
   * The locations of any response files specified on the tool's command line.
   */
  responseFiles?: FileLocation[];
  /**
   * A set of files relevant to the invocation of the tool.
   *
   * @default []
   */
  attachments?: Attachment[];
  /**
   * The Coordinated Universal Time (UTC) date and time at which the run started. See "Date/time properties" in the SARIF spec for the required format.
   */
  startTimeUtc?: string;
  /**
   * The Coordinated Universal Time (UTC) date and time at which the run ended. See "Date/time properties" in the SARIF spec for the required format.
   */
  endTimeUtc?: string;
  /**
   * The process exit code.
   */
  exitCode?: number;
  /**
   * A list of runtime conditions detected by the tool during the analysis.
   *
   * @default []
   */
  toolNotifications?: Notification[];
  /**
   * A list of conditions detected by the tool that are relevant to the tool's configuration.
   *
   * @default []
   */
  configurationNotifications?: Notification[];
  /**
   * The reason for the process exit.
   */
  exitCodeDescription?: string;
  /**
   * The name of the signal that caused the process to exit.
   */
  exitSignalName?: string;
  /**
   * The numeric value of the signal that caused the process to exit.
   */
  exitSignalNumber?: number;
  /**
   * The reason given by the operating system that the process failed to start.
   */
  processStartFailureMessage?: string;
  /**
   * A value indicating whether the tool's execution completed successfully.
   */
  toolExecutionSuccessful?: boolean;
  /**
   * The machine that hosted the analysis tool run.
   */
  machine?: string;
  /**
   * The account that ran the analysis tool.
   */
  account?: string;
  /**
   * The process id for the analysis tool run.
   */
  processId?: number;
  /**
   * An absolute URI specifying the location of the analysis tool's executable.
   */
  executableLocation?: FileLocation;
  /**
   * The working directory for the analysis tool run.
   */
  workingDirectory?: FileLocation;
  /**
   * The environment variables associated with the analysis tool process, expressed as key/value pairs.
   */
  environmentVariables?: {
    [k: string]: string | undefined;
  };
  /**
   * A file containing the standard input stream to the process that was invoked.
   */
  stdin?: FileLocation;
  /**
   * A file containing the standard output stream from the process that was invoked.
   */
  stdout?: FileLocation;
  /**
   * A file containing the standard error stream from the process that was invoked.
   */
  stderr?: FileLocation;
  /**
   * A file containing the interleaved standard output and standard error stream from the process that was invoked.
   */
  stdoutStderr?: FileLocation;
  /**
   * Key/value pairs that provide additional information about the invocation.
   */
  properties?: PropertyBag;
}
/**
 * Specifies the location of a file.
 */
export interface FileLocation {
  /**
   * A string containing a valid relative or absolute URI.
   */
  uri: string;
  /**
   * A string which indirectly specifies the absolute URI with respect to which a relative URI in the "uri" property is interpreted.
   */
  uriBaseId?: string;
  /**
   * The index within the run files array of the file object associated with the file location.
   *
   * @default -1
   */
  fileIndex?: number;
  /**
   * Key/value pairs that provide additional information about the file location.
   */
  properties?: PropertyBag;
}
/**
 * A file relevant to a tool invocation or to a result.
 */
export interface Attachment {
  /**
   * A message describing the role played by the attachment.
   */
  description?: Message;
  /**
   * The location of the attachment.
   */
  fileLocation: FileLocation;
  /**
   * An array of regions of interest within the attachment.
   *
   * @default []
   */
  regions?: Region[];
  /**
   * An array of rectangles specifying areas of interest within the image.
   *
   * @default []
   */
  rectangles?: Rectangle[];
  /**
   * Key/value pairs that provide additional information about the attachment.
   */
  properties?: PropertyBag;
}
/**
 * Encapsulates a message intended to be read by the end user.
 */
export interface Message {
  /**
   * A plain text message string.
   */
  text?: string;
  /**
   * The resource id for a plain text message string.
   */
  messageId?: string;
  /**
   * A rich text message string.
   */
  richText?: string;
  /**
   * The resource id for a rich text message string.
   */
  richMessageId?: string;
  /**
   * An array of strings to substitute into the message string.
   *
   * @default []
   */
  arguments?: string[];
  /**
   * Key/value pairs that provide additional information about the message.
   */
  properties?: PropertyBag;
}
/**
 * A region within a file where a result was detected.
 */
export interface Region {
  /**
   * The line number of the first character in the region.
   */
  startLine?: number;
  /**
   * The column number of the first character in the region.
   */
  startColumn?: number;
  /**
   * The line number of the last character in the region.
   */
  endLine?: number;
  /**
   * The column number of the character following the end of the region.
   */
  endColumn?: number;
  /**
   * The zero-based offset from the beginning of the file of the first character in the region.
   */
  charOffset?: number;
  /**
   * The length of the region in characters.
   */
  charLength?: number;
  /**
   * The zero-based offset from the beginning of the file of the first byte in the region.
   */
  byteOffset?: number;
  /**
   * The length of the region in bytes.
   */
  byteLength?: number;
  /**
   * The portion of the file contents within the specified region.
   */
  snippet?: FileContent;
  /**
   * A message relevant to the region.
   */
  message?: Message;
  /**
   * Specifies the source language, if any, of the portion of the file specified by the region object.
   */
  sourceLanguage?: string;
  /**
   * Key/value pairs that provide additional information about the region.
   */
  properties?: PropertyBag;
}
/**
 * Represents content from an external file.
 */
export interface FileContent {
  /**
   * UTF-8-encoded content from a text file.
   */
  text?: string;
  /**
   * MIME Base64-encoded content from a binary file, or from a text file in its original encoding.
   */
  binary?: string;
  /**
   * Key/value pairs that provide additional information about the external file.
   */
  properties?: PropertyBag;
}
/**
 * An area within an image.
 */
export interface Rectangle {
  /**
   * The Y coordinate of the top edge of the rectangle, measured in the image's natural units.
   */
  top?: number;
  /**
   * The X coordinate of the left edge of the rectangle, measured in the image's natural units.
   */
  left?: number;
  /**
   * The Y coordinate of the bottom edge of the rectangle, measured in the image's natural units.
   */
  bottom?: number;
  /**
   * The X coordinate of the right edge of the rectangle, measured in the image's natural units.
   */
  right?: number;
  /**
   * A message relevant to the rectangle.
   */
  message?: Message;
  /**
   * Key/value pairs that provide additional information about the rectangle.
   */
  properties?: PropertyBag;
}
/**
 * Describes a condition relevant to the tool itself, as opposed to being relevant to a target being analyzed by the tool.
 */
export interface Notification {
  /**
   * An identifier for the condition that was encountered.
   */
  id?: string;
  /**
   * The stable, unique identifier of the rule, if any, to which this notification is relevant.
   */
  ruleId?: string;
  /**
   * The index within the run resources array of the rule object, if any, associated with this notification.
   *
   * @default -1
   */
  ruleIndex?: number;
  /**
   * The file and region relevant to this notification.
   */
  physicalLocation?: PhysicalLocation;
  /**
   * A message that describes the condition that was encountered.
   */
  message: Message;
  /**
   * A value specifying the severity level of the notification.
   *
   * @default "warning"
   */
  level?: 'note' | 'warning' | 'error';
  /**
   * The thread identifier of the code that generated the notification.
   */
  threadId?: number;
  /**
   * The Coordinated Universal Time (UTC) date and time at which the analysis tool generated the notification.
   */
  timeUtc?: string;
  /**
   * The runtime exception, if any, relevant to this notification.
   */
  exception?: Exception;
  /**
   * Key/value pairs that provide additional information about the notification.
   */
  properties?: PropertyBag;
}
/**
 * A physical location relevant to a result. Specifies a reference to a programming artifact together with a range of bytes or characters within that artifact.
 */
export interface PhysicalLocation {
  /**
   * Value that distinguishes this physical location from all other physical locations in this run object.
   */
  id?: number;
  /**
   * The location of the file.
   */
  fileLocation: FileLocation;
  /**
   * Specifies a portion of the file.
   */
  region?: Region;
  /**
   * Specifies a portion of the file that encloses the region. Allows a viewer to display additional context around the region.
   */
  contextRegion?: Region;
  /**
   * Key/value pairs that provide additional information about the physical location.
   */
  properties?: PropertyBag;
}
export interface Exception {
  /**
   * A string that identifies the kind of exception, for example, the fully qualified type name of an object that was thrown, or the symbolic name of a signal.
   */
  kind?: string;
  /**
   * A message that describes the exception.
   */
  message?: Message;
  /**
   * The sequence of function calls leading to the exception.
   */
  stack?: Stack;
  /**
   * An array of exception objects each of which is considered a cause of this exception.
   *
   * @default []
   */
  innerExceptions?: Exception[];
  /**
   * Key/value pairs that provide additional information about the exception.
   */
  properties?: PropertyBag;
  [k: string]: unknown | undefined;
}
/**
 * A call stack that is relevant to a result.
 */
export interface Stack {
  /**
   * A message relevant to this call stack.
   */
  message?: Message;
  /**
   * An array of stack frames that represents a sequence of calls, rendered in reverse chronological order, that comprise the call stack.
   */
  frames: StackFrame[];
  /**
   * Key/value pairs that provide additional information about the stack.
   */
  properties?: PropertyBag;
}
/**
 * A function call within a stack trace.
 */
export interface StackFrame {
  /**
   * The location to which this stack frame refers.
   */
  location?: Location;
  /**
   * The name of the module that contains the code of this stack frame.
   */
  module?: string;
  /**
   * The thread identifier of the stack frame.
   */
  threadId?: number;
  /**
   * The address of the method or function that is executing.
   */
  address?: number;
  /**
   * The offset from the method or function that is executing.
   */
  offset?: number;
  /**
   * The parameters of the call that is executing.
   *
   * @default []
   */
  parameters?: string[];
  /**
   * Key/value pairs that provide additional information about the stack frame.
   */
  properties?: PropertyBag;
}
/**
 * A location within a programming artifact.
 */
export interface Location {
  /**
   * Identifies the file and region.
   */
  physicalLocation?: PhysicalLocation;
  /**
   * The human-readable fully qualified name of the logical location. If run.logicalLocations is present, this value matches a property name within that object, from which further information about the logical location can be obtained.
   */
  fullyQualifiedLogicalName?: string;
  /**
   * The index within the logical locations array of the logical location associated with the result.
   *
   * @default -1
   */
  logicalLocationIndex?: number;
  /**
   * A message relevant to the location.
   */
  message?: Message;
  /**
   * A set of regions relevant to the location.
   *
   * @default []
   */
  annotations?: Region[];
  /**
   * Key/value pairs that provide additional information about the location.
   */
  properties?: PropertyBag;
}
/**
 * Describes how a converter transformed the output of a static analysis tool from the analysis tool's native output format into the SARIF format.
 */
export interface Conversion {
  /**
   * A tool object that describes the converter.
   */
  tool: Tool;
  /**
   * An invocation object that describes the invocation of the converter.
   */
  invocation?: Invocation;
  /**
   * The locations of the analysis tool's per-run log files.
   *
   * @default []
   */
  analysisToolLogFiles?: FileLocation[];
  /**
   * Key/value pairs that provide additional information about the conversion.
   */
  properties?: PropertyBag;
}
/**
 * Specifies the information necessary to retrieve a desired revision from a version control system.
 */
export interface VersionControlDetails {
  /**
   * The absolute URI of the repository.
   */
  repositoryUri: string;
  /**
   * A string that uniquely and permanently identifies the revision within the repository.
   */
  revisionId?: string;
  /**
   * The name of a branch containing the revision.
   */
  branch?: string;
  /**
   * A tag that has been applied to the revision.
   */
  revisionTag?: string;
  /**
   * A Coordinated Universal Time (UTC) date and time that can be used to synchronize an enlistment to the state of the repository at that time.
   */
  asOfTimeUtc?: string;
  /**
   * The location in the local file system to which the root of the repository was mapped at the time of the analysis.
   */
  mappedTo?: FileLocation;
  /**
   * Key/value pairs that provide additional information about the version control details.
   */
  properties?: PropertyBag;
}
/**
 * A single file. In some cases, this file might be nested within another file.
 */
export interface File {
  /**
   * The location of the file.
   */
  fileLocation?: FileLocation;
  /**
   * Identifies the index of the immediate parent of the file, if this file is nested.
   *
   * @default -1
   */
  parentIndex?: number;
  /**
   * The offset in bytes of the file within its containing file.
   */
  offset?: number;
  /**
   * The length of the file in bytes.
   */
  length?: number;
  /**
   * The role or roles played by the file in the analysis.
   *
   * @default []
   */
  roles?: (
    | 'analysisTarget'
    | 'attachment'
    | 'responseFile'
    | 'resultFile'
    | 'standardStream'
    | 'traceFile'
    | 'unmodifiedFile'
    | 'modifiedFile'
    | 'addedFile'
    | 'deletedFile'
    | 'renamedFile'
    | 'uncontrolledFile'
  )[];
  /**
   * The MIME type (RFC 2045) of the file.
   */
  mimeType?: string;
  /**
   * The contents of the file.
   */
  contents?: FileContent;
  /**
   * Specifies the encoding for a file object that refers to a text file.
   */
  encoding?: string;
  /**
   * Specifies the source language for any file object that refers to a text file that contains source code.
   */
  sourceLanguage?: string;
  /**
   * A dictionary, each of whose keys is the name of a hash function and each of whose values is the hashed value of the file produced by the specified hash function.
   */
  hashes?: {
    [k: string]: string | undefined;
  };
  /**
   * The Coordinated Universal Time (UTC) date and time at which the file was most recently modified. See "Date/time properties" in the SARIF spec for the required format.
   */
  lastModifiedTimeUtc?: string;
  /**
   * Key/value pairs that provide additional information about the file.
   */
  properties?: PropertyBag;
}
/**
 * A logical location of a construct that produced a result.
 */
export interface LogicalLocation {
  /**
   * Identifies the construct in which the result occurred. For example, this property might contain the name of a class or a method.
   */
  name?: string;
  /**
   * The human-readable fully qualified name of the logical location.
   */
  fullyQualifiedName?: string;
  /**
   * The machine-readable name for the logical location, such as a mangled function name provided by a C++ compiler that encodes calling convention, return type and other details along with the function name.
   */
  decoratedName?: string;
  /**
   * Identifies the index of the immediate parent of the construct in which the result was detected. For example, this property might point to a logical location that represents the namespace that holds a type.
   *
   * @default -1
   */
  parentIndex?: number;
  /**
   * The type of construct this logical location component refers to. Should be one of 'function', 'member', 'module', 'namespace', 'parameter', 'resource', 'returnType', 'type', or 'variable', if any of those accurately describe the construct.
   */
  kind?: string;
  /**
   * Key/value pairs that provide additional information about the logical location.
   */
  properties?: PropertyBag;
}
/**
 * A network of nodes and directed edges that describes some aspect of the structure of the code (for example, a call graph).
 */
export interface Graph {
  /**
   * A string that uniquely identifies the graph within a run.graphs or result.graphs array.
   */
  id: string;
  /**
   * A description of the graph.
   */
  description?: Message;
  /**
   * An array of node objects representing the nodes of the graph.
   *
   * @default []
   */
  nodes?: Node[];
  /**
   * An array of edge objects representing the edges of the graph.
   *
   * @default []
   */
  edges?: Edge[];
  /**
   * Key/value pairs that provide additional information about the graph.
   */
  properties?: PropertyBag;
}
/**
 * Represents a node in a graph.
 */
export interface Node {
  /**
   * A string that uniquely identifies the node within its graph.
   */
  id: string;
  /**
   * A short description of the node.
   */
  label?: Message;
  /**
   * A code location associated with the node.
   */
  location?: Location;
  /**
   * Array of child nodes.
   *
   * @default []
   */
  children?: Node[];
  /**
   * Key/value pairs that provide additional information about the node.
   */
  properties?: PropertyBag;
}
/**
 * Represents a directed edge in a graph.
 */
export interface Edge {
  /**
   * A string that uniquely identifies the edge within its graph.
   */
  id: string;
  /**
   * A short description of the edge.
   */
  label?: Message;
  /**
   * Identifies the source node (the node at which the edge starts).
   */
  sourceNodeId: string;
  /**
   * Identifies the target node (the node at which the edge ends).
   */
  targetNodeId: string;
  /**
   * Key/value pairs that provide additional information about the edge.
   */
  properties?: PropertyBag;
}
/**
 * A result produced by an analysis tool.
 */
export interface Result {
  /**
   * The stable, unique identifier of the rule, if any, to which this notification is relevant. This member can be used to retrieve rule metadata from the rules dictionary, if it exists.
   */
  ruleId?: string;
  /**
   * The index within the run resources array of the rule object associated with this result.
   *
   * @default -1
   */
  ruleIndex?: number;
  /**
   * A value specifying the severity level of the result.
   */
  level?: 'notApplicable' | 'pass' | 'note' | 'warning' | 'error' | 'open';
  /**
   * A message that describes the result. The first sentence of the message only will be displayed when visible space is limited.
   */
  message: Message;
  /**
   * Identifies the file that the analysis tool was instructed to scan. This need not be the same as the file where the result actually occurred.
   */
  analysisTarget?: FileLocation;
  /**
   * The set of locations where the result was detected. Specify only one location unless the problem indicated by the result can only be corrected by making a change at every specified location.
   *
   * @default []
   */
  locations?: Location[];
  /**
   * A stable, unique identifier for the result in the form of a GUID.
   */
  instanceGuid?: string;
  /**
   * A stable, unique identifier for the equivalence class of logically identical results to which this result belongs, in the form of a GUID.
   */
  correlationGuid?: string;
  /**
   * A positive integer specifying the number of times this logically unique result was observed in this run.
   */
  occurrenceCount?: number;
  /**
   * A set of strings that contribute to the stable, unique identity of the result.
   */
  partialFingerprints?: {
    [k: string]: string | undefined;
  };
  /**
   * A set of strings each of which individually defines a stable, unique identity for the result.
   */
  fingerprints?: {
    [k: string]: string | undefined;
  };
  /**
   * An array of 'stack' objects relevant to the result.
   *
   * @default []
   */
  stacks?: Stack[];
  /**
   * An array of 'codeFlow' objects relevant to the result.
   *
   * @default []
   */
  codeFlows?: CodeFlow[];
  /**
   * A dictionary, each of whose keys is the id of a graph and each of whose values is a 'graph' object with that id.
   */
  graphs?: {
    [k: string]: Graph | undefined;
  };
  /**
   * An array of one or more unique 'graphTraversal' objects.
   */
  graphTraversals?: [GraphTraversal, ...GraphTraversal[]];
  /**
   * A set of locations relevant to this result.
   *
   * @default []
   */
  relatedLocations?: Location[];
  /**
   * A set of flags indicating one or more suppression conditions.
   */
  suppressionStates?: ('suppressedInSource' | 'suppressedExternally')[];
  /**
   * The state of a result relative to a baseline of a previous run.
   */
  baselineState?: 'new' | 'existing' | 'absent';
  /**
   * A number representing the priority or importance of the result.
   *
   * @default -1
   */
  rank?: number;
  /**
   * A set of files relevant to the result.
   *
   * @default []
   */
  attachments?: Attachment[];
  /**
   * An absolute URI at which the result can be viewed.
   */
  hostedViewerUri?: string;
  /**
   * The URIs of the work items associated with this result.
   */
  workItemUris?: string[];
  /**
   * Information about how and when the result was detected.
   */
  provenance?: ResultProvenance;
  /**
   * An array of 'fix' objects, each of which represents a proposed fix to the problem indicated by the result.
   *
   * @default []
   */
  fixes?: Fix[];
  /**
   * Key/value pairs that provide additional information about the result.
   */
  properties?: PropertyBag;
}
/**
 * A set of threadFlows which together describe a pattern of code execution relevant to detecting a result.
 */
export interface CodeFlow {
  /**
   * A message relevant to the code flow.
   */
  message?: Message;
  /**
   * An array of one or more unique threadFlow objects, each of which describes the progress of a program through a thread of execution.
   */
  threadFlows: [ThreadFlow, ...ThreadFlow[]];
  /**
   * Key/value pairs that provide additional information about the code flow.
   */
  properties?: PropertyBag;
}
export interface ThreadFlow {
  /**
   * An string that uniquely identifies the threadFlow within the codeFlow in which it occurs.
   */
  id?: string;
  /**
   * A message relevant to the thread flow.
   */
  message?: Message;
  /**
   * A temporally ordered array of 'threadFlowLocation' objects, each of which describes a location visited by the tool while producing the result.
   */
  locations: [ThreadFlowLocation, ...ThreadFlowLocation[]];
  /**
   * Key/value pairs that provide additional information about the thread flow.
   */
  properties?: PropertyBag;
  [k: string]: unknown | undefined;
}
/**
 * A location visited by an analysis tool while simulating or monitoring the execution of a program.
 */
export interface ThreadFlowLocation {
  /**
   * The code location.
   */
  location?: Location;
  /**
   * The call stack leading to this location.
   */
  stack?: Stack;
  /**
   * A string describing the type of this location.
   */
  kind?: string;
  /**
   * The name of the module that contains the code that is executing.
   */
  module?: string;
  /**
   * A dictionary, each of whose keys specifies a variable or expression, the associated value of which represents the variable or expression value. For an annotation of kind 'continuation', for example, this dictionary might hold the current assumed values of a set of global variables.
   */
  state?: {
    [k: string]: string | undefined;
  };
  /**
   * An integer representing a containment hierarchy within the thread flow.
   */
  nestingLevel?: number;
  /**
   * An integer representing the temporal order in which execution reached this location.
   */
  executionOrder?: number;
  /**
   * The Coordinated Universal Time (UTC) date and time at which this location was executed.
   */
  executionTimeUtc?: string;
  /**
   * Specifies the importance of this location in understanding the code flow in which it occurs. The order from most to least important is "essential", "important", "unimportant". Default: "important".
   */
  importance?: 'important' | 'essential' | 'unimportant';
  /**
   * Key/value pairs that provide additional information about the threadflow location.
   */
  properties?: PropertyBag;
}
/**
 * Represents a path through a graph.
 */
export interface GraphTraversal {
  /**
   * A string that uniquely identifies that graph being traversed.
   */
  graphId: string;
  /**
   * A description of this graph traversal.
   */
  description?: Message;
  /**
   * Values of relevant expressions at the start of the graph traversal.
   */
  initialState?: {
    [k: string]: string | undefined;
  };
  /**
   * The sequences of edges traversed by this graph traversal.
   *
   * @default []
   */
  edgeTraversals?: EdgeTraversal[];
  /**
   * Key/value pairs that provide additional information about the graph traversal.
   */
  properties?: PropertyBag;
}
/**
 * Represents the traversal of a single edge during a graph traversal.
 */
export interface EdgeTraversal {
  /**
   * Identifies the edge being traversed.
   */
  edgeId: string;
  /**
   * A message to display to the user as the edge is traversed.
   */
  message?: Message;
  /**
   * The values of relevant expressions after the edge has been traversed.
   */
  finalState?: {
    [k: string]: string | undefined;
  };
  /**
   * The number of edge traversals necessary to return from a nested graph.
   */
  stepOverEdgeCount?: number;
  /**
   * Key/value pairs that provide additional information about the edge traversal.
   */
  properties?: PropertyBag;
}
/**
 * Contains information about how and when a result was detected.
 */
export interface ResultProvenance {
  /**
   * The Coordinated Universal Time (UTC) date and time at which the result was first detected. See "Date/time properties" in the SARIF spec for the required format.
   */
  firstDetectionTimeUtc?: string;
  /**
   * The Coordinated Universal Time (UTC) date and time at which the result was most recently detected. See "Date/time properties" in the SARIF spec for the required format.
   */
  lastDetectionTimeUtc?: string;
  /**
   * A GUID-valued string equal to the id.instanceGuid property of the run in which the result was first detected.
   */
  firstDetectionRunInstanceGuid?: string;
  /**
   * A GUID-valued string equal to the id.instanceGuid property of the run in which the result was most recently detected.
   */
  lastDetectionRunInstanceGuid?: string;
  /**
   * The index within the run.invocations array of the invocation object which describes the tool invocation that detected the result.
   */
  invocationIndex?: number;
  /**
   * An array of physicalLocation objects which specify the portions of an analysis tool's output that a converter transformed into the result.
   *
   * @default []
   */
  conversionSources?: PhysicalLocation[];
  /**
   * Key/value pairs that provide additional information about the result.
   */
  properties?: PropertyBag;
}
/**
 * A proposed fix for the problem represented by a result object. A fix specifies a set of file to modify. For each file, it specifies a set of bytes to remove, and provides a set of new bytes to replace them.
 */
export interface Fix {
  /**
   * A message that describes the proposed fix, enabling viewers to present the proposed change to an end user.
   */
  description?: Message;
  /**
   * One or more file changes that comprise a fix for a result.
   */
  fileChanges: [FileChange, ...FileChange[]];
  /**
   * Key/value pairs that provide additional information about the fix.
   */
  properties?: PropertyBag;
}
/**
 * A change to a single file.
 */
export interface FileChange {
  /**
   * The location of the file to change.
   */
  fileLocation: FileLocation;
  /**
   * An array of replacement objects, each of which represents the replacement of a single region in a single file specified by 'fileLocation'.
   */
  replacements: [Replacement, ...Replacement[]];
  /**
   * Key/value pairs that provide additional information about the file change.
   */
  properties?: PropertyBag;
}
/**
 * The replacement of a single region of a file.
 */
export interface Replacement {
  /**
   * The region of the file to delete.
   */
  deletedRegion: Region;
  /**
   * The content to insert at the location specified by the 'deletedRegion' property.
   */
  insertedContent?: FileContent;
  /**
   * Key/value pairs that provide additional information about the replacement.
   */
  properties?: PropertyBag;
}
/**
 * Container for items that require localization.
 */
export interface Resources {
  /**
   * A dictionary, each of whose keys is a resource identifier and each of whose values is a localized string.
   */
  messageStrings?: {
    [k: string]: string | undefined;
  };
  /**
   * An array of rule objects relevant to the run.
   *
   * @default []
   */
  rules?: Rule[];
  /**
   * Key/value pairs that provide additional information about the resources.
   */
  properties?: PropertyBag;
  [k: string]: unknown | undefined;
}
/**
 * Describes an analysis rule.
 */
export interface Rule {
  /**
   * A stable, opaque identifier for the rule.
   */
  id?: string;
  /**
   * An array of stable, opaque identifiers by which this rule was known in some previous version of the analysis tool.
   */
  deprecatedIds?: string[];
  /**
   * A rule identifier that is understandable to an end user.
   */
  name?: Message;
  /**
   * A concise description of the rule. Should be a single sentence that is understandable when visible space is limited to a single line of text.
   */
  shortDescription?: Message;
  /**
   * A description of the rule. Should, as far as possible, provide details sufficient to enable resolution of any problem indicated by the result.
   */
  fullDescription?: Message;
  /**
   * A set of name/value pairs with arbitrary names. The value within each name/value pair consists of plain text interspersed with placeholders, which can be used to construct a message in combination with an arbitrary number of additional string arguments.
   */
  messageStrings?: {
    [k: string]: string | undefined;
  };
  /**
   * A set of name/value pairs with arbitrary names. The value within each name/value pair consists of rich text interspersed with placeholders, which can be used to construct a message in combination with an arbitrary number of additional string arguments.
   */
  richMessageStrings?: {
    [k: string]: string | undefined;
  };
  /**
   * Information about the rule that can be configured at runtime.
   */
  configuration?: RuleConfiguration;
  /**
   * A URI where the primary documentation for the rule can be found.
   */
  helpUri?: string;
  /**
   * Provides the primary documentation for the rule, useful when there is no online documentation.
   */
  help?: Message;
  /**
   * Key/value pairs that provide additional information about the rule.
   */
  properties?: PropertyBag;
}
/**
 * Information about a rule that can be configured at runtime.
 */
export interface RuleConfiguration {
  /**
   * Specifies whether the rule will be evaluated during the scan.
   */
  enabled?: boolean;
  /**
   * Specifies the default severity level for results generated by this rule.
   *
   * @default "warning"
   */
  defaultLevel?: 'note' | 'warning' | 'error';
  /**
   * Specifies the default priority or importance for results generated by this rule.
   *
   * @default -1
   */
  defaultRank?: number;
  /**
   * Contains configuration information specific to this rule.
   */
  parameters?: PropertyBag;
  /**
   * Key/value pairs that provide additional information about the rule configuration.
   */
  properties?: PropertyBag;
}
/**
 * Information that describes a run's identity and role within an engineering system process.
 */
export interface RunAutomationDetails {
  /**
   * A description of the identity and role played within the engineering system by this object's containing run object.
   */
  description?: Message;
  /**
   * A hierarchical string that uniquely identifies this object's containing run object.
   */
  instanceId?: string;
  /**
   * A stable, unique identifier for this object's containing run object in the form of a GUID.
   */
  instanceGuid?: string;
  /**
   * A stable, unique identifier for the equivalence class of runs to which this object's containing run object belongs in the form of a GUID.
   */
  correlationGuid?: string;
  /**
   * Key/value pairs that provide additional information about the run automation details.
   */
  properties?: PropertyBag;
}
/**
 * References to external property files that should be inlined with the content of a root log file.
 */
export interface ExternalPropertyFiles {
  /**
   * An external property file containing a run.conversion object to be merged with the root log file.
   */
  conversion?: ExternalPropertyFile;
  /**
   * An external property file containing a run.graphs object to be merged with the root log file.
   */
  graphs?: ExternalPropertyFile;
  /**
   * An external property file containing a run.resources object to be merged with the root log file.
   */
  resources?: ExternalPropertyFile;
  /**
   * An external property file containing a run.properties object to be merged with the root log file.
   */
  properties?: ExternalPropertyFile;
  /**
   * An array of external property files containing run.files arrays to be merged with the root log file.
   */
  files?: [ExternalPropertyFile, ...ExternalPropertyFile[]];
  /**
   * An array of external property files containing run.invocations arrays to be merged with the root log file.
   */
  invocations?: [ExternalPropertyFile, ...ExternalPropertyFile[]];
  /**
   * An array of external property files containing run.logicalLocations arrays to be merged with the root log file.
   */
  logicalLocations?: [ExternalPropertyFile, ...ExternalPropertyFile[]];
  /**
   * An array of external property files containing run.results arrays to be merged with the root log file.
   */
  results?: [ExternalPropertyFile, ...ExternalPropertyFile[]];
}
export interface ExternalPropertyFile {
  /**
   * The location of the external property file.
   */
  fileLocation?: FileLocation;
  /**
   * A stable, unique identifier for the external property file in the form of a GUID.
   */
  instanceGuid?: string;
  /**
   * A non-negative integer specifying the number of items contained in the external property file.
   */
  itemCount?: number;
  /**
   * Key/value pairs that provide additional information about the external property file.
   */
  properties?: PropertyBag;
  [k: string]: unknown | undefined;
}
