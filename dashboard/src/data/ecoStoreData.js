export const ECO_STORE_FILTER_TABS = [
  { id: 'All', labelKey: 'store.catAll', fallback: 'All' },
  { id: 'Eco-Friendly (Under ₹200)', labelKey: 'store.catUnder200', fallback: 'Eco-Friendly (Under ₹200)' },
  { id: 'Decorative', labelKey: 'store.catDecorative', fallback: 'Decorative' },
  { id: 'Stationery', labelKey: 'store.catStationery', fallback: 'Stationery' },
  { id: 'Plant Pots', labelKey: 'store.catPlanters', fallback: 'Plant Pots' },
  { id: 'Bags & Utility', labelKey: 'store.catBagsUtility', fallback: 'Bags & Utility' },
  { id: 'Community Made', labelKey: 'store.communityMadeBadge', fallback: 'Community Made' },
];

export const PUBLISH_CATEGORY_OPTIONS = [
  'Decorative',
  'Stationery',
  'Plant Pots',
  'Eco-Friendly Bars & Care',
  'Bags & Utility',
];

const CATEGORY_ARTWORK_PALETTE = {
  'Eco-Friendly Bars & Care': { bg: '#ECFEFF', primary: '#06B6D4', secondary: '#22C55E', stroke: '#0E7490' },
  Decorative: { bg: '#FFF7ED', primary: '#F97316', secondary: '#FACC15', stroke: '#C2410C' },
  Stationery: { bg: '#F0F9FF', primary: '#38BDF8', secondary: '#FACC15', stroke: '#0369A1' },
  'Plant Pots': { bg: '#F0FDF4', primary: '#22C55E', secondary: '#F97316', stroke: '#15803D' },
  'Bags & Utility': { bg: '#FEFCE8', primary: '#FACC15', secondary: '#06B6D4', stroke: '#A16207' },
};

function makeProductSvgThumb(title, category, variantIdx = 0) {
  const pal = CATEGORY_ARTWORK_PALETTE[category] || CATEGORY_ARTWORK_PALETTE.Decorative;
  const shortTitle = title.length > 28 ? `${title.slice(0, 26)}…` : title;
  const safeText = shortTitle.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  let illustration = '';
  if (category === 'Eco-Friendly Bars & Care') {
    illustration = variantIdx % 2 === 0
      ? `<rect x="108" y="34" width="104" height="62" rx="14" fill="${pal.primary}" stroke="#0F172A" stroke-width="2.5"/><rect x="120" y="46" width="80" height="38" rx="8" fill="#FFFFFF" opacity="0.28"/><circle cx="222" cy="48" r="10" fill="${pal.secondary}" stroke="#0F172A" stroke-width="2"/><circle cx="98" cy="76" r="8" fill="#FACC15" stroke="#0F172A" stroke-width="2"/>`
      : `<rect x="94" y="64" width="132" height="22" rx="8" fill="#FACC15" stroke="#0F172A" stroke-width="2.5"/><rect x="108" y="36" width="38" height="28" rx="6" fill="${pal.secondary}" stroke="#0F172A" stroke-width="2"/><rect x="166" y="36" width="38" height="28" rx="6" fill="${pal.primary}" stroke="#0F172A" stroke-width="2"/>`;
  } else if (category === 'Decorative') {
    illustration = variantIdx % 2 === 0
      ? `<path d="M138 30 h44 l8 62 c0 8 -8 12 -30 12 s-30 -4 -30 -12 z" fill="${pal.primary}" stroke="#0F172A" stroke-width="2.5"/><circle cx="160" cy="64" r="16" fill="${pal.secondary}" stroke="#0F172A" stroke-width="2"/><circle cx="160" cy="64" r="6" fill="#FFFFFF"/>`
      : `<rect x="112" y="28" width="96" height="72" rx="12" fill="#FFFFFF" stroke="#0F172A" stroke-width="2.5"/><circle cx="145" cy="58" r="14" fill="${pal.primary}"/><rect x="165" y="44" width="28" height="28" rx="6" fill="${pal.secondary}"/>`;
  } else if (category === 'Stationery') {
    illustration = variantIdx % 2 === 0
      ? `<rect x="110" y="28" width="76" height="74" rx="8" fill="${pal.primary}" stroke="#0F172A" stroke-width="2.5"/><line x1="126" y1="46" x2="174" y2="46" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/><line x1="126" y1="60" x2="174" y2="60" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/><rect x="196" y="34" width="14" height="66" rx="4" fill="${pal.secondary}" stroke="#0F172A" stroke-width="2"/>`
      : `<rect x="104" y="34" width="112" height="62" rx="10" fill="${pal.secondary}" stroke="#0F172A" stroke-width="2.5"/><rect x="120" y="46" width="80" height="38" rx="6" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/><circle cx="190" cy="65" r="7" fill="${pal.primary}"/>`;
  } else if (category === 'Plant Pots') {
    illustration = `<path d="M122 56 h76 l-10 46 h-56 z" fill="${pal.secondary}" stroke="#0F172A" stroke-width="2.5"/><path d="M160 56 V28" stroke="#15803D" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="142" cy="36" rx="16" ry="9" transform="rotate(-24 142 36)" fill="${pal.primary}" stroke="#0F172A" stroke-width="2"/><ellipse cx="178" cy="36" rx="16" ry="9" transform="rotate(24 178 36)" fill="${pal.primary}" stroke="#0F172A" stroke-width="2"/>`;
  } else {
    illustration = `<path d="M120 48 h80 l8 54 h-96 z" fill="${pal.primary}" stroke="#0F172A" stroke-width="2.5"/><path d="M140 48 c0 -18 40 -18 40 0" fill="none" stroke="#0F172A" stroke-width="3"/><circle cx="160" cy="74" r="14" fill="${pal.secondary}" stroke="#0F172A" stroke-width="2"/>`;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="168" viewBox="0 0 320 168"><rect width="320" height="168" fill="${pal.bg}"/><circle cx="44" cy="38" r="24" fill="#FFFFFF" opacity="0.7"/><circle cx="276" cy="120" r="28" fill="#FFFFFF" opacity="0.6"/>${illustration}<text x="160" y="144" font-family="sans-serif" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#0F172A">${safeText}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function item(id, name, category, points, priceInr, uses, partner, idx, isEcoEssential = false) {
  return {
    id,
    name,
    category,
    points,
    priceInr,
    uses,
    partner,
    isEcoEssential,
    isUserPublished: false,
    thumbnail: makeProductSvgThumb(name, category, idx),
  };
}

export const ECO_STORE_PRODUCTS = [
  // Category 1: Eco-Friendly Bars & Care — From Our Side (10 Items — ALL Under ₹200)
  item('bar-1', 'pH-Balanced Solid Shampoo Bar', 'Eco-Friendly Bars & Care', 190, 180, 'Replaces 2–3 plastic shampoo bottles; lasts 50–80 washes.', 'EarthLather Co.', 0, true),
  item('bar-2', 'Neem & Tulsi Bathing Soap Bar (Paper-Wrapped)', 'Eco-Friendly Bars & Care', 100, 95, 'Zero-plastic daily body wash without liquid bottles.', 'EarthLather Co.', 1, true),
  item('bar-3', 'Charcoal & Clay Solid Face Wash Bar', 'Eco-Friendly Bars & Care', 160, 150, 'Daily facial cleanser that replaces plastic face-wash tubes.', 'EarthLather Co.', 2, true),
  item('bar-4', 'Slotted Bamboo Soap & Shampoo Draining Tray', 'Eco-Friendly Bars & Care', 110, 99, 'Keeps solid bars dry in the shower so they last longer.', 'GreenWeave Craft', 3, true),
  item('bar-5', 'Traditional Herbal Hair Wash Powder (Reetha, Shikakai, Amla)', 'Eco-Friendly Bars & Care', 130, 120, 'Mix with water into a natural zero-plastic hair cleanser.', 'Ghaziabad Herb Collective', 4, true),
  item('bar-6', 'Solid Lemon Dishwashing Bar', 'Eco-Friendly Bars & Care', 90, 85, 'Cleans kitchen utensils without plastic dish-gel bottles.', 'EarthLather Co.', 5, true),
  item('bar-7', 'Biodegradable Bamboo Toothbrush (Pack of 2)', 'Eco-Friendly Bars & Care', 110, 99, 'Everyday brushing with a compostable bamboo handle.', 'EcoRoots India', 6, true),
  item('bar-8', 'Natural Loofah Kitchen Scrub Pad (Set of 2)', 'Eco-Friendly Bars & Care', 80, 75, 'Plastic-free scrubber for washing dishes and pans.', 'Gramin Fibre Co.', 7, true),
  item('bar-9', 'Reusable Cotton Produce & Grocery Bag', 'Eco-Friendly Bars & Care', 100, 90, 'Replaces single-use polythene bags at vegetable markets.', 'ReThread NGO', 8, true),
  item('bar-10', 'Stainless Steel Reusable Straw + Brush Kit', 'Eco-Friendly Bars & Care', 120, 110, 'Reusable drinking straw for juices and shakes.', 'ZeroSip Collective', 9, true),

  // Category 2: Decorative Items (10 Items)
  item('dec-1', 'Upcycled Glass Bottle Fairy Lamp', 'Decorative', 250, 220, 'Warm bedside night lamp or balcony decor.', 'GreenCraft Studio', 0),
  item('dec-2', 'Rolled Newspaper Wall Clock', 'Decorative', 280, 250, 'Lightweight wall clock for study rooms or living rooms.', 'Kagzi Makers', 1),
  item('dec-3', 'Jute-Wrapped Glass Flower Vase', 'Decorative', 160, 140, 'Holds fresh or dried flowers on tables and shelves.', 'EcoWeave Artisans', 2),
  item('dec-4', 'Tin-Can Punched Lantern', 'Decorative', 140, 120, 'Decorative tealight candle holder for evenings and festivals.', 'MetalReborn NCR', 3),
  item('dec-5', 'Bottle-Cap Mosaic Wall Frame', 'Decorative', 190, 170, 'Colorful wall art for bedrooms or hallways.', 'PolyReborn India', 4),
  item('dec-6', 'Upcycled Denim Cushion Cover', 'Decorative', 210, 190, 'Durable, washable cover for sofa or bed pillows.', 'ReThread NGO', 5),
  item('dec-7', 'Cardboard Geometric Mini Wall Shelf', 'Decorative', 240, 210, 'Holds small toys, keys, or lightweight figurines.', 'Kagzi Makers', 6),
  item('dec-8', 'Painted Mason Jar Candle Holder', 'Decorative', 120, 110, 'Tabletop mood lighting for dining or study desks.', 'GreenCraft Studio', 7),
  item('dec-9', 'Paper-Mache Entryway Bowl', 'Decorative', 130, 120, 'Keeps house keys, coins, and watches in one place.', 'Shilp Craft Wing', 8),
  item('dec-10', 'Scrap-Wood Photo Clip Stand', 'Decorative', 110, 99, 'Displays family photos or daily reminder cards on a desk.', 'UrbanUpcycle Co.', 9),

  // Category 3: Stationery Items (10 Items)
  item('sta-1', 'Recycled Paper Spiral Notebook (Set of 2)', 'Stationery', 130, 120, 'Daily school notes, homework, and journaling.', 'Kagzi Upcycle Collective', 0),
  item('sta-2', 'Plantable Seed-Paper Pencils (Pack of 10)', 'Stationery', 100, 95, 'Everyday writing; plant the stub to grow herbs.', 'SeedWrite India', 1),
  item('sta-3', 'Upcycled Newspaper Pen Stand', 'Stationery', 90, 80, 'Organizes pens, scissors, and rulers on a study desk.', 'Kagzi Makers', 2),
  item('sta-4', 'Cardboard Multi-Slot Desk Organizer', 'Stationery', 170, 150, 'Holds notebooks, folders, and sticky notes neatly.', 'Kagzi Upcycle Collective', 3),
  item('sta-5', 'Upcycled Denim Pencil Pouch', 'Stationery', 140, 130, 'Carries pens, erasers, and geometry tools to school.', 'ReThread NGO', 4),
  item('sta-6', 'Recycled Kraft Sticky Note Cube', 'Stationery', 80, 70, 'Quick study reminders and textbook bookmarks.', 'Kagzi Upcycle Collective', 5),
  item('sta-7', 'Magazine-Collage Bookmark Set (5 pcs)', 'Stationery', 60, 50, 'Marks pages in textbooks and storybooks.', 'Student Eco Club', 6),
  item('sta-8', 'Painted Tin-Can Desk Caddy', 'Stationery', 110, 99, 'Stores paintbrushes, markers, and craft supplies.', 'MetalReborn NCR', 7),
  item('sta-9', 'Recycled Paper Weekly Study Planner', 'Stationery', 130, 120, 'Tracks daily school tasks and exam schedules.', 'Kagzi Upcycle Collective', 8),
  item('sta-10', 'Handmade Cotton-Rag Sketchbook', 'Stationery', 180, 160, 'Drawing, watercolor painting, and school art projects.', 'Kagzi Makers', 9),

  // Category 4: Plant Pots (10 Items)
  item('pot-1', 'Woven HDPE Plastic Bottle Planter', 'Plant Pots', 170, 150, 'Growing indoor money plants or desk succulents.', 'EcoWeave Artisans', 0),
  item('pot-2', 'Self-Watering 2L Bottle Herb Pot', 'Plant Pots', 120, 110, 'Growing mint, coriander, or tulsi on kitchen windowsills.', 'GreenRoof Guild', 1),
  item('pot-3', 'Painted Tin-Can Balcony Pot', 'Plant Pots', 110, 99, 'Compact pot for small flowering plants on railings.', 'MetalReborn NCR', 2),
  item('pot-4', 'Coconut-Shell Hanging Planter', 'Plant Pots', 150, 135, 'Hanging trailing plants in balconies or verandas.', 'CoirCraft Studio', 3),
  item('pot-5', 'Glass Jar Hydroponic Planter', 'Plant Pots', 140, 125, 'Growing bamboo or pothos cuttings in water indoors.', 'GreenCraft Studio', 4),
  item('pot-6', 'Upcycled Ceramic Mug Succulent Pot', 'Plant Pots', 130, 115, 'Mini desk planter for cacti or small succulents.', 'ClayAgain Co.', 5),
  item('pot-7', 'Recycled Plastic Wall-Pocket Planter', 'Plant Pots', 160, 145, 'Vertical balcony gardening for herbs and flowers.', 'PolyReborn India', 6),
  item('pot-8', 'Newspaper-Pulp Seed Starter Pots (Set of 6)', 'Plant Pots', 90, 80, 'Starting vegetable seeds; plant directly into soil.', 'Kagzi Makers', 7),
  item('pot-9', 'Old Tyre Painted Garden Planter (Mini)', 'Plant Pots', 220, 195, 'Sturdy outdoor planter for terrace or courtyard plants.', 'UrbanUpcycle Co.', 8),
  item('pot-10', 'Bamboo-Cut Tabletop Planter', 'Plant Pots', 150, 140, 'Natural tabletop pot for indoor air-purifying plants.', 'GreenWeave Craft', 9),

  // Category 5: Bags & Daily Utility (6 Items)
  item('bag-1', 'Upcycled Fabric & Denim Tote Bag', 'Bags & Utility', 190, 175, 'Carrying books, lunchboxes, or daily shopping.', 'ReThread NGO', 0),
  item('bag-2', 'Recycled Chip-Wrapper (MLP) Coaster Set (4 pcs)', 'Bags & Utility', 130, 120, 'Protects tables from hot tea and coffee mugs.', 'PolyReborn India', 1),
  item('bag-3', 'Braided Old T-Shirt Door Mat', 'Bags & Utility', 180, 165, 'Washable, absorbent mat for bedroom or balcony doors.', 'ReThread NGO', 2),
  item('bag-4', 'Upcycled Glass Spice Storage Jars (Set of 3)', 'Bags & Utility', 150, 140, 'Airtight kitchen storage for spices, lentils, or dry fruits.', 'GreenCraft Studio', 3),
  item('bag-5', 'Scrap-Fabric Kitchen Apron', 'Bags & Utility', 190, 180, 'Protects clothes during cooking or art & craft projects.', 'ReThread NGO', 4),
  item('bag-6', 'Recycled Plastic Multipurpose Storage Basket', 'Bags & Utility', 200, 185, 'Organizes toys, laundry clips, or bathroom toiletries.', 'UrbanUpcycle Co.', 5),
];

export const SEGREGATION_ACTIONS = [
  {
    id: 'four-way',
    labelKey: 'earn.a2Label',
    label: '4-Way Segregation (Wet, Dry, Sanitary, Domestic Hazardous)',
    shortLabel: '4-Way Segregation',
    points: 30,
    description: 'Full 4-bin split separating wet, clean dry, sanitary, and batteries/bulbs/expired meds.',
  },
  {
    id: 'two-way',
    labelKey: 'earn.a1Label',
    label: '2-Way Segregation (Wet + Dry for Kabadiwala)',
    shortLabel: '2-Way Segregation',
    points: 15,
    description: 'Kitchen wet scraps kept separate from clean dry paper, cardboard, and bottles.',
  },
  {
    id: 'ditch-sachets',
    labelKey: 'earn.a5Label',
    label: 'Ditch Sachets (Use Refillable Bottle or Solid Bar)',
    shortLabel: 'Ditch Sachets',
    points: 20,
    description: 'Upload a photo of your refillable bottle, bulk pack, or solid shampoo/soap/face-wash bar.',
  },
  {
    id: 'compost-pit',
    labelKey: 'earn.a6Label',
    label: 'Vegetable Peel Compost Pit',
    shortLabel: 'Compost Pit',
    points: 30,
    description: 'Upload a photo of your home, balcony, or garden compost pit for vegetable peels and kitchen scraps.',
  },
  {
    id: 'art-craft',
    labelKey: 'earn.a7Label',
    label: 'Art & Craft Reuse (Publish on Eco-Store)',
    shortLabel: 'Art & Craft Reuse',
    points: 40,
    autoPublishReward: true,
    description: 'Turn household waste into a useful or decorative item and publish it on the Eco-Store.',
  },
];

function daysAgoIso(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
}

function makeSampleThumb(title, bgHex, fourWay = true) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="120" viewBox="0 0 180 120"><rect width="180" height="120" fill="${bgHex}"/><rect x="12" y="22" width="34" height="68" rx="6" fill="#22C55E" stroke="#0F172A" stroke-width="2.5"/><rect x="52" y="22" width="34" height="68" rx="6" fill="#38BDF8" stroke="#0F172A" stroke-width="2.5"/>${
    fourWay
      ? '<rect x="92" y="22" width="34" height="68" rx="6" fill="#FACC15" stroke="#0F172A" stroke-width="2.5"/><rect x="132" y="22" width="34" height="68" rx="6" fill="#EF4444" stroke="#0F172A" stroke-width="2.5"/>'
      : '<rect x="92" y="22" width="74" height="68" rx="6" fill="#FFFFFF" stroke="#0F172A" stroke-width="2" stroke-dasharray="4 4"/>'
  }<text x="90" y="108" font-family="sans-serif" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#0F172A">${title}</text></svg>`;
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
        actionType: 'Vegetable Peel Compost Pit',
        weightKg: 1.8,
        pointsEarned: 30,
        status: 'Verified',
        thumbnail: makeSampleThumb('Home Compost Pit', '#DCFCE7', false),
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
