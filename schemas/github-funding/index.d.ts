/* eslint-disable */

/**
 * You can add one organization and up to four sponsored developers.
 */
export type GitHubSponsors =
  | string
  | (
      | [string]
      | [string, string]
      | [string, string, string]
      | [string, string, string, string]
      | [string, string, string, string, string]
    )
  | null;
/**
 * Link or links where funding is accepted on external locations.
 */
export type CustomURLOrURLS =
  string | ([string] | [string, string] | [string, string, string] | [string, string, string, string]) | null;

/**
 * You can add a sponsor button in your repository to increase the visibility of funding options for your open source project.
 */
export interface GitHubFunding {
  /**
   * LFX Mentorship (formerly CommunityBridge)
   *
   * Project name on CommunityBridge.
   */
  community_bridge?: string | null;
  github?: GitHubSponsors;
  /**
   * Username on IssueHunt.
   */
  issuehunt?: string | null;
  /**
   * Project name on LFX Crowdfunding.
   */
  lfx_crowdfunding?: string | null;
  /**
   * Username on Ko-fi.
   */
  ko_fi?: string | null;
  /**
   * Username on Liberapay.
   */
  liberapay?: string | null;
  /**
   * Username on Open Collective.
   */
  open_collective?: string | null;
  /**
   * Username on Patreon.
   */
  patreon?: string | null;
  /**
   * Platform and package on Tidelift, following the format `PLATFORM-NAME/PACKAGE-NAME`.
   */
  tidelift?: string | null;
  /**
   * Username on Polar.
   */
  polar?: string | null;
  /**
   * Username on Buy Me a Coffee.
   */
  buy_me_a_coffee?: string | null;
  /**
   * Maintainer profile on thanks.dev
   */
  thanks_dev?: string | null;
  custom?: CustomURLOrURLS;
}
