export type LedgerEntry = {
  id: string;
  title: string;
  category: string;
  dateLabel: string;
  value: number;
};

export const recentLedgerEntries: LedgerEntry[] = [
  {
    id: "dining-privilege-aug-14",
    title: "Dining privilege",
    category: "Dining",
    dateLabel: "14 Aug",
    value: 3200,
  },
  {
    id: "forex-saving-aug-09",
    title: "Forex saving",
    category: "Travel",
    dateLabel: "09 Aug",
    value: 5800,
  },
  {
    id: "airport-lounge-aug-03",
    title: "Airport lounge",
    category: "Airport",
    dateLabel: "03 Aug",
    value: 2400,
  },
];
