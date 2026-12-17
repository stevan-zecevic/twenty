import { type CompareFieldKind } from '@/object-record/record-compare/types/CompareFieldKind';
import { buildCompareRows } from '@/object-record/record-compare/utils/buildCompareRows';
import { getCompareRowsWithDifferences } from '@/object-record/record-compare/utils/getCompareRowsWithDifferences';

const FIELDS: { fieldName: string; kind: CompareFieldKind }[] = [
  { fieldName: 'domainName', kind: 'domain' },
  { fieldName: 'employees', kind: 'number' },
  { fieldName: 'annualRecurringRevenue', kind: 'currency' },
  { fieldName: 'address', kind: 'city' },
  { fieldName: 'tagline', kind: 'text' },
];

const getDifferingFieldNames = (records: Record<string, unknown>[]) =>
  getCompareRowsWithDifferences(
    buildCompareRows({ fields: FIELDS, records }),
  ).map((row) => row.field.fieldName);

describe('getCompareRowsWithDifferences', () => {
  it('should return no rows when every value is equal', () => {
    const record = {
      domainName: { primaryLinkUrl: 'https://acme.com' },
      employees: 10,
      annualRecurringRevenue: { amountMicros: 5000000, currencyCode: 'USD' },
      address: { addressCity: 'Paris' },
      tagline: 'Rockets',
    };

    expect(
      getDifferingFieldNames([
        record,
        { ...record, domainName: { primaryLinkUrl: 'acme.com/' } },
        { ...record, address: { addressCity: 'paris' } },
      ]),
    ).toEqual([]);
  });

  it('should hide rows where every value is missing', () => {
    expect(
      getDifferingFieldNames([
        { employees: null, address: { addressCity: '' } },
        { employees: undefined, address: null },
      ]),
    ).toEqual([]);
  });

  it('should treat zero and missing as different', () => {
    expect(
      getDifferingFieldNames([
        {
          employees: 0,
          annualRecurringRevenue: { amountMicros: 0, currencyCode: 'USD' },
        },
        {
          employees: null,
          annualRecurringRevenue: { amountMicros: null, currencyCode: 'USD' },
        },
      ]),
    ).toEqual(['employees', 'annualRecurringRevenue']);
  });

  it('should keep rows mixing missing and present values', () => {
    expect(
      getDifferingFieldNames([
        { domainName: { primaryLinkUrl: 'acme.com' } },
        { domainName: { primaryLinkUrl: 'acme.com' } },
        { domainName: { primaryLinkUrl: '' } },
        { domainName: { primaryLinkUrl: 'acme.com' } },
      ]),
    ).toEqual(['domainName']);
  });

  it('should compare long strings on their full value', () => {
    const longText = 'x'.repeat(1000);

    expect(
      getDifferingFieldNames([
        { tagline: longText },
        { tagline: `${longText}y` },
      ]),
    ).toEqual(['tagline']);
    expect(
      getDifferingFieldNames([{ tagline: longText }, { tagline: longText }]),
    ).toEqual([]);
  });
});
