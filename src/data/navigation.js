// ZoOwill Equestrian — Centralized Navigation, Mega Menu & URL Hash Routing Config
// Single source of truth for Navbar, MegaMenu, MegaMenuColumn, MobileMenu, CategoryShowcase, Footer, SearchOverlay & FeaturedCatalogue.

import { products } from "./products";

import saddlesKathisImg from "../assets/saddles_&-kathis.webp";
import harnessesImg from "../assets/harnesses.webp";
import bridlesBitsImg from "../assets/bridles-&-bits.webp";
import haltersLeadsImg from "../assets/halters-&-leads.webp";
import stirrupsGirthsImg from "../assets/stirrups-&-girths.webp";
import horseProtectionRugsImg from "../assets/horse-protection-&-rugs.webp";
import groomingStableImg from "../assets/grooming-&-stable.webp";
import riderApparelImg from "../assets/rider-&-apparel.webp";
import redHorseBellBootsImg from "../assets/red-horse-bell-boots-showcase.webp";
import redHorseHayNetImg from "../assets/red-horse-hay-net-showcase.webp";

export const WHATSAPP_ENQUIRY_URL =
  "https://wa.me/916394549702?text=Hello%20ZoOwill%20Equestrian%2C%20I%20would%20like%20to%20enquire%20about%20your%20products.";

export function buildCategoryWhatsAppUrl(topicLabel) {
  const msg = encodeURIComponent(
    `Hello ZoOwill Equestrian, I would like to enquire about *${topicLabel}*. Please share available options, pricing, and bulk/retail dispatch details.`
  );
  return `https://wa.me/916394549702?text=${msg}`;
}

// Generate Harnesses menu items directly from products.js so count (2) matches the catalogue automatically.
const HARNESS_MENU_ITEMS = products
  .filter((p) => p.category === "harnesses")
  .map((p) => ({
    id: `harness-product-${p.id}`,
    label: p.name.replace(/^ZoOwill\s+/i, ""),
    productIds: [p.id],
    openProductId: p.id,
  }));

export const NAV_CATEGORIES = [
  {
    id: "saddles",
    num: "01",
    label: "Saddles & Kathis",
    shortDesc: "Handcrafted English saddles, bareback sets & traditional Kashmiri Kathis.",
    matchProduct: (p) => p.category === "saddles",
    columns: [
      {
        id: "english-polo-saddles",
        heading: "English & Polo Saddles",
        items: [
          { id: "leather-dressage-18", label: 'Leather Dressage 18"', productIds: [97], openProductId: 97 },
          { id: "jumping-saddle", label: "Jumping Saddle", productIds: [104], openProductId: 104 },
          { id: "polo-heavy-duty-saddle", label: "Polo Heavy Duty Saddle", productIds: [75], openProductId: 75 },
          { id: "bareback-pad-saddle-set", label: "Bareback Pad Saddle Set", productIds: [36, 73], openProductId: 36 },
        ],
      },
      {
        id: "kashmiri-kathis",
        heading: "Kashmiri Kathis",
        items: [
          { id: "printed-brass-fitting-kathi", label: "Printed Brass Fitting Kathi", productIds: [79, 86], openProductId: 79 },
          { id: "plain-leather-kathi-17", label: 'Plain Leather Kathi 17"', productIds: [84], openProductId: 84 },
          { id: "handle-support-kathi", label: "Handle Support Kathi", productIds: [105], openProductId: 105 },
          { id: "fleece-lined-panels", label: "Fleece Lined Panels", productIds: [97, 79, 84, 86, 105] },
        ],
      },
    ],
    featured: {
      title: "Artisan Saddlery",
      sub: "English Dressage, Polo & Kashmiri Kathis",
      img: saddlesKathisImg,
    },
  },
  {
    id: "harnesses",
    num: "02",
    label: "Harnesses",
    shortDesc: "Complete single and double-horse driving harnesses in reinforced leather.",
    matchProduct: (p) => p.category === "harnesses",
    columns: [
      {
        id: "heavy-driving-harnesses",
        heading: "Heavy Driving Harnesses",
        items: HARNESS_MENU_ITEMS,
      },
    ],
    featured: {
      title: "Leather Harnesses",
      sub: "Single & Double Driving Sets",
      img: harnessesImg,
    },
  },
  {
    id: "bridles",
    num: "03",
    label: "Bridles & Bits",
    shortDesc: "Leather and Biothane bridles, breastplates, collars & stainless steel bits.",
    matchProduct: (p) => p.category === "bridles" || p.id === 28,
    columns: [
      {
        id: "bridles-martingales",
        heading: "Bridles & Martingales",
        items: [
          { id: "leather-bridle-crystal", label: "Leather Bridle with Crystal Browband", productIds: [22], openProductId: 22 },
          { id: "biothane-synthetic-bridle", label: "Biothane Synthetic Bridle", productIds: [88], openProductId: 88 },
          { id: "leather-breastplate-reins", label: "Leather Breastplate with Reins", productIds: [28], openProductId: 28 },
          { id: "seeneband-chest-collar", label: "Seeneband Chest Collar", productIds: [68, 102], openProductId: 102 },
        ],
      },
      {
        id: "stainless-steel-iron-bits",
        heading: "Stainless Steel & Iron Bits",
        items: [
          { id: "loose-ring-snaffle-bit", label: "Loose Ring Snaffle Bit", productIds: [24, 53], openProductId: 24 },
          { id: "chifney-snaffle-bit", label: "Chifney Snaffle Bit", productIds: [33], openProductId: 33 },
          { id: "springkandare-curb-chain", label: "Springkandare with Curb Chain", productIds: [100], openProductId: 100 },
          { id: "rubber-mouthpiece-bit", label: "Rubber Mouthpiece Bit", productIds: [32], openProductId: 32 },
          { id: "dual-ring-snaffle-bit", label: "Dual Ring Snaffle Bit", productIds: [55, 64], openProductId: 55 },
        ],
      },
      {
        id: "reins-accessories",
        heading: "Reins & Accessories",
        items: [
          { id: "reins", label: "Reins", productIds: [22, 28, 88, 91] },
          { id: "breastplates", label: "Breastplates", productIds: [28, 68, 102] },
          { id: "martingales", label: "Martingales", productIds: [], requiresConfirmation: true },
          { id: "other-bridle-accessories", label: "Other Bridle Accessories", productIds: [31, 44, 47] },
        ],
      },
    ],
    featured: {
      title: "Bridles & Bits",
      sub: "Precision Tack & Stainless Steel",
      img: bridlesBitsImg,
    },
  },
  {
    id: "halters",
    num: "04",
    label: "Halters & Leads",
    shortDesc: "Triple-ply nylon halters, foal halters & handwoven cotton-nylon lead ropes.",
    matchProduct: (p) => p.category === "halters",
    columns: [
      {
        id: "nylon-padded-halters",
        heading: "Nylon Padded Halters",
        items: [
          { id: "foal-halter-baby-horse", label: "Foal Halter for Baby Horse", productIds: [5], openProductId: 5 },
          { id: "glitter-horse-halter", label: "Glitter Horse Halter", productIds: [40], openProductId: 40 },
          { id: "aztec-pattern-3-ply-halter", label: "Aztec Pattern 3-Ply Halter", productIds: [51, 70], openProductId: 51 },
          { id: "fleece-padded-halter", label: "Fleece Padded Halter", productIds: [43, 48, 52, 74, 81, 85, 87, 95, 99] },
        ],
      },
      {
        id: "rope-chain-leads",
        heading: "Rope & Chain Leads",
        items: [
          { id: "10-meter-flat-lead-rope", label: "10 Meter Flat Lead Rope", productIds: [10], openProductId: 10 },
          { id: "8m-cotton-nylon-lead", label: "8m Cotton-Nylon Handwoven Lead", productIds: [16], openProductId: 16 },
          { id: "heavy-duty-braided-leash", label: "Heavy Duty Braided Leash", productIds: [92, 101] },
          { id: "metal-swivel-snap-hook", label: "Metal Swivel Snap Hook", productIds: [10, 16, 92] },
        ],
      },
    ],
    featured: {
      title: "Halters & Leads",
      sub: "Reinforced Webbing & Brass Hardware",
      img: haltersLeadsImg,
    },
  },
  {
    id: "stirrups",
    num: "05",
    label: "Stirrups & Girths",
    shortDesc: "Aligarh iron rakabs, aluminium safety stirrups, girths, spurs & quilted saddle pads.",
    matchProduct: (p) => p.category === "stirrups" || p.id === 50 || p.id === 77,
    columns: [
      {
        id: "iron-rakabs-stirrups",
        heading: "Iron Rakabs & Stirrups",
        items: [
          { id: "aligarh-iron-rakkab", label: "Aligarh Iron Rakkab", productIds: [38], openProductId: 38 },
          { id: "aluminium-safety-stirrups", label: "Aluminium Safety Stirrups", productIds: [54, 71], openProductId: 54 },
          { id: "leather-stirrup-straps-145cm", label: "Leather Stirrup Straps 145cm", productIds: [20], openProductId: 20 },
          { id: "nylon-stirrup-belts", label: "Nylon Stirrup Belts", productIds: [39, 71] },
        ],
      },
      {
        id: "girths-saddle-pads",
        heading: "Girths & Saddle Pads",
        items: [
          { id: "nylon-fleece-girth", label: "Nylon Fleece Girth", productIds: [56], openProductId: 56 },
          { id: "race-elastic-girth-surcingles", label: "Race Elastic Girth & Surcingles", productIds: [58, 80], openProductId: 58 },
          { id: "leather-belly-girth-132cm", label: "Leather Belly Girth 132cm", productIds: [83], openProductId: 83 },
          { id: "imported-anti-slip-saddle-pad", label: "Imported Anti-Slip Saddle Pad", productIds: [14, 78], openProductId: 14 },
          { id: "quilted-sweatfree-saddle-pad", label: "Quilted & Sweatfree Saddle Pad", productIds: [61, 63, 94, 96], openProductId: 61 },
        ],
      },
      {
        id: "additional-tack",
        heading: "Additional Tack",
        items: [
          { id: "girths-overgirths", label: "Girths & Overgirths", productIds: [56, 58, 80, 83] },
          { id: "spurs", label: "Spurs", productIds: [50, 77] },
          { id: "saddle-blankets-pads", label: "Saddle Blankets & Pads", productIds: [14, 61, 63, 78, 94, 96, 98] },
        ],
      },
    ],
    featured: {
      title: "Stirrups & Girths",
      sub: "Aligarh Rakabs & Shock-Absorbing Pads",
      img: stirrupsGirthsImg,
    },
  },
  {
    id: "horsewear",
    num: "06",
    label: "Horsewear",
    shortDesc: 'Waterproof 75" turnout rugs (Jhool), polo bandages, fly veils & winter sheets.',
    legacyIds: ["protection"],
    matchProduct: (p) => p.category === "protection" || p.id === 31 || p.id === 66,
    columns: [
      {
        id: "horsewear-bandaging",
        heading: "Horsewear & Bandaging",
        items: [
          { id: "bandages", label: "Bandages", productIds: [13, 21] },
          { id: "fly-masks", label: "Fly Masks", productIds: [31, 41, 72, 108] },
          {
            id: "other-horsewear-bandaging",
            label: "Other Horsewear & Bandaging",
            productIds: [3, 15, 19, 26, 30, 42, 65, 66],
          },
        ],
      },
      {
        id: "blankets-sheets",
        heading: "Blankets & Sheets",
        items: [
          { id: "waterproof-winter-jhool-75", label: '75" Waterproof Winter Jhool', productIds: [34, 49, 67, 103], openProductId: 67 },
          { id: "neck-cover-turnout-rug", label: "Neck Cover Turnout Rug", productIds: [60, 62, 106], openProductId: 60 },
          { id: "fleece-fitted-rain-sheet", label: "Fleece Fitted Rain Sheet", productIds: [34, 103], openProductId: 34 },
          { id: "winter-coat-200-250g", label: "200–250g Fill Winter Coat", productIds: [67, 106], openProductId: 106 },
        ],
      },
    ],
    featured: {
      title: "Horsewear & Rugs",
      sub: '75" Turnout Jhool, Bandages & Fly Veils',
      img: horseProtectionRugsImg,
    },
  },
  {
    id: "protective-gear",
    num: "07",
    label: "Protective Gear",
    shortDesc: "Rider helmets, safety vests, hoof & bell boots designed for impact protection.",
    matchProduct: (p) => [3, 15, 17, 19, 26, 30, 42, 46, 59, 76].includes(p.id),
    columns: [
      {
        id: "protective-gear-directory",
        heading: "Protective Equipment",
        splitItemsColumns: 2,
        items: [
          { id: "gloves", label: "Gloves", productIds: [], requiresConfirmation: true },
          { id: "helmets", label: "Helmets", productIds: [59], openProductId: 59 },
          { id: "knee-guards", label: "Knee Guards", productIds: [], requiresConfirmation: true },
          { id: "chaps", label: "Chaps", productIds: [], requiresConfirmation: true },
          { id: "other-protective-gear", label: "Other Protective Gear", productIds: [17, 46, 76, 3, 26, 15, 19, 30, 42] },
        ],
      },
    ],
    featured: {
      title: "Protective Gear",
      sub: "Helmets, Safety Vests & Hoof Protection",
      img: redHorseBellBootsImg,
    },
  },
  {
    id: "health-supplies",
    num: "08",
    label: "Health Supplies",
    shortDesc: "Hoof health care, slow-feed hay net equipment, grazing muzzles & fly protection.",
    matchProduct: (p) => [3, 8, 9, 18, 26, 27, 29, 31, 65, 69, 72, 108].includes(p.id),
    columns: [
      {
        id: "health-care",
        heading: "Health Care",
        items: [
          { id: "hip-joint-care", label: "Hip & Joint Care", productIds: [], requiresConfirmation: true },
          { id: "hoof-health-care", label: "Hoof Health Care", productIds: [3, 9, 18, 26, 29, 69] },
          { id: "other-health-supplies", label: "Other Health Supplies", productIds: [65], openProductId: 65 },
        ],
      },
      {
        id: "feeding-watering",
        heading: "Feeding & Watering",
        items: [
          { id: "feeding-equipment", label: "Feeding Equipment", productIds: [8, 27] },
          { id: "watering-equipment", label: "Watering Equipment", productIds: [], requiresConfirmation: true },
        ],
      },
      {
        id: "pest-control",
        heading: "Pest Control",
        items: [
          { id: "fly-mosquito-control", label: "Fly & Mosquito Control", productIds: [31, 72, 108] },
        ],
      },
    ],
    featured: {
      title: "Health & Stable Care",
      sub: "Slow-Feed Nets, Hoof Care & Fly Control",
      img: redHorseHayNetImg,
    },
  },
  {
    id: "grooming",
    num: "09",
    label: "Grooming & Stable",
    shortDesc: "Hardwood brushes, iron khararas, curry combs, clippers, hay nets & farrier tools.",
    matchProduct: (p) => p.category === "grooming",
    columns: [
      {
        id: "grooming-tools",
        heading: "Grooming Tools",
        splitItemsColumns: 2,
        items: [
          { id: "wooden-grooming-brush", label: "Wooden Horse Grooming Brush", productIds: [6], openProductId: 6 },
          { id: "iron-kharara-massage-comb", label: "Iron Kharara Massage Comb", productIds: [4, 25, 37], openProductId: 4 },
          { id: "rubber-curry-comb", label: "Rubber Curry Comb", productIds: [11], openProductId: 11 },
          { id: "6-ring-hair-scraper", label: "6-Ring Stainless Hair Scraper", productIds: [82], openProductId: 82 },
          { id: "hoof-pick-brush-horse-head", label: "Hoof Pick Brush with Horse Head", productIds: [9], openProductId: 9 },
          { id: "brushes-dematting-tools", label: "Brushes & Dematting Tools", productIds: [1, 6, 7, 35, 89] },
          { id: "clippers", label: "Clippers", productIds: [107], openProductId: 107 },
          { id: "350w-electric-animal-clipper", label: "350W Electric Animal Clipper", productIds: [107], openProductId: 107 },
          { id: "curry-combs", label: "Curry Combs", productIds: [11, 4, 25, 37, 45, 57, 82] },
          { id: "other-grooming", label: "Other Grooming", productIds: [23, 45, 57, 90] },
        ],
      },
      {
        id: "stable-farrier-tools",
        heading: "Stable & Farrier Tools",
        items: [
          { id: "slow-feed-hay-net-bag", label: "Slow Feed Hay Net Bag", productIds: [8, 27], openProductId: 8 },
          { id: "steel-horseshoes-naal", label: "Steel Horseshoes Naal (Full Set)", productIds: [18], openProductId: 18 },
          { id: "hoof-trimming-farrier-knife", label: "Hoof Trimming Farrier Knife", productIds: [69], openProductId: 69 },
        ],
      },
    ],
    featured: {
      title: "Grooming & Stable",
      sub: "Artisan Khararas & Farrier Tools",
      img: groomingStableImg,
    },
  },
  {
    id: "rider",
    num: "10",
    label: "Rider & Apparel",
    shortDesc: "Rider apparel & accessories — detailed subcategory range awaiting client confirmation.",
    matchProduct: (p) => p.category === "rider",
    isPendingConfirmation: true,
    pendingMessage:
      "The detailed product & subcategory directory for Rider & Apparel is awaiting final confirmation. Explore existing rider essentials in our catalogue or message us for sizing & trade orders.",
    columns: [],
    featured: {
      title: "Rider & Apparel",
      sub: "Browse Available Rider Essentials",
      img: riderApparelImg,
    },
  },
];

// Additional canonical sub-filter definitions (used by Footer subcategory links and shareable URL hashes)
export const EXTRA_SUBFILTERS = {
  "footer-english-saddles": {
    categoryId: "saddles",
    itemLabel: "English Saddles",
    productIds: [97, 104, 75],
  },
  "footer-dressage-saddles": {
    categoryId: "saddles",
    itemLabel: "Dressage Saddles",
    productIds: [97],
  },
  "footer-jumping-saddles": {
    categoryId: "saddles",
    itemLabel: "Jumping Saddles",
    productIds: [104],
  },
  "footer-polo-saddles": {
    categoryId: "saddles",
    itemLabel: "Polo Saddles",
    productIds: [75],
  },
  "footer-turnout-rugs": {
    categoryId: "horsewear",
    itemLabel: "Turnout Rugs & Jhool",
    productIds: [34, 49, 60, 62, 67, 103, 106],
  },
  "footer-fly-veils-boots": {
    categoryId: "horsewear",
    itemLabel: "Fly Veils & Boots",
    productIds: [3, 15, 19, 26, 30, 31, 41, 42, 72, 108],
  },
  "footer-riding-breeches": {
    categoryId: "rider",
    itemLabel: "Riding Breeches",
    productIds: [2],
  },
  "footer-body-protectors-spurs": {
    categoryId: "rider",
    itemLabel: "Body Protectors & Spurs",
    productIds: [17, 46, 50, 76, 77],
  },
  "footer-stirrups-girths": {
    categoryId: "stirrups",
    itemLabel: "Aligarh Stirrups & Girths",
    productIds: [20, 38, 39, 54, 56, 58, 71, 80, 83],
  },
  "footer-bridles-browbands": {
    categoryId: "bridles",
    itemLabel: "Bridles & Browbands",
    productIds: [22, 31, 88],
  },
};

export const CATALOGUE_TABS = [
  { id: "all", label: "All Products" },
  ...NAV_CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
];

export function normalizeCategoryId(rawId) {
  if (!rawId || rawId === "all") return "all";
  const direct = NAV_CATEGORIES.find((c) => c.id === rawId);
  if (direct) return direct.id;
  const aliasMatch = NAV_CATEGORIES.find((c) => c.legacyIds?.includes(rawId));
  return aliasMatch ? aliasMatch.id : rawId;
}

export function getNavCategoryById(rawId) {
  const id = normalizeCategoryId(rawId);
  return NAV_CATEGORIES.find((c) => c.id === id) || null;
}

export function getCategoryLabel(rawId) {
  if (!rawId || rawId === "all") return "All Products";
  const cat = getNavCategoryById(rawId);
  return cat ? cat.label : rawId;
}

export function getCategoryProductCount(productsList, rawId) {
  const id = normalizeCategoryId(rawId);
  if (id === "all") return productsList.length;
  const cat = NAV_CATEGORIES.find((c) => c.id === id);
  if (cat?.matchProduct) {
    return productsList.filter(cat.matchProduct).length;
  }
  return productsList.filter((p) => p.category === id).length;
}

export function getColumnProductIds(column) {
  if (!column?.items) return [];
  const seen = new Set();
  for (const item of column.items) {
    for (const pid of item.productIds || []) {
      seen.add(pid);
    }
  }
  return Array.from(seen);
}

/**
 * Resolve any subId back to its filter definition (for URL hash sync & direct reload).
 */
export function resolveSubFilterById(subId, categoryId) {
  if (!subId) return null;

  if (EXTRA_SUBFILTERS[subId]) {
    const extra = EXTRA_SUBFILTERS[subId];
    return {
      categoryId: extra.categoryId,
      subId,
      itemLabel: extra.itemLabel,
      productIds: extra.productIds,
      requiresConfirmation: false,
    };
  }

  const targetCategories = categoryId
    ? [getNavCategoryById(categoryId)].filter(Boolean)
    : NAV_CATEGORIES;

  for (const cat of targetCategories) {
    for (const col of cat.columns || []) {
      if (col.id === subId) {
        return {
          categoryId: cat.id,
          subId: col.id,
          heading: col.heading,
          itemLabel: col.heading,
          productIds: getColumnProductIds(col),
          requiresConfirmation: false,
        };
      }
      for (const item of col.items || []) {
        if (item.id === subId) {
          return {
            categoryId: cat.id,
            subId: item.id,
            heading: col.heading,
            itemLabel: item.label,
            productIds: Array.isArray(item.productIds) ? item.productIds : [],
            requiresConfirmation: Boolean(item.requiresConfirmation),
          };
        }
      }
    }
  }

  return null;
}

/**
 * Builds canonical shareable hash URL for any catalogue filter state.
 */
export function buildCatalogueHash(filterState) {
  const catId = normalizeCategoryId(filterState?.categoryId || "all");
  const subId = filterState?.subId || "";
  const search = filterState?.searchQuery?.trim() || "";

  if (catId === "all" && !subId && !search) {
    return "#featured";
  }

  const params = new URLSearchParams();
  if (catId !== "all") params.set("category", catId);
  if (subId) params.set("sub", subId);
  if (search) params.set("q", search);
  return `#featured?${params.toString()}`;
}

/**
 * Parses URL hash (#featured?category=horsewear&sub=blankets-sheets or #category=saddles) into filter state.
 */
export function parseCatalogueHash(hashStr) {
  if (!hashStr) return null;

  const simpleCat = hashStr.match(/^#category=([a-z0-9-]+)$/i);
  if (simpleCat) {
    return {
      categoryId: normalizeCategoryId(simpleCat[1]),
      subId: null,
      productIds: null,
      itemLabel: null,
      heading: null,
      searchQuery: "",
      shouldScrollFeatured: true,
    };
  }

  if (hashStr === "#featured") {
    return {
      categoryId: "all",
      subId: null,
      productIds: null,
      itemLabel: null,
      heading: null,
      searchQuery: "",
      shouldScrollFeatured: true,
    };
  }

  if (hashStr.startsWith("#featured?")) {
    const queryStr = hashStr.slice("#featured?".length);
    const params = new URLSearchParams(queryStr);
    const rawCat = params.get("category") || "all";
    const subId = params.get("sub") || params.get("subcategory") || null;
    const q = params.get("q") || "";
    const catId = normalizeCategoryId(rawCat);

    if (subId) {
      const resolved = resolveSubFilterById(subId, catId !== "all" ? catId : null);
      if (resolved) {
        return {
          ...resolved,
          searchQuery: q,
          shouldScrollFeatured: true,
        };
      }
    }

    return {
      categoryId: catId,
      subId: null,
      heading: null,
      itemLabel: null,
      productIds: null,
      requiresConfirmation: false,
      searchQuery: q,
      shouldScrollFeatured: true,
    };
  }

  return null;
}

/**
 * Filters products based on the current active navigation filter state.
 */
export function filterProductsByNavSelection(productsList, activeFilter) {
  if (!activeFilter || activeFilter.categoryId === "all") {
    return productsList;
  }

  if (Array.isArray(activeFilter.productIds)) {
    const idSet = new Set(activeFilter.productIds);
    return productsList.filter((p) => idSet.has(p.id));
  }

  const cat = getNavCategoryById(activeFilter.categoryId);
  if (cat?.matchProduct) {
    return productsList.filter(cat.matchProduct);
  }

  return productsList.filter((p) => p.category === activeFilter.categoryId);
}

/**
 * Opens a specific product full-screen detail view (#product=<id>).
 */
export function openProductHash(productId) {
  if (!productId) return;
  window.location.hash = `product=${productId}`;
}

/**
 * Shared client-side navigation trigger for Main Categories, Subcategory Headings, Category Links, Hero CTAs & Logo Reset.
 */
export function navigateToCatalogueFilter(payload, options = {}) {
  const { scroll = true, updateUrl = true } = options;

  const detail =
    typeof payload === "string"
      ? { categoryId: normalizeCategoryId(payload) }
      : {
          ...payload,
          categoryId: normalizeCategoryId(payload?.categoryId || "all"),
        };

  const targetHash = buildCatalogueHash(detail);

  if (updateUrl) {
    if (scroll) {
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
      const featuredEl = document.getElementById("featured");
      if (featuredEl) {
        featuredEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      window.history.replaceState(null, "", window.location.pathname + "#");
    }
  } else if (scroll) {
    const featuredEl = document.getElementById("featured");
    if (featuredEl) {
      featuredEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  try {
    sessionStorage.setItem("zw_filter", JSON.stringify(detail));
    sessionStorage.setItem("zw_cat", detail.categoryId);
  } catch {
    /* noop */
  }

  window.dispatchEvent(new CustomEvent("zw:filterCategory", { detail }));
}
