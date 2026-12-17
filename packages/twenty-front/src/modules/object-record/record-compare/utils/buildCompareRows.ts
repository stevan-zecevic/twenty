import { type CompareFieldKind } from '@/object-record/record-compare/types/CompareFieldKind';
import { type CompareRow } from '@/object-record/record-compare/types/CompareRow';
import { normalizeCompareFieldValue } from '@/object-record/record-compare/utils/normalizeCompareFieldValue';

export const buildCompareRows = <
  TField extends { fieldName: string; kind: CompareFieldKind },
>({
  fields,
  records,
}: {
  fields: TField[];
  records: Record<string, unknown>[];
}): CompareRow<TField>[] =>
  fields.map((field) => ({
    field,
    normalizedValues: records.map((record) =>
      normalizeCompareFieldValue({
        kind: field.kind,
        value: record[field.fieldName],
      }),
    ),
  }));
