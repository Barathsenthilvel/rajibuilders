/* =========================================================
   RAJI BUILDERS — SITE DATA
   Edit prices, phone numbers and package details here.
   ========================================================= */

const SITE = {
  phone: "+91 63811 68613",
  phone2: "+91 70108 34231",
  whatsapp: "916381168613",
  whatsapp2: "917010834231",
  defaultMsg: "Hello Raji Builders, I would like to know more about your home construction packages and schedule a free site consultation.",
  email: "rajibuilders73@gmail.com",
  experienceYears: "30+",
  completedProjects: "200+",
};

/* Price per sqft for each package — used on cards and in the calculator.
   TODO: set your real rates. */
const PACKAGES = [
  {
    id: "standard",
    name: "Standard",
    tag: "Essential Quality",
    rate: 2699,
    highlights: [
      "Site Engineer & PM visits twice a week",
      "Sumangala / Suryadev Steel · M20 Concrete",
      "Parryware fittings up to ₹17,000 / bathroom",
      "Vitrified flooring up to ₹55 / sqft",
      "Malaysian Teak main door",
      "Asian Paints · GM switches",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    tag: "Most Popular",
    rate: 2999,
    featured: true,
    highlights: [
      "Dedicated architect throughout the project",
      "ARS Steel · M20 + RMC for roof",
      "Jaguar fittings up to ₹22,000 / bathroom",
      "Somany / Kajaria tiles up to ₹80 / sqft",
      "Ghana Teak main door · SS 304 railing",
      "Legrand switches · Orbit / Finolex wires",
    ],
  },
  {
    id: "luxury",
    name: "Ultra Luxury",
    tag: "Signature Living",
    rate: 3399,
    highlights: [
      "Project Manager visits daily",
      "TATA Steel · M25 · 1.5× reinforcement",
      "Kohler fittings up to ₹60,000 / bathroom",
      "Quartz / granite flooring up to ₹200 / sqft",
      "Designer door or steel door with digital lock",
      "Unlimited electrical points · Premium Legrand",
    ],
  },
];

/* Package-specific extra scope and exclusions data */
const PACKAGE_EXTRAS = {
  standard: {
    id: "standard",
    name: "Standard Package",
    tag: "Essential Quality",
    rate: 2699,
    roofDetail: "A chip concrete floor will be laid on the roof / with Waterproofing only side walls",
    compoundRate: 425,
    sumpRate: 30,
    included: [
      "3000 liters Septic tank",
      "4 x 16 x 7 wardrobe in bedroom and kitchen only",
      "Shelf will be made using 4 Kadapa stones per shell.",
      "A chip concrete floor will be laid on the roof / with Waterproofing only side walls",
      "Inverter connection will be provided.",
      "Basement Soil & PCC Compaction with Earth Rammer.",
      "Termite prevention treatment will be done in the basement with Antitermite Liquid",
      "Basement plastering & Apply bitumen coating."
    ],
    notIncluded: [
      { name: "Compound Wall & Gate", rate: "Rs: 425/Sq ft, & Gate", isRate: true },
      { name: "Sump", rate: "Rs: 30 /Litre", isRate: true },
      { name: "Lift", rate: "Not included in package" },
      { name: "Electricity Connection", rate: "Not included in package" },
      { name: "Grand elevation and Elevation Special Materials", rate: "Not included in package" },
      { name: "Headroom", rate: "Not included in package" }
    ]
  },
  premium: {
    id: "premium",
    name: "Premium Package",
    tag: "Most Popular",
    rate: 2999,
    featured: true,
    roofDetail: "White Cooling Tile Size TXT | Anuj | with Waterproofing only side walls.",
    compoundRate: 450,
    sumpRate: 35,
    included: [
      "3000 liters Septic tank",
      "4 x 16 x 7 wardrobe in bedroom and kitchen only",
      "Shelf will be made using 4 Kadapa stones per shell.",
      "White Cooling Tile Size TXT | Anuj | with Waterproofing only side walls.",
      "Inverter connection will be provided.",
      "Basement Soil & PCC Compaction with Earth Rammer.",
      "Termite prevention treatment will be done in the basement with Antitermite Liquid",
      "Basement plastering & Apply bitumen coating."
    ],
    notIncluded: [
      { name: "Compound Wall & Gate", rate: "Rs: 450/Sq ft,&  Gate", isRate: true },
      { name: "Sump", rate: "Rs: 35 /Litre", isRate: true },
      { name: "Lift", rate: "Not included in package" },
      { name: "Electricity Connection", rate: "Not included in package" },
      { name: "Grand elevation and Elevation Special Materials", rate: "Not included in package" },
      { name: "Headroom", rate: "Not included in package" }
    ]
  },
  luxury: {
    id: "luxury",
    name: "Ultra Luxury",
    tag: "Signature Living",
    rate: 3399,
    roofDetail: "Terrace Flooring cool tile garia | with Waterproofing",
    compoundRate: 475,
    sumpRate: 40,
    included: [
      "3000 liters Septic tank",
      "4 x 16 x 7 wardrobe in bedroom and kitchen only",
      "shelf will be made using 4 Kadapa stones per shell.",
      "Terrace Flooring cool tile garia | with Waterproofing",
      "Inverter connection will be provided.",
      "Basement Soil & PCC Compaction with Earth Rammer.",
      "Termite prevention treatment will be done in the basement with Antitermite Liquid",
      "Basement plastering & Apply bitumen coating."
    ],
    notIncluded: [
      { name: "Compound Wall & Gate", rate: "Rs:475/Sq ft, & Gate", isRate: true },
      { name: "Sump", rate: "Rs:40 /Litre", isRate: true },
      { name: "Lift", rate: "Not included in package" },
      { name: "Electricity Connection", rate: "Not included in package" },
      { name: "Grand elevation and Elevation Special Materials", rate: "Not included in package" },
      { name: "Headroom", rate: "Not included in package" }
    ]
  }
};

/* Full specification comparison — [label, standard, premium, luxury] */
const SPECS = [
  {
    title: "Project Management",
    icon: "clipboard",
    rows: [
      ["Site Engineer", "Site supervision & quality monitoring", "Site supervision & quality monitoring", "Site supervision & quality monitoring"],
      ["Project Manager", "Site visit twice a week", "Site visit twice a week", "Daily site visit"],
      ["WhatsApp Group", "Daily photo upload · Project status monitoring", "Daily photo upload · Project status monitoring", "Daily photo upload · Project status monitoring"],
      ["Architect", "Support till design completion", "Dedicated architect throughout the project · Stage-wise site visit · Material selection support", "Dedicated architect · Frequent site visits · Material & brand selection incl. interiors and home décor"],
    ],
  },
  {
    title: "Structure",
    icon: "building",
    rows: [
      ["Basement Height", "Up to 3 ft", "Up to 3.5 ft", "Up to 4 ft"],
      ["Steel", "Sumangala, Suryadev or equivalent", "ARS or equivalent", "TATA Steel"],
      ["Bricks", "Chamber bricks · 9\" exterior | 4.5\" inner walls", "Wire-cut bricks · 9\" exterior | 4.5\" inner walls", "Wire-cut bricks · 9\" exterior | 4.5\" inner walls"],
      ["Cement", "Ramco / Dalmia ", "Ramco / UltraTech / Eco plastering", "Ramco / Dalmia / UltraTech / Eco plastering"],
      ["M Sand", "Brickwork & all masonry works", "Brickwork & all masonry works", "Blockwork & all masonry works"],
      ["P Sand", "Plastering works", "Plastering works", "Plastering works"],
      ["Concrete Grade", "M20", "M20", "M25 | RMC "],
      ["Ceiling Height", "10 ft", "10 ft", "10 ft"],
      ["Steel Reinforcement", "As per standard", "As per structural detailing", "As per structural drawings by structural engineer"],
      ["Parapet Wall", "AAC block · 3 ft height | 8\" thick ", "AAC block 3.5' Feet Height 9 Thickness", "3.5 ft height · 9\" thick (or) toughened glass railing if required"],
    ],
  },
  {
    title: "Bathroom & Plumbing",
    icon: "drop",
    rows: [
      ["Wall Tiles", "7 ft height · 1×1.5 vitrified · up to ₹47/sqft · 1 colour for 2 bathrooms", "Full height to ceiling · 4×2 digital vitrified · up to ₹65/sqft", "Full height to ceiling · 4×2 vitrified · up to ₹120/sqft"],
      ["Bath & CP Fittings", "Parryware · up to ₹17,000 per bathroom · EWC, wash basin, pillar tap, health faucet, shower set, 2-in-1 wall mixer", "Jaguar · up to ₹22,000 per bathroom · wall-mounted EWC & wash basin, pillar tap, health faucet, shower set, concealed wall mixer", "Kohler · up to ₹60,000 per bathroom · concealed EWC, counter-top wash basin, marble counter slab, pillar tap, health faucet, shower set, concealed wall mixer"],
      ["Plumbing Pipes", "Inner ASTM · Outer PVC · CPVC for hot water", "Inner & outer ASTM · CPVC for hot water", "Inner CPVC · Outer ASTM"],
      ["Brands", "Alvoo / Supreme", "Finolex", "Ashirvad / Finolex / Jindal"],
      ["Overhead Tank", "1000 L Sintex / Aquatech · 3-layer · UV protected", "1000 L Sintex · 5-layer · UV protected · with sensor", "1000 L Sintex · 5-layer · UV protected · with sensor"],
      ["Solar Heater Lines", "", "Included (if required)", "Included (if required)"],
    ],
  },
  {
    title: "Flooring",
    icon: "grid",
    rows: [
      ["Living, Dining, Bedrooms & Kitchen", "4×2 · up to ₹55/sqft · KAG / Sunheart or equivalent", "4×2 tiles · up to ₹80/sqft · Somany / Kajaria / KAG / Sunheart", "6×6 quartz tiles or granite · up to ₹200/sqft"],
      ["Balcony & Utility", "2×2 anti-skid · up to ₹50/sqft", "2×2 · up to ₹60/sqft", "2×2 · up to ₹60/sqft"],
      ["Staircase", "Full-body tile · up to ₹60/sqft", "Granite · up to ₹80/sqft", "Granite · up to ₹180/sqft"],
      ["Car Parking", "—", "2×2 heavy stone · up to ₹65/sqft", "Granite · up to ₹120/sqft"],
      ["Terrace", "Screed concreting · waterproofing on side walls", "White cooling tile · Anuj · waterproofing on side walls", "Cool tile · with waterproofing"],
    ],
  },
  {
    title: "Kitchen & Dining",
    icon: "kitchen",
    rows: [
      ["Wall Tile", "Vitrified 2×2 · up to ₹55/sqft", "Vitrified 4×2 · up to ₹65/sqft", "Vitrified designer 4×2 · up to ₹125/sqft"],
      ["Sink Faucet", "—", "Designer brand · up to ₹3,500", "Pull-out faucet · up to ₹28,000"],
      ["Kitchen Sink", "Stainless steel with drain · up to ₹2,500", "Quartz sink with drain · up to ₹5,000", "Multifunction sink · up to ₹15,000"],
      ["Dining", "Parryware wash basin", "Wash basin with granite counter", "Premium designer wash basin with marble counter & designer tap"],
      ["Kitchen Top", "Granite · up to ₹100/sqft", "Granite · up to ₹130/sqft", "Quartz stone · up to ₹350/sqft"],
    ],
  },
  {
    title: "Doors, Windows & Railing",
    icon: "door",
    rows: [
      ["Main Door", "Malaysian Teak door & frame · 35mm · 5\"×3\" frame · 7' × 3.5' · up to ₹22,000 (1 no.)", "Ghana Teak door & frame · 35mm · 5\"×3\" frame · 8' × 4'", "Designer wood door up to 7' × 5' (or) security steel door 8' × 4.5' · stainless steel with digital lock"],
      ["Room Doors", "Flush door · Sal wood frame · 7×3", "Flush door with laminate · Ghana wood frame · 7×3", "Waterproof flush door with designer laminate · Ghana wood frame · 7×3"],
      ["Bathroom Door", "WPC door & frame · 7×2.5", "WPC door & frame · 7×2.5", "—"],
      ["Windows", "UPVC sliding white · max 4'×4' · one per room · 5mm clear glass", "UPVC sliding white · no restriction on size & quantity · 5mm clear glass", "Openable UPVC coloured · no restriction on size & quantity · toughened glass"],
      ["Staircase Railing", "MS railing", "SS 304 grade railing", "Toughened glass with SS, wood or aluminium railing"],
      ["Balcony Railing", "MS railing with 8mm toughened glass & posts", "10mm full toughened glass with SS 304 railing", "10mm full toughened glass with aluminium railing"],
    ],
  },
  {
    title: "Painting",
    icon: "brush",
    rows: [
      ["White Wash", "JK white wash inner & outer", "JK white wash inner & outer", "JK white wash inner & outer"],
      ["Inner Wall Putty", "2 coats · Asian", "2 coats · JK or Birla", "2 coats · JK or Birla"],
      ["Wall Painting", "1 primer + 2 emulsion · Asian", "1 primer + 2 coats Tractor Shyne", "1 primer + 2 coats Royal Shyne · Asian"],
      ["Ceiling Painting", "1 primer + 2 emulsion · Asian", "1 primer + 2 coats · Asian", "1 primer + 2 coats Royal Shyne · Asian"],
      ["Exterior Paint", "1 primer + 2 emulsion · Asian", "1 damp-sheet primer + 2 coats Weather Bond · Asian", "1 damp-sheet primer + 2 coats Apex Ultima Protek · Asian"],
      ["Elevation", "1 primer + 2 emulsion", "2 coats putty + 1 primer + 2 emulsion", "2 coats putty · Birla Wallseal waterproofing"],
    ],
  },
  {
    title: "Electrical",
    icon: "bolt",
    rows: [
      ["Wires", "Kundan", "Orbit or Finolex", "Finolex / Havells (FRLS)"],
      ["Switches", "GM", "Legrand", "Premium Legrand"],
      ["Bedroom", "3 switch boxes (8-module)", "4 switch boxes", "No restriction on number of points"],
      ["Bathroom", "Inner 4-module · Outer 3-module · heater & exhaust points", "Inner 4-module · Outer 3-module · heater & exhaust points", "No restriction on number of points"],
      ["Living Room", "—", "Up to 5 switch boxes (8-module)", "No restriction on number of points"],
      ["Kitchen", "3 switch boxes (6-module) · HOB, chimney, RO points", "5 switch boxes (6-module) · HOB, chimney, RO points", "No restriction on number of points"],
      ["Dining · Pooja · Utility", "1 (8-mod) · 1 (3-mod) · 1 (4-mod)", "1 (2-mod) · 2 (3-mod) · 2 (4-mod)", "No restriction on number of points"],
      ["AC Points", "1 per bedroom · 1 for living", "1 per bedroom · 1 for living", "As required"],
      ["Entrance · Balconies", "1 (6-mod) · 1 (3-mod)", "1 (6-mod) · 1 (3-mod)", "As required"],
      ["Special Points", "—", "—", "Lift, DG, curtain motors, pool, RO plant, pressure pump, intercom, CCTV, exterior lights, gate automation, lightning arrester, hybrid solar heater, fountain, HVAC"],
      ["Panel Board", "Service board · channel board with plywood", "Electricity panel board box", "Up to 2 service connections with RCCB · exterior grade"],
    ],
  },
  {
    title: "Other Works Included & Additional Scope",
    icon: "shield",
    rows: [
      ["Septic Tank", "3000 liters Septic tank", "3000 liters Septic tank", "3000 liters Septic tank"],
      ["Wardrobe", "4 x 16 x 7 wardrobe in bedroom & kitchen only", "4 x 16 x 7 wardrobe in bedroom & kitchen only", "4 x 16 x 7 wardrobe in bedroom & kitchen only"],
      ["Kadapa Stone Shelves", "Shelf made using 4 Kadapa stones per shell", "Shelf made using 4 Kadapa stones per shell", "Shelf made using 4 Kadapa stones per shell"],
      ["Roof / Terrace Flooring", "A chip concrete floor will be laid on the roof / with Waterproofing only side walls", "White Cooling Tile Size TXT | Anuj | with Waterproofing only side walls", "Terrace Flooring cool tile garia | with Waterproofing"],
      ["Inverter Connection", "Inverter connection will be provided", "Inverter connection will be provided", "Inverter connection will be provided"],
      ["Basement Compaction", "Basement Soil & PCC Compaction with Earth Rammer", "Basement Soil & PCC Compaction with Earth Rammer", "Basement Soil & PCC Compaction with Earth Rammer"],
      ["Anti-termite Treatment", "Termite prevention treatment in basement with Antitermite Liquid", "Termite prevention treatment in basement with Antitermite Liquid", "Termite prevention treatment in basement with Antitermite Liquid"],
      ["Basement Plastering & Coating", "Basement plastering & Apply bitumen coating", "Basement plastering & Apply bitumen coating", "Basement plastering & Apply bitumen coating"],
      ["Compound Wall & Gate", "Rs: 425 / Sq ft, & Gate (Not included)", "Rs: 450 / Sq ft, & Gate (Not included)", "Rs: 475 / Sq ft, & Gate (Not included)"],
      ["Sump", "Rs: 30 / Litre (Not included)", "Rs: 35 / Litre (Not included)", "Rs: 40 / Litre (Not included)"],
      ["Lift & Electricity Connection", "Lift & EB Connection not included", "Lift & EB Connection not included", "Lift & EB Connection not included"],
      ["Elevation & Headroom", "Grand elevation & Headroom not included", "Grand elevation & Headroom not included", "Grand elevation & Headroom not included"],
    ],
  },
];

/* Construction stages — from "Construction Work Specifications" */
const STAGES = [
  { title: "Foundation Works", points: ["4' × 4' pillar pits as per requirement", "Max depth 5' 0\" from actual ground level", "Column post & footing mat in M20 concrete", "M Sand filling & PCC 1:5:10, 4\"–6\"", "Excavated soil refilled and consolidated"] },
  { title: "Basement up to 3 ft", points: ["Plinth beam in M20 as per structural drawing", "Basement brick wall raised 2 ft on plinth beam", "Waterproofing coat on basement walls", "Soil filling, M Sand levelling, PCC 1:4:8", "Anti-termite treatment & earth-rammer compaction"] },
  { title: "Basement to Lintel", points: ["Steel column box · 7 ft column pour in M20", "Column position confirmed with starter", "Brickwork in 1:5 or 1:6 mix", "9\" outer walls · 9\" or 4.5\" inner walls"] },
  { title: "Sill, Lintel & Sunshades", points: ["2\"–2.5\" sill concrete all round with rods", "Lintel beam cast at 7' 0\" level", "Sunshade 1.75 ft wide, 2\" thick", "Loft 1.75 ft wide in bedroom & kitchen"] },
  { title: "Roof Beam & Slab", points: ["Laid as per structural drawing in M20", "Metal-sheet centering, removed after 21–28 days", "10 ft height from basement to roof bottom"] },
  { title: "Plastering", points: ["Walls 1:5 / 1:6 · ceiling 1:4", "12mm–16mm thickness inside & out", "P Sand or river sand per package"] },
];

const STEEL = [
  ["Foundation Footing", "12mm & 10mm mesh"],
  ["Foundation Column", "4 × 16mm · 8mm rings @ 7\""],
  ["Grade Beam (18\")", "4 × 16mm · 8mm rings @ 7\""],
  ["Plinth Beam", "4 × 10mm · 8mm rings @ 8\""],
  ["Lintel Beam", "4 × 10mm · 8mm rings @ 8\""],
  ["Roof Beam (12\")", "4 × 16mm · 8mm rings @ 8\""],
  ["Roof Slab", "10mm & 8mm @ 6\" spacing"],
  ["Sill Concrete", "10mm & 8mm bars"],
];

/* Ongoing Construction Sites */
const ONGOING_SITES = [
  {
    id: "pillaichavady",
    name: "Pillaichavady",
    region: "Pondicherry",
    type: "Premium Villa Project",
    stage: "Structure & Slab Work",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "chinnakalapet",
    name: "ChinnaKalapet",
    region: "Pondicherry",
    type: "Residential Independent House",
    stage: "Brickwork & Masonry",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "periyakalapet",
    name: "Periyakalapet",
    region: "Pondicherry",
    type: "Luxury Duplex Residence",
    stage: "Foundation & Plinth Beam",
    img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "kottakuppam",
    name: "Kottakuppam",
    region: "ECR Belt",
    type: "G + 2 Apartment / Residence",
    stage: "Roof Beam & Slab",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "kootroad",
    name: "Kootroad",
    region: "Pondicherry",
    type: "Modern Family Home",
    stage: "Plastering & Electrical Works",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "muthialpet",
    name: "Muthialpet",
    region: "Pondicherry City",
    type: "Luxury Villa",
    stage: "Finishing & Interior Stage",
    img: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "krishna-nagar",
    name: "Krishna Nagar",
    region: "Pondicherry",
    type: "Turnkey Home Construction",
    stage: "Excavation & Footing Mat",
    img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80",
  },
];

/* Real Site Tour Videos */
const SITE_VIDEOS = [
  {
    id: "v1",
    title: "Live Site Tour — Structural Work & Slab Preparation",
    location: "Pondicherry Site",
    src: "videos/WhatsApp Video 2026-10-02 at 1.31.45 PM.mp4",
    poster: "house_images/Kottakuppam/WhatsApp Image 2026-10-02 at 1.10.38 PM.jpeg",
  },
  {
    id: "v2",
    title: "Live Site Tour — Brickwork & Centering Inspection",
    location: "Kottakuppam Site",
    src: "videos/WhatsApp Video 2026-10-02 at 1.32.02 PM.mp4",
    poster: "house_images/Kottakuppam/WhatsApp Image 2026-10-02 at 1.15.58 PM.jpeg",
  },
  {
    id: "v3",
    title: "Live Site Tour — Column Reinforcement & Concrete Pour",
    location: "Kootroad Site",
    src: "videos/WhatsApp Video 2026-10-02 at 1.32.13 PM.mp4",
    poster: "house_images/Pondicherry/WhatsApp Image 2026-10-02 at 1.16.42 PM.jpeg",
  },
];


