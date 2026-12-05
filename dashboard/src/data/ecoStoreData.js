export const ECO_STORE_FILTER_TABS = [
  { id: 'All', labelKey: 'store.catAll', fallback: 'All' },
  { id: 'Mega Tech Rewards', labelKey: 'store.catMegaTech', fallback: 'Mega Tech Rewards' },
  { id: 'Bulk Society & Office', labelKey: 'store.catBulkKits', fallback: 'Bulk Society & Office' },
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

export const ECO_CRAFT_FALLBACK_PHOTO =
  'https://images.pexels.com/photos/7852355/pexels-photo-7852355.jpeg?auto=compress&cs=tinysrgb&w=600';

const pexelsPhoto = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=600`;

const unsplashPhoto = (photoId) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=600&q=80`;

function item(
  id,
  name,
  category,
  points,
  priceInr,
  uses,
  partner,
  imageUrl,
  isEcoEssential = false,
  flags = {},
) {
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
    isMegaTech: Boolean(flags.isMegaTech),
    isBulkSociety: Boolean(flags.isBulkSociety),
    isCorporateKit: Boolean(flags.isCorporateKit),
    csrSponsor: flags.csrSponsor || null,
    imageUrl,
    thumbnail: imageUrl,
  };
}

export const ECO_STORE_PRODUCTS = [
  // Category 1: Eco-Friendly Bars & Care — From Our Side (10 Items — ALL Under ₹200)
  item('bar-1', 'pH-Balanced Solid Shampoo Bar', 'Eco-Friendly Bars & Care', 190, 180, 'Replaces 2–3 plastic shampoo bottles; lasts 50–80 washes.', 'EarthLather Co.', pexelsPhoto(7262414), true),
  item('bar-2', 'Neem & Tulsi Bathing Soap Bar (Paper-Wrapped)', 'Eco-Friendly Bars & Care', 100, 95, 'Zero-plastic daily body wash without liquid bottles.', 'EarthLather Co.', pexelsPhoto(7852737), true),
  item('bar-3', 'Charcoal & Clay Solid Face Wash Bar', 'Eco-Friendly Bars & Care', 160, 150, 'Daily facial cleanser that replaces plastic face-wash tubes.', 'EarthLather Co.', unsplashPhoto('photo-1638131164194-9f212bc5b54a'), true),
  item('bar-4', 'Slotted Bamboo Soap & Shampoo Draining Tray', 'Eco-Friendly Bars & Care', 110, 99, 'Keeps solid bars dry in the shower so they last longer.', 'GreenWeave Craft', pexelsPhoto(33163129), true),
  item('bar-5', 'Traditional Herbal Hair Wash Powder (Reetha, Shikakai, Amla)', 'Eco-Friendly Bars & Care', 130, 120, 'Mix with water into a natural zero-plastic hair cleanser.', 'Ghaziabad Herb Collective', unsplashPhoto('photo-1666818398897-381dd5eb9139'), true),
  item('bar-6', 'Solid Lemon Dishwashing Bar', 'Eco-Friendly Bars & Care', 90, 85, 'Cleans kitchen utensils without plastic dish-gel bottles.', 'EarthLather Co.', unsplashPhoto('photo-1652607779025-55e89f9fcfe0'), true),
  item('bar-7', 'Biodegradable Bamboo Toothbrush (Pack of 2)', 'Eco-Friendly Bars & Care', 110, 99, 'Everyday brushing with a compostable bamboo handle.', 'EcoRoots India', pexelsPhoto(7055289), true),
  item('bar-8', 'Natural Loofah Kitchen Scrub Pad (Set of 2)', 'Eco-Friendly Bars & Care', 80, 75, 'Plastic-free scrubber for washing dishes and pans.', 'Gramin Fibre Co.', unsplashPhoto('photo-1649073005971-37babef31983'), true),
  item('bar-9', 'Reusable Cotton Produce & Grocery Bag', 'Eco-Friendly Bars & Care', 100, 90, 'Replaces single-use polythene bags at vegetable markets.', 'ReThread NGO', unsplashPhoto('photo-1584473457406-6240486418e9'), true),
  item('bar-10', 'Stainless Steel Reusable Straw + Brush Kit', 'Eco-Friendly Bars & Care', 120, 110, 'Reusable drinking straw for juices and shakes.', 'ZeroSip Collective', pexelsPhoto(6312717), true),

  // Category 2: Decorative Items (10 Items)
  item('dec-1', 'Upcycled Glass Bottle Fairy Lamp', 'Decorative', 250, 220, 'Warm bedside night lamp or balcony decor.', 'GreenCraft Studio', unsplashPhoto('photo-1576140704600-4c5b591c3e01')),
  item('dec-2', 'Rolled Newspaper Wall Clock', 'Decorative', 280, 250, 'Lightweight wall clock for study rooms or living rooms.', 'Kagzi Makers', pexelsPhoto(277371)),
  item('dec-3', 'Jute-Wrapped Glass Flower Vase', 'Decorative', 160, 140, 'Holds fresh or dried flowers on tables and shelves.', 'EcoWeave Artisans', unsplashPhoto('photo-1700721027942-6de825edcc68')),
  item('dec-4', 'Tin-Can Punched Lantern', 'Decorative', 140, 120, 'Decorative tealight candle holder for evenings and festivals.', 'MetalReborn NCR', unsplashPhoto('photo-1704627172826-b73a778b9351')),
  item('dec-5', 'Bottle-Cap Mosaic Wall Frame', 'Decorative', 190, 170, 'Colorful wall art for bedrooms or hallways.', 'PolyReborn India', unsplashPhoto('photo-1513519245088-0e12902e5a38')),
  item('dec-6', 'Upcycled Denim Cushion Cover', 'Decorative', 210, 190, 'Durable, washable cover for sofa or bed pillows.', 'ReThread NGO', unsplashPhoto('photo-1568634045834-fe08ebaef31d')),
  item('dec-7', 'Cardboard Geometric Mini Wall Shelf', 'Decorative', 240, 210, 'Holds small toys, keys, or lightweight figurines.', 'Kagzi Makers', unsplashPhoto('photo-1656811186271-f32154324cbf')),
  item('dec-8', 'Painted Mason Jar Candle Holder', 'Decorative', 120, 110, 'Tabletop mood lighting for dining or study desks.', 'GreenCraft Studio', unsplashPhoto('photo-1572726729207-a78d6feb18d7')),
  item('dec-9', 'Paper-Mache Entryway Bowl', 'Decorative', 130, 120, 'Keeps house keys, coins, and watches in one place.', 'Shilp Craft Wing', pexelsPhoto(29312155)),
  item('dec-10', 'Scrap-Wood Photo Clip Stand', 'Decorative', 110, 99, 'Displays family photos or daily reminder cards on a desk.', 'UrbanUpcycle Co.', unsplashPhoto('photo-1634970064884-88918a3be8c8')),

  // Category 3: Stationery Items (10 Items)
  item('sta-1', 'Recycled Paper Spiral Notebook (Set of 2)', 'Stationery', 130, 120, 'Daily school notes, homework, and journaling.', 'Kagzi Upcycle Collective', 'https://images.pexels.com/photos/163031/table-wood-record-notebook-163031.jpeg?auto=compress&cs=tinysrgb&w=600'),
  item('sta-2', 'Plantable Seed-Paper Pencils (Pack of 10)', 'Stationery', 100, 95, 'Everyday writing; plant the stub to grow herbs.', 'SeedWrite India', unsplashPhoto('photo-1577226223550-3ded0358e870')),
  item('sta-3', 'Upcycled Newspaper Pen Stand', 'Stationery', 90, 80, 'Organizes pens, scissors, and rulers on a study desk.', 'Kagzi Makers', unsplashPhoto('photo-1751107807635-a2ac6035e8dd')),
  item('sta-4', 'Cardboard Multi-Slot Desk Organizer', 'Stationery', 170, 150, 'Holds notebooks, folders, and sticky notes neatly.', 'Kagzi Upcycle Collective', unsplashPhoto('photo-1639917290489-4a4eb2a6aa3a')),
  item('sta-5', 'Upcycled Denim Pencil Pouch', 'Stationery', 140, 130, 'Carries pens, erasers, and geometry tools to school.', 'ReThread NGO', unsplashPhoto('photo-1517237284472-3b62e4863e4b')),
  item('sta-6', 'Recycled Kraft Sticky Note Cube', 'Stationery', 80, 70, 'Quick study reminders and textbook bookmarks.', 'Kagzi Upcycle Collective', unsplashPhoto('photo-1542626991-cbc4e32524cc')),
  item('sta-7', 'Magazine-Collage Bookmark Set (5 pcs)', 'Stationery', 60, 50, 'Marks pages in textbooks and storybooks.', 'Student Eco Club', unsplashPhoto('photo-1527176930608-09cb256ab504')),
  item('sta-8', 'Painted Tin-Can Desk Caddy', 'Stationery', 110, 99, 'Stores paintbrushes, markers, and craft supplies.', 'MetalReborn NCR', unsplashPhoto('photo-1767116291082-8a34a33554d9')),
  item('sta-9', 'Recycled Paper Weekly Study Planner', 'Stationery', 130, 120, 'Tracks daily school tasks and exam schedules.', 'Kagzi Upcycle Collective', unsplashPhoto('photo-1518082091569-ccaa5d0c845a')),
  item('sta-10', 'Handmade Cotton-Rag Sketchbook', 'Stationery', 180, 160, 'Drawing, watercolor painting, and school art projects.', 'Kagzi Makers', unsplashPhoto('photo-1647966719678-bdbd66901c71')),

  // Category 4: Plant Pots (10 Items)
  item('pot-1', 'Woven HDPE Plastic Bottle Planter', 'Plant Pots', 170, 150, 'Growing indoor money plants or desk succulents.', 'EcoWeave Artisans', unsplashPhoto('photo-1614597408749-ed5e0f4f3dc7')),
  item('pot-2', 'Self-Watering 2L Bottle Herb Pot', 'Plant Pots', 120, 110, 'Growing mint, coriander, or tulsi on kitchen windowsills.', 'GreenRoof Guild', unsplashPhoto('photo-1646983205802-0adf649e4a5a')),
  item('pot-3', 'Painted Tin-Can Balcony Pot', 'Plant Pots', 110, 99, 'Compact pot for small flowering plants on railings.', 'MetalReborn NCR', unsplashPhoto('photo-1635184494625-f2f8c8c0c9e7')),
  item('pot-4', 'Coconut-Shell Hanging Planter', 'Plant Pots', 150, 135, 'Hanging trailing plants in balconies or verandas.', 'CoirCraft Studio', unsplashPhoto('photo-1633594308237-3dcfa56b4e69')),
  item('pot-5', 'Glass Jar Hydroponic Planter', 'Plant Pots', 140, 125, 'Growing bamboo or pothos cuttings in water indoors.', 'GreenCraft Studio', unsplashPhoto('photo-1639714795325-8d693145b44d')),
  item('pot-6', 'Upcycled Ceramic Mug Succulent Pot', 'Plant Pots', 130, 115, 'Mini desk planter for cacti or small succulents.', 'ClayAgain Co.', unsplashPhoto('photo-1584643120673-423e99e581d4')),
  item('pot-7', 'Recycled Plastic Wall-Pocket Planter', 'Plant Pots', 160, 145, 'Vertical balcony gardening for herbs and flowers.', 'PolyReborn India', unsplashPhoto('photo-1707586387441-c6657a1dfeae')),
  item('pot-8', 'Newspaper-Pulp Seed Starter Pots (Set of 6)', 'Plant Pots', 90, 80, 'Starting vegetable seeds; plant directly into soil.', 'Kagzi Makers', unsplashPhoto('photo-1466692476868-aef1dfb1e735')),
  item('pot-9', 'Old Tyre Painted Garden Planter (Mini)', 'Plant Pots', 220, 195, 'Sturdy outdoor planter for terrace or courtyard plants.', 'UrbanUpcycle Co.', unsplashPhoto('photo-1583896032413-005a00448e45')),
  item('pot-10', 'Bamboo-Cut Tabletop Planter', 'Plant Pots', 150, 140, 'Natural tabletop pot for indoor air-purifying plants.', 'GreenWeave Craft', unsplashPhoto('photo-1780926539617-c023d009c7e7')),

  // Category 5: Bags & Daily Utility (6 Items)
  item('bag-1', 'Upcycled Fabric & Denim Tote Bag', 'Bags & Utility', 190, 175, 'Carrying books, lunchboxes, or daily shopping.', 'ReThread NGO', pexelsPhoto(17836626)),
  item('bag-2', 'Recycled Chip-Wrapper (MLP) Coaster Set (4 pcs)', 'Bags & Utility', 130, 120, 'Protects tables from hot tea and coffee mugs.', 'PolyReborn India', unsplashPhoto('photo-1519645480282-2bcc997ba3b0')),
  item('bag-3', 'Braided Old T-Shirt Door Mat', 'Bags & Utility', 180, 165, 'Washable, absorbent mat for bedroom or balcony doors.', 'ReThread NGO', pexelsPhoto(6707628)),
  item('bag-4', 'Upcycled Glass Spice Storage Jars (Set of 3)', 'Bags & Utility', 150, 140, 'Airtight kitchen storage for spices, lentils, or dry fruits.', 'GreenCraft Studio', unsplashPhoto('photo-1621318551436-68573392fd5c')),
  item('bag-5', 'Scrap-Fabric Kitchen Apron', 'Bags & Utility', 190, 180, 'Protects clothes during cooking or art & craft projects.', 'ReThread NGO', pexelsPhoto(8176607)),
  item('bag-6', 'Recycled Plastic Multipurpose Storage Basket', 'Bags & Utility', 200, 185, 'Organizes toys, laundry clips, or bathroom toiletries.', 'UrbanUpcycle Co.', unsplashPhoto('photo-1793281522539-8f76e2632b0e')),

  // Category 6: Mega Tech Rewards (CSR & Points Milestones)
  item(
    'tech-1',
    'TWS Bluetooth Earbuds (Zero-Plastic Pack)',
    'Mega Tech Rewards',
    1200,
    1199,
    'Earbuds milestone reward sponsored via clean-segregation Eco-Points.',
    'Cyclie Rewards Pool',
    unsplashPhoto('photo-1572569511254-d8f925fe2cbb'),
    false,
    { isMegaTech: true, csrSponsor: 'NCR CleanTech CSR Fund' },
  ),
  item(
    'tech-2',
    'Studio Over-Ear Wireless Headphones',
    'Mega Tech Rewards',
    2000,
    1999,
    '30h wireless headphones unlocked by consistent 4-bin sorting & compost streaks.',
    'Cyclie Rewards Pool',
    unsplashPhoto('photo-1505740420928-5e560c06d30e'),
    false,
    { isMegaTech: true, csrSponsor: 'GreenMetro Corporate CSR' },
  ),
  item(
    'tech-3',
    'Recycled-Shell Silent Wireless Mouse',
    'Mega Tech Rewards',
    900,
    899,
    'Rechargeable silent mouse in recycled ABS housing for students and home offices.',
    'Cyclie Rewards Pool',
    unsplashPhoto('photo-1527864550417-7fd91fc51a46'),
    false,
    { isMegaTech: true, csrSponsor: 'EcoCampus India CSR' },
  ),

  // Society & Corporate Bulk Kits
  item(
    'bulk-1',
    '4-Way Color-Coded Society Bin Station (4 × 120L)',
    'Bags & Utility',
    2400,
    2299,
    'Heavy-duty Wet, Dry, Sanitary & Hazardous segregation station for towers and lobbies.',
    'Cyclie Municipal Supply',
    unsplashPhoto('photo-1790579941313-29964bfd626a'),
    false,
    { isBulkSociety: true, isCorporateKit: true },
  ),
  item(
    'bulk-2',
    'Society Garden & Terrace Aerator Compost Kit (50 kg)',
    'Plant Pots',
    1400,
    1299,
    'Breathable 50 kg rotary drum + cocopeat booster for apartment kitchen waste.',
    'GreenRoof Guild',
    unsplashPhoto('photo-1466692476868-aef1dfb1e735'),
    false,
    { isBulkSociety: true },
  ),
  item(
    'bulk-3',
    'Zero-Waste Employee & Event Eco Kit (Pack of 10)',
    'Bags & Utility',
    1800,
    1750,
    'Bulk pack of 10 upcycled denim totes, seed-paper pens & solid care bars for CSR gifting.',
    'ReThread NGO + SeedWrite',
    pexelsPhoto(17836626),
    false,
    { isCorporateKit: true },
  ),
];

export const INDIVIDUAL_EARN_ACTIONS = [
  {
    id: 'four-way',
    labelKey: 'earn.a2Label',
    label: '4-Way Home Sorting (Wet, Dry, Sanitary, Hazardous)',
    shortLabel: '4-Way Home Sorting',
    points: 30,
    badgeBg: 'bg-[#E6F9FA]',
    description: 'Upload a clear photo of your 4 segregated home bins before handover.',
  },
  {
    id: 'compost-pit',
    labelKey: 'earn.a6Label',
    label: 'Vegetable Peel Compost Pit',
    shortLabel: 'Compost Pit',
    points: 30,
    badgeBg: 'bg-[#DCFCE7]',
    description: 'Upload a photo of your balcony bin, khamba pot, or garden kitchen compost pit.',
  },
  {
    id: 'ditch-sachets',
    labelKey: 'earn.a5Label',
    label: 'Ditch Sachets (Refillable Bottle or Solid Bar)',
    shortLabel: 'Ditch Sachets',
    points: 20,
    badgeBg: 'bg-[#FDE68A]',
    description: 'Upload a photo showing your refill bottle, solid shampoo bar, or plastic-free soap bar.',
  },
];

export const SOCIETY_RESIDENT_REDEMPTIONS = [
  { id: 'RED-408', flat: 'Tower B • 704', item: 'Solid Shampoo Bar', pointsUsed: 190, date: 'Today' },
  { id: 'RED-407', flat: 'Tower A • 302', item: 'Seed-Paper Pencils (10)', pointsUsed: 100, date: 'Yesterday' },
  { id: 'RED-406', flat: 'Tower C • 1105', item: 'Upcycled Denim Tote Bag', pointsUsed: 190, date: '2 days ago' },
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
