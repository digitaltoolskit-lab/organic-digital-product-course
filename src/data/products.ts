export type Product = {
  id: string;
  legacyId: string;
  name: string;
  detail: string;
  image: string;
  features: readonly string[];
  pricePaise: number;
  verifiedReferencePaise?: number;
  category: string;
  main: boolean;
  active: boolean;
  purchasable: boolean;
  order: number;
  delivery: "digital";
  maxQuantity: number;
};

const digital = { active: true, purchasable: true, delivery: "digital", maxQuantity: 1 } as const;
export const guide: Product = {
  ...digital,
  id: "PTK-001",
  legacyId: "bundle",
  order: 1,
  main: true,
  category: "ebooks",
  name: "Digital Product Selling Master Guide",
  detail: "20 eBooks + 30 bonuses",
  image: "blueprint/en-1-160.webp",
  features: ["English + Hinglish"],
  pricePaise: 19900,
};
export const products: readonly Product[] = [
  guide,
  {
    ...digital,
    id: "PTK-002",
    legacyId: "products",
    order: 2,
    main: false,
    category: "templates",
    name: "60+ Digital Products Mega Bundle",
    image: "extra-products.webp",
    detail: "Ready-to-sell products with Master Resell Rights (MRR).",
    features: [
      "Fully editable templates",
      "Keep 100% of resale profits",
      "Digital downloads",
      "No technical skills needed",
      "Lifetime access",
      "Free future updates",
    ],
    pricePaise: 29700,
  },
  // Keep disabled until sourcing and redistribution rights have been verified.
  {
    ...digital,
    id: "PTK-003",
    legacyId: "database",
    order: 3,
    main: false,
    category: "database",
    name: "PAN India Database Bundle",
    image: "extra-database.webp",
    detail: "Business and consumer data for sales generation across India.",
    features: [
      "Companies, shops and startups",
      "Professional contacts",
      "Phone numbers and emails",
      "Business and consumer addresses",
    ],
    pricePaise: 29900,
    purchasable: false,
  },
];
