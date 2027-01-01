/* eslint-disable */

export type AssetCategory = 'hero' | 'prop' | 'environment' | 'default';

export interface ProjectConfig {
  /**
   * @default {"default":30000,"environment":50000,"hero":100000,"prop":20000}
   */
  budgets?: Budgets;
  /**
   * @default {"rules":[]}
   */
  filenames?: FilenameClassifier;
  /**
   * @default 1
   */
  format_version?: number;
  /**
   * @default {"sidecar_dir":null}
   */
  review?: ReviewSettings;
  /**
   * @default {"flipped_normal_dot":-0.5,"triangle_budget_tolerance_percent":20}
   */
  thresholds?: ValidationThresholds;
  validation?: ValidationConfig;
}
export interface Budgets {
  /**
   * @default 30000
   */
  default?: number;
  /**
   * @default 50000
   */
  environment?: number;
  /**
   * @default 100000
   */
  hero?: number;
  /**
   * @default 20000
   */
  prop?: number;
}
export interface FilenameClassifier {
  /**
   * @default []
   */
  rules?: ClassifierRule[];
}
export interface ClassifierRule {
  category: AssetCategory;
  pattern: string;
}
/**
 * Project-level review-system settings. User-level prefs (display name for the `author` field, panel open default) live in [`crate::preferences::ReviewPrefs`].
 */
export interface ReviewSettings {
  /**
   * Override location of the `.solarxy-review.json` sidecar. `None` (default) ⇒ sibling to the model file. Relative paths are resolved against the model's parent directory (so `".solarxy"` produces `<model_dir>/.solarxy/<stem>.solarxy-review.json`). Absolute paths are used as-is.
   *
   * @default null
   */
  sidecar_dir?: string | null;
}
export interface ValidationThresholds {
  /**
   * @default -0.5
   */
  flipped_normal_dot?: number;
  /**
   * @default 20
   */
  triangle_budget_tolerance_percent?: number;
}
export interface ValidationConfig {
  /**
   * @default false
   */
  allow_open_mesh?: boolean;
  /**
   * @default true
   */
  degenerate_triangles?: boolean;
  /**
   * @default true
   */
  flipped_normals?: boolean;
  /**
   * @default true
   */
  index_buffer?: boolean;
  /**
   * @default true
   */
  material_refs?: boolean;
  /**
   * @default true
   */
  non_manifold_edges?: boolean;
  /**
   * @default true
   */
  normal_mismatch?: boolean;
  /**
   * @default true
   */
  triangle_budget?: boolean;
  /**
   * @default true
   */
  uv_presence?: boolean;
}
