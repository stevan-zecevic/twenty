import { contextStoreCurrentObjectMetadataItemIdComponentState } from '@/context-store/states/contextStoreCurrentObjectMetadataItemIdComponentState';
import { contextStoreNumberOfSelectedRecordsComponentState } from '@/context-store/states/contextStoreNumberOfSelectedRecordsComponentState';
import { contextStoreTargetedRecordsRuleComponentState } from '@/context-store/states/contextStoreTargetedRecordsRuleComponentState';
import { objectMetadataItemsSelector } from '@/object-metadata/states/objectMetadataItemsSelector';
import { getCompareEligibility } from '@/object-record/record-compare/utils/getCompareEligibility';
import { useAtomComponentStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomComponentStateValue';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';
import { useLingui } from '@lingui/react/macro';
import { StandardObjectNameSingular } from 'twenty-shared/types';

export const useCompareCompaniesSelection = () => {
  const { t } = useLingui();

  const contextStoreCurrentObjectMetadataItemId = useAtomComponentStateValue(
    contextStoreCurrentObjectMetadataItemIdComponentState,
  );
  const contextStoreNumberOfSelectedRecords = useAtomComponentStateValue(
    contextStoreNumberOfSelectedRecordsComponentState,
  );
  const contextStoreTargetedRecordsRule = useAtomComponentStateValue(
    contextStoreTargetedRecordsRuleComponentState,
  );
  const objectMetadataItems = useAtomStateValue(objectMetadataItemsSelector);

  const objectMetadataItem = objectMetadataItems.find(
    (item) => item.id === contextStoreCurrentObjectMetadataItemId,
  );

  const isCompanyIndex =
    objectMetadataItem?.nameSingular === StandardObjectNameSingular.Company;

  const isSelectAll = contextStoreTargetedRecordsRule.mode === 'exclusion';

  const selectedRecordIds =
    contextStoreTargetedRecordsRule.mode === 'selection'
      ? contextStoreTargetedRecordsRule.selectedRecordIds
      : [];

  const numberOfSelectedRecords = isSelectAll
    ? contextStoreNumberOfSelectedRecords
    : selectedRecordIds.length;

  const hasSelection = isSelectAll || selectedRecordIds.length > 0;

  const eligibility = getCompareEligibility({
    numberOfSelectedRecords,
    isSelectAll,
  });

  const disabledReason =
    eligibility.reason === 'too-many'
      ? t`You can compare up to 4 companies`
      : eligibility.reason === 'too-few'
        ? t`Select 2–4 companies to compare`
        : undefined;

  return {
    isVisible: isCompanyIndex && hasSelection,
    isEnabled: eligibility.isEligible,
    disabledReason,
    selectedRecordIds,
    objectMetadataItem,
  };
};
