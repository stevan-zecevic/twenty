import { COMPARE_COMPANIES_FIELDS } from '@/object-record/record-compare/constants/CompareCompaniesFields';
import { useFindManyRecords } from '@/object-record/hooks/useFindManyRecords';
import { recordStoreRecordsSelector } from '@/object-record/record-store/states/selectors/recordStoreRecordsSelector';
import { type ObjectRecord } from '@/object-record/types/ObjectRecord';
import { useAtomFamilySelectorValue } from '@/ui/utilities/state/jotai/hooks/useAtomFamilySelectorValue';
import {
  type RecordGqlFields,
  StandardObjectNameSingular,
} from 'twenty-shared/types';
import { isDefined } from 'twenty-shared/utils';

const COMPARE_COMPANIES_RECORD_GQL_FIELDS: RecordGqlFields = {
  id: true,
  name: true,
  ...Object.fromEntries(
    COMPARE_COMPANIES_FIELDS.map(({ fieldName }) => [fieldName, true as const]),
  ),
};

// Selected records come from the record store, in selection order. The table
// only loads its visible columns, so the compare fields are read once more
// (read-only) and merged over the stored records.
export const useCompareCompaniesRecords = ({
  selectedRecordIds,
  skip,
}: {
  selectedRecordIds: string[];
  skip: boolean;
}) => {
  const storedRecords = useAtomFamilySelectorValue(recordStoreRecordsSelector, {
    recordIds: selectedRecordIds,
  });

  const { records: fetchedRecords, loading } = useFindManyRecords({
    objectNameSingular: StandardObjectNameSingular.Company,
    filter: { id: { in: selectedRecordIds } },
    recordGqlFields: COMPARE_COMPANIES_RECORD_GQL_FIELDS,
    skip: skip || selectedRecordIds.length === 0,
  });

  const records = selectedRecordIds
    .map((recordId): ObjectRecord | undefined => {
      const storedRecord = storedRecords.find(
        (record) => record.id === recordId,
      );
      const fetchedRecord = fetchedRecords.find(
        (record) => record.id === recordId,
      );

      if (!isDefined(storedRecord) && !isDefined(fetchedRecord)) {
        return undefined;
      }

      return { ...storedRecord, ...fetchedRecord } as ObjectRecord;
    })
    .filter(isDefined);

  return {
    records,
    loading: loading && fetchedRecords.length === 0,
  };
};
