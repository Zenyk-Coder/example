import { jest } from '@jest/globals';

// ---- Mocks for cache and db -------------------------------------------------
jest.unstable_mockModule('../src/shared/cache', () => {
  class FakeMemcache {
    store = new Map<string, any>();
    async get(key: string) {
      return this.store.get(key);
    }
    async set(key: string, val: any) {
      this.store.set(key, val);
    }
  }
  return { ClientMemcache: FakeMemcache };
});

jest.unstable_mockModule('../src/shared/db-utils', () => {
  return {
    createDbConnection: () => ({
      destroy: async () => Promise.resolve(),
      // add anything else if strategies unexpectedly use it
    }),
    calculatePeriodFilter: () => 'WHERE 1=1', // not used here, but harmless
  };
});

// ---- Import after mocks -----------------------------------------------------
import { convertBooleanStringtoBoolean } from '../src/shared/utils';

// ---- Fake Strategy ----------------------------------------------------------

describe('convertBooleanStringtoBoolean', () => {
  it('parses string booleans safely', () => {
    expect(convertBooleanStringtoBoolean('true')).toBe(true);
    expect(convertBooleanStringtoBoolean('TRUE')).toBe(true);
    expect(convertBooleanStringtoBoolean('false')).toBe(false);
    expect(convertBooleanStringtoBoolean(undefined as any)).toBe(false);
    expect(convertBooleanStringtoBoolean(null as any)).toBe(false);
    expect(convertBooleanStringtoBoolean(123 as any)).toBe(false);
  });
});
