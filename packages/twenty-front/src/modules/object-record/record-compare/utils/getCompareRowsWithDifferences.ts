import { type CompareRow } from '@/object-record/record-compare/types/CompareRow';

// A row differs when at least two records hold different normalized values.
// A missing value (null) counts as its own value, so missing vs present differs
// and all-missing does not.
export const getCompareRowsWithDifferences = <TField>(
  rows: CompareRow<TField>[],
): CompareRow<TField>[] =>
  rows.filter((row) => new Set(row.normalizedValues).size > 1);
