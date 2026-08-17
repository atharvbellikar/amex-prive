export type SpendMilestone = {
  id: string;
  targetSpend: number;
  reward: string;
};

export const nextSpendMilestone: SpendMilestone = {
  id: "premium-stay-800k",
  targetSpend: 800_000,
  reward: "Complimentary premium stay",
};
