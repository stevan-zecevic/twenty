import { type EnrichedObjectMetadataItem } from '@/object-metadata/types/EnrichedObjectMetadataItem';
import { CompareFieldValue } from '@/object-record/record-compare/components/CompareFieldValue';
import { CompareRecordColumnHeader } from '@/object-record/record-compare/components/CompareRecordColumnHeader';
import { COMPARE_COMPANIES_FIELDS } from '@/object-record/record-compare/constants/CompareCompaniesFields';
import { useCompareCompaniesDialog } from '@/object-record/record-compare/hooks/useCompareCompaniesDialog';
import { useCompareCompaniesRecords } from '@/object-record/record-compare/hooks/useCompareCompaniesRecords';
import { isCompareCompaniesDialogOpenState } from '@/object-record/record-compare/states/isCompareCompaniesDialogOpenState';
import { buildCompareRows } from '@/object-record/record-compare/utils/buildCompareRows';
import { getCompareRowsWithDifferences } from '@/object-record/record-compare/utils/getCompareRowsWithDifferences';
import { EmptyState } from '@/ui/feedback/empty-state/components/EmptyState';
import { RootStackingContextZIndices } from '@/ui/layout/constants/RootStackingContextZIndices';
import { DIALOG_BACKDROP_CLICK_OUTSIDE_ID } from '@/ui/layout/dialog/constants/DialogBackdropClickOutsideId';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';
import { styled } from '@linaria/react';
import { useLingui } from '@lingui/react/macro';
import { type RefObject, useId, useState } from 'react';
import { StandardObjectNameSingular } from 'twenty-shared/types';
import { isDefined } from 'twenty-shared/utils';
import { IconButton } from 'twenty-ui/components/input';
import { IconX } from 'twenty-ui/icon';
import { Button, Switch } from 'twenty-ui/primitives/input';
import { Dialog } from 'twenty-ui/primitives/surfaces';
import { Text } from 'twenty-ui/primitives/typography';
import { themeCssVariables } from 'twenty-ui/theme';

const COMPARE_LABEL_COLUMN_WIDTH = 'minmax(112px, 160px)';
const COMPARE_RECORD_COLUMN_WIDTH = 'minmax(176px, 1fr)';

const StyledOverlay = styled.div`
  inset: 0;
  position: fixed;
  z-index: ${RootStackingContextZIndices.RootModal};
`;

const StyledHeader = styled.div`
  align-items: center;
  flex-direction: row;
  justify-content: space-between;
`;

const StyledTitleRow = styled.div`
  align-items: baseline;
  display: flex;
  gap: ${themeCssVariables.spacing[2]};
  min-width: 0;
`;

const StyledTitle = styled.h2`
  text-align: start;
  white-space: nowrap;
`;

const StyledHeaderActions = styled.div`
  align-items: center;
  display: flex;
  flex-shrink: 0;
  gap: ${themeCssVariables.spacing[3]};
`;

const StyledToggleLabel = styled.label`
  align-items: center;
  color: ${themeCssVariables.font.color.secondary};
  cursor: pointer;
  display: flex;
  gap: ${themeCssVariables.spacing[2]};
  white-space: nowrap;
`;

const StyledFrame = styled.div`
  border: 1px solid ${themeCssVariables.border.color.medium};
  border-radius: ${themeCssVariables.border.radius.md};
  overflow-x: auto;
  overscroll-behavior-x: contain;
`;

const StyledGrid = styled.div<{ columnCount: number }>`
  display: grid;
  grid-template-columns: ${COMPARE_LABEL_COLUMN_WIDTH} repeat(
      ${({ columnCount }) => columnCount},
      ${COMPARE_RECORD_COLUMN_WIDTH}
    );
  width: 100%;
`;

const StyledCell = styled.div<{ isLastRow: boolean }>`
  align-items: center;
  border-bottom: 1px solid
    ${({ isLastRow }) =>
      isLastRow ? 'transparent' : themeCssVariables.border.color.light};
  box-sizing: border-box;
  display: flex;
  min-height: 40px;
  min-width: 0;
  overflow: hidden;
  padding: ${themeCssVariables.spacing[2]} ${themeCssVariables.spacing[3]};
`;

const StyledHeaderCell = styled(StyledCell)`
  align-items: flex-start;
  padding-bottom: ${themeCssVariables.spacing[3]};
  padding-top: ${themeCssVariables.spacing[3]};
`;

const StyledLabelCell = styled(StyledCell)`
  background: ${themeCssVariables.background.secondary};
  border-right: 1px solid ${themeCssVariables.border.color.light};
  color: ${themeCssVariables.font.color.tertiary};
  left: 0;
  position: sticky;
  z-index: 1;
`;

const StyledEmptyStateContainer = styled.div`
  border: 1px solid ${themeCssVariables.border.color.medium};
  border-radius: ${themeCssVariables.border.radius.md};
  padding: ${themeCssVariables.spacing[8]} ${themeCssVariables.spacing[4]};
`;

type CompareCompaniesDialogProps = {
  selectedRecordIds: string[];
  objectMetadataItem: EnrichedObjectMetadataItem;
  returnFocusRef: RefObject<HTMLElement | null>;
};

export const CompareCompaniesDialog = ({
  selectedRecordIds,
  objectMetadataItem,
  returnFocusRef,
}: CompareCompaniesDialogProps) => {
  const { t, i18n } = useLingui();
  const toggleId = useId();

  const isCompareCompaniesDialogOpen = useAtomStateValue(
    isCompareCompaniesDialogOpenState,
  );
  const { closeCompareCompaniesDialog } = useCompareCompaniesDialog();

  const [isDifferencesOnly, setIsDifferencesOnly] = useState(false);

  const { records } = useCompareCompaniesRecords({
    selectedRecordIds,
    skip: !isCompareCompaniesDialogOpen,
  });

  const fields = COMPARE_COMPANIES_FIELDS.flatMap((field) => {
    const fieldMetadataItem = objectMetadataItem.fields.find(
      (fieldToFind) => fieldToFind.name === field.fieldName,
    );

    return isDefined(fieldMetadataItem)
      ? [{ ...field, fieldMetadataItem }]
      : [];
  });

  const allRows = buildCompareRows({ fields, records });

  const displayedRows = isDifferencesOnly
    ? getCompareRowsWithDifferences(allRows)
    : allRows;

  const recordCount = records.length;

  return (
    <Dialog.Root
      open={isCompareCompaniesDialogOpen}
      onOpenChange={(nextIsOpen) => {
        if (!nextIsOpen) {
          closeCompareCompaniesDialog();
        }
      }}
    >
      <Dialog.Portal>
        <StyledOverlay data-click-outside-id={DIALOG_BACKDROP_CLICK_OUTSIDE_ID}>
          <Dialog.Backdrop />
          <Dialog.Viewport>
            <Dialog.Popup
              size={recordCount > 3 ? 'xl' : 'lg'}
              finalFocus={returnFocusRef}
            >
              <Dialog.Header render={<StyledHeader />}>
                <StyledTitleRow>
                  <Dialog.Title render={<StyledTitle />}>
                    {t`Compare companies`}
                  </Dialog.Title>
                  <Text color="tertiary">{recordCount}</Text>
                </StyledTitleRow>
                <StyledHeaderActions>
                  <StyledToggleLabel htmlFor={toggleId}>
                    <Switch
                      id={toggleId}
                      size="sm"
                      checked={isDifferencesOnly}
                      onCheckedChange={setIsDifferencesOnly}
                    />
                    {t`Differences only`}
                  </StyledToggleLabel>
                  <Dialog.Close
                    render={
                      <IconButton
                        aria-label={t`Close compare companies`}
                        variant="ghost"
                      >
                        <IconX />
                      </IconButton>
                    }
                  />
                </StyledHeaderActions>
              </Dialog.Header>
              <Dialog.Body>
                {displayedRows.length === 0 ? (
                  <StyledEmptyStateContainer>
                    <EmptyState.Root>
                      <EmptyState.Content>
                        <EmptyState.Title>
                          {t`No differences between these companies`}
                        </EmptyState.Title>
                        <EmptyState.Description>
                          {t`Every compared field has the same value.`}
                        </EmptyState.Description>
                      </EmptyState.Content>
                      <EmptyState.Actions>
                        <Button
                          size="sm"
                          onClick={() => setIsDifferencesOnly(false)}
                        >
                          {t`Show all fields`}
                        </Button>
                      </EmptyState.Actions>
                    </EmptyState.Root>
                  </StyledEmptyStateContainer>
                ) : (
                  <StyledFrame>
                    <StyledGrid columnCount={recordCount}>
                      <StyledLabelCell isLastRow={false} />
                      {records.map((record) => (
                        <StyledHeaderCell key={record.id} isLastRow={false}>
                          <CompareRecordColumnHeader
                            objectNameSingular={
                              StandardObjectNameSingular.Company
                            }
                            record={record}
                          />
                        </StyledHeaderCell>
                      ))}
                      {displayedRows.map((row, rowIndex) => {
                        const isLastRow = rowIndex === displayedRows.length - 1;

                        return [
                          <StyledLabelCell
                            key={`${row.field.fieldName}-label`}
                            isLastRow={isLastRow}
                          >
                            <Text truncate color="tertiary">
                              {i18n._(row.field.label)}
                            </Text>
                          </StyledLabelCell>,
                          ...records.map((record, recordIndex) => (
                            <StyledCell
                              key={`${row.field.fieldName}-${record.id}`}
                              isLastRow={isLastRow}
                            >
                              <CompareFieldValue
                                kind={row.field.kind}
                                value={record[row.field.fieldName]}
                                isEmpty={
                                  row.normalizedValues[recordIndex] === null
                                }
                                fieldMetadataItem={row.field.fieldMetadataItem}
                                objectMetadataItem={objectMetadataItem}
                              />
                            </StyledCell>
                          )),
                        ];
                      })}
                    </StyledGrid>
                  </StyledFrame>
                )}
              </Dialog.Body>
            </Dialog.Popup>
          </Dialog.Viewport>
        </StyledOverlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
