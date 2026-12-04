export const ECO_STORE_CATEGORIES = [
  'All',
  'Home Decor',
  'Plastic-Free Switch',
  'Bags & Utility',
  'Stationery',
];

export const ECO_STORE_PRODUCTS = [
  {
    id: 'prod-shampoo-bar',
    nameKey: 'store.p1Name',
    impactKey: 'store.p1Impact',
    name: 'pH-Balanced Solid Shampoo Bar + Slotted Bamboo Draining Tray',
    category: 'Plastic-Free Switch',
    partner: 'EarthLather Co.',
    impact: 'Replaces 2–3 plastic bottles & lasts 50–80 washes; bamboo tray keeps bar dry',
    points: 250,
    priceInr: 220,
    accentBg: 'bg-[#ECFDF5]',
    iconName: 'sparkles',
  },
  {
    id: 'prod-herbal-wash',
    nameKey: 'store.p2Name',
    impactKey: 'store.p2Impact',
    name: 'Traditional Herbal Hair Wash Pack (Reetha, Shikakai, Amla)',
    category: 'Plastic-Free Switch',
    partner: 'Ghaziabad Kirana & Herb Collective',
    impact: 'Zero plastic waste, paper-packed natural cleanser',
    points: 150,
    priceInr: 130,
    accentBg: 'bg-[#F8FAFC]',
    iconName: 'leaf',
  },
  {
    id: 'prod-tote',
    nameKey: 'store.p3Name',
    impactKey: 'store.p3Impact',
    name: 'Upcycled Fabric & Denim Tote Bag (Cloth Bag Drive Edition)',
    category: 'Bags & Utility',
    partner: 'ReThread NGO',
    impact: 'Made from reclaimed textiles; replaces single-use carry bags',
    points: 300,
    priceInr: 250,
    accentBg: 'bg-[#ECFDF5]',
    iconName: 'shopping-bag',
  },
  {
    id: 'prod-lamp',
    nameKey: 'store.p4Name',
    impactKey: 'store.p4Impact',
    name: 'Recycled Glass Bottle Desk Lamp',
    category: 'Home Decor',
    partner: 'GreenCraft Studio',
    impact: 'Handcrafted decorative lamp from reclaimed glass bottles',
    points: 450,
    priceInr: 380,
    accentBg: 'bg-[#F8FAFC]',
    iconName: 'lamp-desk',
  },
  {
    id: 'prod-coasters',
    nameKey: 'store.p5Name',
    impactKey: 'store.p5Impact',
    name: 'Recycled Multi-Layer Plastic (MLP) Coaster Set (4 pcs)',
    category: 'Home Decor',
    partner: 'PolyReborn India',
    impact: 'Upcycled from 40+ non-recyclable chip wrappers & sachets',
    points: 200,
    priceInr: 160,
    accentBg: 'bg-[#ECFDF5]',
    iconName: 'layers',
  },
  {
    id: 'prod-notebook',
    nameKey: 'store.p6Name',
    impactKey: 'store.p6Impact',
    name: 'Recycled Paper Spiral Notebook (Set of 2)',
    category: 'Stationery',
    partner: 'Kagzi Upcycle Collective',
    impact: 'Made from 400g clean office paper scrap',
    points: 150,
    priceInr: 120,
    accentBg: 'bg-[#F8FAFC]',
    iconName: 'book-open',
  },
];

export const SEGREGATION_ACTIONS = [
  {
    id: 'two-way',
    labelKey: 'earn.a1Label',
    label: '2-Way Segregation (Wet + Dry for Kabadiwala)',
    shortLabel: '2-Way Segregation',
    points: 15,
    description: 'Kitchen wet scraps kept separate from clean dry paper, cardboard, and bottles.',
  },
  {
    id: 'four-way',
    labelKey: 'earn.a2Label',
    label: '4-Way Segregation (Wet, Dry, Sanitary, Domestic Hazardous)',
    shortLabel: '4-Way Segregation',
    points: 30,
    description: 'Full 4-bin split separating wet, clean dry, sanitary, and batteries/bulbs/expired meds.',
  },
  {
    id: 'composting',
    labelKey: 'earn.a3Label',
    label: 'Home/Balcony Kitchen Composting (Peels, tea leaves, coffee grounds)',
    shortLabel: 'Home Composting',
    points: 25,
    description: 'Daily vegetable peels, tea leaves, and coffee grounds turned into black gold on-site.',
  },
  {
    id: 'zero-waste-switch',
    labelKey: 'earn.a4Label',
    label: 'Zero-Waste Switch Proof (Shampoo bar, cloth bag, or refill station use)',
    shortLabel: 'Zero-Waste Switch',
    points: 20,
    description: 'Replaced single-use sachets or carry bags with a reusable cloth bag or refill.',
  },
];

function daysAgoIso(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
}

function makeSampleThumb(title, bgHex, fourWay = true) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="120" viewBox="0 0 180 120"><rect width="180" height="120" fill="${bgHex}"/><rect x="12" y="22" width="34" height="68" rx="6" fill="#10B981" stroke="#000" stroke-width="2.5"/><rect x="52" y="22" width="34" height="68" rx="6" fill="#3B82F6" stroke="#000" stroke-width="2.5"/>${
    fourWay
      ? '<rect x="92" y="22" width="34" height="68" rx="6" fill="#FDE047" stroke="#000" stroke-width="2.5"/><rect x="132" y="22" width="34" height="68" rx="6" fill="#F43F5E" stroke="#000" stroke-width="2.5"/>'
      : '<rect x="92" y="22" width="74" height="68" rx="6" fill="#FFFFFF" stroke="#000" stroke-width="2" stroke-dasharray="4 4"/>'
  }<text x="90" y="108" font-family="sans-serif" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#000">${title}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function createInitialEcoPointsState() {
  return {
    points: 260,
    streakDays: 4,
    orders: [],
    publishedProducts: [],
    submissions: [
      {
        id: 'SUB-102',
        date: daysAgoIso(1),
        actionType: '4-Way Segregation (Wet, Dry, Sanitary, Domestic Hazardous)',
        weightKg: 3.1,
        pointsEarned: 30,
        status: 'Verified',
        thumbnail: makeSampleThumb('4-Bin Kitchen Sort', '#ECFEFF', true),
      },
      {
        id: 'SUB-101',
        date: daysAgoIso(2),
        actionType: 'Home/Balcony Kitchen Composting (Peels, tea leaves, coffee grounds)',
        weightKg: 1.8,
        pointsEarned: 25,
        status: 'Verified',
        thumbnail: makeSampleThumb('Balcony Compost Tumbler', '#D1FAE5', false),
      },
    ],
  };
}

export const KABADIWALA_PARTNERS = [
  {
    id: 'kab-indirapuram',
    name: 'Ramesh & Sons Kabadiwala Network',
    area: 'Indirapuram & Vaishali, Ghaziabad',
    materials: 'Newspapers, cardboard boxes, metal tins, clean PET/HDPE bottles',
    rateSummary: '₹12–₹16/kg (digital weighing scale)',
    eta: 'Daily 9:00 AM – 6:00 PM',
  },
  {
    id: 'kab-noida',
    name: 'NCR GreenScrap Kabadi Collective',
    area: 'Noida Sector 18–62 & East Delhi',
    materials: 'Old notebooks, corrugated cartons, glass jars, aluminum cans',
    rateSummary: '₹14/kg avg instant UPI payout',
    eta: 'Same-day afternoon pickup',
  },
];

export const EWASTE_PARTNERS = [
  {
    id: 'ew-sahibabad',
    name: 'Sahibabad CPCB-Authorized E-Waste Recycler',
    area: 'Sahibabad Site IV, Ghaziabad',
    materials: 'Old phones, chargers, USB cables, laptops, LED bulbs, small appliances',
    certification: 'CPCB / UPPCB Licensed Dismantler',
    eta: 'Every Wednesday & Saturday',
  },
  {
    id: 'ew-okhla',
    name: 'Delhi NCR Safe E-Waste & Battery Hub',
    area: 'Okhla & East Delhi Corridor',
    materials: 'Batteries, adapters, keyboards, routers, kitchen mixies',
    certification: 'DPCC Authorized Zero-Acid Recovery',
    eta: 'Within 48 hours of booking',
  },
];

export function createInitialCommunityState() {
  return {
    bookings: [
      {
        id: 'DRV-301',
        mode: 'kabadiwala',
        partnerName: 'Ramesh & Sons Kabadiwala Network',
        itemsSummary: '18 kg newspapers, 12 kg Amazon cartons & clean glass jars',
        pickupDate: daysAgoIso(-1),
        status: 'Scheduled',
      },
      {
        id: 'DRV-302',
        mode: 'ewaste',
        partnerName: 'Sahibabad CPCB-Authorized E-Waste Recycler',
        itemsSummary: '3 old chargers, 1 broken kettle, 6 dead AA batteries',
        pickupDate: daysAgoIso(-3),
        status: 'Authorized Slot Confirmed',
      },
    ],
    drives: [
      {
        id: 'BRD-1',
        tag: 'E-Waste Drop-Off',
        title: 'Saturday Lobby E-Waste Collection Drive',
        organizer: 'Tower B Sustainability Committee',
        schedule: 'This Saturday • 10:00 AM – 1:00 PM',
        details: 'Drop old phones, chargers, earphones, and CFL/LED bulbs at Gate 1 kiosk.',
        rsvps: 24,
        joined: false,
      },
      {
        id: 'BRD-2',
        tag: 'Book & Toy Swap',
        title: 'Kids Schoolbook, Novel & Toy Swap Fair',
        organizer: 'Greenview Parents Club',
        schedule: 'Sunday • 4:00 PM at Clubhouse Lawn',
        details: 'Bring clean NCERT/storybooks or board games to swap with neighbors instead of buying new.',
        rsvps: 19,
        joined: true,
      },
      {
        id: 'BRD-3',
        tag: 'Cloth-Bag Drive',
        title: 'Old Denim & Cotton Saree → Cloth Bag Stitching',
        organizer: 'ReThread NGO + Society Ladies Wing',
        schedule: 'Next Wednesday • 11:00 AM',
        details: 'Donate clean torn jeans or cotton bedsheets; local tailors stitch reusable sabzi bags.',
        rsvps: 31,
        joined: false,
      },
      {
        id: 'BRD-4',
        tag: 'Repair & Donate',
        title: 'Tailor, Cobbler & Small Appliance Repair Camp',
        organizer: 'EcoWise Volunteer Group',
        schedule: 'Every 1st Sunday • 10:30 AM',
        details: 'Fix zippers, shoes, irons, and donate usable winter clothes to building staff & Goonj.',
        rsvps: 28,
        joined: false,
      },
    ],
  };
}
