// @vitest-environment node
import { describe, expect, it, vi } from 'vitest';
import { encodeKey, generateKey, sizes } from './secret-key-generator.service';

describe('secret key generator', () => {
  it.each([...sizes])('requests %i bits from Web Crypto', (bits) => {
    const random = vi.spyOn(crypto, 'getRandomValues');
    try {
      const key = generateKey(bits);
      expect(random).toHaveBeenCalledWith(key);
      expect(key).toHaveLength(bits / 8);
    }
    finally {
      random.mockRestore();
    }
  });

  it('preserves leading zeros and uses unpadded URL-safe Base64', () => {
    const bytes = new Uint8Array([0, 15, 191, 255]);
    expect(encodeKey(bytes, 'Hex')).toBe('000fbfff');
    expect(encodeKey(bytes, 'Base64')).toBe('AA+//w==');
    expect(encodeKey(bytes, 'Base64URL')).toBe('AA-__w');
  });

  it('removes one padding character and preserves unpadded Base64URL values', () => {
    expect(encodeKey(new Uint8Array([255, 255]), 'Base64URL')).toBe('__8');
    expect(encodeKey(new Uint8Array([255, 255, 255]), 'Base64URL')).toBe('____');
  });
});
