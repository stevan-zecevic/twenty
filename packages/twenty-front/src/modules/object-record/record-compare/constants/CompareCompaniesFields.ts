import { type CompareFieldDefinition } from '@/object-record/record-compare/types/CompareFieldDefinition';
import { msg } from '@lingui/core/macro';

export const COMPARE_COMPANIES_FIELDS: CompareFieldDefinition[] = [
  { fieldName: 'domainName', kind: 'domain', label: msg`Domain` },
  { fieldName: 'employees', kind: 'number', label: msg`Employees` },
  {
    fieldName: 'annualRecurringRevenue',
    kind: 'currency',
    label: msg`Annual revenue`,
  },
  { fieldName: 'address', kind: 'city', label: msg`City` },
];
