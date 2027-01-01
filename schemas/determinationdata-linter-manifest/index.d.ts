/* eslint-disable */

/**
 * Manifest files published with the Determination Data statutory linter pack: linter_public_manifest.json (distribution descriptor) and index_manifest.json (M2_HKDF_ENCRYPTED_SHARD_MANIFEST_V3 shard index).
 */
export type DeterminationDataStatutoryLinterManifest = PublicManifest | IndexManifest;

/**
 * Distribution descriptor for the public linter pack (linter_public_manifest.json).
 */
export interface PublicManifest {
  base_pages: string;
  base_raw: string;
  api: string;
  /**
   * Commercial SKU of the linter pack, e.g. DD-LINTER-149.
   */
  sku: string;
  sharded_keys: number;
  crypto?: string;
  files: string[];
  [k: string]: unknown | undefined;
}
/**
 * Encrypted shard index manifest (index_manifest.json), schema M2_HKDF_ENCRYPTED_SHARD_MANIFEST_V3.
 */
export interface IndexManifest {
  schema: 'M2_HKDF_ENCRYPTED_SHARD_MANIFEST_V3';
  built_at: string;
  hash_policy: string;
  crypto_policy: {
    kdf: string;
    hkdf_salt: string;
    info: string;
    cipher: string;
    key_bits: 128 | 256;
    nonce?: string;
    aad: string;
    master_secret_location?: string;
    [k: string]: unknown | undefined;
  };
  public_fields: [string, ...string[]];
  shard_count: number;
  hashed_alias_keys?: number;
  unique_records?: number;
  verification?: {
    decrypt_roundtrip_ok?: boolean;
    plaintext_leak_hits?: number;
    [k: string]: unknown | undefined;
  };
  files: [string, ...string[]];
  api_base?: string;
  endpoints: {
    [k: string]: string | undefined;
  };
  [k: string]: unknown | undefined;
}
