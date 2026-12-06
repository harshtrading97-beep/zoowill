// ZoOwill Equestrian — Centralized Navigation, Mega Menu & URL Hash Routing Config
// Single source of truth derived from products.js for Navbar, MegaMenu, MegaMenuColumn,
// MobileMenu, CategoryShowcase, Footer, SearchOverlay, FeaturedCatalogue & ProductModal.

import {
  products,
  productBelongsToCategory,
  productBelongsToSubcategory,
  getProductsByCategory,
  getProductsBySubcategory,
  getProductById,
} from "./products";

import { getProductRating } from "./reviews";
import { getProductPath } from "../utils/productRoutes";

import {
  saddlesKathisImg,
  harnessesImg,
  bridlesBitsImg,
  haltersLeadsImg,
  stirrupsGirthsImg,
  horseProtectionRugsImg,
  groomingStableImg,
  riderApparelImg,
  petSuppliesImg,
  redHorseBellBootsShowcaseImg as redHorseBellBootsImg,
  redHorseHayNetShowcaseImg as redHorseHayNetImg,
} from "./productImages";

export const DEFAULT_DOCUMENT_TITLE =
  "ZoOwill Equestrian | Saddlery, Tack & Stable Essentials";
export const DEFAULT_DESCRIPTION =
  "Explore ZoOwill Equestrian’s Indian saddlery, Kashmiri Kathis, riding tack, horsewear, grooming tools and stable essentials.";

export const WHATSAPP_ENQUIRY_URL =
  "https://wa.me/916394549702?text=Hello%20ZoOwill%20Equestrian%2C%20I%20would%20like%20to%20enquire%20about%20your%20products.";

export function buildCategoryWhatsAppUrl(topicLabel) {
  const msg = encodeURIComponent(
    `Hello ZoOwill Equestrian, I would like to enquire about *${topicLabel}*. Please share available options, pricing, and bulk/retail dispatch details.`
  );
  return `https://wa.me/916394549702?text=${msg}`;
}

function deriveSubcategoryIds(categoryId, subId) {
  return getProductsBySubcategory(subId, categoryId).map((p) => p.id);
}

// Generate Harnesses menu items directly from products.js
const HARNESS_MENU_ITEMS = getProductsByCategory("harnesses").map((p) => ({
  id: `harness-product-${p.id}`,
  label: p.name.replace(/^ZoOwill\s+/i, ""),
  openProductId: p.id,
  shortDesc: p.description,
  productIds: [p.id],
}));

const RIDER_GROUPS = [
  {
    id: "riding-breeches-belts",
    heading: "Riding Breeches & Belts",
    shortDesc: "Slim-fit riding breeches and textured leather belts.",
    products: [[2, "Unisex Riding Breeches"], [12, "Textured Leather Riding Belt"]],
  },
  {
    id: "body-protectors-safety-vests",
    heading: "Body Protectors & Safety Vests",
    shortDesc: "Padded riding vests in XS, Small and Large.",
    products: [[17, "XS Padded Vest"], [76, "Small Side-Laced Vest"], [46, "Large Padded Vest"]],
  },
  {
    id: "riding-helmets",
    heading: "Riding Helmets",
    shortDesc: "A matte black riding helmet with vents and an adjustable chin harness.",
    products: [[59, "Ventilated Riding Helmet"]],
  },
  {
    id: "spurs-riding-accessories",
    heading: "Spurs & Riding Accessories",
    shortDesc: "Stainless-steel and composite spurs supplied with straps.",
    products: [[50, "Stainless-Steel Spurs"], [77, "Composite Fibre Spurs"]],
  },
].map(({ products: entries, ...group }) => ({
  ...group,
  productIds: entries.map(([id]) => id),
  items: entries.map(([id, label]) => ({
    id: `rider-product-${id}`,
    label,
    openProductId: id,
    shortDesc: getProductById(id).caption,
    productIds: [id],
  })),
}));

const RAW_NAV_CATEGORIES = [
  {
    id: "saddles",
    num: "01",
    label: "Saddles & Kathis",
    shortDesc: "Handcrafted English saddles, bareback sets & traditional Kashmiri Kathis.",
    columns: [
      {
        id: "english-polo-saddles",
        heading: "English & Polo Saddles",
        shortDesc: "Dressage, all-purpose jumping and polo saddles.",
        items: [
          {
            id: "leather-dressage-18",
            label: 'Leather Dressage 18"',
            openProductId: 97,
            shortDesc: "Black leather 18-inch dressage saddle with wool-flocked panels.",
          },
          {
            id: "jumping-saddle",
            label: "Jumping Saddle",
            openProductId: 104,
            shortDesc: "All-purpose black leather jumping saddle crafted for balanced arena riding.",
          },
          {
            id: "polo-heavy-duty-saddle",
            label: "Polo Heavy Duty Saddle",
            openProductId: 75,
            shortDesc: "Heavy-duty brown leather polo saddle with an ergonomic deep seat.",
          },
        ],
      },
      {
        id: "bareback-saddles-pads",
        heading: "Bareback Pads & Sets",
        shortDesc: "Cushioned bareback pads and sets with attachment straps. Check pad dimensions and included tack.",
        items: [
          {
            id: "bareback-pad-saddle-set",
            label: "Bareback Pad Saddle Set",
            openProductId: 36,
            shortDesc: "4-in-1 bareback saddle pad sets and cushioned mesh pads with girth straps.",
          },
        ],
      },
      {
        id: "kashmiri-kathis",
        heading: "Kashmiri Kathis",
        shortDesc: "Traditional 15-inch and 17-inch Kashmiri leather Kathis with brass or plain fittings.",
        items: [
          {
            id: "printed-brass-fitting-kathi",
            label: "Brass-Fitted Kathi",
            openProductId: 79,
            shortDesc: "Handcrafted brown leather Kashmiri Kathis accented with solid brass fittings.",
          },
          {
            id: "plain-leather-kathi-17",
            label: 'Plain Leather Kathi 17"',
            openProductId: 84,
            shortDesc: "Plain black leather 17-inch Kashmiri Kathi finished with blue accent straps.",
          },
          {
            id: "handle-support-kathi",
            label: "Handle Support Kathi",
            openProductId: 105,
            shortDesc: "Plain black leather 17-inch Kashmiri Kathi built with a front grip handle.",
          },
          {
            id: "fleece-lined-panels",
            label: "Lined & Flocked Panels",
            shortDesc: "Saddles and traditional Kashmiri Kathis built with fleece-lined or wool-flocked panels.",
          },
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
    columns: [
      {
        id: "heavy-driving-harnesses",
        heading: "Heavy Driving Harnesses",
        shortDesc: "Heavy-duty single and double-horse leather driving harness sets in Cob sizes.",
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
    shortDesc: "Browse bridles, reins and bits. Check head measurements for bridles and mouthpiece width for bits.",
    columns: [
      {
        id: "bridles-martingales",
        heading: "Bridles & Breastplates",
        shortDesc: "Leather and coated-webbing bridles, chest collars (Seeneband), and breastplates with reins.",
        items: [
          {
            id: "leather-bridle-crystal",
            label: "Leather Bridle with Crystal Browband",
            openProductId: 22,
            shortDesc: "Padded black leather bridle featuring a crystal browband and matching reins.",
          },
          {
            id: "biothane-synthetic-bridle",
            label: "Coated-Webbing Bridle",
            openProductId: 88,
            shortDesc: "Black coated-webbing bridle supplied with reins.",
          },
          {
            id: "leather-breastplate-reins",
            label: "Leather Breastplate with Reins",
            openProductId: 28,
            shortDesc: "Black leather horse breastplate with reins and stainless steel hardware.",
          },
          {
            id: "seeneband-chest-collar",
            label: "Seeneband Chest Collar",
            openProductId: 102,
            shortDesc: "Padded horse chest collars (Seeneband) for everyday training and riding.",
          },
        ],
      },
      {
        id: "stainless-steel-iron-bits",
        heading: "Stainless Steel & Iron Bits",
        shortDesc: "Loose ring, Chifney, Springkandare curb, dual-ring, and rubber mouthpiece bits.",
        items: [
          {
            id: "loose-ring-snaffle-bit",
            label: "Loose Ring Snaffle Bit",
            openProductId: 24,
            shortDesc: "Iron and stainless steel loose ring snaffle bits for balanced rein communication.",
          },
          {
            id: "chifney-snaffle-bit",
            label: "Chifney Bit",
            openProductId: 33,
            shortDesc: "Stainless steel Chifney bit with a listed 127 mm mouthpiece.",
          },
          {
            id: "springkandare-curb-chain",
            label: "Springkandare with Curb Chain",
            openProductId: 100,
            shortDesc: "Stainless steel Springkandare curb bit supplied with a curb chain.",
          },
          {
            id: "rubber-mouthpiece-bit",
            label: "Rubber Mouthpiece Bit",
            openProductId: 32,
            shortDesc: "Soft rubber mouthpiece bit paired with stainless steel rings.",
          },
          {
            id: "dual-ring-snaffle-bit",
            label: "Dual Ring Snaffle Bit",
            openProductId: 55,
            shortDesc: "Iron dual-ring plain and twisted-mouthpiece snaffle bits.",
          },
        ],
      },
      {
        id: "reins-accessories",
        heading: "Reins & Accessories",
        shortDesc: "Bridles and breastplates supplied with reins, plus padded chest collars.",
        items: [
          {
            id: "reins",
            label: "Tack with Reins",
            shortDesc: "Bridles, breastplates, and driving sets supplied with matched riding or driving reins.",
          },
          {
            id: "breastplates",
            label: "Breastplates",
            shortDesc: "Leather and fleece-padded nylon breastplates and chest collars (Seeneband).",
          },
          {
            id: "martingales",
            label: "Martingales",
            requiresConfirmation: true,
            shortDesc: "Standing and running leather martingales — catalogue listings coming soon.",
          },
          {
            id: "other-bridle-accessories",
            label: "Other Bridle Accessories",
            shortDesc: "D-ring and chain-mouth training bits plus browband-attached fly fringe.",
          },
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
    columns: [
      {
        id: "nylon-padded-halters",
        heading: "Nylon Halters",
        shortDesc: "Foal, glitter-trim, Aztec 3-ply, and adjustable metal-buckle nylon halters.",
        items: [
          {
            id: "foal-halter-baby-horse",
            label: "Foal Halter for Baby Horse",
            openProductId: 5,
            shortDesc: "Adjustable red nylon halter proportioned safely for foals and baby horses.",
          },
          {
            id: "glitter-horse-halter",
            label: "Glitter Horse Halter",
            openProductId: 40,
            shortDesc: "Black and rose-gold glitter-trim nylon horse halter in Full size.",
          },
          {
            id: "aztec-pattern-3-ply-halter",
            label: "Aztec Pattern 3-Ply Halter",
            openProductId: 51,
            shortDesc: "3-ply heavy-duty webbing halters woven with classic Aztec patterns.",
          },
          {
            id: "fleece-padded-halter",
            label: "Adjustable Nylon Halters",
            shortDesc: "Adjustable heavy-duty and triple-ply nylon halters with metal buckles.",
          },
        ],
      },
      {
        id: "rope-chain-leads",
        heading: "Rope & Chain Leads",
        shortDesc: "Horse lead ropes and lunge lines with metal snap hooks.",
        items: [
          {
            id: "10-meter-flat-lead-rope",
            label: "10 Meter Flat Lead Rope",
            openProductId: 10,
            shortDesc: "10-meter flat white webbing horse lunge and lead rope with swivel snap hook.",
          },
          {
            id: "8m-cotton-nylon-lead",
            label: "8m Cotton-Nylon Handwoven Lead",
            openProductId: 16,
            shortDesc: "8-meter handwoven cotton-nylon lead rope with a heavy metal trigger snap.",
          },
          {
            id: "heavy-duty-braided-leash",
            label: "Heavy Duty Braided Leash",
            shortDesc: "1.5-meter braided rope leashes and striped collar-leash sets.",
          },
          {
            id: "metal-swivel-snap-hook",
            label: "Metal Swivel Snap Hook",
            shortDesc: "Lead ropes and leashes fitted with heavy-duty metal swivel snap clips.",
          },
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
    shortDesc: "Aligarh iron rakabs, aluminium stirrups, girths, spurs & quilted saddle pads.",
    columns: [
      {
        id: "iron-rakabs-stirrups",
        heading: "Stirrups & Stirrup Straps",
        shortDesc: "Aligarh iron rakabs, aluminium and polymer stirrups, and 145 cm stirrup leathers.",
        items: [
          {
            id: "aligarh-iron-rakkab",
            label: "Aligarh Iron Rakkab",
            openProductId: 38,
            shortDesc: "Classic Aligarh iron riding stirrups (Rakkab) with non-slip rubber treads.",
          },
          {
            id: "aluminium-safety-stirrups",
            label: "Aluminium Stirrups",
            openProductId: 54,
            shortDesc: "Lightweight aluminium and polymer stirrup sets built for everyday stability.",
          },
          {
            id: "leather-stirrup-straps-145cm",
            label: "Leather Stirrup Straps 145cm",
            openProductId: 20,
            shortDesc: "145 cm leather and nylon reinforced stirrup leathers with steel buckles.",
          },
          {
            id: "nylon-stirrup-belts",
            label: "Nylon Stirrup Straps",
            shortDesc: "Nylon webbing stirrup straps and polymer stirrup-and-strap pairs.",
          },
        ],
      },
      {
        id: "girths-saddle-pads",
        heading: "Girths & Saddle Pads",
        shortDesc: "Fleece-lined nylon girths, elastic race surcingles, 132 cm leather girths, and saddle pads.",
        items: [
          {
            id: "nylon-fleece-girth",
            label: "Nylon Fleece Girth",
            openProductId: 56,
            shortDesc: "Soft fleece-lined black nylon horse girth with stainless steel buckles.",
          },
          {
            id: "race-elastic-girth-surcingles",
            label: "Race Elastic Girth & Surcingles",
            openProductId: 58,
            shortDesc: "Elasticated race girths and surcingles with stainless steel buckles.",
          },
          {
            id: "leather-belly-girth-132cm",
            label: "Leather Belly Girth 132cm",
            openProductId: 83,
            shortDesc: "132 cm black leather belly girth with double elastic ends and center D-ring.",
          },
          {
            id: "imported-anti-slip-saddle-pad",
            label: "Imported Anti-Slip Saddle Pad",
            openProductId: 14,
            shortDesc: "Breathable shock-absorbing and anti-slip full-size saddle pads.",
          },
          {
            id: "quilted-sweatfree-saddle-pad",
            label: "Quilted & Sweatfree Saddle Pad",
            openProductId: 61,
            shortDesc: "Quilted cotton and winter saddle pads (Gaddi) in breathable 70 x 55 cm sizing.",
          },
        ],
      },
      {
        id: "additional-tack",
        heading: "Additional Tack",
        shortDesc: "All girths, stainless steel & composite riding spurs, and quilted or woven saddle blankets.",
        items: [
          {
            id: "girths-overgirths",
            label: "Girths & Overgirths",
            shortDesc: "Complete range of fleece nylon girths, race elastic girths, and leather belly girths.",
          },
          {
            id: "spurs",
            label: "Spurs",
            shortDesc: "Stainless steel and lightweight composite fibre riding spurs.",
          },
          {
            id: "saddle-blankets-pads",
            label: "Saddle Blankets & Pads",
            shortDesc: "Quilted cotton, winter Gaddi, anti-slip, and woven western saddle blankets.",
          },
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
    columns: [
      {
        id: "horsewear-bandaging",
        heading: "Horsewear & Bandaging",
        shortDesc: "Polo wraps, fly veils (Sehra), blinker hoods, bell boots, hoof boots, and plumes.",
        items: [
          {
            id: "bandages",
            label: "Bandages",
            shortDesc: "Cotton and fleece horse leg wraps & polo bandages in 11 x 300 cm pairs.",
          },
          {
            id: "fly-masks",
            label: "Fly Masks & Veils",
            shortDesc: "Crochet ear bonnets, fringe fly veils (Sehra), and blinker hood masks.",
          },
          {
            id: "other-horsewear-bandaging",
            label: "Other Horsewear & Bandaging",
            shortDesc: "Overreach bell boots, hoof boots, grazing muzzles, and ceremonial Kalngi plumes.",
          },
        ],
      },
      {
        id: "blankets-sheets",
        heading: "Blankets & Sheets",
        shortDesc: '75-inch waterproof turnout rain sheets and insulated winter Jhool blankets.',
        items: [
          {
            id: "waterproof-winter-jhool-75",
            label: '75" Waterproof Winter Jhool',
            openProductId: 67,
            shortDesc: '75-inch waterproof rain sheets and heavy fill winter Jhool turnout rugs.',
          },
          {
            id: "neck-cover-turnout-rug",
            label: "Neck Cover Turnout Rug",
            openProductId: 60,
            shortDesc: 'Full-coverage 75-inch waterproof winter turnout rugs with integrated neck cover.',
          },
          {
            id: "fleece-fitted-rain-sheet",
            label: "Fleece Fitted Rain Sheet",
            openProductId: 34,
            shortDesc: 'Breathable waterproof 75-inch turnout rain sheets for mild wet weather.',
          },
          {
            id: "winter-coat-200-250g",
            label: "200–250g Fill Winter Coat",
            openProductId: 106,
            shortDesc: 'Insulated 75-inch winter turnout rugs with warm 200–500 g thermal fill.',
          },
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
    shortDesc: "Riding helmets, padded vests, adjustable hoof boots and overreach bell boots.",
    columns: [
      {
        id: "protective-gear-directory",
        heading: "Protective Equipment",
        shortDesc: "Riding helmets, body protector vests, hoof boots and bell boots.",
        splitItemsColumns: 2,
        items: [
          {
            id: "rider-protection",
            label: "Rider Protection",
            shortDesc: "Riding helmets and padded vests. Confirm the fit range and certification with the seller.",
          },
          {
            id: "hoof-leg-protection",
            label: "Horse Hoof & Leg Protection",
            shortDesc: "Hoof boots and overreach bell boots. Compare each boot’s opening, height and fastening.",
          },
          {
            id: "gloves",
            label: "Gloves",
            requiresConfirmation: true,
            shortDesc: "Grip leather and stretch equestrian riding gloves — catalogue listings coming soon.",
          },
          {
            id: "helmets",
            label: "Helmets",
            openProductId: 59,
            shortDesc: "Ventilated matte black equestrian riding helmet (Medium).",
          },
          {
            id: "knee-guards",
            label: "Knee Guards",
            requiresConfirmation: true,
            shortDesc: "Horse tendon and rider protective knee guards — catalogue listings coming soon.",
          },
          {
            id: "chaps",
            label: "Chaps",
            requiresConfirmation: true,
            shortDesc: "Half chaps and lower-leg riding protection — catalogue listings coming soon.",
          },
          {
            id: "other-protective-gear",
            label: "Other Protective Gear",
            hideFromNavigation: true,
            shortDesc: "Padded rider body protector vests (XS–Large), adjustable hoof boots, and bell boots.",
          },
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
    columns: [
      {
        id: "health-care",
        heading: "Health Care",
        shortDesc: "Hoof boots, steel Naal horseshoes, farrier knives, hoof picks, and grazing muzzles.",
        items: [
          {
            id: "hip-joint-care",
            label: "Hip & Joint Care",
            requiresConfirmation: true,
            shortDesc: "Equine therapeutic wraps and hip & joint support supplies — coming soon.",
          },
          {
            id: "hoof-health-care",
            label: "Hoof Health Care",
            shortDesc: "Adjustable hoof boots, Naal horseshoes with nails, farrier knives, and hoof picks.",
          },
          {
            id: "other-health-supplies",
            label: "Other Health Supplies",
            openProductId: 65,
            shortDesc: "Ventilated adjustable horse grazing muzzle for controlled pasture intake.",
          },
        ],
      },
      {
        id: "feeding-watering",
        heading: "Feeding Equipment",
        shortDesc: "Slow-feed mesh and nylon hay nets. Check mesh opening and capacity for your feeding setup.",
        items: [
          {
            id: "feeding-equipment",
            label: "Feeding Equipment",
            shortDesc: "Slow-feed nylon and mesh hay net bags for horses and stable feeding.",
          },
          {
            id: "watering-equipment",
            label: "Watering Equipment",
            requiresConfirmation: true,
            shortDesc: "Stable buckets, drinkers, and watering hardware — catalogue listings coming soon.",
          },
        ],
      },
      {
        id: "pest-control",
        heading: "Fly Protection",
        shortDesc: "Breathable crochet ear bonnets (Sehra) and browband fly fringe veils.",
        items: [
          {
            id: "fly-mosquito-control",
            label: "Fly Masks & Veils",
            shortDesc: "Crochet ear bonnets and fringe fly veils protecting ears and eyes from flies.",
          },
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
    columns: [
      {
        id: "grooming-tools",
        heading: "Grooming Tools",
        shortDesc: "Hardwood coat brushes, iron khararas, curry combs, scrapers, hoof picks, and 350W clippers.",
        splitItemsColumns: 2,
        items: [
          {
            id: "wooden-grooming-brush",
            label: "Wooden Horse Grooming Brush",
            openProductId: 6,
            shortDesc: "23 x 11 cm wooden grooming brush with red bristles and hand strap.",
          },
          {
            id: "iron-kharara-massage-comb",
            label: "Iron Kharara Massage Comb",
            openProductId: 4,
            shortDesc: "Handcrafted metal Iron Kharara curry & massage combs with sturdy handles.",
          },
          {
            id: "rubber-curry-comb",
            label: "Rubber Curry Comb",
            openProductId: 11,
            shortDesc: "Flexible oval black rubber curry comb for gentle massage and shedding.",
          },
          {
            id: "6-ring-hair-scraper",
            label: "6-Ring Stainless Hair Scraper",
            openProductId: 82,
            shortDesc: "25.5 cm 6-ring stainless steel shedding and hair scraper with comfort grip.",
          },
          {
            id: "hoof-pick-brush-horse-head",
            label: "Hoof Pick Brush with Horse Head",
            openProductId: 9,
            shortDesc: "7-inch metal hook hoof pick and bristles shaped with a horse-head handle.",
          },
          {
            id: "brushes-dematting-tools",
            label: "Grooming Brushes",
            shortDesc: "Wooden coat brushes and long-handled dusting brushes.",
          },
          {
            id: "clippers",
            label: "Clippers",
            openProductId: 107,
            shortDesc: "350W heavy-duty electric horse and animal clipper ST020 with carry case.",
          },
          {
            id: "350w-electric-animal-clipper",
            label: "350W Electric Animal Clipper",
            openProductId: 107,
            shortDesc: "High-torque 350W ST020 electric clipper for neat horse coat trimming.",
          },
          {
            id: "curry-combs",
            label: "Curry Combs",
            shortDesc: "Rubber curry combs, metal Iron Khararas, 6-ring scrapers, and dual sweat wipers.",
          },
          {
            id: "other-grooming",
            label: "Other Grooming",
            shortDesc: "Silicone and textured rubber bathing gloves, sweat scrapers, and mane combs.",
          },
        ],
      },
      {
        id: "stable-farrier-tools",
        heading: "Stable & Farrier Tools",
        shortDesc: "Slow-feed hay nets, forged steel Naal horseshoes with nails, and 9-inch farrier knives.",
        items: [
          {
            id: "slow-feed-hay-net-bag",
            label: "Slow Feed Hay Net Bag",
            openProductId: 8,
            shortDesc: "Durable woven nylon and mesh slow-feed hay net bags for stall or paddock use.",
          },
          {
            id: "steel-horseshoes-naal",
            label: "Steel Horseshoes Naal",
            openProductId: 18,
            shortDesc: "Full set of 4 and front-pair steel horseshoes (Naal) complete with horseshoe nails.",
          },
          {
            id: "hoof-trimming-farrier-knife",
            label: "Hoof Trimming Farrier Knife",
            openProductId: 69,
            shortDesc: "9-inch stainless steel curved-blade farrier knife with wooden handle.",
          },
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
    shortDesc: "Rider breeches, leather belts, safety vests, helmets, and riding spurs.",
    columns: RIDER_GROUPS,
    featured: {
      title: "Rider & Apparel",
      sub: "Browse Available Rider Essentials",
      img: riderApparelImg,
    },
  },
  {
    id: "pets",
    num: "11",
    label: "Pet Supplies",
    shortDesc: "Dog collars, walking leads and pet grooming tools. Compare collar fit and lead length before ordering.",
    columns: [
      { id: "dog-collars-leads", heading: "Dog Collars & Leads", shortDesc: "Braided walking leads and matching collar sets." },
      { id: "pet-grooming", heading: "Pet Grooming", shortDesc: "Grooming tools for dogs and cats." },
    ],
    featured: { title: "Pet Supplies", sub: "Dog Walking & Grooming", img: petSuppliesImg },
  },
];

// Enrich NAV_CATEGORIES so every menu item automatically derives its `productIds` from products.js
export const NAV_CATEGORIES = RAW_NAV_CATEGORIES.map((cat) => ({
  ...cat,
  matchProduct: (p) => productBelongsToCategory(p, cat.id),
  columns: (cat.columns || []).map((col) => ({
    ...col,
    productIds: col.productIds ?? deriveSubcategoryIds(cat.id, col.id),
    items: (col.items || []).map((item) => {
      if (Array.isArray(item.productIds)) return item;
      const derived = deriveSubcategoryIds(cat.id, item.id);
      if (derived.length === 0 && item.openProductId && products.some((p) => p.id === item.openProductId)) {
        return { ...item, productIds: [item.openProductId] };
      }
      return { ...item, productIds: derived };
    }),
  })),
}));

export function getVisibleNavigationColumns(category) {
  return category.columns.filter((column) => column.productIds.length).map((column) => ({
    ...column,
    items: column.items.filter((item) => item.productIds.length && !item.hideFromNavigation),
  }));
}

// Canonical sub-filters used by Footer links & shareable URL hashes, all derived from products.js
export const EXTRA_SUBFILTERS = {
  "footer-english-saddles": {
    categoryId: "saddles",
    itemLabel: "English Saddles",
    shortDesc: "English dressage, all-purpose jumping, and heavy-duty polo leather saddles.",
    matchProduct: (p) =>
      productBelongsToCategory(p, "saddles") &&
      (productBelongsToSubcategory(p, "leather-dressage-18") ||
        productBelongsToSubcategory(p, "jumping-saddle") ||
        productBelongsToSubcategory(p, "polo-heavy-duty-saddle")),
  },
  "footer-dressage-saddles": {
    categoryId: "saddles",
    itemLabel: "Dressage Saddles",
    shortDesc: "Black leather 18-inch dressage saddle crafted with wool-flocked panels.",
    matchProduct: (p) => productBelongsToSubcategory(p, "leather-dressage-18"),
  },
  "footer-jumping-saddles": {
    categoryId: "saddles",
    itemLabel: "Jumping Saddles",
    shortDesc: "All-purpose black leather English jumping saddle.",
    matchProduct: (p) => productBelongsToSubcategory(p, "jumping-saddle"),
  },
  "footer-polo-saddles": {
    categoryId: "saddles",
    itemLabel: "Polo Saddles",
    shortDesc: "Heavy-duty leather polo saddle with ergonomic deep seat.",
    matchProduct: (p) => productBelongsToSubcategory(p, "polo-heavy-duty-saddle"),
  },
  "footer-turnout-rugs": {
    categoryId: "horsewear",
    itemLabel: "Turnout Rugs & Jhool",
    shortDesc: '75-inch horse turnout sheets and winter blankets (Jhool).',
    matchProduct: (p) =>
      productBelongsToCategory(p, "horsewear") &&
      productBelongsToSubcategory(p, "blankets-sheets"),
  },
  "footer-fly-veils-boots": {
    categoryId: "horsewear",
    itemLabel: "Fly Veils & Boots",
    shortDesc: "Fly veils (Sehra), blinker hoods, overreach bell boots, and hoof boots.",
    matchProduct: (p) =>
      productBelongsToCategory(p, "horsewear") &&
      (productBelongsToSubcategory(p, "fly-masks") ||
        productBelongsToSubcategory(p, "protective-gear-directory")),
  },
  "footer-riding-breeches": {
    categoryId: "rider",
    itemLabel: "Riding Breeches",
    shortDesc: "Unisex black slim-fit riding breeches with zip pocket and ankle fasteners.",
    matchProduct: (p) => p.id === 2,
  },
  "footer-body-protectors-spurs": {
    categoryId: "rider",
    itemLabel: "Body Protectors & Spurs",
    shortDesc: "Padded rider safety vests across sizes plus steel and composite riding spurs.",
    matchProduct: (p) =>
      productBelongsToCategory(p, "rider") &&
      (productBelongsToSubcategory(p, "other-protective-gear") ||
        productBelongsToSubcategory(p, "spurs")),
  },
  "footer-stirrups-girths": {
    categoryId: "stirrups",
    itemLabel: "Aligarh Stirrups & Girths",
    shortDesc: "Aligarh iron rakabs, aluminium/polymer stirrups, straps, and reinforced girths.",
    matchProduct: (p) =>
      productBelongsToCategory(p, "stirrups") &&
      (productBelongsToSubcategory(p, "iron-rakabs-stirrups") ||
        productBelongsToSubcategory(p, "girths-overgirths")),
  },
  "footer-bridles-browbands": {
    categoryId: "bridles",
    itemLabel: "Bridles & Browbands",
    shortDesc: "Crystal-browband leather bridles and coated-webbing bridles.",
    matchProduct: (p) =>
      productBelongsToCategory(p, "bridles") &&
      (productBelongsToSubcategory(p, "leather-bridle-crystal") ||
        productBelongsToSubcategory(p, "biothane-synthetic-bridle") ||
        p.id === 31),
  },
};

export const NEW_ARRIVALS_ID = "new-arrivals";
const NEW_ARRIVALS_CATEGORY = {
  id: NEW_ARRIVALS_ID,
  label: "New Arrivals",
  shortDesc: "Browse the latest 12 additions to the ZoOwill catalogue.",
  columns: [],
};

function getNewArrivals(productsList) {
  return [...productsList].sort((a, b) => b.id - a.id).slice(0, 12);
}

export const CATALOGUE_TABS = [
  { id: "all", label: "All Products" },
  NEW_ARRIVALS_CATEGORY,
  ...NAV_CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
];

export function normalizeCategoryId(rawId) {
  if (!rawId || rawId === "all") return "all";
  const direct = NAV_CATEGORIES.find((c) => c.id === rawId);
  if (direct) return direct.id;
  const aliasMatch = NAV_CATEGORIES.find((c) => c.legacyIds?.includes(rawId));
  return aliasMatch ? aliasMatch.id : rawId;
}

export function isValidCategoryId(rawId) {
  if (!rawId || rawId === "all") return true;
  const id = normalizeCategoryId(rawId);
  return id === NEW_ARRIVALS_ID || NAV_CATEGORIES.some((c) => c.id === id);
}

export function getNavCategoryById(rawId) {
  const id = normalizeCategoryId(rawId);
  if (id === NEW_ARRIVALS_ID) return NEW_ARRIVALS_CATEGORY;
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
  if (id === NEW_ARRIVALS_ID) return getNewArrivals(productsList).length;
  return productsList.filter((p) => productBelongsToCategory(p, id)).length;
}

export function getColumnProductIds(column) {
  if (!column) return [];
  if (Array.isArray(column.productIds) && column.productIds.length > 0) {
    return column.productIds;
  }
  const seen = new Set();
  for (const item of column.items || []) {
    for (const pid of item.productIds || []) {
      seen.add(pid);
    }
  }
  return Array.from(seen);
}

/**
 * Returns subcategory metadata + count for any subcategory ID (column, leaf item, or footer extra).
 */
export function resolveSubFilterById(subId, categoryId) {
  if (!subId) return null;

  if (EXTRA_SUBFILTERS[subId]) {
    const extra = EXTRA_SUBFILTERS[subId];
    return {
      categoryId: extra.categoryId,
      subId,
      itemLabel: extra.itemLabel,
      shortDesc: extra.shortDesc,
      productIds: products.filter(extra.matchProduct).map((p) => p.id),
      requiresConfirmation: false,
      isExtraFilter: true,
    };
  }

  const targetCategories = categoryId && categoryId !== "all"
    ? [getNavCategoryById(categoryId)].filter(Boolean)
    : NAV_CATEGORIES;

  for (const cat of targetCategories) {
    for (const col of cat.columns || []) {
      if (col.id === subId) {
        return {
          categoryId: cat.id,
          subId: col.id,
          columnId: col.id,
          heading: col.heading,
          itemLabel: col.heading,
          shortDesc: col.shortDesc || cat.shortDesc,
          productIds: col.productIds ?? deriveSubcategoryIds(cat.id, col.id),
          requiresConfirmation: false,
        };
      }
      for (const item of col.items || []) {
        if (item.id === subId) {
          return {
            categoryId: cat.id,
            subId: item.id,
            columnId: col.id,
            heading: col.heading,
            itemLabel: item.label,
            shortDesc: item.shortDesc || col.shortDesc || cat.shortDesc,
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
 * Returns top-level subcategory chips for a category view (columns for multi-column categories;
 * sub-items for single-column directory categories like Protective Gear; empty for pending categories).
 */
export function getCategorySubcategoryChips(categoryId, productsList = products) {
  const cat = getNavCategoryById(categoryId);
  if (!cat || !cat.columns?.length) {
    return [];
  }

  // Single-column directory (e.g. Protective Gear): expose its directory categories directly as switchable chips
  if (cat.columns.length === 1 && cat.columns[0].items?.some((it) => !it.openProductId || it.id === "helmets")) {
    const col = cat.columns[0];
    const hasGenericItems = col.items.some((it) => !it.openProductId);
    if (hasGenericItems) {
      return col.items.filter((item) => !item.hideFromNavigation).map((item) => ({
        id: item.id,
        label: item.label,
        columnId: col.id,
        heading: col.heading,
        shortDesc: item.shortDesc || col.shortDesc,
        requiresConfirmation: Boolean(item.requiresConfirmation),
        count: productsList.filter(
          (p) => productBelongsToCategory(p, cat.id) && productBelongsToSubcategory(p, item.id)
        ).length,
      })).filter(({ count }) => count > 0);
    }
  }

  return cat.columns.map((col) => ({
    id: col.id,
    label: col.heading,
    columnId: col.id,
    heading: col.heading,
    shortDesc: col.shortDesc,
    requiresConfirmation: false,
    count: productsList.filter(
      (p) => productBelongsToCategory(p, cat.id) && col.productIds.includes(p.id)
    ).length,
  })).filter(({ count }) => count > 0);
}

/**
 * Returns finer generic sub-filter pills within a selected column (excludes direct-product-only links).
 */
export function getSecondarySubcategoryPills(categoryId, activeSubId, productsList = products) {
  const cat = getNavCategoryById(categoryId);
  if (!cat || !activeSubId) return [];

  // For single-column directory categories (Protective Gear), top chips already represent items
  if (cat.columns.length === 1 && cat.columns[0].items.some((it) => !it.openProductId)) {
    return [];
  }

  const resolved = resolveSubFilterById(activeSubId, cat.id);
  const colId = resolved?.columnId;
  if (!colId) return [];

  const col = cat.columns.find((c) => c.id === colId);
  if (!col) return [];

  const genericItems = col.items.filter((it) => !it.hideFromNavigation && (!it.openProductId || it.id === activeSubId));
  if (genericItems.length === 0) return [];

  return genericItems.map((item) => ({
    id: item.id,
    label: item.label,
    columnId: col.id,
    heading: col.heading,
    shortDesc: item.shortDesc || col.shortDesc,
    requiresConfirmation: Boolean(item.requiresConfirmation),
    count: productsList.filter(
      (p) => productBelongsToCategory(p, cat.id) && productBelongsToSubcategory(p, item.id)
    ).length,
  })).filter(({ count }) => count > 0);
}

/**
 * Resolves the primary display subcategory { id, label, categoryId } for a product breadcrumb/search result.
 */
export function getProductPrimarySubcategory(product, preferredCategoryId = null) {
  if (!product) return null;
  const catId = normalizeCategoryId(preferredCategoryId || product.category);
  const cat = getNavCategoryById(catId);
  if (!cat) return null;

  for (const col of cat.columns || []) {
    if (col.productIds.includes(product.id)) {
      return { id: col.id, label: col.heading, categoryId: cat.id };
    }
    for (const item of col.items || []) {
      if (productBelongsToSubcategory(product, item.id)) {
        return {
          id: col.id,
          label: col.heading,
          itemId: item.id,
          itemLabel: item.label,
          categoryId: cat.id,
        };
      }
    }
  }
  return null;
}

/**
 * Returns related products: same subcategory first, then same primary/shared category, excluding current product.
 */
export function getRelatedProducts(product, productsList = products, limit = 4) {
  if (!product) return [];
  const subSet = new Set(product.subcategories || []);
  const candidates = [];

  for (const candidate of productsList) {
    if (candidate.id === product.id) continue;
    let sharedSubCount = 0;
    for (const s of candidate.subcategories || []) {
      if (subSet.has(s)) sharedSubCount++;
    }
    const samePrimaryCat = candidate.category === product.category ? 1 : 0;
    const sameSharedCat = productBelongsToCategory(candidate, product.category) ? 1 : 0;

    if (sharedSubCount > 0 || samePrimaryCat > 0 || sameSharedCat > 0) {
      const score =
        samePrimaryCat * 25 +
        sharedSubCount * (samePrimaryCat ? 15 : 6) +
        sameSharedCat * 4;
      candidates.push({ product: candidate, score });
    }
  }

  candidates.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return (getProductRating(b.product.id).averageRating || 0) - (getProductRating(a.product.id).averageRating || 0);
  });

  return candidates.slice(0, limit).map((c) => c.product);
}

/**
 * Builds canonical shareable hash URL for any catalogue filter state.
 */
export function buildCatalogueHash(filterState) {
  const rawCat = filterState?.categoryId || "all";
  const catId = normalizeCategoryId(rawCat);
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
 * Parses URL hash (#featured?category=saddles&sub=english-polo-saddles or #category=saddles)
 * into canonical filter state, explicitly flagging unrecognized ?category= or ?sub= values.
 */
export function parseCatalogueHash(hashStr) {
  if (!hashStr) return null;

  const simpleCat = hashStr.match(/^#category=([a-z0-9-]+)$/i);
  if (simpleCat) {
    const catId = normalizeCategoryId(simpleCat[1]);
    return {
      categoryId: catId,
      subId: null,
      productIds: null,
      itemLabel: null,
      heading: null,
      searchQuery: "",
      isInvalidCategory: !isValidCategoryId(catId),
      isInvalidSubcategory: false,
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
      isInvalidCategory: false,
      isInvalidSubcategory: false,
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
    const validCat = isValidCategoryId(catId);

    if (!validCat) {
      return {
        categoryId: rawCat,
        subId,
        heading: null,
        itemLabel: subId || rawCat,
        productIds: [],
        requiresConfirmation: false,
        searchQuery: q,
        isInvalidCategory: true,
        isInvalidSubcategory: Boolean(subId),
        shouldScrollFeatured: true,
      };
    }

    if (subId) {
      const resolved = resolveSubFilterById(subId, catId !== "all" ? catId : null);
      if (resolved) {
        return {
          ...resolved,
          searchQuery: q,
          isInvalidCategory: false,
          isInvalidSubcategory: false,
          shouldScrollFeatured: true,
        };
      }
      return {
        categoryId: catId,
        subId,
        heading: null,
        itemLabel: subId,
        productIds: [],
        requiresConfirmation: false,
        searchQuery: q,
        isInvalidCategory: false,
        isInvalidSubcategory: true,
        shouldScrollFeatured: true,
      };
    }

    return {
      categoryId: catId,
      subId: null,
      heading: null,
      itemLabel: null,
      productIds: null,
      requiresConfirmation: false,
      searchQuery: q,
      isInvalidCategory: false,
      isInvalidSubcategory: false,
      shouldScrollFeatured: true,
    };
  }

  return null;
}

/**
 * Filters products based on the current active navigation filter state.
 */
export function filterProductsByNavSelection(productsList, activeFilter) {
  if (!activeFilter) return productsList;
  if (activeFilter.isInvalidCategory || activeFilter.isInvalidSubcategory) {
    return [];
  }
  if (activeFilter.categoryId === "all" && !activeFilter.subId) {
    return productsList;
  }
  if (activeFilter.categoryId === NEW_ARRIVALS_ID && !activeFilter.subId) {
    return getNewArrivals(productsList);
  }

  if (activeFilter.subId) {
    if (EXTRA_SUBFILTERS[activeFilter.subId]) {
      return productsList.filter(EXTRA_SUBFILTERS[activeFilter.subId].matchProduct);
    }
    const productIds = activeFilter.productIds ?? resolveSubFilterById(activeFilter.subId, activeFilter.categoryId)?.productIds;
    return productsList.filter((product) =>
      productBelongsToCategory(product, activeFilter.categoryId) &&
      (productIds ? productIds.includes(product.id) : productBelongsToSubcategory(product, activeFilter.subId))
    );
  }

  if (Array.isArray(activeFilter.productIds)) {
    const idSet = new Set(activeFilter.productIds);
    return productsList.filter((p) => idSet.has(p.id));
  }

  return productsList.filter((p) =>
    productBelongsToCategory(p, activeFilter.categoryId)
  );
}

/**
 * Computes consistent document.title for any home, category, subcategory, or product route.
 */
export function getPageTitleForRoute({ product = null, activeFilter = null } = {}) {
  if (product) {
    return product.name.startsWith("ZoOwill") ? product.name : `${product.name} | ZoOwill`;
  }
  if (activeFilter?.isInvalidCategory || activeFilter?.isInvalidSubcategory) {
    return "Collection Not Found — ZoOwill Equestrian";
  }
  if (activeFilter?.categoryId && activeFilter.categoryId !== "all") {
    if (activeFilter.subId && activeFilter.itemLabel) {
      return `${activeFilter.itemLabel} — ZoOwill Equestrian`;
    }
    const cat = getNavCategoryById(activeFilter.categoryId);
    if (cat) return `${cat.label} — ZoOwill Equestrian`;
  }
  return DEFAULT_DOCUMENT_TITLE;
}

export function getPageMetadata({ product = null, activeFilter = null } = {}) {
  const title = getPageTitleForRoute({ product, activeFilter });
  if (product) return { title, description: product.caption, path: getProductPath(product.id), product };
  if (activeFilter?.isInvalidCategory || activeFilter?.isInvalidSubcategory) {
    return { title, description: "Browse current collections in the ZoOwill Equestrian catalogue.", noindex: true };
  }

  const category = getNavCategoryById(activeFilter?.categoryId);
  return {
    title,
    description: activeFilter?.shortDesc || category?.shortDesc || DEFAULT_DESCRIPTION,
  };
}

/**
 * Opens a specific product full-screen detail view.
 */
export function openProductHash(productId, categoryId = null) {
  const path = getProductPath(productId);
  if (!productId || window.location.pathname === path) return;
  window.history.pushState({ productCategory: categoryId }, "", path);
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}

/**
 * Shared client-side navigation trigger for Main Categories, Subcategory Headings, Category Links, Hero CTAs & Logo Reset.
 */
export function navigateToCatalogueFilter(payload, options = {}) {
  const { scroll = true, updateUrl = true, reset = false } = options;

  const detail =
    typeof payload === "string"
      ? { categoryId: normalizeCategoryId(payload) }
      : {
          ...payload,
          categoryId: normalizeCategoryId(payload?.categoryId || "all"),
        };

  const targetHash = buildCatalogueHash(detail);

  if (updateUrl) {
    const { pathname, hash } = window.location;
    const fromMissingPage = pathname !== "/" && pathname !== "/index.html";
    if (fromMissingPage || hash !== targetHash) {
      window.history.pushState(null, "", (fromMissingPage ? "/" : pathname) + targetHash);
      if (fromMissingPage) window.dispatchEvent(new HashChangeEvent("hashchange"));
    }
  }

  window.dispatchEvent(
    new CustomEvent("zw:filterCategory", {
      detail: {
        ...detail,
        _shouldScroll: Boolean(scroll),
        _reset: reset,
      },
    })
  );
}

/**
 * Dev-time audit validating product/navigation integrity with zero drift.
 */
export function runCatalogueValidation() {
  const productIdSet = new Set(products.map((p) => p.id));
  const invalidMenuIds = [];
  const emptySubcategories = [];
  const reachableProductIds = new Set();

  for (const cat of NAV_CATEGORIES) {
    const catProducts = products.filter((p) => productBelongsToCategory(p, cat.id));
    catProducts.forEach((p) => reachableProductIds.add(p.id));

    for (const col of cat.columns || []) {
      if ((col.productIds || []).length === 0) {
        emptySubcategories.push({ categoryId: cat.id, subId: col.id, label: col.heading });
      }
      for (const pid of col.productIds || []) {
        if (!productIdSet.has(pid)) {
          invalidMenuIds.push({ categoryId: cat.id, subId: col.id, productId: pid });
        }
      }
      for (const item of col.items || []) {
        if (item.openProductId && !productIdSet.has(item.openProductId)) {
          invalidMenuIds.push({
            categoryId: cat.id,
            subId: item.id,
            openProductId: item.openProductId,
          });
        }
        const count = (item.productIds || []).length;
        if (count === 0) {
          emptySubcategories.push({
            categoryId: cat.id,
            subId: item.id,
            label: item.label,
            requiresConfirmation: Boolean(item.requiresConfirmation),
          });
        }
        for (const pid of item.productIds || []) {
          if (!productIdSet.has(pid)) {
            invalidMenuIds.push({ categoryId: cat.id, subId: item.id, productId: pid });
          }
        }
      }
    }
  }

  const unreachableProducts = products
    .filter((p) => !reachableProductIds.has(p.id))
    .map((p) => ({ id: p.id, name: p.name }));

  const productsWithoutSubcategory = products
    .filter((p) => !getProductPrimarySubcategory(p))
    .map((p) => ({ id: p.id, category: p.category, name: p.name }));

  return {
    invalidMenuIds,
    unreachableProducts,
    productsWithoutSubcategory,
    emptySubcategories,
  };
}

if (typeof import.meta !== "undefined" && import.meta.env?.DEV) {
  const report = runCatalogueValidation();
  if (report.invalidMenuIds.length > 0) {
    console.warn("[ZoOwill Validation] Navigation references missing product IDs:", report.invalidMenuIds);
  }
  if (report.unreachableProducts.length > 0) {
    console.warn("[ZoOwill Validation] Products unreachable from any category:", report.unreachableProducts);
  }
  if (report.productsWithoutSubcategory.length > 0) {
    console.info(
      "[ZoOwill Validation] Products without confirmed subcategory (awaiting confirmation):",
      report.productsWithoutSubcategory
    );
  }
  if (report.emptySubcategories.length > 0) {
    console.info(
      "[ZoOwill Validation] Empty / Coming Soon subcategories:",
      report.emptySubcategories
    );
  }
}
