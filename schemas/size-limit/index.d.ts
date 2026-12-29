/* eslint-disable */

export type ConfigurationSection = {
  path: RelativePathToFiles | RelativePathsToFiles;
  import?: PartialImportToTestTreeShaking;
  limit?: SizeOrTimeLimitForFilesFromThePathOptionItShouldBeAStringWithANumberAndUnitSeparatedByASpaceFormat100B10KB500Ms1SSizeUnitsAreCaseInsensitive;
  name?: TheNameOfTheCurrentSectionItWillOnlyBeUsefulIfYouHaveMultipleSections;
  entry?: WhenUsingACustomBundlerConfigAnEntryPointCouldBeGivenItCouldBeAStringOrAnArrayOfStringsByDefaultTheTotalSizeOfAllEntryPointsWillBeChecked;
  webpack?: WithFalseItWillDisableWebpack;
  running?: WithFalseItWillDisableCalculatingRunningTime;
  gzip?: WithTrueItWillUseGzipCompressionAndDisableBrotliCompression;
  brotli?: WithFalseItWillDisableAnyCompressionBrotliCompressionIsUsedByDefault;
  ignore?: AnArrayOfFilesAndDependenciesToExcludeFromTheProjectSizeCalculation[];
  message?: AnOptionalCustomMessageToDisplayAdditionalInformationSuchAsGuidanceForResolvingErrorsRelevantLinksOrInstructionsForNextStepsWhenALimitIsExceeded;
  rolldown?: WithFalseItWillDisableRolldown;
  time?: CustomNetworkSettingsForTheRunningTimeCalculationOfSizeLimitTime;
  compareWith?: PathToStatsJsonFromAnotherBuildToCompareWhenWhyIsUsed;
  uiReports?: CustomUIReportsListForTheWhyReportSeeTheStatoscopeDocs;
  disablePlugins?: NpmPackageNamesOfPluginsToSkipForThisCheckForExampleSizeLimitWebpackSizeLimitEsbuildSizeLimitRolldownOrSizeLimitTime;
  disableModuleConcatenation?: WithTrueItWillDisableWebpackModuleConcatenation;
  [k: string]: unknown | undefined;
};
export type RelativePathToFiles = string;
export type PathOrGlobPattern = string;
export type RelativePathsToFiles = PathOrGlobPattern[];
export type PartialImportToTestTreeShaking =
  | string
  | {
      /**
       * This interface was referenced by `undefined`'s JSON-Schema definition
       * via the `patternProperty` "^/?([^/]+/)*[^/]+/?$".
       */
      [k: string]: string | undefined;
    };
export type SizeOrTimeLimitForFilesFromThePathOptionItShouldBeAStringWithANumberAndUnitSeparatedByASpaceFormat100B10KB500Ms1SSizeUnitsAreCaseInsensitive =
  string;
export type TheNameOfTheCurrentSectionItWillOnlyBeUsefulIfYouHaveMultipleSections = string;
export type WhenUsingACustomBundlerConfigAnEntryPointCouldBeGivenItCouldBeAStringOrAnArrayOfStringsByDefaultTheTotalSizeOfAllEntryPointsWillBeChecked =
  string | string[];
export type WithFalseItWillDisableWebpack = boolean;
export type WithFalseItWillDisableCalculatingRunningTime = boolean;
export type WithTrueItWillUseGzipCompressionAndDisableBrotliCompression = boolean;
export type WithFalseItWillDisableAnyCompressionBrotliCompressionIsUsedByDefault = boolean;
export type AnArrayOfFilesAndDependenciesToExcludeFromTheProjectSizeCalculation = string;
export type AnOptionalCustomMessageToDisplayAdditionalInformationSuchAsGuidanceForResolvingErrorsRelevantLinksOrInstructionsForNextStepsWhenALimitIsExceeded =
  string;
export type WithFalseItWillDisableRolldown = boolean;
export type NetworkSpeedUsedToCalculateTheLoadingTimeAsASizePerSecondDefault50KB = string;
export type NetworkLatencyAddedToTheLoadingTimeForExample800Ms = string;
export type CustomTextShownInTheOutputInsteadOfOnSlow3G = string;
export type PathToStatsJsonFromAnotherBuildToCompareWhenWhyIsUsed = string;
export type CustomUIReportsListForTheWhyReportSeeTheStatoscopeDocs = {
  [k: string]: unknown | undefined;
}[];
export type NpmPackageNamesOfPluginsToSkipForThisCheckForExampleSizeLimitWebpackSizeLimitEsbuildSizeLimitRolldownOrSizeLimitTime =
  string[];
export type WithTrueItWillDisableWebpackModuleConcatenation = boolean;
export type JSONSchemaForConfigurationForSizeLimit = ConfigurationSection[];

export interface CustomNetworkSettingsForTheRunningTimeCalculationOfSizeLimitTime {
  networkSpeed?: NetworkSpeedUsedToCalculateTheLoadingTimeAsASizePerSecondDefault50KB;
  latency?: NetworkLatencyAddedToTheLoadingTimeForExample800Ms;
  loadingMessage?: CustomTextShownInTheOutputInsteadOfOnSlow3G;
  [k: string]: unknown | undefined;
}
