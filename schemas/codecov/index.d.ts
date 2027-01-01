/* eslint-disable */

export type Switch = boolean | 'yes' | 'no' | 'off';
export type Branches = (string | null)[] | null;
export type Layout = unknown;
export type StatusGroup =
  | {
      default?: Status;
      [k: string]: Status | undefined;
    }
  | Switch;
export type Status = Default | Switch | null;
export type ManagementStatus = Default & {
  type?: 'project' | 'patch' | 'changes';
  name_prefix?: string;
  carryforward_behavior?: 'include' | 'exclude' | 'pass';
  [k: string]: unknown | undefined;
};

/**
 * Schema for codecov.yml files.
 */
export interface JSONSchemaForCodecovConfigurationFiles {
  /**
   * See https://docs.codecov.io/docs/codecov-yaml for details
   */
  codecov?: {
    url?: string;
    slug?: string;
    /**
     * Team bot. See https://docs.codecov.io/docs/team-bot for details
     */
    bot?: string;
    branch?: string;
    /**
     * Detecting CI services. See https://docs.codecov.io/docs/detecting-ci-services for details.
     */
    ci?: string[];
    assume_all_flags?: boolean;
    strict_yaml_branch?: string;
    max_report_age?: string | number | boolean;
    disable_default_path_fixes?: Switch;
    require_ci_to_pass?: Switch;
    allow_pseudo_compare?: boolean;
    archive?: {
      uploads?: boolean;
      [k: string]: unknown | undefined;
    };
    notify?: {
      after_n_builds?: number;
      countdown?: number;
      delay?: number;
      wait_for_ci?: Switch;
      [k: string]: unknown | undefined;
    };
    ui?: {
      hide_density?: boolean | string[];
      hide_complexity?: boolean | string[];
      hide_contextual?: boolean;
      hide_sunburst?: boolean;
      hide_search?: boolean;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * Coverage configuration. See https://docs.codecov.io/docs/coverage-configuration for details.
   */
  coverage?: {
    precision?: number;
    round?: 'down' | 'up' | 'nearest';
    range?: string | [number | string, number | string];
    /**
     * Notifications. See https://docs.codecov.io/docs/notifications for details.
     */
    notify?: {
      irc?: {
        [k: string]:
          | (Notification & {
              channel?: string;
              server?: string;
              password?: string | null;
              nickserv_password?: string;
              notice?: Switch;
              [k: string]: unknown | undefined;
            })
          | undefined;
      };
      /**
       * Slack. See https://docs.codecov.io/docs/notifications#section-slack for details.
       */
      slack?: {
        [k: string]:
          | (Notification & {
              attachments?: Layout;
              [k: string]: unknown | undefined;
            })
          | undefined;
      };
      /**
       * Gitter. See https://docs.codecov.io/docs/notifications#section-gitter for details.
       */
      gitter?: {
        [k: string]: Notification | undefined;
      };
      /**
       * Hipchat. See https://docs.codecov.io/docs/notifications#section-hipchat for details.
       */
      hipchat?: {
        [k: string]:
          | (Notification & {
              card?: Switch;
              notify?: Switch;
              [k: string]: unknown | undefined;
            })
          | undefined;
      };
      webhook?: {
        [k: string]: Notification | undefined;
      };
      email?: {
        [k: string]:
          | (Notification & {
              layout?: Layout;
              to?: string[];
              [k: string]: unknown | undefined;
            })
          | undefined;
      };
      [k: string]: unknown | undefined;
    };
    /**
     * Commit status. See https://docs.codecov.io/docs/commit-status for details.
     */
    status?:
      | Switch
      | {
          default_rules?: {
            [k: string]: unknown | undefined;
          };
          project?: StatusGroup;
          patch?: Default | 'yes' | 'no' | 'off' | boolean;
          changes?: StatusGroup;
        };
    [k: string]: unknown | undefined;
  };
  /**
   * Ignoring paths. see https://docs.codecov.io/docs/ignoring-paths for details.
   */
  ignore?: string[];
  /**
   * Fixing paths. See https://docs.codecov.io/docs/fixing-paths for details.
   */
  fixes?: string[];
  /**
   * Flags. See https://docs.codecov.io/docs/flags for details.
   */
  flags?:
    | Flag[]
    | {
        [k: string]: Flag | undefined;
      };
  /**
   * Default and per-flag rules for flags. See https://docs.codecov.com/docs/flags#two-approaches-to-flag-management for details.
   */
  flag_management?: {
    default_rules?: FlagRule;
    individual_flags?: (FlagRule & {
      name?: string;
      [k: string]: unknown | undefined;
    })[];
    [k: string]: unknown | undefined;
  };
  /**
   * Components and their status checks. See https://docs.codecov.com/docs/components for details.
   */
  component_management?: {
    default_rules?: ComponentRule;
    individual_components?: (ComponentRule & {
      component_id: string;
      name?: string;
      [k: string]: unknown | undefined;
    })[];
    [k: string]: unknown | undefined;
  };
  /**
   * Pull request comments. See https://docs.codecov.io/docs/pull-request-comments for details.
   */
  comment?:
    | {
        layout?: Layout;
        require_changes?: Switch | (string & {});
        require_base?: Switch;
        require_head?: Switch;
        branches?: Branches;
        behavior?: 'default' | 'once' | 'new' | 'spammy';
        flags?: string[] | null;
        paths?: string[] | null;
        [k: string]: unknown | undefined;
      }
    | Switch;
  /**
   * GitHub Checks. See https://docs.codecov.com/docs/github-checks for details.
   */
  github_checks?:
    | {
        annotations?: boolean;
        [k: string]: unknown | undefined;
      }
    | boolean
    | 'off';
  [k: string]: unknown | undefined;
}
export interface Notification {
  url?: string | null;
  branches?: Branches;
  /**
   * @default "0%"
   */
  threshold?: string | number | null;
  message?: string;
  flags?: string[] | null;
  base?: 'parent' | 'pr' | 'auto';
  only_pulls?: Switch;
  paths?: string[] | null;
  [k: string]: unknown | undefined;
}
export interface Default {
  /**
   * @default "auto"
   */
  target?: string | number | null;
  /**
   * @default "0%"
   */
  threshold?: string | number | null;
  /**
   * @deprecated
   * @default "auto"
   */
  base?: string;
  /**
   * @default []
   */
  flags?: unknown[] | null;
  /**
   * @default []
   */
  paths?: unknown[] | string | null;
  /**
   * @default []
   */
  branches?: unknown[] | null;
  /**
   * @default "success"
   */
  if_not_found?: 'failure' | 'success' | 'error' | 'ignore';
  /**
   * @default false
   */
  informational?: boolean;
  /**
   * @default false
   */
  only_pulls?: boolean;
  if_ci_failed?: 'error' | 'success' | 'failure' | 'ignore';
  flag_coverage_not_uploaded_behavior?: 'include' | 'exclude' | 'pass';
  [k: string]: unknown | undefined;
}
export interface Flag {
  joined?: boolean;
  required?: boolean;
  ignore?: string[] | null;
  paths?: string[] | null;
  assume?:
    | boolean
    | {
        branches?: Branches;
        [k: string]: unknown | undefined;
      }
    | string[];
  /**
   * See https://docs.codecov.com/docs/carryforward-flags for details.
   */
  carryforward?: boolean;
  carryforward_mode?: 'all' | 'labels';
  after_n_builds?: number;
  [k: string]: unknown | undefined;
}
export interface FlagRule {
  statuses?: ManagementStatus[];
  carryforward?: boolean;
  carryforward_mode?: 'all' | 'labels';
  paths?: string[];
  ignore?: string[];
  after_n_builds?: number;
  [k: string]: unknown | undefined;
}
export interface ComponentRule {
  statuses?: ManagementStatus[];
  flag_regexes?: string[];
  paths?: string[];
  [k: string]: unknown | undefined;
}
