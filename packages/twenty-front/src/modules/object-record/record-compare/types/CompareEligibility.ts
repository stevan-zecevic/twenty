export type CompareIneligibilityReason = 'too-few' | 'too-many';

export type CompareEligibility =
  | { isEligible: true; reason: null }
  | { isEligible: false; reason: CompareIneligibilityReason };
