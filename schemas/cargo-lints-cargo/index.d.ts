/* eslint-disable */

export type Lint = LintLevel | DetailedLint;
/**
 * Specify the lint level for a lint or lint group.
 */
export type LintLevel = 'forbid' | 'deny' | 'warn' | 'allow';

/**
 * Lint settings for Cargo individual lints and lint groups.
 */
export interface CargoLints {
  /**
   * Checks if `hint-mostly-unused` is being applied to all dependencies.
   *
   * @default "warn"
   */
  blanket_hint_mostly_unused?: Lint;
  /**
   * Checks for dependency version requirements that do not explicitly specify a full `major.minor.patch` version requirement.
   *
   * @default "allow"
   */
  implicit_minimum_version_req?: Lint;
  /**
   * Checks for unknown lints in the `[lints.cargo]` table.
   *
   * @default "warn"
   */
  unknown_lints?: Lint;
  /**
   * Code that does something simple but in a complex way.
   *
   * @default "warn"
   */
  complexity?: Lint;
  /**
   * Code that is outright wrong or useless.
   *
   * @default "deny"
   */
  correctness?: Lint;
  /**
   * New lints that are still under development.
   *
   * @default "allow"
   */
  nursery?: Lint;
  /**
   * Lints which are rather strict or have occasional false positives.
   *
   * @default "allow"
   */
  pedantic?: Lint;
  /**
   * Code that can be written to run faster.
   *
   * @default "warn"
   */
  perf?: Lint;
  /**
   * Lints which prevent the use of Cargo features.
   *
   * @default "allow"
   */
  restriction?: Lint;
  /**
   * Code that should be written in a more idiomatic way.
   *
   * @default "warn"
   */
  style?: Lint;
  /**
   * Code that is most likely wrong or useless.
   *
   * @default "warn"
   */
  suspicious?: Lint;
  [k: string]: Lint | undefined;
}
export interface DetailedLint {
  level?: LintLevel;
  /**
   * The priority that controls which lints or lint groups override other lint groups. Lower (particularly negative) numbers have lower priority, being overridden by higher numbers, and show up first on the command-line to tools like rustc.
   */
  priority?: number;
  [k: string]: unknown | undefined;
}
