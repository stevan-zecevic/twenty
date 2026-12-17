import { getCompareEligibility } from '@/object-record/record-compare/utils/getCompareEligibility';

describe('getCompareEligibility', () => {
  it('should be ineligible with nothing selected', () => {
    expect(getCompareEligibility({ numberOfSelectedRecords: 0 })).toEqual({
      isEligible: false,
      reason: 'too-few',
    });
    expect(
      getCompareEligibility({ numberOfSelectedRecords: undefined }),
    ).toEqual({ isEligible: false, reason: 'too-few' });
  });

  it('should be ineligible with 1 selected', () => {
    expect(getCompareEligibility({ numberOfSelectedRecords: 1 })).toEqual({
      isEligible: false,
      reason: 'too-few',
    });
  });

  it.each([2, 3, 4])('should be eligible with %i selected', (count) => {
    expect(getCompareEligibility({ numberOfSelectedRecords: count })).toEqual({
      isEligible: true,
      reason: null,
    });
  });

  it('should be ineligible with 5 or more selected', () => {
    expect(getCompareEligibility({ numberOfSelectedRecords: 5 })).toEqual({
      isEligible: false,
      reason: 'too-many',
    });
    expect(getCompareEligibility({ numberOfSelectedRecords: 120 })).toEqual({
      isEligible: false,
      reason: 'too-many',
    });
  });

  it('should be ineligible on select all, even with a small count', () => {
    expect(
      getCompareEligibility({ numberOfSelectedRecords: 3, isSelectAll: true }),
    ).toEqual({ isEligible: false, reason: 'too-many' });
  });
});
