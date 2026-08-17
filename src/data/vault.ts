export type VaultPrivilege = {
  id: "coldplay" | "nmacc" | "masque" | "taj";
  title: string;
  location: string;
  accessType: string;
  timing: string;
  availability: string;
  value: number;
  valueLabel: string;
  reason: string;
  action: string;
};

export const vaultPrivileges: VaultPrivilege[] = [
  { id: "coldplay", title: "Coldplay · Mumbai", location: "Premier presale allocation", accessType: "Unlocked by Premier", timing: "21 AUG · 10:00", availability: "2 tickets reserved allocation", value: 7500, valueLabel: "Estimated access value", reason: "Entertainment preference · Premier presale eligibility", action: "View access" },
  { id: "nmacc", title: "NMACC · BKC", location: "Private performance", accessType: "Premier allocation", timing: "23 AUG · 7:30 PM", availability: "2 seats available", value: 3200, valueLabel: "Premier value", reason: "Entertainment preference · limited Premier allocation", action: "Hold seats" },
  { id: "masque", title: "Masque Chef's Table", location: "Lower Parel", accessType: "Invitation allocation", timing: "Tonight", availability: "2 seats available tonight", value: 4000, valueLabel: "Dining privilege", reason: "Dining preference · nearby inventory · unused dining value", action: "Hold table" },
  { id: "taj", title: "Taj Lands End · Bandra", location: "Premier weekend upgrade", accessType: "Premier member access", timing: "Room upgrade · Late checkout", availability: "Breakfast · Experience credit", value: 5000, valueLabel: "Premier value", reason: "Frequent weekend travel · partner upgrade eligibility", action: "View privilege" },
];

export const vaultValueSummary = [
  { label: "Tickets & access", value: 10700 },
  { label: "Dining privileges", value: 4000 },
  { label: "Stay privileges", value: 5000 },
];

export const futureMilestones = [
  { spend: 1_000_000, label: "Formula 1 Paddock Experience" },
  { spend: 1_200_000, label: "Private Culinary Weekend" },
  { spend: 1_500_000, label: "Global Premier Access Upgrade" },
];
