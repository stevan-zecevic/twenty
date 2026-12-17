import { useCompareCompaniesDialog } from '@/object-record/record-compare/hooks/useCompareCompaniesDialog';
import { useCompareCompaniesSelection } from '@/object-record/record-compare/hooks/useCompareCompaniesSelection';
import { useLingui } from '@lingui/react/macro';
import { Dropdown } from 'twenty-ui/components/navigation';
import { IconLayoutColumns } from 'twenty-ui/icon';

export const CompareCompaniesDropdownActionItem = () => {
  const { t } = useLingui();
  const { isVisible, isEnabled, disabledReason } =
    useCompareCompaniesSelection();
  const { openCompareCompaniesDialog } = useCompareCompaniesDialog();

  if (!isVisible) {
    return null;
  }

  return (
    <Dropdown.ActionItem
      startIcon={<IconLayoutColumns />}
      disabled={!isEnabled}
      description={isEnabled ? undefined : disabledReason}
      onClick={isEnabled ? openCompareCompaniesDialog : undefined}
    >
      {t`Compare`}
    </Dropdown.ActionItem>
  );
};
