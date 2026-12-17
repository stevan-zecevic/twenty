import { RecordAvatar } from '@/object-record/components/RecordAvatar';
import { useRecordChipData } from '@/object-record/hooks/useRecordChipData';
import { type ObjectRecord } from '@/object-record/types/ObjectRecord';
import { styled } from '@linaria/react';
import { OverflowingTextWithTooltip } from 'twenty-ui/primitives/typography';
import { themeCssVariables } from 'twenty-ui/theme';

const StyledContainer = styled.div`
  align-items: flex-start;
  display: flex;
  gap: ${themeCssVariables.spacing[2]};
  min-width: 0;
`;

const StyledAvatar = styled.div`
  display: flex;
  flex-shrink: 0;
  padding-top: ${themeCssVariables.spacing['0.5']};
`;

const StyledName = styled.div`
  flex: 1 1 auto;
  min-width: 0;
`;

type CompareRecordColumnHeaderProps = {
  objectNameSingular: string;
  record: ObjectRecord;
};

export const CompareRecordColumnHeader = ({
  objectNameSingular,
  record,
}: CompareRecordColumnHeaderProps) => {
  const { recordChipData } = useRecordChipData({
    objectNameSingular,
    record,
  });

  return (
    <StyledContainer>
      <StyledAvatar>
        <RecordAvatar recordChipData={recordChipData} />
      </StyledAvatar>
      <StyledName>
        <OverflowingTextWithTooltip
          text={recordChipData.name}
          weight="medium"
          lineClamp={2}
          isTooltipMultiline
        />
      </StyledName>
    </StyledContainer>
  );
};
