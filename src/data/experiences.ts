export type Experience = {
  id: string;
  title: string;
  area: string;
  category: string;
  timeLabel: string;
  distanceKm: number;
  value: number;
  availability: number;
  scarcityLabel: string;
  whySurfaced: string;
  calendarDay: number;
};

export const experiences: Experience[] = [
  {
    id: "masque-tonight",
    title: "Masque",
    area: "Lower Parel",
    category: "Dining",
    timeLabel: "8:45 PM tonight",
    distanceKm: 1.8,
    value: 4000,
    availability: 2,
    scarcityLabel: "Two seats were just released.",
    whySurfaced: "Near you · dining preference · expiring dining value",
    calendarDay: 17,
  },
  {
    id: "nmacc-private-performance",
    title: "NMACC private performance",
    area: "BKC",
    category: "Premium access",
    timeLabel: "7:30 PM",
    distanceKm: 4.6,
    value: 3200,
    availability: 1,
    scarcityLabel: "Limited allocation.",
    whySurfaced: "Entertainment preference · limited allocation",
    calendarDay: 17,
  },
  {
    id: "taj-lands-end-upgrade",
    title: "Taj Lands End weekend upgrade",
    area: "Bandra",
    category: "Stay",
    timeLabel: "Weekend",
    distanceKm: 8.9,
    value: 5000,
    availability: 1,
    scarcityLabel: "Partner inventory.",
    whySurfaced: "Weekend pattern · Premier stay benefit",
    calendarDay: 20,
  },
  {
    id: "mumbai-t2-lounge",
    title: "Airport lounge",
    area: "Mumbai T2",
    category: "Travel",
    timeLabel: "Upcoming travel",
    distanceKm: 13.2,
    value: 2400,
    availability: 1,
    scarcityLabel: "Available.",
    whySurfaced: "Upcoming travel · unused lounge entitlement",
    calendarDay: 22,
  },
];
