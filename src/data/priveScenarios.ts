export type PriveAgent = "trip";

export type PlanLine = { label: string; value: string | number };
export type WorkingTrace = { task: string; result: string };

export type PriveScenario = {
  id: string;
  sampleInput: string;
  agent: PriveAgent;
  agentLabel: string;
  reasoning: string;
  planLabel: string;
  plan: PlanLine[];
  benefits: PlanLine[];
  potentialValue: number;
  traces: WorkingTrace[];
};

export const dubaiTripScenario: PriveScenario = {
  id: "dubai-trip",
  sampleInput: "Plan Dubai for two in December",
  agent: "trip",
  agentLabel: "Trip Agent",
  reasoning: "This is a Trip job. You're combining flights, hotel and dates into one decision, so I'm optimising them together against your Premier benefits.",
  planLabel: "Dubai · Two travellers · December",
  plan: [
    { label: "Flights for two", value: 108_000 },
    { label: "Hotel · 4 nights", value: 62_000 },
    { label: "Airport transfer", value: "Included" },
    { label: "Premier Flex", value: "Eligible" },
  ],
  benefits: [
    { label: "Forex saving", value: 12_000 },
    { label: "Lounge entitlement", value: 14_000 },
    { label: "Partner room upgrade", value: 5_800 },
  ],
  potentialValue: 31_800,
  traces: [
    { task: "Reading closed-loop travel history", result: "3 GCC sectors / 18 months" },
    { task: "Matching partner inventory", result: "Held 20 min" },
    { task: "Checking Premier Flex eligibility", result: "Eligible" },
    { task: "Applying room upgrade", result: "Partner-funded" },
    { task: "Pricing forex benefit", result: "+₹12,000" },
    { task: "Counting lounge entitlement", result: "+₹14,000" },
  ],
};

export const priveSuggestions = [
  dubaiTripScenario.sampleInput,
  "Find dinner tonight",
  "What benefits am I not using?",
] as const;

export function matchesDubaiTrip(input: string): boolean {
  return /\bdubai\b/i.test(input.trim());
}
