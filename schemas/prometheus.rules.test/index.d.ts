/* eslint-disable */

export type Duration =
  | (string & {})
  /**
   * Zero needs no unit
   */
  | (0 | '0')
  | null;
export type Labels = {
  [k: string]: LabelValue | undefined;
} | null;
/**
 * This interface was referenced by `Labels`'s JSON-Schema definition
 * via the `patternProperty` "^[a-zA-Z_][a-zA-Z0-9_]*$".
 */
export type LabelValue = string;
export type Sample = (
  | {
      value: unknown;
      [k: string]: unknown | undefined;
    }
  | {
      histogram: unknown;
      [k: string]: unknown | undefined;
    }
) & {
  /**
   * Expected native histogram of the PromQL expression, in the notation of the input series. `value` is ignored then.
   */
  histogram?: string;
  /**
   * Labels of the sample in the usual series notation '<metric name>{<label name>=<label value>, ...}'. Left out, the sample has no labels
   */
  labels?: string;
  /**
   * Expected value of the PromQL expression.
   */
  value?: number;
  [k: string]: unknown | undefined;
};

/**
 * Prometheus rules test file. See https://prometheus.io/docs/prometheus/latest/configuration/unit_testing_rules/ for details.
 */
export interface PrometheusRulesTestFile {
  /**
   * The evaluation interval for the tests. [duration] format.
   *
   * @default "1m"
   */
  evaluation_interval?: string | null;
  /**
   * Ignore differences in the last bit of the mantissa when comparing values
   *
   * @default false
   */
  fuzzy_compare?: boolean;
  /**
   * The order in which group names are listed below will be the order of evaluation of rule groups (at a given evaluation time).
   */
  group_eval_order?: string[] | null;
  /**
   * List of rule files to consider for testing. Globs are supported.
   */
  rule_files?: string[];
  /**
   * Items: All the tests are listed here.
   */
  tests?: TestGroup[];
}
export interface TestGroup {
  /**
   * Unit tests for alerting rules. We only consider the alerting rules from the input files.
   */
  alert_rule_test?: AlertTestCase[];
  /**
   * External labels accessible to the alert template.
   */
  external_labels?: Labels;
  /**
   * External URL accessible to the alert template. Usually set using --web.external-url.
   */
  external_url?: string;
  /**
   * A list of time series
   */
  input_series?: Series[];
  /**
   * The time between two samples of the input series. Defaults to `evaluation_interval`.
   */
  interval?: Duration;
  /**
   * Name of the test group
   */
  name?: string;
  /**
   * Unit tests for PromQL expressions
   */
  promql_expr_test?: PromqlTestCase[];
  /**
   * Time of the first sample, as a Unix timestamp or in RFC 3339 format. `eval_time` is relative to it.
   *
   * @default 0
   */
  start_timestamp?: string | number;
}
export interface AlertTestCase {
  /**
   * Name of the alert to be tested.
   */
  alertname: string;
  /**
   * The time elapsed from time=0s when the alerts have to be checked.
   */
  eval_time: Duration;
  /**
   * List of expected alerts firing under the given alertname at the given evaluation time
   */
  exp_alerts?: Alert[];
}
export interface Alert {
  /**
   * Expanded annotations of the expected alert
   */
  exp_annotations?: Labels;
  /**
   * Expanded labels and annotations of the expected alert. This also include the labels of the sample associated with the alert (same as what you see in `/alerts`, without series `__name__` and `alertname`).
   */
  exp_labels?: Labels;
  [k: string]: unknown | undefined;
}
export interface Series {
  /**
   * This follows the usual series notation '<metric name>{<label name>=<label value>, ...}'.
   */
  series: string;
  /**
   * This uses expanded notation to project time series. There are also the special `_` and `stale` values to indicate missing or stale samples
   */
  values: string | number;
}
export interface PromqlTestCase {
  /**
   * The time elapsed from time=0s when the expression has to be evaluated.
   */
  eval_time: Duration;
  /**
   * Expected samples at the given evaluation time.
   */
  exp_samples?: Sample[];
  /**
   * PromQL expression to evaluate
   */
  expr: string | number;
}
