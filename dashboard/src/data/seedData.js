// Easy-to-replace Startup Brand Name
export const BRAND_NAME = 'Cyclie';

export const CATEGORY_META = {
  'Dry Recyclable': {
    short: 'Dry',
    color: '#14B8A6', // Teal
    badgeBg: 'border-2 border-[#1E293B] bg-[#CCFBF1] text-[#1E293B]',
    route: 'Direct to Verified Recycler',
    co2Factor: 2.1,
  },
  'Wet Compostable': {
    short: 'Wet',
    color: '#FACC15', // Warm Yellow
    badgeBg: 'border-2 border-[#1E293B] bg-[#FEF08A] text-[#1E293B]',
    route: 'On-Site Aerobic Composting / Biogas',
    co2Factor: 0.8,
  },
  'Non-Recyclable MLP/RDF': {
    short: 'RDF',
    color: '#FB923C', // Coral
    badgeBg: 'border-2 border-[#1E293B] bg-[#FFEDD5] text-[#1E293B]',
    route: 'Pooled for Cement Kiln Co-Processing (RDF)',
    co2Factor: 1.4,
  },
  'Mixed/Contaminated': {
    short: 'Mixed',
    color: '#1E293B', // Deep Ink
    badgeBg: 'border-2 border-[#1E293B] bg-[#E2E8F0] text-[#1E293B]',
    route: 'Municipal Landfill (Minimize to 0%)',
    co2Factor: 0,
  },
};

export const SUBTYPE_OPTIONS = {
  'Dry Recyclable': [
    { label: 'Cardboard & Paper', isPlastic: false },
    { label: 'PET Plastic Bottles', isPlastic: true },
    { label: 'HDPE Containers', isPlastic: true },
    { label: 'Metal & Glass', isPlastic: false },
  ],
  'Wet Compostable': [
    { label: 'Kitchen & Food Waste', isPlastic: false },
    { label: 'Garden Trimmings', isPlastic: false },
  ],
  'Non-Recyclable MLP/RDF': [
    { label: 'Chips & Snack Wrappers', isPlastic: true },
    { label: 'Foil & Multi-Layer Sachets', isPlastic: true },
    { label: 'Composite Packaging', isPlastic: true },
  ],
  'Mixed/Contaminated': [
    { label: 'Unsegregated Wet-Dry', isPlastic: false },
    { label: 'Soiled Food Paper', isPlastic: false },
  ],
};

// Helper to produce YYYY-MM-DD relative to today
function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
}

function build14DayLogs(facilityKey) {
  const isSchool = facilityKey === 'sunrise';
  const scale = isSchool ? 0.62 : 1;

  // 14 days of realistic daily logs across categories
  const pattern = [
    { d: 13, dryCard: 42, dryPet: 26, dryGlass: 14, wet: 72, rdf: 28, mixed: 16 },
    { d: 12, dryCard: 48, dryPet: 31, dryGlass: 12, wet: 78, rdf: 32, mixed: 14 },
    { d: 11, dryCard: 39, dryPet: 24, dryGlass: 18, wet: 69, rdf: 29, mixed: 15 },
    { d: 10, dryCard: 54, dryPet: 35, dryGlass: 15, wet: 84, rdf: 36, mixed: 12 },
    { d: 9,  dryCard: 50, dryPet: 29, dryGlass: 14, wet: 80, rdf: 34, mixed: 11 },
    { d: 8,  dryCard: 61, dryPet: 38, dryGlass: 19, wet: 88, rdf: 41, mixed: 10 },
    { d: 7,  dryCard: 58, dryPet: 33, dryGlass: 16, wet: 85, rdf: 38, mixed: 9  },
    { d: 6,  dryCard: 46, dryPet: 28, dryGlass: 15, wet: 76, rdf: 33, mixed: 9  },
    { d: 5,  dryCard: 53, dryPet: 36, dryGlass: 17, wet: 82, rdf: 39, mixed: 8  },
    { d: 4,  dryCard: 62, dryPet: 41, dryGlass: 20, wet: 91, rdf: 44, mixed: 7  },
    { d: 3,  dryCard: 59, dryPet: 37, dryGlass: 16, wet: 87, rdf: 42, mixed: 7  },
    { d: 2,  dryCard: 67, dryPet: 44, dryGlass: 22, wet: 95, rdf: 48, mixed: 6  },
    { d: 1,  dryCard: 64, dryPet: 42, dryGlass: 19, wet: 92, rdf: 45, mixed: 5  },
    { d: 0,  dryCard: 71, dryPet: 46, dryGlass: 21, wet: 98, rdf: 51, mixed: 4  },
  ];

  const rows = [];
  let seq = 1;

  pattern.forEach((day) => {
    const date = daysAgo(day.d);
    const r = (val) => Math.max(2, Math.round(val * scale));

    rows.push({
      id: `${facilityKey}-${seq++}`,
      date,
      category: 'Dry Recyclable',
      subType: 'Cardboard & Paper',
      isPlastic: false,
      weightKg: r(day.dryCard),
      notes: isSchool ? 'Classroom & admin paper stacks' : 'Tower A-D clean carton room',
    });

    rows.push({
      id: `${facilityKey}-${seq++}`,
      date,
      category: 'Dry Recyclable',
      subType: 'PET Plastic Bottles',
      isPlastic: true,
      weightKg: r(day.dryPet),
      notes: 'Rinsed & crushed bottle bales',
    });

    if (day.d % 2 === 0) {
      rows.push({
        id: `${facilityKey}-${seq++}`,
        date,
        category: 'Dry Recyclable',
        subType: 'Metal & Glass',
        isPlastic: false,
        weightKg: r(day.dryGlass),
        notes: 'Intact jars & beverage cans',
      });
    }

    rows.push({
      id: `${facilityKey}-${seq++}`,
      date,
      category: 'Wet Compostable',
      subType: 'Kitchen & Food Waste',
      isPlastic: false,
      weightKg: r(day.wet),
      notes: isSchool ? 'Cafeteria organic scraps' : 'Daily wet bin -> composter',
    });

    rows.push({
      id: `${facilityKey}-${seq++}`,
      date,
      category: 'Non-Recyclable MLP/RDF',
      subType: 'Chips & Snack Wrappers',
      isPlastic: true,
      weightKg: r(day.rdf),
      notes: 'Dry MLP pooled for cement kiln RDF',
    });

    rows.push({
      id: `${facilityKey}-${seq++}`,
      date,
      category: 'Mixed/Contaminated',
      subType: 'Unsegregated Wet-Dry',
      isPlastic: false,
      weightKg: r(day.mixed),
      notes: 'Residual contaminated sweepings',
    });
  });

  return rows.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export const INITIAL_FACILITIES = {
  greenview: {
    id: 'greenview',
    name: 'Greenview Residency RWA (420 Flats)',
    shortName: 'Greenview Residency RWA',
    type: 'Housing Society',
    city: 'Gurugram, NCR',
    manager: 'Aarav Mehta',
    partnerPoolBuildings: [
      { name: 'Palm Grove Towers (310 Flats)', kg: 215 },
      { name: 'Silver Oak Enclave (180 Flats)', kg: 165 },
      { name: 'Lotus Crest Apartments (260 Flats)', kg: 190 },
      { name: 'Harmony Greens RWA (150 Flats)', kg: 140 },
    ],
    logs: build14DayLogs('greenview'),
    pickups: [
      {
        id: 'PKP-401',
        recyclerName: 'EcoLoop Recyclers',
        materialSummary: 'Cardboard & PET Plastic',
        weightKg: 320,
        grossValue: 4480,
        statusIndex: 2, // Truck En Route
        scheduledFor: 'Tomorrow, 9:00 AM',
        createdAt: daysAgo(1),
      },
    ],
    rdfDispatches: [
      {
        id: 'RDF-109',
        plant: 'UltraTech Cement Plant (Co-Processing as RDF)',
        totalPoolKg: 1080,
        buildingShareKg: 340,
        volumeSavedM3: 4.86,
        date: daysAgo(9),
      },
    ],
  },
  sunrise: {
    id: 'sunrise',
    name: 'Sunrise International School',
    shortName: 'Sunrise International School',
    type: 'Educational Campus',
    city: 'Noida, NCR',
    manager: 'Dr. Kavita Rao',
    partnerPoolBuildings: [
      { name: 'Vidya Knowledge Campus', kg: 185 },
      { name: 'Sector 62 Tech Hub', kg: 240 },
      { name: 'Maple Leaf Hostel Block', kg: 130 },
      { name: 'Aarav Sports Complex', kg: 115 },
    ],
    logs: build14DayLogs('sunrise'),
    pickups: [
      {
        id: 'PKP-502',
        recyclerName: 'GreenCycle Materials',
        materialSummary: 'Notebooks, Cartons & PET',
        weightKg: 210,
        grossValue: 2940,
        statusIndex: 1, // Recycler Assigned
        scheduledFor: 'Friday, 11:30 AM',
        createdAt: daysAgo(0),
      },
    ],
    rdfDispatches: [
      {
        id: 'RDF-204',
        plant: 'GreenRoad Bitumen Plastic-to-Road Unit',
        totalPoolKg: 1020,
        buildingShareKg: 260,
        volumeSavedM3: 4.59,
        date: daysAgo(7),
      },
    ],
  },
};

export const VERIFIED_RECYCLERS = [
  {
    id: 'ecoloop',
    name: 'EcoLoop Recyclers',
    distance: '3.2 km away',
    rating: 4.9,
    accepted: ['Cardboard', 'PET Plastic', 'HDPE', 'Metal'],
    pricePerKg: 14,
    eta: 'Within 4 hours',
  },
  {
    id: 'greencycle',
    name: 'GreenCycle Materials',
    distance: '4.8 km away',
    rating: 4.8,
    accepted: ['Paper & Books', 'Tetra Pak', 'Glass', 'PET Plastic'],
    pricePerKg: 14,
    eta: 'Tomorrow 9:00 AM',
  },
  {
    id: 'bharatewaste',
    name: 'Bharat E-Waste & Packaging Hub',
    distance: '6.1 km away',
    rating: 4.7,
    accepted: ['Rigid Plastics', 'E-Waste', 'Aluminum Cans', 'Cardboard'],
    pricePerKg: 15,
    eta: 'Same-day afternoon',
  },
];

export const SORTER_PRESETS = [
  {
    item: 'Chips Packet',
    keywords: ['chips', 'lays', 'kurkure', 'snack', 'packet'],
    bin: 'Purple Non-Recyclable RDF Bin',
    binKey: 'RDF',
    category: 'Non-Recyclable MLP/RDF',
    subType: 'Chips & Snack Wrappers',
    isPlastic: true,
    destination: 'Cement Kiln as Refuse-Derived Fuel (RDF)',
    prepTip: 'Shake out crumbs completely and keep dry—no rinsing required.',
    speedImpact: 'Diverts multi-layer film from Ghazipur-style dumps into clean industrial thermal energy.',
  },
  {
    item: 'Milk Carton',
    keywords: ['milk', 'carton', 'tetra', 'tetrapak', 'juice'],
    bin: 'Blue Dry Recyclable Bin',
    binKey: 'DRY',
    category: 'Dry Recyclable',
    subType: 'Cardboard & Paper',
    isPlastic: false,
    destination: 'Direct to Verified Paper & Carton Pulp Mill',
    prepTip: 'Rinse quickly with leftover water, flatten flat, and screw cap back on.',
    speedImpact: 'Saves 48 hrs of manual dump-yard sorting and preserves 92% fiber recovery.',
  },
  {
    item: 'Pizza Box',
    keywords: ['pizza', 'greasy box', 'food box'],
    bin: 'Green Wet (Greasy Lid) / Blue Dry (Clean Top)',
    binKey: 'WET',
    category: 'Wet Compostable',
    subType: 'Kitchen & Food Waste',
    isPlastic: false,
    destination: 'Tear clean top for Paper Mill; oil-soaked base to On-Site Composting',
    prepTip: 'Separate oil-stained cardboard from clean dry cardboard so dry bales stay contamination-free.',
    speedImpact: 'Prevents an entire 200 kg paper bale from being rejected at the recycling mill.',
  },
  {
    item: 'Kitchen Scraps',
    keywords: ['kitchen', 'scraps', 'peel', 'banana', 'food', 'vegetable', 'fruit', 'coffee'],
    bin: 'Green Wet / Compostable Bin',
    binKey: 'WET',
    category: 'Wet Compostable',
    subType: 'Kitchen & Food Waste',
    isPlastic: false,
    destination: 'On-Site Aerobic Composting or Community Biogas Digester',
    prepTip: 'Never line the wet bin with plastic bags; keep free of cutlery and tea-bag staples.',
    speedImpact: 'Converts organic matter into rich compost in 21 days instead of emitting landfill methane.',
  },
  {
    item: 'Glass Bottle',
    keywords: ['glass', 'bottle', 'jar', 'sauce'],
    bin: 'Blue Dry Recyclable Bin',
    binKey: 'DRY',
    category: 'Dry Recyclable',
    subType: 'Metal & Glass',
    isPlastic: false,
    destination: 'Direct to Verified Glass Cullet Foundry',
    prepTip: 'Empty liquids and keep intact (do not smash) for safe collection.',
    speedImpact: '100% endlessly recyclable; reduces foundry furnace energy by 30%.',
  },
  {
    item: 'Old Phone Charger',
    keywords: ['charger', 'cable', 'phone', 'battery', 'wire', 'earphone', 'ewaste'],
    bin: 'Red Special / E-Waste Drop Box',
    binKey: 'HAZARDOUS',
    category: 'Dry Recyclable',
    subType: 'Metal & Glass',
    isPlastic: false,
    destination: 'Bharat E-Waste & Packaging Hub (Certified Dismantler)',
    prepTip: 'Coil cables and drop at the security lobby e-waste box—never throw in household chutes.',
    speedImpact: 'Recovers copper & prevents toxic heavy-metal soil leaching.',
  },
  {
    item: 'Shampoo Bottle',
    keywords: ['shampoo', 'hdpe', 'detergent', 'soap bottle', 'plastic bottle', 'pet'],
    bin: 'Blue Dry Recyclable Bin',
    binKey: 'DRY',
    category: 'Dry Recyclable',
    subType: 'HDPE Containers',
    isPlastic: true,
    destination: 'Direct to Verified Plastic Recycler (EcoLoop)',
    prepTip: 'Rinse & dry before binning—wet soap contamination ruins pelletizing quality.',
    speedImpact: 'Saves 48 hrs of manual washing & sorting; earns ₹14/kg + EPR Plastic Credits.',
  },
  {
    item: 'Foil Wrapper',
    keywords: ['foil', 'wrapper', 'biscuit', 'chocolate', 'sachet'],
    bin: 'Purple Non-Recyclable RDF Bin',
    binKey: 'RDF',
    category: 'Non-Recyclable MLP/RDF',
    subType: 'Foil & Multi-Layer Sachets',
    isPlastic: true,
    destination: 'Pooled for Cement Kiln Co-Processing or Plastic-to-Road Plant',
    prepTip: 'Keep wrappers dry and collect in your kitchen MLP pouch for weekly RDF pooling.',
    speedImpact: 'Captures low-value wrappers that informal ragpickers leave behind for landfills.',
  },
  {
    item: 'Newspaper',
    keywords: ['newspaper', 'magazine', 'notebook', 'paper', 'cardboard', 'amazon box'],
    bin: 'Blue Dry Recyclable Bin',
    binKey: 'DRY',
    category: 'Dry Recyclable',
    subType: 'Cardboard & Paper',
    isPlastic: false,
    destination: 'Direct to Verified Paper Mill via EcoLoop Recyclers',
    prepTip: 'Keep flat and dry away from rain or wet kitchen moisture.',
    speedImpact: 'Cuts sorting time by 3x and unlocks highest mill grade payout.',
  },
  {
    item: 'Broken Ceramic',
    keywords: ['ceramic', 'cup', 'mug', 'plate', 'pottery', 'diya'],
    bin: 'Red Residual / Inert Bin (Wrap Safely)',
    binKey: 'HAZARDOUS',
    category: 'Mixed/Contaminated',
    subType: 'Unsegregated Wet-Dry',
    isPlastic: false,
    destination: 'Wrapped Inert Disposal / Construction Fill (Cannot melt with glass)',
    prepTip: 'Wrap sharp edges in old newspaper and label "Broken Ceramic" to protect waste handlers.',
    speedImpact: 'Protects glass recycling batches from high-melting-point ceramic contamination.',
  },
];

export const PICKUP_STEPS = [
  'Requested',
  'Recycler Assigned',
  'Truck En Route',
  'Picked Up & Verified',
];
