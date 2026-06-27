export type Category = "Electronics" | "Fashion" | "Shoes" | "Accessories" | "Home Decor";

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  inStock: boolean;
  isNew?: boolean;
  colors: { name: string; hex: string }[];
  sizes?: string[];
  image: string;
  gallery: string[];
  description: string;
  specs: { label: string; value: string }[];
}

const u = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const products: Product[] = [
  {
    id: "aura-pro-headphones",
    name: "Aura Pro Wireless Headphones",
    brand: "Sonance",
    category: "Electronics",
    price: 349,
    originalPrice: 449,
    rating: 4.8,
    reviews: 1284,
    inStock: true,
    isNew: true,
    colors: [
      { name: "Graphite", hex: "#1f2937" },
      { name: "Ivory", hex: "#f5f5f4" },
      { name: "Sapphire", hex: "#2563EB" },
    ],
    image: u("1505740420928-5e560c06d30e"),
    gallery: [u("1505740420928-5e560c06d30e"), u("1583394838336-acd977736f90"), u("1546435770-a3e426bf472b")],
    description:
      "Studio-grade adaptive noise cancellation with 40-hour battery life and spatial audio. Crafted from aerospace aluminum and premium memory foam for all-day comfort.",
    specs: [
      { label: "Driver", value: "40mm dynamic" },
      { label: "Battery", value: "40 hrs / 5 min fast-charge" },
      { label: "Weight", value: "248 g" },
      { label: "Connectivity", value: "Bluetooth 5.3, USB-C" },
    ],
  },
  {
    id: "nova-running-shoes",
    name: "Nova Cloud Runner",
    brand: "Stride",
    category: "Shoes",
    price: 159,
    originalPrice: 199,
    rating: 4.7,
    reviews: 842,
    inStock: true,
    colors: [
      { name: "Sky", hex: "#06B6D4" },
      { name: "Black", hex: "#0F172A" },
      { name: "Sand", hex: "#d4c5a5" },
    ],
    sizes: ["7", "8", "9", "10", "11", "12"],
    image: u("1542291026-7eec264c27ff"),
    gallery: [u("1542291026-7eec264c27ff"), u("1552346154-21d32810aba3"), u("1606107557195-0e29a4b5b4aa")],
    description:
      "Engineered for distance with a responsive carbon plate, breathable knit upper and ultra-light cushioned midsole that adapts to every step.",
    specs: [
      { label: "Drop", value: "8 mm" },
      { label: "Weight", value: "245 g" },
      { label: "Upper", value: "Recycled knit" },
      { label: "Use", value: "Road / Long distance" },
    ],
  },
  {
    id: "linen-overshirt",
    name: "Heritage Linen Overshirt",
    brand: "Atelier Nord",
    category: "Fashion",
    price: 129,
    rating: 4.6,
    reviews: 312,
    inStock: true,
    isNew: true,
    colors: [
      { name: "Ecru", hex: "#efe7d8" },
      { name: "Olive", hex: "#5b6b3a" },
      { name: "Navy", hex: "#1e2a5e" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    image: u("1591047139829-d91aecb6caea"),
    gallery: [u("1591047139829-d91aecb6caea"), u("1521572163474-6864f9cf17ab"), u("1620799140408-edc6dcb6d633")],
    description:
      "A relaxed double-pocket overshirt in 100% European linen. Garment-washed for an instantly lived-in feel.",
    specs: [
      { label: "Fabric", value: "100% Linen" },
      { label: "Fit", value: "Relaxed" },
      { label: "Origin", value: "Portugal" },
      { label: "Care", value: "Machine wash 30°" },
    ],
  },
  {
    id: "minimal-watch",
    name: "Orbit Minimal Watch",
    brand: "Mono",
    category: "Accessories",
    price: 219,
    originalPrice: 279,
    rating: 4.9,
    reviews: 542,
    inStock: true,
    colors: [
      { name: "Silver/White", hex: "#e5e7eb" },
      { name: "Black/Tan", hex: "#0f172a" },
    ],
    image: u("1523275335684-37898b6baf30"),
    gallery: [u("1523275335684-37898b6baf30"), u("1524805444758-089113d48a6d"), u("1542496658-e33a6d0d50f6")],
    description:
      "Swiss movement housed in a 38mm brushed steel case. Sapphire crystal, Italian leather strap, water resistant to 50m.",
    specs: [
      { label: "Case", value: "38 mm steel" },
      { label: "Movement", value: "Swiss quartz" },
      { label: "Crystal", value: "Sapphire" },
      { label: "Water Resistance", value: "5 ATM" },
    ],
  },
  {
    id: "ceramic-vase",
    name: "Sculpted Ceramic Vase",
    brand: "Maison Clay",
    category: "Home Decor",
    price: 89,
    rating: 4.5,
    reviews: 198,
    inStock: true,
    colors: [
      { name: "Bone", hex: "#f1ece4" },
      { name: "Terracotta", hex: "#c97c5d" },
    ],
    image: u("1578500494198-246f612d3b3d"),
    gallery: [u("1578500494198-246f612d3b3d"), u("1493663284031-b7e3aefcae8e"), u("1567225557594-88d73e55f2cb")],
    description:
      "Hand-thrown stoneware vase with a matte glaze and an asymmetric sculpted silhouette. Each piece is one of a kind.",
    specs: [
      { label: "Material", value: "Stoneware" },
      { label: "Height", value: "32 cm" },
      { label: "Finish", value: "Matte glaze" },
      { label: "Origin", value: "Handmade, Spain" },
    ],
  },
  {
    id: "everyday-backpack",
    name: "Everyday Tech Backpack 20L",
    brand: "Field & Frame",
    category: "Accessories",
    price: 179,
    originalPrice: 229,
    rating: 4.7,
    reviews: 673,
    inStock: true,
    colors: [
      { name: "Charcoal", hex: "#2a2a2a" },
      { name: "Forest", hex: "#1f3a2a" },
    ],
    image: u("1553062407-98eeb64c6a62"),
    gallery: [u("1553062407-98eeb64c6a62"), u("1547949003-9792a18a2601"), u("1574270981993-7c2dd0b6f76e")],
    description:
      "Water-resistant 1000D recycled shell with a padded 16\" laptop sleeve, magnetic quick-access pocket and full clamshell opening.",
    specs: [
      { label: "Capacity", value: "20 L" },
      { label: "Laptop", value: "Up to 16\"" },
      { label: "Material", value: "Recycled polyester" },
      { label: "Warranty", value: "Lifetime" },
    ],
  },
  {
    id: "smart-speaker",
    name: "Pulse Smart Speaker",
    brand: "Sonance",
    category: "Electronics",
    price: 229,
    rating: 4.4,
    reviews: 419,
    inStock: true,
    colors: [
      { name: "Linen", hex: "#e7e1d3" },
      { name: "Slate", hex: "#3b4252" },
    ],
    image: u("1545454675-3531b543be5d"),
    gallery: [u("1545454675-3531b543be5d"), u("1558537348-c0f8e733989d"), u("1608043152269-423dbba4e7e1")],
    description:
      "Room-filling 360° sound with adaptive room calibration and multi-room sync. Voice assistant ready.",
    specs: [
      { label: "Power", value: "60 W" },
      { label: "Drivers", value: "3-way array" },
      { label: "Inputs", value: "Wi-Fi, BT, AirPlay 2" },
      { label: "Finish", value: "Acoustic mesh" },
    ],
  },
  {
    id: "wool-coat",
    name: "Drape Wool Long Coat",
    brand: "Atelier Nord",
    category: "Fashion",
    price: 389,
    originalPrice: 480,
    rating: 4.8,
    reviews: 221,
    inStock: true,
    colors: [
      { name: "Camel", hex: "#b88a5e" },
      { name: "Charcoal", hex: "#2c2c2c" },
    ],
    sizes: ["XS", "S", "M", "L"],
    image: u("1591047139756-eedd92d5b8be"),
    gallery: [u("1591047139756-eedd92d5b8be"), u("1539109136881-3be0616acf4b"), u("1525507119028-ed4c629a60a3")],
    description:
      "Tailored from a 70% virgin wool blend with a fluid drape and notched lapels. Fully lined in cupro.",
    specs: [
      { label: "Fabric", value: "70% Wool blend" },
      { label: "Lining", value: "100% Cupro" },
      { label: "Fit", value: "Oversized" },
      { label: "Care", value: "Dry clean" },
    ],
  },
  {
    id: "leather-loafers",
    name: "Soho Leather Loafers",
    brand: "Calzado",
    category: "Shoes",
    price: 195,
    rating: 4.6,
    reviews: 188,
    inStock: true,
    colors: [
      { name: "Cognac", hex: "#8b4513" },
      { name: "Black", hex: "#111111" },
    ],
    sizes: ["7", "8", "9", "10", "11"],
    image: u("1614252369475-531eba835eb1"),
    gallery: [u("1614252369475-531eba835eb1"), u("1531310197839-ccf54634509e"), u("1449505278894-297fdb3edbc1")],
    description:
      "Hand-stitched in Italy from full-grain calfskin. Blake-construction sole and breathable leather lining.",
    specs: [
      { label: "Upper", value: "Full-grain calfskin" },
      { label: "Sole", value: "Leather Blake" },
      { label: "Origin", value: "Made in Italy" },
      { label: "Fit", value: "True to size" },
    ],
  },
  {
    id: "linen-throw",
    name: "Stonewashed Linen Throw",
    brand: "Maison Clay",
    category: "Home Decor",
    price: 119,
    rating: 4.7,
    reviews: 142,
    inStock: true,
    colors: [
      { name: "Mist", hex: "#cdd5d1" },
      { name: "Rust", hex: "#a55230" },
    ],
    image: u("1505693416388-ac5ce068fe85"),
    gallery: [u("1505693416388-ac5ce068fe85"), u("1493663284031-b7e3aefcae8e"), u("1567225557594-88d73e55f2cb")],
    description:
      "Pre-washed pure linen throw with hand-knotted fringe. Gets softer with every wash.",
    specs: [
      { label: "Material", value: "100% Linen" },
      { label: "Size", value: "140 × 200 cm" },
      { label: "Weight", value: "320 gsm" },
      { label: "Origin", value: "Lithuania" },
    ],
  },
  {
    id: "smart-camera",
    name: "Lumen Mirrorless Camera",
    brand: "Optik",
    category: "Electronics",
    price: 1499,
    originalPrice: 1699,
    rating: 4.9,
    reviews: 312,
    inStock: true,
    isNew: true,
    colors: [{ name: "Black", hex: "#111" }],
    image: u("1502920917128-1aa500764cbd"),
    gallery: [u("1502920917128-1aa500764cbd"), u("1606986628253-c3f49bff67a7"), u("1495707902641-75cac588d2e9")],
    description:
      "32MP full-frame sensor, 8K video and 5-axis stabilization in a compact magnesium body.",
    specs: [
      { label: "Sensor", value: "32MP Full-frame" },
      { label: "Video", value: "8K 30p / 4K 120p" },
      { label: "Stabilization", value: "5-axis IBIS" },
      { label: "Mount", value: "Universal X" },
    ],
  },
  {
    id: "silk-scarf",
    name: "Botanic Silk Scarf",
    brand: "Atelier Nord",
    category: "Accessories",
    price: 95,
    rating: 4.5,
    reviews: 87,
    inStock: true,
    colors: [
      { name: "Garden", hex: "#3b6a4a" },
      { name: "Coral", hex: "#e6735c" },
    ],
    image: u("1601924994987-69e26d50dc26"),
    gallery: [u("1601924994987-69e26d50dc26"), u("1591348278863-a8fb3887e2aa"), u("1611591437281-460914d8ac1f")],
    description:
      "Hand-rolled 100% mulberry silk scarf featuring an exclusive botanical print, screen-printed in Como, Italy.",
    specs: [
      { label: "Fabric", value: "100% Mulberry silk" },
      { label: "Size", value: "90 × 90 cm" },
      { label: "Finish", value: "Hand-rolled edge" },
      { label: "Care", value: "Dry clean" },
    ],
  },
  {
    id: "lounge-chair",
    name: "Halden Lounge Chair",
    brand: "Form Studio",
    category: "Home Decor",
    price: 749,
    originalPrice: 899,
    rating: 4.8,
    reviews: 156,
    inStock: true,
    colors: [
      { name: "Bouclé Ivory", hex: "#ece4d4" },
      { name: "Walnut Leather", hex: "#5b3a22" },
    ],
    image: u("1567538096630-e0c55bd6374c"),
    gallery: [u("1567538096630-e0c55bd6374c"), u("1493663284031-b7e3aefcae8e"), u("1540574163026-643ea20ade25")],
    description:
      "Mid-century inspired lounge chair with a solid oak frame, foam-and-feather cushions and removable covers.",
    specs: [
      { label: "Frame", value: "Solid oak" },
      { label: "Upholstery", value: "Bouclé / Leather" },
      { label: "Dimensions", value: "78 × 82 × 84 cm" },
      { label: "Assembly", value: "Tool-free" },
    ],
  },
  {
    id: "denim-jacket",
    name: "Selvedge Denim Jacket",
    brand: "Field & Frame",
    category: "Fashion",
    price: 219,
    rating: 4.6,
    reviews: 264,
    inStock: false,
    colors: [
      { name: "Indigo", hex: "#1d3557" },
      { name: "Washed", hex: "#7ea3c0" },
    ],
    sizes: ["S", "M", "L", "XL"],
    image: u("1543087903-1ac2ec7aa8c5"),
    gallery: [u("1543087903-1ac2ec7aa8c5"), u("1576566588028-4147f3842f27"), u("1591047139829-d91aecb6caea")],
    description:
      "13.5oz Japanese selvedge denim, copper rivets and chainstitch hems. Designed to wear in beautifully over the years.",
    specs: [
      { label: "Fabric", value: "Japanese selvedge" },
      { label: "Weight", value: "13.5 oz" },
      { label: "Fit", value: "Classic" },
      { label: "Origin", value: "Made in Japan" },
    ],
  },
  {
    id: "court-sneakers",
    name: "Court Low Sneakers",
    brand: "Stride",
    category: "Shoes",
    price: 119,
    rating: 4.5,
    reviews: 522,
    inStock: true,
    colors: [
      { name: "All White", hex: "#ffffff" },
      { name: "Cream/Gum", hex: "#efe2c4" },
    ],
    sizes: ["7", "8", "9", "10", "11", "12"],
    image: u("1525966222134-fcfa99b8ae77"),
    gallery: [u("1525966222134-fcfa99b8ae77"), u("1600185365778-7a72d2a1f5a0"), u("1607522370275-f14206abe5d3")],
    description:
      "Premium tumbled-leather low tops with a tonal court sole. Vegetable-tanned linings for added comfort.",
    specs: [
      { label: "Upper", value: "Tumbled leather" },
      { label: "Sole", value: "Rubber court" },
      { label: "Lining", value: "Vegetable-tanned" },
      { label: "Fit", value: "True to size" },
    ],
  },
  {
    id: "table-lamp",
    name: "Arc Brass Table Lamp",
    brand: "Form Studio",
    category: "Home Decor",
    price: 245,
    rating: 4.6,
    reviews: 96,
    inStock: true,
    colors: [
      { name: "Brushed Brass", hex: "#b08a4b" },
      { name: "Matte Black", hex: "#1a1a1a" },
    ],
    image: u("1507473885765-e6ed057f782c"),
    gallery: [u("1507473885765-e6ed057f782c"), u("1513506003901-1e6a229e2d15"), u("1567225557594-88d73e55f2cb")],
    description:
      "Articulated arm with a hand-spun brass shade and marble counterweight base. Dimmable, warm-white LED included.",
    specs: [
      { label: "Material", value: "Brass + Marble" },
      { label: "Bulb", value: "E27 LED, 8W" },
      { label: "Height", value: "55 cm" },
      { label: "Dimmable", value: "Yes" },
    ],
  },
  {
    id: "sunglasses-aero",
    name: "Aero Acetate Sunglasses",
    brand: "Mono",
    category: "Accessories",
    price: 145,
    rating: 4.4,
    reviews: 211,
    inStock: true,
    isNew: true,
    colors: [
      { name: "Tortoise", hex: "#7a4a25" },
      { name: "Black", hex: "#111" },
      { name: "Crystal", hex: "#dcdcdc" },
    ],
    image: u("1572635196237-14b3f281503f"),
    gallery: [u("1572635196237-14b3f281503f"), u("1577803645773-f96470509666"), u("1511499767150-a48a237f0083")],
    description:
      "Italian-made acetate frames with polarized CR-39 lenses and 100% UV protection. Tonal hinges and slim temples.",
    specs: [
      { label: "Material", value: "Mazzucchelli acetate" },
      { label: "Lens", value: "Polarized CR-39" },
      { label: "UV", value: "100% UVA/UVB" },
      { label: "Origin", value: "Made in Italy" },
    ],
  },
  {
    id: "performance-tee",
    name: "AeroFlex Performance Tee",
    brand: "Stride",
    category: "Fashion",
    price: 49,
    originalPrice: 69,
    rating: 4.3,
    reviews: 489,
    inStock: true,
    colors: [
      { name: "Storm", hex: "#3a4c63" },
      { name: "Volt", hex: "#cdf564" },
      { name: "Onyx", hex: "#0f172a" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    image: u("1521572163474-6864f9cf17ab"),
    gallery: [u("1521572163474-6864f9cf17ab"), u("1556906781-9a412961c28c"), u("1618354691373-d851c5c3a990")],
    description:
      "Engineered mesh and moisture-wicking yarn for high-intensity training. Anti-odor finish and four-way stretch.",
    specs: [
      { label: "Fabric", value: "Recycled polyester" },
      { label: "Stretch", value: "4-way" },
      { label: "Finish", value: "Anti-odor" },
      { label: "Fit", value: "Athletic" },
    ],
  },
  {
    id: "espresso-machine",
    name: "Crema Espresso Machine",
    brand: "Form Studio",
    category: "Home Decor",
    price: 699,
    originalPrice: 799,
    rating: 4.8,
    reviews: 305,
    inStock: true,
    colors: [
      { name: "Brushed Steel", hex: "#c0c4c8" },
      { name: "Matte Black", hex: "#1a1a1a" },
    ],
    image: u("1556909114-f6e7ad7d3136"),
    gallery: [u("1556909114-f6e7ad7d3136"), u("1611162617213-7d7a39e9b1d7"), u("1517457373958-b7bdd4587205")],
    description:
      "Dual-boiler precision with PID temperature control, commercial 58mm portafilter and integrated grinder.",
    specs: [
      { label: "Pump", value: "15 bar Italian" },
      { label: "Boiler", value: "Dual stainless" },
      { label: "Grinder", value: "Conical burr" },
      { label: "Tank", value: "2.5 L" },
    ],
  },
  {
    id: "leather-wallet",
    name: "Bifold Leather Wallet",
    brand: "Calzado",
    category: "Accessories",
    price: 79,
    rating: 4.6,
    reviews: 412,
    inStock: true,
    colors: [
      { name: "Cognac", hex: "#8b4513" },
      { name: "Black", hex: "#111111" },
      { name: "Olive", hex: "#5b6b3a" },
    ],
    image: u("1627123424574-724758594e93"),
    gallery: [u("1627123424574-724758594e93"), u("1591348122449-02525d70379b"), u("1606293926249-ed22d5d6f0fe")],
    description:
      "Slim bifold in full-grain Italian leather. RFID-blocking, 6 card slots and a hidden bill compartment.",
    specs: [
      { label: "Leather", value: "Full-grain Italian" },
      { label: "Cards", value: "6 slots + ID" },
      { label: "RFID", value: "Blocking" },
      { label: "Warranty", value: "5 years" },
    ],
  },
];

export const categories: { name: Category; image: string; count: number }[] = [
  { name: "Electronics", image: u("1593344484962-796055d4a3a4"), count: 3 },
  { name: "Fashion", image: u("1490481651871-ab68de25d43d"), count: 4 },
  { name: "Shoes", image: u("1460353581641-37baddab0fa2"), count: 3 },
  { name: "Accessories", image: u("1591348278863-a8fb3887e2aa"), count: 5 },
  { name: "Home Decor", image: u("1493663284031-b7e3aefcae8e"), count: 5 },
];

export const brands = Array.from(new Set(products.map((p) => p.brand))).sort();
export const categoryNames = Array.from(new Set(products.map((p) => p.category))) as Category[];

export const getProduct = (id: string) => products.find((p) => p.id === id);
export const getRelated = (p: Product, n = 4) =>
  products.filter((x) => x.id !== p.id && x.category === p.category).slice(0, n);
