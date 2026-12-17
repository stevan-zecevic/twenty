import { useNumberFormat } from '@/localization/hooks/useNumberFormat';
import { type EnrichedObjectMetadataItem } from '@/object-metadata/types/EnrichedObjectMetadataItem';
import { type FieldMetadataItem } from '@/object-metadata/types/FieldMetadataItem';
import { formatFieldMetadataItemAsFieldDefinition } from '@/object-metadata/utils/formatFieldMetadataItemAsFieldDefinition';
import { type CompareFieldKind } from '@/object-record/record-compare/types/CompareFieldKind';
import { type FieldDefinition } from '@/object-record/record-field/ui/types/FieldDefinition';
import {
  type FieldAddressValue,
  type FieldCurrencyMetadata,
  type FieldCurrencyValue,
  type FieldLinksValue,
} from '@/object-record/record-field/ui/types/FieldMetadata';
import { CurrencyDisplay } from '@/ui/field/display/components/CurrencyDisplay';
import { LinksDisplay } from '@/ui/field/display/components/LinksDisplay';
import { TextDisplay } from '@/ui/field/display/components/TextDisplay/TextDisplay';
import { formatToShortNumber } from 'twenty-shared/utils';
import { Text } from 'twenty-ui/primitives/typography';

const COMPARE_TEXT_MAX_ROWS = 2;

type CompareFieldValueProps = {
  kind: CompareFieldKind;
  value: unknown;
  isEmpty: boolean;
  fieldMetadataItem: FieldMetadataItem;
  objectMetadataItem: EnrichedObjectMetadataItem;
};

const CompareNumberValue = ({
  value,
  fieldMetadataItem,
}: {
  value: unknown;
  fieldMetadataItem: FieldMetadataItem;
}) => {
  const { formatNumber } = useNumberFormat();
  const settings = fieldMetadataItem.settings as
    | { type?: string; decimals?: number }
    | null
    | undefined;
  const numericValue = Number(value);

  const formattedValue =
    settings?.type === 'percentage'
      ? `${formatNumber(numericValue * 100, { decimals: settings.decimals })}%`
      : settings?.type === 'shortNumber'
        ? formatToShortNumber(numericValue)
        : formatNumber(numericValue, { decimals: settings?.decimals });

  return <Text truncate>{formattedValue}</Text>;
};

// Renders a value with the same display components the record table uses.
// Empty values (as decided by the normalizer) show as a tertiary em dash.
export const CompareFieldValue = ({
  kind,
  value,
  isEmpty,
  fieldMetadataItem,
  objectMetadataItem,
}: CompareFieldValueProps) => {
  if (isEmpty) {
    return <Text color="tertiary">—</Text>;
  }

  switch (kind) {
    case 'domain':
      return <LinksDisplay value={value as FieldLinksValue} />;
    case 'number':
      return (
        <CompareNumberValue
          value={value}
          fieldMetadataItem={fieldMetadataItem}
        />
      );
    case 'currency':
      return (
        <CurrencyDisplay
          currencyValue={value as FieldCurrencyValue}
          fieldDefinition={
            formatFieldMetadataItemAsFieldDefinition({
              field: fieldMetadataItem,
              objectMetadataItem,
            }) as FieldDefinition<FieldCurrencyMetadata>
          }
        />
      );
    case 'city':
      return (
        <TextDisplay
          text={(value as FieldAddressValue).addressCity ?? ''}
          displayedMaxRows={COMPARE_TEXT_MAX_ROWS}
        />
      );
    case 'text':
      return (
        <TextDisplay
          text={String(value)}
          displayedMaxRows={COMPARE_TEXT_MAX_ROWS}
        />
      );
  }
};
