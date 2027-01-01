import {describe, expect, it} from 'vitest';

import {generateTotp} from '../src/totp.ts';

// RFC 6238 appendix B test secret ("12345678901234567890")
const secret = 'GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ';

describe('generateTotp', () => {
  it.each([
    [59, '287082'],
    [1_111_111_109, '081804'],
    [2_000_000_000, '279037'],
    [20_000_000_000, '353130'],
  ])('matches the RFC 6238 test vector at %i seconds', (seconds, expected) => {
    expect(generateTotp(secret, seconds * 1000)).toBe(expected);
  });

  it('accepts lowercase secrets with spaces', () => {
    expect(generateTotp('gezd gnbv gy3t qojq gezd gnbv gy3t qojq', 59_000)).toBe('287082');
  });

  it('rejects a one-time code entered instead of the secret', () => {
    expect(() => generateTotp('123456')).toThrow('Invalid TOTP secret');
  });
});
