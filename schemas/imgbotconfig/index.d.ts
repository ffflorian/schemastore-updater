/* eslint-disable */

export type LimitsThePRsFromImgbotToOnceADayOnceAWeekOrOnceAMonthRespectivelyTheDefaultBehaviorIsToReceiveImgbotPRsAsImagesRequireOptimization =
  'daily' | 'weekly' | 'monthly';
export type OptInToUseLossyCompressionAlgorithmsTheDefaultBehaviourWithoutThisSettingIsLossLessCompression =
  boolean | 'true' | 'false';
export type OptInToAlsoCompressWikiRepoTheDefaultBehaviourIsOptOut = boolean | 'true' | 'false';

export interface JSONSchemaForConfigurationForImgBot {
  /**
   * @default ""
   */
  schedule?: LimitsThePRsFromImgbotToOnceADayOnceAWeekOrOnceAMonthRespectivelyTheDefaultBehaviorIsToReceiveImgbotPRsAsImagesRequireOptimization;
  /**
   * Limits the images optimized by Imgbot by essentially ignoring them
   *
   * Items: Accepts the syntax for searchPattern on Directory.EnumerateFiles()
   *
   * @default []
   */
  ignoredFiles?: string[];
  /**
   * @default false
   */
  aggressiveCompression?: OptInToUseLossyCompressionAlgorithmsTheDefaultBehaviourWithoutThisSettingIsLossLessCompression;
  /**
   * @default false
   */
  compressWiki?: OptInToAlsoCompressWikiRepoTheDefaultBehaviourIsOptOut;
  /**
   * Can be used to limit the frequency of PRs Imgbot will open over time
   *
   * @default 10
   */
  minKBReduced?: number;
  [k: string]: unknown | undefined;
}
