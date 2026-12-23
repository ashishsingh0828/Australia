import { paras, lines, pairs, siteImage } from "../api";
import { IMG } from "./images";

/* ==================================================================
   SITE RULES – edit these three lists, nothing else is needed.
   ================================================================== */

/* Any word listed here is removed from every text field of every project
   (client surnames, suppliers, fabricators, brands). Add more as needed. */
const BLOCKED_TERMS = ["sharma"];

/* Street-name-only titles. Leave "" to keep the current title.
   Example:  residence: "Ocean Drive"  */
const STREET_TITLES = {
  residence: "",
  "port-coogee-residence": "",
};

/* Projects that show ONLY the front and back site photos
   (no extra renders, interiors, plans or gallery photos). */
const ELEVATION_ONLY = new Set([]);

export const SLUG_ALIASES = {
  "sharma-residence": "residence",
  "sydney-interior-living": "charcoal-living-kitchen",
  "coastal-kitchen-interior": "open-plan-kitchen-bar",
  "australian-timber-kitchen": "light-oak-kitchen-robe",
  "singapore-suite-interior": "walnut-kitchen-display",
};

/* ------------------------------------------------------------------ */

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const BLOCK_RE = BLOCKED_TERMS.length
  ? new RegExp(BLOCKED_TERMS.map(esc).join("|"), "gi")
  : null;

/* removes blocked names and turns every "Upcoming" into "Ongoing" */
export function cleanText(value = "") {
  let t = String(value ?? "");
  if (BLOCK_RE) t = t.replace(BLOCK_RE, "");
  t = t.replace(/\bupcoming\b/gi, (m) => (m[0] === "U" ? "Ongoing" : "ongoing"));
  return t.replace(/\s{2,}/g, " ").replace(/\s+([,.;:])/g, "$1").trim();
}

/* same file = same key, whatever the folder, case or ?query */
export function imgKey(src = "") {
  return String(src || "").split("?")[0].split("#")[0].split("/").pop().toLowerCase();
}

/* indoor / outdoor: explicit tag wins, otherwise judged by the caption only */
const OUTDOOR_CAPTION = /elevation|facade|façade|exterior|outdoor|alfresco|pool|courtyard|landscap|garden|terrace|front|rear|back/i;
export function spaceOf(item = {}) {
  const tag = String(item.space || "").toLowerCase();
  if (tag === "indoor" || tag === "outdoor") return tag;
  return OUTDOOR_CAPTION.test(String(item.caption || "")) ? "outdoor" : "indoor";
}

/* admin lines can end with "| indoor" or "| outdoor" – no backend change needed */
function splitSpace(text = "") {
  const m = String(text).match(/\|\s*(indoor|outdoor)\s*$/i);
  return m
    ? { text: String(text).slice(0, m.index).trim(), space: m[1].toLowerCase() }
    : { text: String(text), space: "" };
}

const FRONT_TEXT = "The street elevation: rendered masonry planes, deep eaves and a composed arrival sequence.";
const BACK_TEXT = "The rear elevation, where the home opens to its garden and outdoor living.";

function elevationScenes(front, back, frontText = "", backText = "") {
  return [
    front && {
      image: front,
      caption: "Front elevation",
      text: frontText || FRONT_TEXT,
      dimensions: "Front elevation",
      features: ["Rendered masonry planes", "Deep eaves", "Composed entry"],
      space: "outdoor",
    },
    back && {
      image: back,
      caption: "Back elevation",
      text: backText || BACK_TEXT,
      dimensions: "Rear elevation",
      features: ["Rear facade", "Outdoor living", "Garden aspect"],
      space: "outdoor",
    },
  ].filter(Boolean);
}

export const FALLBACK_HOMES = [
  {
    slug: "residence",
    title: "Residence",
    suburb: "Residence",
    shortCode: "",
    featured: true,
    category: "Three-Storey Boutique Home",
    status: "In Delivery",
    collection: "Residence",
    year: "2026",
    scope: "Build + Interior",
    location: "Western Australia",
    client: "Private residence",
    conceptHeadline: "The beauty of indoor-outdoor living",
    planLabels: ["Undercroft", "Ground", "Upper"],
    storeys: "3",
    beds: "",
    baths: "",
    cars: "",
    floorArea: "",
    specLine: "Three storeys · Pool & alfresco · Marble floors",
    image: IMG.planCover,
    heroImage: IMG.planCover,
    image2: IMG.planUnder,
    image3: IMG.planGround,
    image4: IMG.planUpper,
    beforeImage: "",
    afterImage: "",
    videoUrl: "",
    videoHeading: "",
    videoText: "",
    scenes: [],
    heading: "A three-storey boutique home, composed as one",
    paragraphs: [
      "Residence is a three-storey boutique home, with architecture and interiors specified together. Arrival, living and rest, each with a clear purpose.",
    ],
    challengeTitle: "Builder interior design, composed as one",
    challengeText:
      "The brief was a high-performing, comfortable family home with a personal touch: prayer space, guest rooms, master suite, pool and alfresco living, without treating any of these as add-ons. Our licensed builder and interior design team planned the house as a single environment.",
    checks: [
      "Three storeys: undercroft, ground and upper living",
      "Marble main floors with onyx stair and lift core",
      "Alfresco, pool and hardstand for indoor–outdoor living",
      "Dedicated mandir and guest accommodation",
      "Complete home solution: builder interior design and finishes",
    ],
    resultTitle: "The composition of the home",
    resultText:
      "A boutique Western Australian residence where form, function, proportion and material work together. Presented as a private family home, designed for how they live today and tomorrow.",
    banners: [],
  },
  {
    slug: "port-coogee-residence",
    title: "Port Coogee Residence",
    suburb: "Port Coogee",
    shortCode: "",
    featured: true,
    category: "Ongoing · Conceptual design",
    status: "Ongoing",
    collection: "Ongoing",
    year: "2026",
    scope: "Ongoing",
    location: "Western Australia",
    client: "Private residence",
    conceptHeadline: "Conceptual design of an ongoing home",
    planLabels: [],
    storeys: "3",
    beds: "",
    baths: "",
    cars: "",
    floorArea: "",
    specLine: "Ongoing · Conceptual design & drawings",
    image: IMG.livingOutlook,
    heroImage: IMG.livingOutlook,
    image2: "",
    image3: "",
    image4: "",
    beforeImage: "",
    afterImage: "",
    videoUrl: "",
    videoHeading: "",
    videoText: "",
    scenes: [
      {
        image: IMG.livingCalm,
        caption: "Brief",
        text: "The first rooms are drawn as calm volumes: low contrast, garden aspect and space for a family to settle on the coast.",
        dimensions: "Concept living",
        features: ["Garden aspect", "Low-contrast palette", "Settled volumes"],
        space: "indoor",
      },
      {
        image: IMG.livingOutlook,
        caption: "Outlook",
        text: "Living is planned around the outlook, with full-height glass beside the media wall.",
        dimensions: "8.0 × 5.4 m",
        features: ["Framed outlook", "Media wall", "Full-height glass"],
        space: "indoor",
      },
      {
        image: IMG.bedroomTimber,
        caption: "Rest",
        text: "Bedroom language for the ongoing home: timber lining, a quieter palette and morning light from the east.",
        dimensions: "4.5 × 4.1 m",
        features: ["Timber lining", "East light", "Quiet palette"],
        space: "indoor",
      },
      {
        image: IMG.diningLight,
        caption: "Dining",
        text: "A gathering room planned around a long table, with western light and a clear line to outdoor dining.",
        dimensions: "6.2 × 4.6 m",
        features: ["Long dining table", "Western light", "Outdoor alignment"],
        space: "indoor",
      },
      {
        image: IMG.bedroomWarm,
        caption: "Bedroom",
        text: "Warm plaster, soft textiles and a garden window so the upper rooms feel private without shutting out the coast.",
        dimensions: "4.3 × 3.9 m",
        features: ["Warm plaster", "Garden window", "Soft textiles"],
        space: "indoor",
      },
      {
        image: IMG.bathroomModern,
        caption: "Wet areas",
        text: "Stone, timber and a walk-in shower specified as one wet-room language, ready for the drawings to lock in.",
        dimensions: "3.6 × 2.5 m",
        features: ["Stone wet rooms", "Walk-in shower", "Timber lining"],
        space: "indoor",
      },
      {
        image: IMG.joinery,
        caption: "Joinery",
        text: "Joinery is specified with the plan so media units, doors and robes sit in the architecture, not as later furniture.",
        dimensions: "6.8 × 3.2 m",
        features: ["Media unit", "Timber panelling", "Full-height door"],
        space: "indoor",
      },
      {
        image: IMG.cinema,
        caption: "Cinema",
        text: "A dark, acoustically lined room with recliner seating and concealed lighting for weekend films.",
        dimensions: "5.0 × 4.4 m",
        features: ["Acoustic lining", "Concealed lighting", "Recliner seating"],
        space: "indoor",
      },
      {
        image: IMG.vanity,
        caption: "Detail",
        text: "Vanity, hardware and stone resolve together as the drawings tighten, with the same care as a finished KSD home.",
        dimensions: "Vanity detail",
        features: ["Custom vanity", "Specified hardware", "Stone splashback"],
        space: "indoor",
      },
    ],
    heading: "An ongoing boutique home on the Western Australian coast",
    paragraphs: [
      "Port Coogee Residence is an ongoing three-storey home, with a licensed builder and interior design under one roof. Drawings are in development.",
    ],
    challengeTitle: "Designed for the way they will live",
    challengeText:
      "An ongoing coastal site asks for a home that feels private, calm and connected to outdoor living. Our approach is the same as every KSD commission: a personal brief, builder interior design, and a customer-centred process.",
    checks: [
      "Ongoing three-storey boutique home",
      "Western Australia: Port Coogee",
      "Conceptual design and drawings in development",
      "Licensed builder for high-end boutique homes",
      "Client address remains private",
    ],
    resultTitle: "A home still taking form",
    resultText:
      "Port Coogee Residence is in the studio now. It will be delivered as a complete KSD home: architecture, builder interior design, and the way the family experience the space.",
    banners: [],
  },
  {
    slug: "charcoal-living-kitchen",
    title: "Charcoal Living, Kitchen & Laundry",
    suburb: "Perth",
    shortCode: "",
    featured: true,
    category: "Builder Interior Design",
    status: "Completed",
    collection: "Interior",
    year: "2026",
    scope: "Interior",
    location: "Western Australia",
    client: "Private residence",
    conceptHeadline: "One charcoal joinery language from living to laundry",
    planLabels: [],
    storeys: "",
    beds: "",
    baths: "",
    cars: "",
    floorArea: "",
    specLine: "Media wall · Island kitchen · Laundry",
    image: IMG.intSydney1,
    heroImage: IMG.intSydney1,
    image2: "",
    image3: "",
    image4: "",
    beforeImage: "",
    afterImage: "",
    videoUrl: "",
    videoHeading: "",
    videoText: "",
    scenes: [
      { image: IMG.intSydney1, caption: "Living", text: "Media wall with open charcoal shelving beside full-height garden glazing.", dimensions: "Living", features: ["Media wall", "Open shelving", "Garden light"], space: "indoor" },
      { image: IMG.intSydney2, caption: "Media wall closed", text: "The same wall with its panels drawn across, for a quieter living room.", dimensions: "Media wall closed", features: ["Concealed shelving", "Clean wall", "Low bench"], space: "indoor" },
      { image: IMG.intSydney3, caption: "Kitchen island", text: "A long charcoal island faces the windows and keeps the kitchen open.", dimensions: "Kitchen island", features: ["Long island", "Sink at island", "Open outlook"], space: "indoor" },
      { image: IMG.intSydney4, caption: "Cooking wall", text: "Island with wine fridge in front of a dark wall with built-in ovens.", dimensions: "Cooking wall", features: ["Wine fridge", "Built-in ovens", "Open shelves"], space: "indoor" },
      { image: IMG.intSydney5, caption: "Tall cabinetry", text: "Full-height cabinetry hides storage around the ovens and glass display columns.", dimensions: "Tall cabinetry", features: ["Full-height storage", "Glass columns", "Integrated ovens"], space: "indoor" },
      { image: IMG.intSydney6, caption: "Laundry", text: "Stacked washer and dryer with open shelving and a long bench.", dimensions: "Laundry", features: ["Stacked appliances", "Open shelving", "Folding bench"], space: "indoor" },
      { image: IMG.intSydney7, caption: "Laundry bench", text: "Sink, overhead cupboards and strip lighting along the laundry wall.", dimensions: "Laundry bench", features: ["Laundry sink", "Overhead storage", "Task lighting"], space: "indoor" },
      { image: IMG.intSydney8, caption: "Bar unit", text: "Open display shelving with a wine fridge and serving bench.", dimensions: "Bar unit", features: ["Wine fridge", "Display shelves", "Serving bench"], space: "indoor" },
    ],
    heading: "Living, kitchen and laundry composed with the build",
    paragraphs: [
      "Charcoal Living, Kitchen & Laundry is a builder interior design study: media wall, island kitchen, laundry and bar unit drawn as one set of joinery.",
    ],
    challengeTitle: "One interior language",
    challengeText: "Every room shares the same charcoal and timber fronts, so storage, appliances and display feel planned rather than added.",
    checks: ["Media wall with open and closed shelving", "Long island with wine storage", "Full-height appliance wall", "Fitted laundry and bar unit"],
    resultTitle: "A finished interior composition",
    resultText: "A calm, hard-working interior where living, cooking and laundry read as one home.",
    banners: [],
  },
  {
    slug: "open-plan-kitchen-bar",
    title: "Open-Plan Kitchen & Walnut Bar",
    suburb: "Perth",
    shortCode: "",
    featured: true,
    category: "Kitchen & Joinery",
    status: "Completed",
    collection: "Interior",
    year: "2026",
    scope: "Interior",
    location: "Western Australia",
    client: "Private residence",
    conceptHeadline: "Kitchen, dining and bar in one open room",
    planLabels: [],
    storeys: "",
    beds: "",
    baths: "",
    cars: "",
    floorArea: "",
    specLine: "Kitchen · Dining · Walnut bar",
    image: IMG.intUsa1,
    heroImage: IMG.intUsa1,
    image2: "",
    image3: "",
    image4: "",
    beforeImage: "",
    afterImage: "",
    videoUrl: "",
    videoHeading: "",
    videoText: "",
    scenes: [
      { image: IMG.intUsa1, caption: "Open plan", text: "Kitchen island with stools opening straight onto the dining table.", dimensions: "Open plan", features: ["Island seating", "Open dining", "Cream and charcoal"], space: "indoor" },
      { image: IMG.intUsa2, caption: "Kitchen wall", text: "Range cooker and window set into a long wall of cream and charcoal joinery.", dimensions: "Kitchen wall", features: ["Range cooker", "Kitchen window", "Tall storage"], space: "indoor" },
      { image: IMG.intUsa3, caption: "Walnut bar", text: "A curved walnut bar stands beside the island as the social corner.", dimensions: "Walnut bar", features: ["Curved bar", "Glass shelving", "Walnut timber"], space: "indoor" },
      { image: IMG.intUsa4, caption: "Coffee and display", text: "Built-in coffee machine beside walnut shelving for glassware and objects.", dimensions: "Coffee and display", features: ["Coffee station", "Display shelving", "Walnut panels"], space: "indoor" },
      { image: IMG.intUsa5, caption: "Kitchen and laundry", text: "U-shaped work area with range cooker, fridge and stacked laundry.", dimensions: "Kitchen and laundry", features: ["U-shaped bench", "Built-in fridge", "Stacked laundry"], space: "indoor" },
      { image: IMG.intUsa6, caption: "Appliance corner", text: "Black fridge and stacked washer and dryer fitted flush with the joinery.", dimensions: "Appliance corner", features: ["Flush appliances", "Compact corner", "Window over sink"], space: "indoor" },
      { image: IMG.intUsa7, caption: "Bar counter", text: "The walnut bar counter with glass cabinets and pendant lights.", dimensions: "Bar counter", features: ["Bar counter", "Glass cabinets", "Pendant lights"], space: "indoor" },
      { image: IMG.intUsa8, caption: "Bar and stair", text: "The bar anchors the space between the stair and the kitchen.", dimensions: "Bar and stair", features: ["Stair outlook", "Rounded ends", "Open circulation"], space: "indoor" },
    ],
    heading: "A kitchen composed for gathering",
    paragraphs: [
      "Open-Plan Kitchen & Walnut Bar brings the island, dining table and a curved walnut bar together as builder interior design.",
    ],
    challengeTitle: "Kitchen as architecture",
    challengeText: "A social kitchen that still works hard: storage, appliances and a laundry wall planned into the joinery.",
    checks: ["Island with bar stools", "Curved walnut bar", "Display shelving and coffee station", "Laundry appliances built in"],
    resultTitle: "The heart of the home",
    resultText: "A composed open-plan interior for cooking, dining and entertaining.",
    banners: [],
  },
  {
    slug: "light-oak-kitchen-robe",
    title: "Light Oak Kitchen, Laundry & Robe",
    suburb: "Perth",
    shortCode: "",
    featured: true,
    category: "Kitchen & Joinery",
    status: "Completed",
    collection: "Interior",
    year: "2026",
    scope: "Interior",
    location: "Western Australia",
    client: "Private residence",
    conceptHeadline: "Light timber, stone and daylight",
    planLabels: [],
    storeys: "",
    beds: "",
    baths: "",
    cars: "",
    floorArea: "",
    specLine: "Kitchen · Laundry · Robe",
    image: IMG.intAus1,
    heroImage: IMG.intAus1,
    image2: "",
    image3: "",
    image4: "",
    beforeImage: "",
    afterImage: "",
    videoUrl: "",
    videoHeading: "",
    videoText: "",
    scenes: [
      { image: IMG.intAus1, caption: "Kitchen", text: "Light oak U-shaped kitchen with a central island under a wide window.", dimensions: "Kitchen", features: ["Light oak", "Central island", "Garden window"], space: "indoor" },
      { image: IMG.intAus2, caption: "Breakfast bar", text: "A bench return with stools for quick meals and conversation.", dimensions: "Breakfast bar", features: ["Bar seating", "Stone top", "Open access"], space: "indoor" },
      { image: IMG.intAus3, caption: "Island", text: "The island faces a full wall of tall oak storage.", dimensions: "Island", features: ["Stone island", "Tall storage", "Clear sightlines"], space: "indoor" },
      { image: IMG.intAus4, caption: "Cooking wall", text: "Cooktop, rangehood and ovens aligned along one easy work run.", dimensions: "Cooking wall", features: ["Cooktop run", "Rangehood", "Built-in oven"], space: "indoor" },
      { image: IMG.intAus5, caption: "Sink wall", text: "Black tapware against a stone splashback with soft under-cabinet light.", dimensions: "Sink wall", features: ["Stone splashback", "Black tapware", "Task lighting"], space: "indoor" },
      { image: IMG.intAus6, caption: "Laundry", text: "Washer and dryer fitted into oak cabinetry with a stone bench.", dimensions: "Laundry", features: ["Fitted laundry", "Stone bench", "Overhead storage"], space: "indoor" },
      { image: IMG.intAus7, caption: "Bedroom robe", text: "Floor-to-ceiling wardrobe doors frame the bedroom entry.", dimensions: "Bedroom robe", features: ["Full-height robe", "Drawers", "Framed doorway"], space: "indoor" },
      { image: IMG.intAus8, caption: "Robe interior", text: "Hanging, shelves and shoe storage planned inside the robe.", dimensions: "Robe interior", features: ["Hanging space", "Shoe shelves", "Drawer bank"], space: "indoor" },
    ],
    heading: "Light oak joinery for Western Australian light",
    paragraphs: [
      "Light Oak Kitchen, Laundry & Robe carries one pale timber palette from the kitchen to the laundry and the bedroom wardrobe.",
    ],
    challengeTitle: "Bright without glare",
    challengeText: "Pale oak and white stone keep the rooms light while benches stay practical for daily use.",
    checks: ["Light oak U-shaped kitchen", "Stone benches and splashback", "Fitted laundry", "Built-in bedroom robe"],
    resultTitle: "Warm, bright and practical",
    resultText: "A consistent light timber interior across the rooms used every day.",
    banners: [],
  },
  {
    slug: "walnut-kitchen-display",
    title: "Walnut Kitchen & Display Wall",
    suburb: "Perth",
    shortCode: "",
    featured: true,
    category: "Kitchen Interior",
    status: "Completed",
    collection: "Interior",
    year: "2026",
    scope: "Interior",
    location: "Western Australia",
    client: "Private residence",
    conceptHeadline: "Walnut, stone and lit display cabinetry",
    planLabels: [],
    storeys: "",
    beds: "",
    baths: "",
    cars: "",
    floorArea: "",
    specLine: "Island · Appliance wall · Display",
    image: IMG.intSg1,
    heroImage: IMG.intSg1,
    image2: "",
    image3: "",
    image4: "",
    beforeImage: "",
    afterImage: "",
    videoUrl: "",
    videoHeading: "",
    videoText: "",
    scenes: [
      { image: IMG.intSg1, caption: "Island", text: "Stone-topped walnut island beneath a suspended rack and rangehood.", dimensions: "Island", features: ["Stone island", "Suspended rack", "Lit display"], space: "indoor" },
      { image: IMG.intSg2, caption: "Cooking zone", text: "The island cooktop with appliance joinery and pantry shelving behind.", dimensions: "Cooking zone", features: ["Island cooktop", "Rangehood", "Pantry shelves"], space: "indoor" },
      { image: IMG.intSg3, caption: "Pantry wall", text: "Open jar shelving framed by tall glass cabinets.", dimensions: "Pantry wall", features: ["Open pantry", "Glass cabinets", "Wine storage"], space: "indoor" },
      { image: IMG.intSg4, caption: "Appliance wall", text: "Ovens and coffee machine set into tall walnut fronts.", dimensions: "Appliance wall", features: ["Built-in ovens", "Coffee machine", "Wine fridge"], space: "indoor" },
      { image: IMG.intSg5, caption: "Dining bench", text: "A timber table extends from the island beside a lit shelf niche.", dimensions: "Dining bench", features: ["Island table", "Dining chairs", "Lit niche"], space: "indoor" },
      { image: IMG.intSg6, caption: "Open view", text: "Island and seating seen against the full-height dark cabinetry.", dimensions: "Open view", features: ["Cream island", "Dark cabinetry", "Timber floor"], space: "indoor" },
      { image: IMG.intSg7, caption: "Island seating", text: "Two chairs at the island table for casual meals.", dimensions: "Island seating", features: ["Casual dining", "Stone and timber", "Warm light"], space: "indoor" },
      { image: IMG.intSg8, caption: "Display wall", text: "A black display wall with lit glass doors and a backlit work niche.", dimensions: "Display wall", features: ["Black joinery", "Glass doors", "Backlit niche"], space: "indoor" },
    ],
    heading: "A kitchen that doubles as a room to show",
    paragraphs: [
      "Walnut Kitchen & Display Wall pairs a stone-topped island with tall timber appliance joinery and lit glass display cabinets.",
    ],
    challengeTitle: "Storage you can see",
    challengeText: "Lit glass cabinets and open pantry shelving turn everyday storage into part of the design.",
    checks: ["Island with overhead rack and rangehood", "Integrated appliance wall", "Lit glass display cabinets", "Island dining seating"],
    resultTitle: "One material story",
    resultText: "Walnut, stone and warm light held together across the whole kitchen.",
    banners: [],
  },
];

const pickImage = (...candidates) => candidates.find(Boolean) || "";

const WEAK_COPY = /quieter room in the composition|as drawn\.?$|interior direction|as the concept|considered with the house|specified with the builder|material language for wet rooms|proportion and material|together\.?$/i;

function isWeakCopy(text = "") {
  const t = String(text).trim();
  return !t || t.length < 36 || WEAK_COPY.test(t);
}

function sceneFromFallback(fallbackScene = {}, image, caption, text) {
  return {
    image: image || fallbackScene.image || "",
    caption: caption || fallbackScene.caption || "",
    text: isWeakCopy(text) ? (fallbackScene.text || text || "") : text,
    dimensions: fallbackScene.dimensions || "",
    features: Array.isArray(fallbackScene.features) ? fallbackScene.features : [],
    space: "",
  };
}

function displaySlug(slug = "") {
  return SLUG_ALIASES[slug] || slug;
}

/* Projects created in the admin panel have no matching hard-coded home. They must NOT borrow another
   project's photos / copy, so they get this neutral base (only a placeholder cover image). */
const NEUTRAL_HOME = {
  ...FALLBACK_HOMES[0],
  slug: "",
  title: "",
  suburb: "",
  featured: true,
  category: "",
  status: "",
  collection: "Residence",
  scope: "",
  location: "",
  conceptHeadline: "",
  planLabels: [],
  storeys: "",
  specLine: "",
  image2: "",
  image3: "",
  image4: "",
  beforeImage: "",
  afterImage: "",
  scenes: [],
  heading: "",
  paragraphs: [],
  challengeTitle: "",
  challengeText: "",
  checks: [],
  resultTitle: "",
  resultText: "",
  banners: [],
};

export function mapHome(p = {}, idx = 0) {
  const rawSlug = displaySlug(p.slug || "");
  const idxFromSlug = FALLBACK_HOMES.findIndex((h) => h.slug === rawSlug);
  /* API item with a known slug -> that home's defaults; unknown slug -> neutral; no slug at all -> by index */
  const fallback = idxFromSlug >= 0
    ? FALLBACK_HOMES[idxFromSlug]
    : (rawSlug ? NEUTRAL_HOME : FALLBACK_HOMES[idx % FALLBACK_HOMES.length]);
  const slugKey = rawSlug || fallback.slug;
  /* front/back-only mode: by slug above, OR by the "Show only front and back photos"
     switch in admin (so it still works if the project title/slug is changed) */
  const elevOnly = ELEVATION_ONLY.has(slugKey) || p.frontBackOnly === true || p.frontBackOnly === "true";

  const imageA = siteImage(p.imageA);
  const imageB = siteImage(p.imageB);
  const hero = siteImage(p.heroImage);
  const planA = siteImage(p.floorPlanA);
  const planB = siteImage(p.floorPlanB);
  const planC = siteImage(p.floorPlanC);
  const gallery = ["galleryA", "galleryB", "galleryC", "galleryD", "galleryE", "galleryF", "galleryG", "galleryH"]
    .map((key) => siteImage(p[key]))
    .filter(Boolean);

  /* Admin photos always win; hard-coded photos are only used when the admin left the field empty. */
  const front = elevOnly
    ? pickImage(siteImage(p.beforeImage), imageA, hero, fallback.beforeImage)
    : pickImage(siteImage(p.beforeImage), fallback.beforeImage);
  const back = elevOnly
    ? pickImage(siteImage(p.afterImage), imageB, fallback.afterImage)
    : pickImage(siteImage(p.afterImage), fallback.afterImage);

  const scenePairs = p.scenes ? pairs(p.scenes) : [];
  let scenes;
  if (elevOnly) {
    scenes = elevationScenes(front, back, cleanText(p.beforeText), cleanText(p.afterText));
  } else if (scenePairs.length) {
    scenes = scenePairs.map(([caption, text], i) => {
      const s = splitSpace(text);
      return { ...sceneFromFallback(fallback.scenes?.[i], gallery[i] || fallback.scenes?.[i]?.image || fallback.image, caption, s.text), space: s.space };
    });
  } else if (gallery.length) {
    scenes = gallery.map((image, i) => sceneFromFallback(fallback.scenes?.[i], image));
  } else {
    scenes = (fallback.scenes || []).map((scene) => ({ ...sceneFromFallback(scene, scene.image), space: scene.space || "" }));
  }
  scenes = scenes.map((s) => ({
    ...s,
    caption: cleanText(s.caption),
    text: cleanText(s.text),
    dimensions: cleanText(s.dimensions),
    features: (s.features || []).map(cleanText).filter(Boolean),
  }));

  const storeys = p.storeys || fallback.storeys || "";
  const category = cleanText(p.category || p.projectType || fallback.category);
  const status = cleanText(p.status || p.date || fallback.status);
  const location = cleanText(p.location || fallback.location);
  const title = STREET_TITLES[slugKey] || cleanText(p.title) || fallback.title;

  return {
    id: p._id || rawSlug || fallback.slug,
    slug: rawSlug || fallback.slug,
    title,
    suburb: STREET_TITLES[slugKey] || cleanText(p.suburb || fallback.suburb) || title,
    shortCode: p.shortCode || fallback.shortCode || "",
    /* the admin switch is stored as the string "true" / "false" */
    featured: p.featured !== undefined && p.featured !== "" ? (p.featured === true || p.featured === "true") : (fallback.featured !== false),
    collection: cleanText(p.collection || fallback.collection || status),
    year: p.year || p.date || fallback.year || "2026",
    scope: cleanText(p.scope || fallback.scope || ""),
    planLabels: p.planLabels
      ? lines(p.planLabels)
      : (fallback.planLabels || ["Ground", "Upper", "Undercroft"]),
    category,
    status,
    location,
    client: "Private residence",
    conceptHeadline: cleanText(p.conceptHeadline || fallback.conceptHeadline),
    storeys,
    beds: p.beds || "",
    baths: p.baths || "",
    cars: p.cars || "",
    floorArea: cleanText(p.floorArea || fallback.floorArea || ""),
    specLine: cleanText(
      p.specLine ||
      [storeys && `${storeys} storey${String(storeys) === "1" ? "" : "s"}`, category, status]
        .filter(Boolean)
        .join(" · ")
    ),
    image: pickImage(imageA, hero, elevOnly ? front : "", fallback.image),
    heroImage: pickImage(hero, imageA, elevOnly ? front : "", fallback.heroImage),
    image2: elevOnly ? "" : pickImage(planA, fallback.image2),
    image3: elevOnly ? "" : pickImage(planB, fallback.image3),
    image4: elevOnly ? "" : pickImage(planC, fallback.image4),
    gallery: elevOnly
      ? [front, back].filter(Boolean)
      : (gallery.length ? gallery : (fallback.scenes || []).map((s) => s.image)),
    scenes,
    videoUrl: p.videoUrl || fallback.videoUrl || "",
    videoAfter: Number(p.videoAfter) || Number(fallback.videoAfter) || 0,
    videoHeading: cleanText(p.videoHeading || fallback.videoHeading || ""),
    videoText: cleanText(p.videoText || fallback.videoText || ""),
    beforeImage: front,
    afterImage: back,
    beforeText: cleanText(p.beforeText || ""),
    afterText: cleanText(p.afterText || ""),
    elevationsOnly: elevOnly,
    heading: cleanText(p.heading || p.subtitle || fallback.heading),
    paragraphs: (p.paragraphs ? paras(p.paragraphs) : fallback.paragraphs).map(cleanText),
    challengeTitle: cleanText(p.factsTitle || fallback.challengeTitle),
    challengeText: cleanText(p.factsText || fallback.challengeText),
    checks: (p.checks ? lines(p.checks) : fallback.checks).map(cleanText).filter(Boolean),
    overlayCaption: cleanText(p.overlayCaption || fallback.overlayCaption || ""),
    resultTitle: cleanText(p.resultTitle || fallback.resultTitle),
    resultText: cleanText(p.result || p.resultText || fallback.resultText),
    banners: [
      { src: siteImage(p.bannerA), after: Number(p.bannerAfterA) || 3 },
      { src: siteImage(p.bannerB), after: Number(p.bannerAfterB) || 6 },
      { src: siteImage(p.bannerC), after: Number(p.bannerAfterC) || 9 },
    ].filter((banner) => banner.src),
  };
}

export function mergeHomes(apiList) {
  /* When the API has published projects, the admin panel owns the list.
     Fallbacks are only used offline / before the first seed. */
  if (Array.isArray(apiList) && apiList.length) {
    return apiList.map((item, idx) => mapHome(item, idx));
  }
  return FALLBACK_HOMES.map((home, i) => mapHome({ slug: home.slug }, i));
}

export function homeBySlug(slug, apiItem) {
  const resolved = displaySlug(slug);
  const idx = FALLBACK_HOMES.findIndex((h) => h.slug === resolved);
  /* Only merge API data when it matches this slug — avoids showing the previous project while navigating. */
  const apiSlug = apiItem?.slug ? displaySlug(apiItem.slug) : "";
  if (apiItem && apiSlug && apiSlug === resolved) {
    return mapHome({ ...apiItem, slug: resolved }, idx >= 0 ? idx : 0);
  }
  /* unknown slug while loading / offline: neutral shell (never another project's content) */
  return mapHome({ slug: resolved }, idx >= 0 ? idx : 0);
}

export function specsOf(home) {
  return [
    home.storeys && { label: "Storeys", value: home.storeys },
    home.beds && { label: "Beds", value: home.beds },
    home.baths && { label: "Baths", value: home.baths },
    home.cars && { label: "Cars", value: home.cars },
    home.floorArea && { label: "Composition", value: home.floorArea },
    home.category && { label: "Type", value: home.category },
    home.status && { label: "Status", value: home.status },
    home.location && { label: "Region", value: home.location },
  ].filter(Boolean);
}