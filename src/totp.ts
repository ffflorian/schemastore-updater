import {createHmac} from 'node:crypto';

const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

// RFC 6238 with the parameters npm uses: SHA-1, 6 digits, 30 seconds.
export function generateTotp(secret: string, timestamp: number = Date.now()): string {
  const counter = Buffer.alloc(8);
  counter.writeBigUInt64BE(BigInt(Math.floor(timestamp / 30_000)));

  const digest = createHmac('sha1', decodeBase32(secret)).update(counter).digest();
  const offset = digest.readUInt8(digest.length - 1) & 0x0f;
  const code = (digest.readUInt32BE(offset) & 0x7fffffff) % 1_000_000;
  return code.toString().padStart(6, '0');
}

function decodeBase32(value: string): Buffer {
  const normalizedValue = value.replace(/[\s=-]/g, '').toUpperCase();
  if (!/^[A-Z2-7]{16,}$/.test(normalizedValue)) {
    throw new Error('Invalid TOTP secret: expected the base32 setup key, not a 6-digit code');
  }

  const bits = [...normalizedValue]
    .map(character => BASE32_ALPHABET.indexOf(character).toString(2).padStart(5, '0'))
    .join('');
  return Buffer.from((bits.match(/.{8}/g) ?? []).map(byte => Number.parseInt(byte, 2)));
}
