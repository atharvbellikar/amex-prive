export type MemberLocation = {
  city: string;
  area: string;
};

export type MemberGoldHolding = {
  grams: number;
  marketValue: number;
  acquisitionValue: number;
};

export type Member = {
  name: string;
  location: MemberLocation;
  annualFee: number;
  realizedValue: number;
  annualSpend: number;
  rewardPoints: number;
  gold: MemberGoldHolding;
};

export const member: Member = {
  name: "Aarav Mehta",
  location: {
    city: "Mumbai",
    area: "Lower Parel",
  },
  annualFee: 70800,
  realizedValue: 44604,
  annualSpend: 742000,
  rewardPoints: 10000,
  gold: {
    grams: 4.182,
    marketValue: 48720,
    acquisitionValue: 43100,
  },
};
