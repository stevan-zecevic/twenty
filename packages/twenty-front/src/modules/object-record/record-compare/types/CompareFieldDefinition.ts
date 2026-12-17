import { type CompareFieldKind } from '@/object-record/record-compare/types/CompareFieldKind';
import { type MessageDescriptor } from '@lingui/core';

export type CompareFieldDefinition = {
  fieldName: string;
  kind: CompareFieldKind;
  label: MessageDescriptor;
};
