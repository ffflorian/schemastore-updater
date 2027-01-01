/* eslint-disable */

/**
 * Confidence of an evidence or an evaluation.
 *
 * Manual attestations default to `medium` at best; automated signals from
 * trusted sources can reach `high`. `low` signals data that is inconsistent
 * or derived from weakly authenticated sources.
 */
export type ConfidenceLevel = 'high' | 'medium' | 'low';
/**
 * Criticality of a control, driving release gate impact.
 *
 * - `critical`: missing evidence forces `release_status = not_ready`.
 * - `high`: missing evidence forces `release_status = conditional` (at best).
 * - `medium`: missing evidence downgrades to `conditional` when paired with
 *   any other gap; otherwise tolerated.
 * - `low`: advisory; never blocks the release by itself.
 */
export type ControlCriticality = 'critical' | 'high' | 'medium' | 'low';
/**
 * Outcome of evaluating a control against collected evidence.
 */
export type ControlEvaluationStatus = 'met' | 'partial' | 'missing' | 'waived' | 'not_applicable';
/**
 * Compliance / governance frameworks referenced by controls.
 */
export type ControlFramework = 'NIST_SSDF' | 'OWASP_SAMM' | 'ORG_INTERNAL';
/**
 * Canonical evidence types supported by the MVP.
 *
 * Extending this enum requires updating control definitions that reference
 * the new type. Unknown evidence should be rejected at the parser boundary.
 */
export type EvidenceType =
  | 'sast_scan'
  | 'sca_scan'
  | 'secrets_scan'
  | 'dast_scan'
  | 'sbom'
  | 'test_result'
  | 'code_review'
  | 'pr_metadata'
  | 'workflow_run'
  | 'threat_model'
  | 'release_approval'
  | 'rollback_plan'
  | 'artifact_signature'
  | 'artifact_attestation'
  | 'generic_attestation'
  | 'model_card'
  | 'prompt_injection_test_result'
  | 'ai_safety_eval'
  | 'mcp_tool_inventory'
  | 'ai_training_data_lineage';
export type MissingRecommendedEvidenceTypes = EvidenceType[];
export type MissingRequiredEvidenceTypes = EvidenceType[];
export type ControlEvaluations = ControlEvaluation[];
/**
 * Operational status of an evidence artifact.
 *
 * `passed`/`failed` apply to evaluative evidence (scans, tests). `generated`
 * applies to artifacts that exist without a pass/fail verdict (SBOM). `missing`
 * is used by the evaluation engine when an expected evidence is not found.
 * `invalid` marks artifacts that were present but failed parsing/validation.
 */
export type EvidenceStatus = 'passed' | 'failed' | 'completed' | 'generated' | 'missing' | 'invalid' | 'unknown';
/**
 * Subject an evidence is attached to.
 */
export type SubjectType =
  | 'repository'
  | 'commit'
  | 'pull_request'
  | 'workflow_run'
  | 'build'
  | 'artifact'
  | 'release'
  | 'application'
  | 'ai_model'
  | 'ai_agent'
  | 'ai_dataset';
/**
 * Up to N CVEs sorted by EPSS percentile (highest first).
 */
export type TopRiskCves = TopRiskCve[];
export type Evidence = NormalizedEvidence[];
export type Exceptions = EvidenceException[];
export type Gaps = Gap[];
/**
 * Overall release readiness verdict computed from control evaluations.
 */
export type ReleaseStatus = 'ready' | 'conditional' | 'not_ready';

/**
 * Top-level, serializable container produced by the collector.
 */
export interface EvidenceBundle {
  application: Application;
  bundle_id: string;
  /**
   * @default "1.0.0"
   */
  bundle_version?: string;
  control_evaluations?: ControlEvaluations;
  evidence?: Evidence;
  exceptions?: Exceptions;
  gaps?: Gaps;
  generated_at?: string;
  release: ReleaseContext;
  summary: Summary;
}
/**
 * Product or service under evaluation.
 */
export interface Application {
  /**
   * @default "production"
   */
  environment?: string;
  name: string;
  /**
   * @default null
   */
  owner_team?: string | null;
  repository: string;
}
/**
 * Outcome of evaluating a control against the collected evidence set.
 */
export interface ControlEvaluation {
  /**
   * @default "medium"
   */
  confidence?: ConfidenceLevel;
  control_id: string;
  control_name: string;
  criticality: ControlCriticality;
  evaluated_at?: string;
  evaluation_status: ControlEvaluationStatus;
  evidence_refs?: string[];
  exception_refs?: string[];
  framework: ControlFramework;
  missing_recommended_evidence_types?: MissingRecommendedEvidenceTypes;
  missing_required_evidence_types?: MissingRequiredEvidenceTypes;
  rationale: string;
}
/**
 * Canonical evidence record after normalization.
 *
 * Every evaluation must reference normalized evidence via `evidence_id`.
 */
export interface NormalizedEvidence {
  /**
   * Optional classification provenance for the evidence_type. Populated by parsers that apply a heuristic (currently the SARIF normalizer); absent when the evidence type is self-evident from the format (SBOM, JUnit, ZAP).
   *
   * @default null
   */
  classification?: EvidenceClassification | null;
  collected_at?: string;
  commit_sha: string;
  /**
   * @default "medium"
   */
  confidence?: ConfidenceLevel;
  /**
   * Distinct CVE identifiers extracted from the underlying scanner output. Populated by parsers that can correlate findings to CVEs (SARIF results with security/cve tags, CycloneDX vulnerabilities block). Used by the optional EPSS/KEV enrichment step. Empty when the parser cannot derive CVEs or when the evidence type does not correspond to vulnerability data (test_result, code_review, etc).
   */
  cve_ids?: string[];
  evidence_id: string;
  evidence_type: EvidenceType;
  findings_count?: FindingsCount;
  /**
   * @default null
   */
  generated_at?: string | null;
  /**
   * True when the evidence was provided via manual attestation.
   *
   * @default false
   */
  manual?: boolean;
  metadata?: Metadata;
  producer: string;
  /**
   * @default null
   */
  raw?: RawEvidenceRef | null;
  /**
   * Optional reachability annotation (§3.2). Populated externally (CodeQL reachability, Endor Labs, Semgrep Pro, manual review). The collector preserves the upstream verdict; it does not compute reachability itself.
   *
   * @default null
   */
  reachability?: Reachability | null;
  release_id: string;
  source: EvidenceSource;
  status: EvidenceStatus;
  subject_ref: string;
  subject_type: SubjectType;
  /**
   * @default null
   */
  summary?: string | null;
  /**
   * Optional EPSS/KEV enrichment summary for the CVEs in ``cve_ids``. Stays ``None`` unless the user opted into enrichment via the ``run --enrich`` flag or the standalone ``sdlc-evidence enrich`` command. The bundle remains schema-compatible with pre-enrichment consumers when this field is absent.
   *
   * @default null
   */
  vulnerability_intelligence?: VulnerabilityIntelligence | null;
}
/**
 * How the ``evidence_type`` of a record was decided.
 *
 * Promotes the implicit confidence signal previously visible only in
 * ``evaluation.rationale`` text to a first-class bundle field so
 * downstream consumers can weight or filter evidence by classification
 * confidence without parsing free-form prose. The taxonomy is small on
 * purpose: any new ``reason`` value MUST be documented in
 * ``docs/limitations.md`` so reviewers know what to expect.
 */
export interface EvidenceClassification {
  confidence: ConfidenceLevel;
  /**
   * @default null
   */
  driver_name?: string | null;
  reason: string;
}
/**
 * Aggregated findings counters keyed by severity, e.g. {high: 0}.
 */
export interface FindingsCount {
  [k: string]: number | undefined;
}
export interface Metadata {
  [k: string]: unknown | undefined;
}
/**
 * Reference to a raw (non-normalized) artifact stored alongside the bundle.
 */
export interface RawEvidenceRef {
  /**
   * @default null
   */
  artifact_path?: string | null;
  /**
   * @default null
   */
  artifact_uri?: string | null;
  /**
   * @default null
   */
  content_type?: string | null;
  /**
   * Hex digest with algorithm prefix, e.g. sha256:abcd...
   *
   * @default null
   */
  integrity_hash?: string | null;
  /**
   * @default null
   */
  size_bytes?: number | null;
}
/**
 * Optional reachability annotation for an SCA / dependency finding (§3.2).
 *
 * Records whether the vulnerable code path is reachable from the
 * application entry points. Source = whichever tool produced the
 * signal (CodeQL reachability, Endor Labs, Semgrep Pro, or a manual
 * review). The collector **does not** re-derive reachability; it
 * only stores the upstream verdict so consumers can filter findings
 * by reachable / not_reachable / unknown.
 */
export interface Reachability {
  /**
   * @default null
   */
  evidence_ref?: string | null;
  /**
   * @default "manual_review"
   */
  method?: string;
  source: string;
  status: string;
}
/**
 * Origin system that produced an evidence artifact.
 */
export interface EvidenceSource {
  kind: string;
  name: string;
  /**
   * @default null
   */
  uri?: string | null;
  /**
   * @default null
   */
  version?: string | null;
}
/**
 * EPSS + CISA KEV enrichment aggregated for a single evidence record.
 *
 * Computed by the optional ``enrich`` step (CLI flag ``--enrich`` on
 * ``run``, or the standalone ``sdlc-evidence enrich`` command). When the
 * enrichment step is skipped the field stays ``None`` and the bundle
 * behaves exactly like it did pre-enrichment, so consumers that never
 * opt in are unaffected.
 *
 * Source feeds:
 *
 * * EPSS — https://epss.cyentia.com/ (FIRST.org, public CSV, refreshed
 *   daily). ``epss_score`` is the probability of exploitation in the
 *   next 30 days; ``epss_percentile`` is the position within the day's
 *   distribution.
 * * CISA KEV — https://www.cisa.gov/known-exploited-vulnerabilities-catalog
 *   (JSON catalog of vulnerabilities confirmed exploited in the wild).
 */
export interface VulnerabilityIntelligence {
  /**
   * @default 0
   */
  cve_count?: number;
  /**
   * @default 0
   */
  cves_in_kev_count?: number;
  /**
   * @default 0
   */
  cves_known_ransomware_count?: number;
  /**
   * Timestamp at which enrichment ran; volatile, stripped before structural hash.
   *
   * @default null
   */
  enriched_at?: string | null;
  /**
   * YYYY-MM-DD date stamped on the EPSS feed used for enrichment.
   *
   * @default null
   */
  epss_feed_date?: string | null;
  /**
   * EPSS model version stamped on the feed header (e.g. 'v2026.01.04'). EPSS scores are not comparable across model versions, so recording it keeps day-to-day score deltas honest. None when enrichment is skipped or the feed header omits it.
   *
   * @default null
   */
  epss_model_version?: string | null;
  /**
   * YYYY-MM-DD date stamped on the CISA KEV catalog used for enrichment.
   *
   * @default null
   */
  kev_feed_date?: string | null;
  /**
   * @default null
   */
  max_epss_percentile?: number | null;
  /**
   * @default null
   */
  max_epss_score?: number | null;
  top_risk_cves?: TopRiskCves;
}
/**
 * A single CVE selected for top-risk listing in vulnerability intelligence.
 *
 * Kept small on purpose: only the fields a maintainer needs to decide
 * whether to patch *this week* vs *batch later*. Full CVE detail lives
 * in the raw scanner artefacts referenced by ``raw.artifact_path``.
 */
export interface TopRiskCve {
  cve_id: string;
  epss_percentile: number;
  epss_score: number;
  /**
   * @default false
   */
  in_kev?: boolean;
  /**
   * @default false
   */
  known_ransomware?: boolean;
}
/**
 * Formal, time-bound waiver that allows a control to pass without
 * its required evidence being present.
 *
 * Exceptions must have an approver, a written justification, and an
 * expiration date. The engine refuses expired or unscoped exceptions.
 */
export interface EvidenceException {
  approved_at: string;
  approver: string;
  control_id: string;
  exception_id: string;
  expires_at: string;
  justification: string;
  /**
   * Ticket or document where the waiver was recorded.
   *
   * @default null
   */
  reference?: string | null;
  scope?: ExceptionScope;
}
/**
 * Scope to which an exception applies.
 */
export interface ExceptionScope {
  /**
   * @default null
   */
  application?: string | null;
  /**
   * @default null
   */
  release_id?: string | null;
}
/**
 * A concrete missing or weak evidence that impacts release readiness.
 */
export interface Gap {
  control_id: string;
  criticality: ControlCriticality;
  description: string;
  /**
   * @default null
   */
  evidence_type?: EvidenceType | null;
  /**
   * @default null
   */
  remediation?: string | null;
}
/**
 * Release candidate context that anchors every evidence collected.
 */
export interface ReleaseContext {
  /**
   * Content digest of the published artifact, e.g. sha256:...
   *
   * @default null
   */
  artifact_digest?: string | null;
  /**
   * @default "main"
   */
  branch?: string;
  /**
   * @default null
   */
  build_id?: string | null;
  commit_sha: string;
  /**
   * @default null
   */
  pipeline_run_id?: string | null;
  release_id: string;
  /**
   * @default null
   */
  tag?: string | null;
}
/**
 * Aggregated verdict and scores for the bundle.
 */
export interface Summary {
  confidence_score: number;
  controls_met: number;
  controls_missing: number;
  controls_not_applicable: number;
  controls_partial: number;
  controls_waived: number;
  evidence_coverage_score: number;
  missing_critical_evidence?: string[];
  release_status: ReleaseStatus;
  /**
   * @default null
   */
  risk_assessment?: RiskAssessment | null;
  total_controls: number;
}
/**
 * Risk-weighted verdict rationale (T6.6, opt-in).
 *
 * Populated when the run was invoked with ``--risk-mode epss-weighted``.
 * ``None`` when the default presence-based verdict is in effect, which
 * preserves byte-stability for pre-T6.6 bundles.
 */
export interface RiskAssessment {
  base_release_status: ReleaseStatus;
  epss_percentile_threshold: number;
  exploitable_cve_count: number;
  high_epss_cve_count: number;
  /**
   * @default true
   */
  kev_blocks?: boolean;
  kev_cve_count: number;
  kev_ransomware_cve_count: number;
  mode: string;
  /**
   * @default ""
   */
  rationale?: string;
}
