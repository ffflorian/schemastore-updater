/* eslint-disable */

/**
 * List of device property sets this update is compatible with.
 */
export type UpdateCompatibility =
  | [UpdateCompatibilityInfo]
  | [UpdateCompatibilityInfo, UpdateCompatibilityInfo]
  | [UpdateCompatibilityInfo, UpdateCompatibilityInfo, UpdateCompatibilityInfo]
  | [UpdateCompatibilityInfo, UpdateCompatibilityInfo, UpdateCompatibilityInfo, UpdateCompatibilityInfo]
  | [
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo
    ]
  | [
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo
    ]
  | [
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo
    ]
  | [
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo
    ]
  | [
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo
    ]
  | [
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo,
      UpdateCompatibilityInfo
    ];
export type InstallationSteps =
  | [InstallationStepsItem]
  | [InstallationStepsItem, InstallationStepsItem]
  | [InstallationStepsItem, InstallationStepsItem, InstallationStepsItem]
  | [InstallationStepsItem, InstallationStepsItem, InstallationStepsItem, InstallationStepsItem]
  | [InstallationStepsItem, InstallationStepsItem, InstallationStepsItem, InstallationStepsItem, InstallationStepsItem]
  | [
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem
    ]
  | [
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem
    ]
  | [
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem
    ]
  | [
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem
    ]
  | [
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem,
      InstallationStepsItem
    ];
/**
 * Instruction step type that performs code execution.
 */
export type InlineStepType = 'inline';
/**
 * Optional instruction step description.
 */
export type StepDescription = string;
/**
 * Identity of handler on device that can execute this step.
 */
export type StepHandler = string;
/**
 * Names of update files that agent will pass to handler.
 */
export type StepUpdateFiles =
  | [UpdateFileName]
  | [UpdateFileName, UpdateFileName]
  | [UpdateFileName, UpdateFileName, UpdateFileName]
  | [UpdateFileName, UpdateFileName, UpdateFileName, UpdateFileName]
  | [UpdateFileName, UpdateFileName, UpdateFileName, UpdateFileName, UpdateFileName]
  | [UpdateFileName, UpdateFileName, UpdateFileName, UpdateFileName, UpdateFileName, UpdateFileName]
  | [UpdateFileName, UpdateFileName, UpdateFileName, UpdateFileName, UpdateFileName, UpdateFileName, UpdateFileName]
  | [
      UpdateFileName,
      UpdateFileName,
      UpdateFileName,
      UpdateFileName,
      UpdateFileName,
      UpdateFileName,
      UpdateFileName,
      UpdateFileName
    ]
  | [
      UpdateFileName,
      UpdateFileName,
      UpdateFileName,
      UpdateFileName,
      UpdateFileName,
      UpdateFileName,
      UpdateFileName,
      UpdateFileName,
      UpdateFileName
    ]
  | [
      UpdateFileName,
      UpdateFileName,
      UpdateFileName,
      UpdateFileName,
      UpdateFileName,
      UpdateFileName,
      UpdateFileName,
      UpdateFileName,
      UpdateFileName,
      UpdateFileName
    ];
/**
 * Update payload file name.
 */
export type UpdateFileName = string;
/**
 * Instruction step type that installs another update.
 */
export type ReferenceStepType = 'reference';
/**
 * List of update payload files. Sum of all file sizes may not exceed 2 GB. May be empty or null if all instruction steps are reference steps.
 */
export type UpdateFiles =
  | []
  | [UpdateFile]
  | [UpdateFile, UpdateFile]
  | [UpdateFile, UpdateFile, UpdateFile]
  | [UpdateFile, UpdateFile, UpdateFile, UpdateFile]
  | [UpdateFile, UpdateFile, UpdateFile, UpdateFile, UpdateFile]
  | [UpdateFile, UpdateFile, UpdateFile, UpdateFile, UpdateFile, UpdateFile]
  | [UpdateFile, UpdateFile, UpdateFile, UpdateFile, UpdateFile, UpdateFile, UpdateFile]
  | [UpdateFile, UpdateFile, UpdateFile, UpdateFile, UpdateFile, UpdateFile, UpdateFile, UpdateFile]
  | [UpdateFile, UpdateFile, UpdateFile, UpdateFile, UpdateFile, UpdateFile, UpdateFile, UpdateFile, UpdateFile]
  | [
      UpdateFile,
      UpdateFile,
      UpdateFile,
      UpdateFile,
      UpdateFile,
      UpdateFile,
      UpdateFile,
      UpdateFile,
      UpdateFile,
      UpdateFile
    ];
/**
 * Update payload file, e.g. binary, firmware, script, etc. Must be unique within update.
 */
export type UpdateFile = BasicUpdateFileInformation & {
  /**
   * Optional related files metadata used together with DownloadHandler metadata to download payload file.
   */
  relatedFiles?:
    | []
    | [BasicUpdateFileInformation]
    | [BasicUpdateFileInformation, BasicUpdateFileInformation]
    | [BasicUpdateFileInformation, BasicUpdateFileInformation, BasicUpdateFileInformation]
    | [BasicUpdateFileInformation, BasicUpdateFileInformation, BasicUpdateFileInformation, BasicUpdateFileInformation];
  /**
   * Optional download handler for utilizing related files to download payload file.
   */
  downloadHandler?: FileDownloadHandler;
  [k: string]: unknown | undefined;
};

/**
 * Schema for import manifest used for importing an update to Device Update for IoT Hub.
 */
export interface JSONSchemaForAzureDeviceUpdateForIoTHubImportManifestVersion50 {
  /**
   * JSON schema reference.
   */
  $schema?: string;
  updateId: UpdateIdentity;
  /**
   * Update description
   *
   * Optional update description.
   */
  description?: string;
  compatibility: UpdateCompatibility;
  instructions: InstallationInstructions;
  files?: UpdateFiles;
  /**
   * Import manifest schema version
   *
   * Import manifest schema version. Must be 5.0.
   */
  manifestVersion: '5.0';
  /**
   * Date & time import manifest was created in ISO 8601 format.
   */
  createdDateTime: string;
  [k: string]: unknown | undefined;
}
/**
 * Unique update identifier.
 */
export interface UpdateIdentity {
  /**
   * Update provider
   *
   * Entity who is creating or directly responsible for the update. It can be a company name.
   */
  provider: string;
  /**
   * Update name
   *
   * Identifier for a class of update. It can be a device class or model name.
   */
  name: string;
  /**
   * Update version
   *
   * Two to four part dot separated numerical version numbers. Each part must be a number between 0 and 2147483647 and leading zeroes will be dropped.
   */
  version: string;
}
/**
 * Properties of a device this update is compatible with.
 */
export interface UpdateCompatibilityInfo {
  [k: string]:
    | string
    | {
        [k: string]: unknown | undefined;
      }
    | undefined;
}
/**
 * Update installation instructions.
 */
export interface InstallationInstructions {
  steps: InstallationSteps;
}
/**
 * Installation instruction step that performs code execution.
 */
export interface InlineInstallationStep {
  type?: InlineStepType;
  description?: StepDescription;
  handler: StepHandler;
  files: StepUpdateFiles;
  handlerProperties?: HandlerProperties;
}
/**
 * JSON object that agent will pass to handler as arguments.
 */
export interface HandlerProperties {
  [k: string]: unknown | undefined;
}
/**
 * Installation instruction step that installs another update.
 */
export interface ReferenceInstallationStep {
  type: ReferenceStepType;
  description?: StepDescription;
  updateId: UpdateIdentity;
}
/**
 * Update payload file, e.g. binary, firmware, script, etc. Must be unique within update.
 */
export interface BasicUpdateFileInformation {
  filename: UpdateFileName;
  /**
   * File size
   *
   * File size in number of bytes.
   */
  sizeInBytes: number;
  hashes: FileHashes;
  /**
   * Optional file properties (not consumed by service but pass-through to device).
   */
  properties?: {
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
/**
 * Base64-encoded file hashes with algorithm name as key. At least SHA-256 algorithm must be specified, and additional algorithm may be specified if supported by agent.
 */
export interface FileHashes {
  /**
   * SHA-256 hash value
   *
   * Base64-encoded file hash value using SHA-256 algorithm.
   */
  sha256: string;
  [k: string]:
    | string
    | {
        [k: string]: unknown | undefined;
      }
    | undefined;
}
/**
 * Download handler for utilizing related files to download payload file.
 */
export interface FileDownloadHandler {
  /**
   * Download handler identifier.
   */
  id: string;
  [k: string]: unknown | undefined;
}

export type InstallationStepsItem =
  | (InlineInstallationStep & {
      updateId?: never;
    })
  | (ReferenceInstallationStep & {
      files?: never;
      handler?: never;
      handlerProperties?: never;
    });
