import { contextStoreCurrentObjectMetadataItemIdComponentState } from '@/context-store/states/contextStoreCurrentObjectMetadataItemIdComponentState';
import { objectMetadataItemsSelector } from '@/object-metadata/states/objectMetadataItemsSelector';
import { useCompareCompaniesDialog } from '@/object-record/record-compare/hooks/useCompareCompaniesDialog';
import { recordIndexDisplayedRecordIdsComponentSelector } from '@/object-record/record-index/states/selectors/recordIndexDisplayedRecordIdsComponentSelector';
import { recordIndexIdFromContextStoreComponentSelector } from '@/object-record/record-index/states/selectors/recordIndexIdFromContextStoreComponentSelector';
import { isRecordSelectedComponentFamilyState } from '@/object-record/record-selection/states/isRecordSelectedComponentFamilyState';
import { useAtomComponentFamilyStateCallbackState } from '@/ui/utilities/state/jotai/hooks/useAtomComponentFamilyStateCallbackState';
import { useAtomComponentSelectorValue } from '@/ui/utilities/state/jotai/hooks/useAtomComponentSelectorValue';
import { useAtomComponentStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomComponentStateValue';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';
import { useStore } from 'jotai';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { StandardObjectNameSingular } from 'twenty-shared/types';
import { isDefined } from 'twenty-shared/utils';

const COMPARE_PREVIEW_SELECTION_COUNT: Record<string, number> = {
  selected: 3,
  open: 3,
  limit: 5,
};

// Lets a link open the Companies table in a given compare state, for previews:
// ?comparePreview=selected | open | limit selects the first rows of the table
// (and opens the dialog for "open"). Selection is local UI state, nothing is written.
export const CompareCompaniesPreviewEffect = () => {
  const [searchParams] = useSearchParams();
  const comparePreview = searchParams.get('comparePreview');
  const selectionCount = isDefined(comparePreview)
    ? COMPARE_PREVIEW_SELECTION_COUNT[comparePreview]
    : undefined;

  const store = useStore();
  const [hasAppliedPreview, setHasAppliedPreview] = useState(false);

  const contextStoreCurrentObjectMetadataItemId = useAtomComponentStateValue(
    contextStoreCurrentObjectMetadataItemIdComponentState,
  );
  const objectMetadataItems = useAtomStateValue(objectMetadataItemsSelector);
  const isCompanyIndex =
    objectMetadataItems.find(
      (item) => item.id === contextStoreCurrentObjectMetadataItemId,
    )?.nameSingular === StandardObjectNameSingular.Company;

  const recordIndexId = useAtomComponentSelectorValue(
    recordIndexIdFromContextStoreComponentSelector,
  );
  const displayedRecordIds = useAtomComponentSelectorValue(
    recordIndexDisplayedRecordIdsComponentSelector,
    recordIndexId,
  );
  const isRecordSelectedFamilyState = useAtomComponentFamilyStateCallbackState(
    isRecordSelectedComponentFamilyState,
    recordIndexId,
  );

  const { openCompareCompaniesDialog } = useCompareCompaniesDialog();

  useEffect(() => {
    if (
      hasAppliedPreview ||
      !isCompanyIndex ||
      !isDefined(selectionCount) ||
      displayedRecordIds.length < selectionCount
    ) {
      return;
    }

    setHasAppliedPreview(true);

    for (const recordId of displayedRecordIds.slice(0, selectionCount)) {
      store.set(isRecordSelectedFamilyState(recordId), true);
    }

    if (comparePreview === 'open') {
      openCompareCompaniesDialog();
    }
  }, [
    comparePreview,
    displayedRecordIds,
    hasAppliedPreview,
    isCompanyIndex,
    isRecordSelectedFamilyState,
    openCompareCompaniesDialog,
    selectionCount,
    store,
  ]);

  return null;
};
