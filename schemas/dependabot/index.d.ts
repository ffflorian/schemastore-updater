/* eslint-disable */

export interface DependabotConfigurationFile {
  version: 1;
  update_configs: {
    /**
     * What package manager to use
     */
    package_manager:
      | 'javascript'
      | 'ruby:bundler'
      | 'php:composer'
      | 'python'
      | 'go:modules'
      | 'go:dep'
      | 'java:maven'
      | 'java:gradle'
      | 'dotnet:nuget'
      | 'rust:cargo'
      | 'elixir:hex'
      | 'docker'
      | 'terraform'
      | 'submodules'
      | 'elm'
      | 'github_actions';
    /**
     * Where to look for package manifests
     */
    directory: string;
    /**
     * How often to check for updates
     */
    update_schedule: 'live' | 'daily' | 'weekly' | 'monthly';
    /**
     * Branch to create pull requests against. By default your repository's default branch is used.
     */
    target_branch?: string;
    /**
     * Reviewers to set on update pull requests.
     *
     * Items: reviewer github username
     */
    default_reviewers?: string[];
    /**
     * Assignees to set on update pull requests.
     *
     * Items: assignee github username
     */
    default_assignees?: string[];
    /**
     * Labels to set on update pull requests. By default 'dependencies' is used.
     */
    default_labels?: string[];
    /**
     * Milestone to set on dependency update pull requests. Specified using the milestone number - you can find this in the URL when looking at details of a milestone in GitHub.
     */
    default_milestone?: number;
    /**
     * Limit which updates are allowed.  By default all direct/top-level dependencies are kept up to date (indirect/sub-dependencies are only updated if they include security fixes).
     */
    allowed_updates?: {
      match?: {
        /**
         * matching on dependency name
         */
        dependency_name?: string;
        /**
         * only allow certain updates
         */
        dependency_type?: string;
        /**
         * which updates to do
         *
         * @default "security"
         */
        update_type?: 'security' | 'all';
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    }[];
    /**
     * By default no updates are ignored. The version_requirement specifies the versions to ignore. The range format is specific to the package manager (e.g., ^1.0.0 for JS, or ~> 2.0 for Ruby).
     */
    ignored_updates?: {
      match?: {
        /**
         * matching on dependency name
         */
        dependency_name?: string;
        /**
         * The version_requirement specifies the versions to ignore. The range format is specific to the package manager (e.g., ^1.0.0 for JS, or ~> 2.0 for Ruby).
         */
        version_requirement?: string;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    }[];
    /**
     * Automerged updates must be enabled at the account level (from account settings in your dashboard) before they can be configured on a project. Specify which update pull requests should be merged automatically. By default no updates are automerged. For all of the options below Dependabot will wait until all your status checks pass before merging. You can also set working hours for automerging in your dashboard account settings.
     */
    automerged_updates?: {
      match?: {
        /**
         * matching on dependency name
         */
        dependency_name?: string;
        dependency_type?: 'development' | 'production' | 'all';
        update_type?: 'security:patch' | 'semver:patch' | 'semver:minor' | 'in_range' | 'all';
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    }[];
    /**
     * Specify how Dependabot should update your package manifest (e.g. package.json, Gemfile etc), as opposed to your lockfile. By default, version requirements are increased if it's an app and the range widened if it's a library.
     */
    version_requirement_updates?:
      'off' | 'auto' | 'widen_ranges' | 'increase_versions' | 'increase_versions_if_necessary';
    /**
     * Preferences for the format of Dependabot's commit messages and pull request titles. By default, Dependabot will attempt to detect your commit message preferences and use those.
     */
    commit_message?: {
      prefix?: string;
      prefix_development?: string;
      include_scope?: boolean;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  }[];
  [k: string]: unknown | undefined;
}
