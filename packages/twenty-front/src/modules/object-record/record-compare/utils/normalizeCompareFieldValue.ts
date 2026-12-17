import { type CompareFieldKind } from '@/object-record/record-compare/types/CompareFieldKind';
import { isNonEmptyString, isNumber, isObject, isString } from '@sniptt/guards';
import { assertUnreachable, isDefined } from 'twenty-shared/utils';

const normalizeText = (value: unknown): string | null => {
  if (!isString(value)) {
    return null;
  }

  const trimmedValue = value.trim();

  return isNonEmptyString(trimmedValue) ? trimmedValue : null;
};

const normalizeNumber = (value: unknown): string | null => {
  if (isNumber(value)) {
    return Number.isFinite(value) ? String(value) : null;
  }

  const text = normalizeText(value);

  if (!isDefined(text)) {
    return null;
  }

  const parsedValue = Number(text);

  return Number.isFinite(parsedValue) ? String(parsedValue) : null;
};

const getObjectProperty = (value: unknown, key: string): unknown =>
  isObject(value) ? (value as Record<string, unknown>)[key] : undefined;

const normalizeDomain = (value: unknown): string | null => {
  const primaryLinkUrl = normalizeText(
    getObjectProperty(value, 'primaryLinkUrl'),
  );

  if (!isDefined(primaryLinkUrl)) {
    return null;
  }

  const domain = primaryLinkUrl
    .toLowerCase()
    .replace(/^[a-z]+:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/+$/, '');

  return isNonEmptyString(domain) ? domain : null;
};

const normalizeCurrency = (value: unknown): string | null => {
  const amountMicros = normalizeNumber(
    getObjectProperty(value, 'amountMicros'),
  );

  if (!isDefined(amountMicros)) {
    return null;
  }

  const currencyCode =
    normalizeText(getObjectProperty(value, 'currencyCode')) ?? '';

  return `${currencyCode.toUpperCase()} ${amountMicros}`;
};

const normalizeCity = (value: unknown): string | null =>
  normalizeText(getObjectProperty(value, 'addressCity'))?.toLowerCase() ??
  null;

// Returns a comparable string for a field value, or null when the value is
// missing. Zero stays a value ("0"), it is never treated as missing.
export const normalizeCompareFieldValue = ({
  kind,
  value,
}: {
  kind: CompareFieldKind;
  value: unknown;
}): string | null => {
  switch (kind) {
    case 'text':
      return normalizeText(value);
    case 'number':
      return normalizeNumber(value);
    case 'domain':
      return normalizeDomain(value);
    case 'currency':
      return normalizeCurrency(value);
    case 'city':
      return normalizeCity(value);
    default:
      return assertUnreachable(kind);
  }
};
