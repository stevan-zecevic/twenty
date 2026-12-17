import { CompareCompaniesDialog } from '@/object-record/record-compare/components/CompareCompaniesDialog';
import { CompareCompaniesPreviewEffect } from '@/object-record/record-compare/components/CompareCompaniesPreviewEffect';
import { useCompareCompaniesDialog } from '@/object-record/record-compare/hooks/useCompareCompaniesDialog';
import { useCompareCompaniesSelection } from '@/object-record/record-compare/hooks/useCompareCompaniesSelection';
import { TooltipDelay } from '@/ui/layout/tooltip/constants/TooltipDelay';
import { useLingui } from '@lingui/react/macro';
import { useRef } from 'react';
import { isDefined } from 'twenty-shared/utils';
import { IconLayoutColumns } from 'twenty-ui/icon';
import { Button } from 'twenty-ui/primitives/input';
import { Tooltip } from 'twenty-ui/primitives/surfaces';
import { useIsMobile } from 'twenty-ui/utilities';

// Front-end action rendered next to the pinned server commands: Compare is
// read-only and has no engine command (EngineComponentKey is generated from
// the server schema), so it lives here instead of in the command menu items.
export const CompareCompaniesButton = () => {
  const { t } = useLingui();
  const isMobile = useIsMobile();
  const buttonRef = useRef<HTMLButtonElement>(null);

  const {
    isVisible,
    isEnabled,
    disabledReason,
    selectedRecordIds,
    objectMetadataItem,
  } = useCompareCompaniesSelection();

  const { openCompareCompaniesDialog } = useCompareCompaniesDialog();

  const label = t`Compare`;
  const tooltipContent = isEnabled
    ? t`Compare selected companies`
    : disabledReason;

  return (
    <>
      <CompareCompaniesPreviewEffect />
      {isVisible && (
        <Tooltip
          content={tooltipContent}
          delay={TooltipDelay.shortDelay}
          side="bottom"
          sideOffset={5}
          disabled={!isDefined(tooltipContent)}
        >
          <div>
            <Button
              ref={buttonRef}
              size="sm"
              variant="outline"
              color="neutral"
              startIcon={<IconLayoutColumns />}
              disabled={!isEnabled}
              aria-label={tooltipContent ?? label}
              onClick={isEnabled ? openCompareCompaniesDialog : undefined}
            >
              {isMobile ? undefined : label}
            </Button>
          </div>
        </Tooltip>
      )}
      {isDefined(objectMetadataItem) && isEnabled && (
        <CompareCompaniesDialog
          selectedRecordIds={selectedRecordIds}
          objectMetadataItem={objectMetadataItem}
          returnFocusRef={buttonRef}
        />
      )}
    </>
  );
};
