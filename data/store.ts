// ============================================================
// SINGLE WHATSAPP NUMBER CONFIG — Update with your 10-digit Indian number with 91 prefix
// Example: "919876543210"
// ============================================================
export const WHATSAPP_NUMBER = "919876543210";

export const STORE_INFO = {
  name: "StyleBags India",
  handle: "@stylebags.5",
  subHandle: "@stylebags_india",
  instagramUrl: "https://www.instagram.com/stylebags.5",
  gstin: "07AATFB8725G1Z2",
  whatsappNumber: WHATSAPP_NUMBER,
  singlePrice: 600,
  singleMrp: 999,
  comboPrice: 1200,
  comboGroupSize: 3,
  comboSavingsPerGroup: 600,
  prepaidNotice: "Only Prepaid Orders (UPI / GPay / PhonePe) • COD Not Available",
};

export type CategoryChip = "all" | "single" | "combo" | "limited";
export type SizeOption = "Pearl" | "Chain" | "Strap" | "Classic";

export const ALL_SIZES: SizeOption[] = ["Pearl", "Chain", "Strap", "Classic"];

export const SIZE_GUIDE = [
  {
    size: "Standard Tote",
    chest: '14" W × 12" H',
    waist: '5" Base',
    hip: "Fits 14\" Laptop & Essentials",
    length: "Custom Name + Embroidery",
  },
  {
    size: "Mini Elizabeth",
    chest: '9.5" W × 7.5" H',
    waist: '4" Base',
    hip: "Phone, Wallet & Makeup",
    length: "Crystal Name + Charm",
  },
  {
    size: "Pearl Handle",
    chest: "Detachable",
    waist: "10\" Drop",
    hip: "Faux Pearl + Top Handle",
    length: "Party & Gifting Ready",
  },
  {
    size: "Chain / Strap",
    chest: "44\"–48\"",
    waist: "Adjustable",
    hip: "Gold Chain / Tan PU Strap",
    length: "Shoulder & Crossbody",
  },
];

export interface BagProduct {
  id: string;
  name: string;
  shortDesc: string;
  fabric: string;
  type: "single" | "combo";
  eligibleForCombo: boolean;
  price: number;
  mrp: number;
  discountLabel: string;
  stockBadge: "Limited Stock" | "Only 4 Left" | "Only 3 Left" | "Fast Selling" | "BOGO Offer";
  isLimited: boolean;
  rating: number;
  reviewsCount: number;
  images: string[];
  sizes: SizeOption[];
}

// Keep alias so shared components compile cleanly
export type KurtiProduct = BagProduct;

export const PRODUCTS: BagProduct[] = [
  {
    id: "denim-floral-pearl-tote",
    name: "Denim Blue Floral Embroidered Pearl Tote",
    shortDesc: "Custom crystal name + pearl handle + tan trim",
    fabric: "Denim Canvas",
    type: "single",
    eligibleForCombo: true,
    price: 600,
    mrp: 999,
    discountLabel: "40% OFF",
    stockBadge: "Fast Selling",
    isLimited: true,
    rating: 4.9,
    reviewsCount: 184,
    images: ["/images/bags/bag-03.jpg", "/images/bags/bag-05.jpg"],
    sizes: ALL_SIZES,
  },
  {
    id: "black-floral-pearl-tote",
    name: "Midnight Black Floral Embroidered Pearl Tote",
    shortDesc: "Handcrafted floral threadwork + custom name",
    fabric: "Heavy Canvas",
    type: "single",
    eligibleForCombo: true,
    price: 600,
    mrp: 999,
    discountLabel: "40% OFF",
    stockBadge: "Limited Stock",
    isLimited: true,
    rating: 4.9,
    reviewsCount: 212,
    images: ["/images/bags/bag-11.webp", "/images/bags/bag-06.jpg"],
    sizes: ALL_SIZES,
  },
  {
    id: "wine-floral-mini-tote",
    name: "Wine Maroon Floral Embroidered Mini Tote",
    shortDesc: "Custom crystal name + pearl & crossbody strap",
    fabric: "Velvet Suede",
    type: "single",
    eligibleForCombo: true,
    price: 600,
    mrp: 999,
    discountLabel: "40% OFF",
    stockBadge: "Only 4 Left",
    isLimited: true,
    rating: 4.8,
    reviewsCount: 139,
    images: ["/images/bags/bag-09.webp"],
    sizes: ALL_SIZES,
  },
  {
    id: "jute-floral-custom-tote",
    name: "Natural Jute Floral Custom Name Tote",
    shortDesc: "Boho floral embroidery + tan PU handles",
    fabric: "Premium Jute",
    type: "single",
    eligibleForCombo: true,
    price: 600,
    mrp: 999,
    discountLabel: "40% OFF",
    stockBadge: "Fast Selling",
    isLimited: false,
    rating: 4.8,
    reviewsCount: 118,
    images: ["/images/bags/bag-12.webp"],
    sizes: ALL_SIZES,
  },
  {
    id: "ivory-crown-elizabeth-tote",
    name: "Ivory & Tan Crown Custom Elizabeth Tote",
    shortDesc: "Crystal name + crown charm + gold chain",
    fabric: "Structured Canvas",
    type: "single",
    eligibleForCombo: true,
    price: 600,
    mrp: 999,
    discountLabel: "40% OFF",
    stockBadge: "Only 3 Left",
    isLimited: true,
    rating: 4.9,
    reviewsCount: 164,
    images: ["/images/bags/bag-08.webp", "/images/bags/bag-04.jpg"],
    sizes: ALL_SIZES,
  },
  {
    id: "mini-elizabeth-cream-tote",
    name: "Mini Elizabeth Cream Butterfly Name Tote",
    shortDesc: "Compact everyday tote with custom crystal name",
    fabric: "Structured Canvas",
    type: "single",
    eligibleForCombo: true,
    price: 600,
    mrp: 999,
    discountLabel: "40% OFF",
    stockBadge: "Fast Selling",
    isLimited: false,
    rating: 4.7,
    reviewsCount: 97,
    images: ["/images/bags/bag-04.jpg"],
    sizes: ALL_SIZES,
  },
  {
    id: "black-crystal-heart-sling",
    name: "Jet Black Crystal Name & Heart Chain Tote",
    shortDesc: "Sparkling crystal letters + red heart + gold chain",
    fabric: "Matte Canvas",
    type: "single",
    eligibleForCombo: true,
    price: 600,
    mrp: 999,
    discountLabel: "40% OFF",
    stockBadge: "Limited Stock",
    isLimited: true,
    rating: 4.9,
    reviewsCount: 143,
    images: ["/images/bags/bag-02.jpg"],
    sizes: ALL_SIZES,
  },
  {
    id: "ivory-wildflower-viral-tote",
    name: "Viral Ivory Wildflower Embroidered Tote",
    shortDesc: "Pinterest-style botanical embroidery + brown handle",
    fabric: "Cotton Canvas",
    type: "single",
    eligibleForCombo: true,
    price: 600,
    mrp: 999,
    discountLabel: "40% OFF",
    stockBadge: "Fast Selling",
    isLimited: true,
    rating: 4.8,
    reviewsCount: 205,
    images: ["/images/bags/bag-07.jpg"],
    sizes: ALL_SIZES,
  },
  {
    id: "sunflower-hand-embroidery-tote",
    name: "Hand-Embroidered Sunflower Black Custom Tote",
    shortDesc: "Custom Hindi/English name + tulip & sunflower art",
    fabric: "Black Canvas",
    type: "single",
    eligibleForCombo: true,
    price: 600,
    mrp: 999,
    discountLabel: "40% OFF",
    stockBadge: "Only 4 Left",
    isLimited: true,
    rating: 4.9,
    reviewsCount: 88,
    images: ["/images/bags/bag-10.jpg"],
    sizes: ALL_SIZES,
  },
  {
    id: "bogo-custom-photo-tote",
    name: "BOGO Custom Photo / Quote Black Tote (Set of 2)",
    shortDesc: "Buy 1 Get 1 Free · Custom photo, mantra or name",
    fabric: "Heavy Canvas + Chain",
    type: "combo",
    eligibleForCombo: false,
    price: 999,
    mrp: 1799,
    discountLabel: "BOGO ₹999",
    stockBadge: "BOGO Offer",
    isLimited: true,
    rating: 4.9,
    reviewsCount: 246,
    images: ["/images/bags/bag-01.jpg"],
    sizes: ALL_SIZES,
  },
  {
    id: "floral-trio-combo-pack",
    name: "Buy 2 Get 1 Free — Floral Embroidered Trio",
    shortDesc: "Denim Blue + Midnight Black + Wine Maroon (3 Bags)",
    fabric: "3 Custom Tote Bags",
    type: "combo",
    eligibleForCombo: false,
    price: 1200,
    mrp: 1800,
    discountLabel: "BUY 2 GET 1",
    stockBadge: "Fast Selling",
    isLimited: false,
    rating: 4.9,
    reviewsCount: 173,
    images: [
      "/images/bags/bag-03.jpg",
      "/images/bags/bag-11.webp",
      "/images/bags/bag-09.webp",
    ],
    sizes: ALL_SIZES,
  },
  {
    id: "elizabeth-crystal-trio-combo",
    name: "Buy 2 Get 1 Free — Elizabeth & Crystal Trio",
    shortDesc: "Ivory Crown + Mini Elizabeth + Black Heart (3 Bags)",
    fabric: "3 Custom Tote Bags",
    type: "combo",
    eligibleForCombo: false,
    price: 1200,
    mrp: 1800,
    discountLabel: "BUY 2 GET 1",
    stockBadge: "Limited Stock",
    isLimited: true,
    rating: 4.8,
    reviewsCount: 131,
    images: [
      "/images/bags/bag-08.webp",
      "/images/bags/bag-04.jpg",
      "/images/bags/bag-02.jpg",
    ],
    sizes: ALL_SIZES,
  },
];

export const CATEGORY_CHIPS: { key: CategoryChip; label: string }[] = [
  { key: "all", label: "All Bags" },
  { key: "single", label: "₹600 Custom Totes" },
  { key: "combo", label: "Buy 2 Get 1 & BOGO" },
  { key: "limited", label: "Viral & Limited" },
];
