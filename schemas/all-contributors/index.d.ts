/* eslint-disable */

export type TypeOfRepository = 'github' | 'gitlab';
export type CommitConvention = 'angular' | 'atom' | 'ember' | 'eslint' | 'jshint' | 'gitmoji' | 'none';
export type ArrayOfContributionsMadeByTheContributor = [
  (
    | 'a11y'
    | 'audio'
    | 'blog'
    | 'bug'
    | 'business'
    | 'code'
    | 'content'
    | 'data'
    | 'design'
    | 'doc'
    | 'eventOrganizing'
    | 'example'
    | 'financial'
    | 'fundingFinding'
    | 'ideas'
    | 'infra'
    | 'maintenance'
    | 'mentoring'
    | 'platform'
    | 'plugin'
    | 'projectManagement'
    | 'promotion'
    | 'question'
    | 'research'
    | 'review'
    | 'security'
    | 'talk'
    | 'test'
    | 'tool'
    | 'translation'
    | 'tutorial'
    | 'userTesting'
    | 'video'
    | (string & {})
    | ContributionTypeWithALinkToASpecificPage
  ),
  ...(
    | 'a11y'
    | 'audio'
    | 'blog'
    | 'bug'
    | 'business'
    | 'code'
    | 'content'
    | 'data'
    | 'design'
    | 'doc'
    | 'eventOrganizing'
    | 'example'
    | 'financial'
    | 'fundingFinding'
    | 'ideas'
    | 'infra'
    | 'maintenance'
    | 'mentoring'
    | 'platform'
    | 'plugin'
    | 'projectManagement'
    | 'promotion'
    | 'question'
    | 'research'
    | 'review'
    | 'security'
    | 'talk'
    | 'test'
    | 'tool'
    | 'translation'
    | 'tutorial'
    | 'userTesting'
    | 'video'
    | (string & {})
    | ContributionTypeWithALinkToASpecificPage
  )[]
];
export type ListOfContributorsForThisProject = {
  /**
   * Github username of the contributor
   */
  login: string;
  /**
   * Name of the contributor
   */
  name: string;
  /**
   * URL of the contributor's avatar
   */
  avatar_url: string;
  /**
   * URL of the contributor's profile page or website
   */
  profile: string;
  contributions: ArrayOfContributionsMadeByTheContributor;
}[];

/**
 * The configuration file used by the All Contributors CLI and GitHub bot.
 * https://allcontributors.org/docs/en/bot/configuration
 */
export interface AllContributorsConfigurationFile {
  /**
   * Name of the project
   */
  projectName: string;
  /**
   * Name of the user the project is hosted by
   */
  projectOwner: string;
  /**
   * @default "github"
   */
  repoType?: TypeOfRepository;
  /**
   * Points to the repository hostname
   *
   * Change it if you use a self-hosted repository.
   * Default: https://github.com if repoType is github, and https://gitlab.com if repoType is gitlab
   */
  repoHost?: string;
  /**
   * Array of files to update
   *
   * @default ["README.md"]
   */
  files?: string[];
  /**
   * Size (in px) of the user's avatar
   *
   * @default 100
   */
  imageSize?: number;
  /**
   * Auto-commit badge when adding contributors
   *
   * @default false
   */
  commit?: boolean;
  /**
   * Your own lodash template to generate the commit message
   */
  commitTemplate?: string;
  /**
   * @default "angular"
   */
  commitConvention?: CommitConvention;
  /**
   * UNDOCUMENTED: Sets Conventional Commits commit type to be used by the all contributors bot. See https://www.conventionalcommits.org.
   *
   * @default "docs"
   */
  commitType?: string;
  /**
   * Maximum number of columns for the contributors table
   *
   * @default 7
   */
  contributorsPerLine?: number;
  /**
   * true: Sort alphabetically. false: Display in order of addition.
   *
   * @default false
   */
  contributorsSortAlphabetically?: boolean;
  /**
   * Your own lodash template to generate the badge
   */
  badgeTemplate?: string;
  /**
   * Your own lodash template to generate the contributor
   */
  contributorTemplate?: string;
  /**
   * Your own lodash template to generate the table around the contributors
   */
  wrapperTemplate?: string;
  types?: CustomSymbolsOrLinkTemplatesForContributionTypesCanOverrideTheDocumentedTypes;
  /**
   * Adds a footer with link to usage
   *
   * @default true
   */
  linkToUsage?: boolean;
  /**
   * Makes the CI ignore the commit
   *
   * @default true
   */
  skipCi?: boolean;
  contributors?: ListOfContributorsForThisProject;
}
export interface CustomSymbolsOrLinkTemplatesForContributionTypesCanOverrideTheDocumentedTypes {
  [k: string]:
    | {
        /**
         * Symbol to use for the contribution type
         */
        symbol?: string;
        /**
         * Description of the contribution type
         */
        description?: string;
        /**
         * Link to use for the contribution type
         */
        link?: string;
        [k: string]: unknown | undefined;
      }
    | undefined;
}
export interface ContributionTypeWithALinkToASpecificPage {
  /**
   * Contribution type
   */
  type: string;
  /**
   * URL of the contribution
   */
  url: string;
  [k: string]: unknown | undefined;
}
