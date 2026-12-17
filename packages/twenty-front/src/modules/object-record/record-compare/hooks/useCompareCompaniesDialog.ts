import { COMPARE_COMPANIES_DIALOG_FOCUS_ID } from '@/object-record/record-compare/constants/CompareCompaniesDialogFocusId';
import { isCompareCompaniesDialogOpenState } from '@/object-record/record-compare/states/isCompareCompaniesDialogOpenState';
import { usePushFocusItemToFocusStack } from '@/ui/utilities/focus/hooks/usePushFocusItemToFocusStack';
import { useRemoveFocusItemFromFocusStackById } from '@/ui/utilities/focus/hooks/useRemoveFocusItemFromFocusStackById';
import { FocusComponentType } from '@/ui/utilities/focus/types/FocusComponentType';
import { useStore } from 'jotai';
import { useCallback } from 'react';

// The dialog takes the top of the focus stack while open, so the table's own
// Escape and click-outside handlers do not clear the row selection.
export const useCompareCompaniesDialog = () => {
  const store = useStore();
  const { pushFocusItemToFocusStack } = usePushFocusItemToFocusStack();
  const { removeFocusItemFromFocusStackById } =
    useRemoveFocusItemFromFocusStackById();

  const openCompareCompaniesDialog = useCallback(() => {
    store.set(isCompareCompaniesDialogOpenState.atom, true);
    pushFocusItemToFocusStack({
      focusId: COMPARE_COMPANIES_DIALOG_FOCUS_ID,
      component: {
        type: FocusComponentType.MODAL,
        instanceId: COMPARE_COMPANIES_DIALOG_FOCUS_ID,
      },
      globalHotkeysConfig: {
        enableGlobalHotkeysConflictingWithKeyboard: false,
        enableGlobalHotkeysWithModifiers: false,
      },
    });
  }, [pushFocusItemToFocusStack, store]);

  const closeCompareCompaniesDialog = useCallback(() => {
    if (!store.get(isCompareCompaniesDialogOpenState.atom)) {
      return;
    }

    store.set(isCompareCompaniesDialogOpenState.atom, false);
    removeFocusItemFromFocusStackById({
      focusId: COMPARE_COMPANIES_DIALOG_FOCUS_ID,
    });
  }, [removeFocusItemFromFocusStackById, store]);

  return { openCompareCompaniesDialog, closeCompareCompaniesDialog };
};
