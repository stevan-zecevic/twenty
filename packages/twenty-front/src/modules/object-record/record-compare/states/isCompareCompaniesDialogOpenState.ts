import { createAtomState } from '@/ui/utilities/state/jotai/utils/createAtomState';

export const isCompareCompaniesDialogOpenState = createAtomState<boolean>({
  key: 'record-compare/isCompareCompaniesDialogOpenState',
  defaultValue: false,
});
