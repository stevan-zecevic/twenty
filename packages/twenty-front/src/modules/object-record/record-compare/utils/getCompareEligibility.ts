import { COMPARE_RECORDS_MAX_COUNT } from '@/object-record/record-compare/constants/CompareRecordsMaxCount';
import { COMPARE_RECORDS_MIN_COUNT } from '@/object-record/record-compare/constants/CompareRecordsMinCount';
import { type CompareEligibility } from '@/object-record/record-compare/types/CompareEligibility';
import { isDefined } from 'twenty-shared/utils';

// "Select all" targets records by exclusion, so their ids are not known up front:
// treat it as too many, whatever the count.
export const getCompareEligibility = ({
  numberOfSelectedRecords,
  isSelectAll = false,
}: {
  numberOfSelectedRecords: number | null | undefined;
  isSelectAll?: boolean;
}): CompareEligibility => {
  if (isSelectAll) {
    return { isEligible: false, reason: 'too-many' };
  }

  if (
    !isDefined(numberOfSelectedRecords) ||
    numberOfSelectedRecords < COMPARE_RECORDS_MIN_COUNT
  ) {
    return { isEligible: false, reason: 'too-few' };
  }

  if (numberOfSelectedRecords > COMPARE_RECORDS_MAX_COUNT) {
    return { isEligible: false, reason: 'too-many' };
  }

  return { isEligible: true, reason: null };
};
