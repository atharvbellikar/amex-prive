export type GoldPerformance = {
  change: number;
  changePercentage: number;
  isPositive: boolean;
};

export function calculateGoldPerformance(
  marketValue: number,
  acquisitionValue: number,
): GoldPerformance {
  const change = marketValue - acquisitionValue;
  const changePercentage =
    acquisitionValue > 0 ? (change / acquisitionValue) * 100 : 0;

  return {
    change,
    changePercentage,
    isPositive: change >= 0,
  };
}
