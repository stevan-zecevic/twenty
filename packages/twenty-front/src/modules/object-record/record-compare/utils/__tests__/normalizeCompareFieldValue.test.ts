import { normalizeCompareFieldValue } from '@/object-record/record-compare/utils/normalizeCompareFieldValue';

describe('normalizeCompareFieldValue', () => {
  describe('number', () => {
    it('should keep zero as a value', () => {
      expect(normalizeCompareFieldValue({ kind: 'number', value: 0 })).toBe(
        '0',
      );
    });

    it('should treat null and undefined as missing', () => {
      expect(
        normalizeCompareFieldValue({ kind: 'number', value: null }),
      ).toBeNull();
      expect(
        normalizeCompareFieldValue({ kind: 'number', value: undefined }),
      ).toBeNull();
    });

    it('should parse numeric strings', () => {
      expect(
        normalizeCompareFieldValue({ kind: 'number', value: ' 120 ' }),
      ).toBe('120');
      expect(
        normalizeCompareFieldValue({ kind: 'number', value: 'abc' }),
      ).toBeNull();
    });
  });

  describe('currency', () => {
    it('should keep a zero amount as a value', () => {
      expect(
        normalizeCompareFieldValue({
          kind: 'currency',
          value: { amountMicros: 0, currencyCode: 'USD' },
        }),
      ).toBe('USD 0');
    });

    it('should treat a null amount as missing', () => {
      expect(
        normalizeCompareFieldValue({
          kind: 'currency',
          value: { amountMicros: null, currencyCode: 'USD' },
        }),
      ).toBeNull();
      expect(
        normalizeCompareFieldValue({ kind: 'currency', value: null }),
      ).toBeNull();
    });

    it('should tell currencies apart', () => {
      expect(
        normalizeCompareFieldValue({
          kind: 'currency',
          value: { amountMicros: 1000000, currencyCode: 'EUR' },
        }),
      ).not.toBe(
        normalizeCompareFieldValue({
          kind: 'currency',
          value: { amountMicros: 1000000, currencyCode: 'USD' },
        }),
      );
    });
  });

  describe('domain', () => {
    it('should compare on the primary link url, ignoring protocol and www', () => {
      expect(
        normalizeCompareFieldValue({
          kind: 'domain',
          value: { primaryLinkUrl: 'https://www.Acme.com/' },
        }),
      ).toBe('acme.com');
      expect(
        normalizeCompareFieldValue({
          kind: 'domain',
          value: { primaryLinkUrl: 'acme.com' },
        }),
      ).toBe('acme.com');
    });

    it('should treat an empty url as missing', () => {
      expect(
        normalizeCompareFieldValue({
          kind: 'domain',
          value: { primaryLinkUrl: '', primaryLinkLabel: '' },
        }),
      ).toBeNull();
      expect(
        normalizeCompareFieldValue({ kind: 'domain', value: undefined }),
      ).toBeNull();
    });
  });

  describe('city', () => {
    it('should compare on the address city, ignoring case and spaces', () => {
      expect(
        normalizeCompareFieldValue({
          kind: 'city',
          value: { addressCity: ' Paris ', addressStreet1: '1 rue' },
        }),
      ).toBe('paris');
    });

    it('should treat a blank city as missing', () => {
      expect(
        normalizeCompareFieldValue({
          kind: 'city',
          value: { addressCity: '   ', addressCountry: 'France' },
        }),
      ).toBeNull();
    });
  });

  describe('text', () => {
    it('should keep long strings whole', () => {
      const longText = 'a'.repeat(500);

      expect(
        normalizeCompareFieldValue({ kind: 'text', value: longText }),
      ).toBe(longText);
      expect(
        normalizeCompareFieldValue({ kind: 'text', value: `${longText}b` }),
      ).not.toBe(longText);
    });

    it('should treat empty strings as missing', () => {
      expect(
        normalizeCompareFieldValue({ kind: 'text', value: '' }),
      ).toBeNull();
    });
  });
});
