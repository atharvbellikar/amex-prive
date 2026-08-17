export function calculateFeeCoverage(
  realizedValue: number,
  annualFee: number,
): number {
  if (annualFee <= 0) {
    return 0;
  }

  return (Math.max(0, realizedValue) / annualFee) * 100;
}

export function calculateRemainingToCoverage(
  realizedValue: number,
  annualFee: number,
): number {
  return Math.max(0, annualFee - Math.max(0, realizedValue));
}
