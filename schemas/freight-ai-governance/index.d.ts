/* eslint-disable */

/**
 * Strong Tower Consulting 12-Factor Freight AI Governance and TMS Data-Readiness Assessment Profile
 * https://strongtoweronline.com/calculators/freight-ai-governance-scorecard
 */
export interface FreightAIGovernanceAssessmentProfile {
  /**
   * Unique slug identifying the fleet assessment profile
   * https://strongtoweronline.com/calculators/freight-ai-governance-scorecard
   */
  profile_id: string;
  /**
   * Motor carrier, freight brokerage, private fleet, 3PL, or benchmark display name
   */
  organization_name: string;
  /**
   * ISO 8601 assessment date (YYYY-MM-DD)
   */
  assessment_date?: string;
  /**
   * Fleet operating scale and TMS technology stack context
   */
  fleet_profile?: {
    /**
     * Operating segment (e.g., Asset Truckload, Hybrid Asset + Brokerage, Regional LTL, Intermodal Drayage, Reefer Cold-Chain, Bulk/Grain)
     */
    segment?: string;
    /**
     * Active tractor and power unit count
     */
    power_units?: number;
    /**
     * Active trailer and chassis count
     */
    trailers?: number;
    /**
     * Annual dispatched or brokered freight load count
     */
    annual_loads?: number;
    /**
     * Primary Transportation Management System platform
     */
    tms_platform?: string;
    /**
     * Underlying relational database engine and isolation setup
     */
    database_engine?: string;
    /**
     * General ledger and freight accounting system
     */
    accounting_system?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * 12 weighted freight AI governance and TMS data-readiness control scores (0 to 10)
   * https://strongtoweronline.com/ai-consulting
   */
  factors: {
    /**
     * Relational TMS Schema & Key Normalization (0-10)
     */
    f01: number;
    /**
     * Read-Replica Isolation & Query Governance (0-10)
     */
    f02: number;
    /**
     * Single-Source Linehaul Tariff & Weekly DOE Fuel Peg Matrix (0-10)
     */
    f03: number;
    /**
     * EDI 204/990/214/210 Exception & 997 Hygiene (0-10)
     */
    f04: number;
    /**
     * BOL/POD Imaging Latency & OCR Verification (0-10)
     */
    f05: number;
    /**
     * ELD GPS/HOS p95 Latency & Yard Geofence Timestamp Completeness (0-10)
     */
    f06: number;
    /**
     * Driver/Shipper PII Masking & Prompt Redaction (0-10)
     */
    f07: number;
    /**
     * Least-Privilege RBAC, MFA & NMFTA Anti-Spoofing Controls (0-10)
     */
    f08: number;
    /**
     * Vendor Zero-Training Terms, Data Ownership & Immutable Audit Logs (0-10)
     */
    f09: number;
    /**
     * TMS-to-GL Invoice & Driver Settlement Reconciliation (0-10)
     */
    f10: number;
    /**
     * Structured Accessorial & Detention/Lumper Audit Trail (0-10)
     */
    f11: number;
    /**
     * Human-in-the-Loop Tier 0-3 Approval Gates & Rollback Controls (0-10)
     */
    f12: number;
    [k: string]: unknown | undefined;
  };
  /**
   * Explicit red-flag overrides that immediately trip critical freight AI blocking gates
   */
  gate_flags?: {
    /**
     * Whether an AI model or agent has direct write access to live production TMS SQL tables
     *
     * @default false
     */
    direct_llm_write_to_live_tms_sql?: boolean;
    /**
     * Whether unmasked driver or shipper PII is sent into external model prompts
     *
     * @default false
     */
    pii_unmasked_in_prompts?: boolean;
    /**
     * Whether the AI vendor contract permits training foundation models on carrier freight data
     *
     * @default false
     */
    vendor_trains_on_carrier_data?: boolean;
    /**
     * Whether TMS billing and settlement subledgers remain unreconciled against the general ledger
     *
     * @default false
     */
    unreconciled_gl_subledger?: boolean;
    /**
     * Whether AI agents execute billing posts or live dispatch commits without human approval gates
     *
     * @default false
     */
    autonomous_billing_or_dispatch_writes?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Free-form governance assessment notes and remediation context
   */
  notes?: string;
  [k: string]: unknown | undefined;
}
