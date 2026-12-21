// ============================================
// Site content: products, enquiry settings and the market advisor's notes.
// Edit this file to change what the page shows.
// ============================================

window.HANVIKA = {
  // Where the enquiry form sends to. The site has no server, so "Send enquiry"
  // opens the visitor's email app with everything filled in, addressed here.
  // Set this to the business inbox before going live.
  enquiryEmail: '',

  categories: [
    { id: 'all', label: 'All produce' },
    { id: 'fruit', label: 'Fruits' },
    { id: 'vegetable', label: 'Vegetables' },
    { id: 'dried', label: 'Dried & Dehydrated' },
  ],

  products: [
    { id: 'mango', name: 'Mango', cat: 'fruit', blurb: 'A much-loved tropical fruit', pack: 'Cartons' },
    { id: 'banana', name: 'Banana', cat: 'fruit', blurb: 'A versatile everyday staple', pack: 'Cartons' },
    { id: 'pomegranate', name: 'Pomegranate', cat: 'fruit', blurb: 'Ruby arils, whole and vibrant', pack: 'Cartons' },
    { id: 'grapes', name: 'Grapes', cat: 'fruit', blurb: 'A naturally sweet table fruit', pack: 'Punnets / cartons' },
    { id: 'papaya', name: 'Papaya', cat: 'fruit', blurb: 'Tropical fruit for global tables', pack: 'Cartons' },
    { id: 'coconut', name: 'Coconut', cat: 'fruit', blurb: 'A versatile tropical produce', pack: 'Mesh bags / cartons' },
    { id: 'pineapple', name: 'Pineapple', cat: 'fruit', blurb: 'A bright tropical favourite', pack: 'Cartons' },
    { id: 'lemon', name: 'Lemon', cat: 'fruit', blurb: 'Fresh citrus for many cuisines', pack: 'Mesh bags / cartons' },
    { id: 'ginger', name: 'Fresh Ginger', cat: 'vegetable', blurb: 'Aromatic, firm and fresh', pack: 'Cartons / mesh bags' },
    { id: 'onion', name: 'Onion', cat: 'vegetable', blurb: 'A kitchen essential, worldwide', pack: 'Mesh bags' },
    { id: 'potato', name: 'Potato', cat: 'vegetable', blurb: 'A dependable everyday staple', pack: 'Mesh / jute bags' },
    { id: 'tomato', name: 'Tomato', cat: 'vegetable', blurb: 'Bright, juicy and versatile', pack: 'Crates / cartons' },
    { id: 'garlic', name: 'Garlic', cat: 'vegetable', blurb: 'Full-flavoured whole bulbs', pack: 'Mesh bags / cartons' },
    { id: 'green-chilli', name: 'Green Chilli', cat: 'vegetable', blurb: 'Fresh heat for every cuisine', pack: 'Cartons' },
    { id: 'carrot', name: 'Carrot', cat: 'vegetable', blurb: 'Crisp, sweet and colourful', pack: 'Cartons / bags' },
    { id: 'seasonal-vegetables', name: 'Seasonal Vegetables', cat: 'vegetable', blurb: 'Okra, brinjal, drumstick & more', pack: 'As required' },
    { id: 'dried-ginger', name: 'Dried Ginger', cat: 'dried', blurb: 'Slices & powder', pack: 'Bags / cartons' },
    { id: 'dried-tomato', name: 'Dried Tomato', cat: 'dried', blurb: 'Slices & powder', pack: 'Bags / cartons' },
    { id: 'dried-banana', name: 'Dried Banana', cat: 'dried', blurb: 'Slices & powder', pack: 'Bags / cartons' },
  ],

  roles: ['Importer', 'Wholesaler / distributor', 'Retail chain', 'Food processor', 'Other'],

  // Market advisor: a curated starting point per region (no AI or server).
  // Each market points at a region; each region lists products with a reason.
  markets: {
    'UAE': { region: 'gulf', port: 'Jebel Ali or Khalifa Port' },
    'Saudi Arabia': { region: 'gulf', port: 'Jeddah Islamic Port or King Abdulaziz Port, Dammam' },
    'Qatar': { region: 'gulf', port: 'Hamad Port' },
    'United Kingdom': { region: 'europe', port: 'London Gateway, Felixstowe or Southampton' },
    'Netherlands': { region: 'europe', port: 'Rotterdam' },
    'Germany': { region: 'europe', port: 'Hamburg or Bremerhaven' },
    'Singapore': { region: 'sea', port: 'Port of Singapore' },
    'Malaysia': { region: 'sea', port: 'Port Klang or Penang' },
    'USA': { region: 'na', port: 'New York/New Jersey, Savannah or Los Angeles' },
    'Canada': { region: 'na', port: 'Vancouver, Montreal or Toronto (air)' },
    'Australia': { region: 'oceania', port: 'Sydney, Melbourne or Fremantle' },
    'New Zealand': { region: 'oceania', port: 'Auckland' },
  },

  regions: {
    gulf: {
      intro: 'Gulf markets have steady year-round demand from South Asian communities, hypermarkets and foodservice, with short sea transit from India’s west coast.',
      products: [
        ['mango', 'Indian mango varieties are a seasonal highlight in Gulf retail and hospitality; ripeness stage and variety should match the sales channel.'],
        ['onion', 'A staple across Arab and South Asian cooking, supporting high-volume retail and catering demand. Agree bulb size and skin condition upfront.'],
        ['pomegranate', 'Suits fresh fruit retail, juice outlets and Middle Eastern salads; consistent colour and aril quality drive repeat orders.'],
        ['green-chilli', 'Constant demand from restaurants and South Asian households; freshness and stem condition matter on arrival.'],
        ['lemon', 'Used widely in marinades, beverages and home cooking; confirm preferred size, colour and juice content.'],
      ],
      docs: 'Confirm phytosanitary, food-import registration and labelling rules (often Arabic labels) with the importer and local authorities before dispatch.',
    },
    europe: {
      intro: 'European buyers value consistency, traceability and residue compliance. Specialist importers and ethnic retail are a natural entry point for Indian produce.',
      products: [
        ['mango', 'Indian mangoes have a loyal following in UK and EU ethnic and premium retail during the season; air freight is common for top grades.'],
        ['pomegranate', 'Popular for fresh retail and ready-to-eat arils; appearance and internal quality must be consistent.'],
        ['grapes', 'Indian table grapes fill a counter-season window in European supermarkets; residue compliance is critical.'],
        ['ginger', 'Demand from food processors, juice bars and Asian retail; agree cleanliness, size and moisture specifications.'],
        ['dried-ginger', 'Dried slices and powder suit spice blenders and processors, with lower freight sensitivity than fresh produce.'],
      ],
      docs: 'Check EU/UK maximum residue limits, plant health certificates and pre-notification rules with the importer; some products need specific inspections.',
    },
    sea: {
      intro: 'Southeast Asian hubs import a wide variety of fresh produce for multicultural retail and foodservice, with relatively short reefer transit from Indian east-coast ports.',
      products: [
        ['onion', 'Indian onions are a long-standing staple in Singapore and Malaysian wholesale markets; size grading and dryness matter.'],
        ['potato', 'Steady wholesale and foodservice demand; agree variety, size and skin finish for the buyer’s channel.'],
        ['mango', 'Indian varieties appeal to South Asian communities and premium retail in season.'],
        ['coconut', 'Used in cooking, beverages and desserts across the region; husk type and maturity to be agreed.'],
        ['seasonal-vegetables', 'Okra, drumstick and brinjal serve Indian restaurants and grocery stores; mixed loads can be discussed.'],
      ],
      docs: 'Confirm import permits, phytosanitary certificates and any food-safety registration (for example with the Singapore Food Agency) before shipping.',
    },
    na: {
      intro: 'North American demand for Indian produce is led by South Asian grocery chains and food processors; market access rules vary by product, so dried products are often the easiest start.',
      products: [
        ['dried-ginger', 'Dried slices and powder suit spice, tea and supplement manufacturers, and avoid fresh-produce entry restrictions.'],
        ['dried-tomato', 'Used by food processors, seasoning blenders and ready-meal producers.'],
        ['dried-banana', 'Fits snack, cereal and baking applications in natural-food channels.'],
        ['mango', 'Indian mangoes have strong demand in season, but entry usually requires an approved treatment such as irradiation — plan this with the importer.'],
        ['ginger', 'Fresh ginger is used by grocery and processing buyers; confirm admissibility and specifications first.'],
      ],
      docs: 'Check product admissibility with USDA APHIS or the CFIA, FDA facility registration and prior notice (USA), and labelling rules before committing to a shipment.',
    },
    oceania: {
      intro: 'Australia and New Zealand have some of the world’s strictest biosecurity rules, so processed and dried products are usually the most practical starting point.',
      products: [
        ['dried-ginger', 'Dried slices and powder serve spice blenders and natural-food retail, with simpler entry than fresh produce.'],
        ['dried-tomato', 'Suits food processors and seasoning manufacturers.'],
        ['dried-banana', 'Fits snack and health-food channels.'],
        ['mango', 'Fresh mango can be imported under specific treatment and certification conditions; check the current import conditions first.'],
        ['coconut', 'Mature dehusked coconuts may be importable under conditions; confirm with the importer.'],
      ],
      docs: 'Check BICON (Australia) or MPI import health standards (New Zealand) for each product before quoting; many fresh items need permits and treatments.',
    },
    other: {
      intro: 'We’re happy to explore new routes. These products travel well and are a practical starting point for most markets.',
      products: [
        ['onion', 'One of India’s most widely exported vegetables, with long shelf life in ventilated containers.'],
        ['mango', 'A flagship Indian fruit with demand wherever South Asian communities and premium retail exist.'],
        ['pomegranate', 'Good keeping quality and broad retail appeal.'],
        ['ginger', 'Fresh ginger suits retail, foodservice and processors.'],
        ['dried-ginger', 'Dried products ship easily and face fewer entry restrictions.'],
      ],
      docs: 'Confirm phytosanitary, customs and food-import requirements with the importer and local authorities before dispatch.',
    },
  },

  roleTips: {
    'Importer': 'As an importer, start with a trial shipment of two or three products to check quality, packing and transit time before moving to regular containers.',
    'Wholesaler / distributor': 'For wholesale, mixed reefer loads can spread risk across products; agree grading so lots stay consistent week to week.',
    'Retail chain': 'For retail, agree pack sizes, labelling and barcodes early, and plan supply around the main seasons.',
    'Food processor': 'For processing, dried slices and powders, or bulk fresh produce graded for processing, can lower your landed cost.',
    'Other': 'Tell us how you plan to sell the produce and we’ll suggest a practical first order.',
  },
};
