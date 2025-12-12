
export const channels = ["Online", "Brick & Mortar", "Omni Channel"];
export const seasons = ["Spring 2025", "Summer 2025", "Thanksgiving 2025", "Black Friday 2025", "Holiday 2025", "Winter 2025"];
export const categories = {
  "Accessories": [],
  "Apparel": [],
  "Footwear": [],
  "Bags & Travel": [],
  "Jewelry & Watches": [],
  "Cold Weather": [],
  "Seasonal Styles": [],
  "Pet Supplies": [],
  "Pet Accessories": [],
  "Pet Apparel": [],
  "Lifestyle Essentials": [],
  "Outdoor & Active": []
};
export const offerTypes = ["Percentage Off", "BOGO", "Fixed Amount", "Free Gift", "Free Shipping"];
export const skuBucketTags = ["Best Seller", "New Arrival", "High Margin", "Clearance", "Trending"];
export const rejectionReasons = ["Brand Misalignment", "Incorrect Offer", "Wrong Tone", "Visual Issues", "Legal Concern"];

export const agentSteps = [
  { id: "analyze", name: "Analyzing SKU attributes and inventory levels", description: "Extracting product features, pricing, and stock data", duration: 600 },
  { id: "segment", name: "Matching with customer segment behaviors", description: "Identifying purchase patterns and preferences", duration: 500 },
  { id: "promo", name: "Applying promotion rules and constraints", description: "Validating offer eligibility and margin impact", duration: 450 },
  { id: "copy", name: "Generating headline and copy variations", description: "Creating compelling messaging for target audience", duration: 700 },
  { id: "visual", name: "Composing visual layouts and designs", description: "Arranging product imagery and brand elements", duration: 800 },
  { id: "optimize", name: "Optimizing for channel specifications", description: "Adjusting formats for email, social, and display", duration: 500 },
  { id: "compliance", name: "Running brand compliance checks", description: "Verifying guidelines and legal requirements", duration: 450 },
];

export interface SKUData {
  id: string;
  name: string;
  category: string;
  price: number;
  inventoryCount: number;
  inventoryStatus: "In Stock" | "Low" | "OOS" | "Overstock";
  tags: string[];
  imageUrl?: string;
}

export interface SegmentData {
  id: string;
  name: string;
  size: number;
  description: string;
  behaviors: string[];
  recommended?: boolean;
  matchScore?: number;
}

export interface PromoData {
  id: string;
  name: string;
  type: string;
  discount: string;
  duration: string;
  marginImpact: "Low" | "Medium" | "High";
  revenueUplift: string;
  riskTags: string[];
  eligibleCategories: string[];
  recommended?: boolean;
  whyRecommended?: string;
}

export interface BannerVariant {
  id: string;
  format: string;
  headline: string;
  subcopy: string;
  cta: string;
  image: string;
  productImage?: string;
  status: "pending" | "approved" | "rejected";
  tags: string[];
  complianceScore?: number;
  performanceScore?: number;
  rejectionReason?: string;
  promoTag?: string;
  productName?: string;
  style?: string;
}

export const mockSKUs: SKUData[] = [
  {
    id: "SKU-001",
    name: "Classic Denim Jacket",
    category: "Apparel",
    price: 89.99,
    inventoryCount: 150,
    inventoryStatus: "In Stock",
    tags: ["Best Seller", "Trending"],
    imageUrl: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400&h=400&fit=crop"
  },
  {
    id: "SKU-002",
    name: "Leather Crossbody Bag",
    category: "Bags & Travel",
    price: 149.99,
    inventoryCount: 45,
    inventoryStatus: "Low",
    tags: ["High Margin", "New Arrival"],
    imageUrl: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop"
  },
  {
    id: "SKU-003",
    name: "Running Sneakers Pro",
    category: "Footwear",
    price: 129.00,
    inventoryCount: 200,
    inventoryStatus: "In Stock",
    tags: ["Trending", "Best Seller"],
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop"
  },
  {
    id: "SKU-004",
    name: "Gold Chain Necklace",
    category: "Jewelry & Watches",
    price: 75.00,
    inventoryCount: 500,
    inventoryStatus: "Overstock",
    tags: ["Best Seller"],
    imageUrl: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop"
  },
  {
    id: "SKU-005",
    name: "Winter Puffer Jacket",
    category: "Cold Weather",
    price: 189.00,
    inventoryCount: 80,
    inventoryStatus: "In Stock",
    tags: ["Seasonal Styles"],
    imageUrl: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&h=400&fit=crop"
  },
  {
    id: "SKU-006",
    name: "Designer Sunglasses",
    category: "Accessories",
    price: 95.00,
    inventoryCount: 120,
    inventoryStatus: "In Stock",
    tags: ["High Margin", "Trending"],
    imageUrl: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop"
  },
  {
    id: "SKU-007",
    name: "Pet Winter Sweater",
    category: "Pet Apparel",
    price: 35.00,
    inventoryCount: 300,
    inventoryStatus: "Overstock",
    tags: ["New Arrival"],
    imageUrl: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop"
  },
  {
    id: "SKU-008",
    name: "Hiking Backpack",
    category: "Outdoor & Active",
    price: 79.00,
    inventoryCount: 65,
    inventoryStatus: "In Stock",
    tags: ["Best Seller"],
    imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop"
  }
];

export const mockSegments: SegmentData[] = [
  {
    id: "seg-1",
    name: "Budget Conscious",
    size: 15400,
    description: "Price-sensitive customers who respond well to discounts and free shipping.",
    behaviors: ["High discount sensitivity", "Low AOV", "Frequency: Monthly"],
    matchScore: 65
  },
  {
    id: "seg-2",
    name: "Trendsetters",
    size: 8200,
    description: "Early adopters looking for the latest styles and products.",
    behaviors: ["High new arrival engagement", "Social media driven", "High return rate"],
    recommended: true,
    matchScore: 92
  },
  {
    id: "seg-3",
    name: "Loyalists",
    size: 5600,
    description: "Repeat customers with high lifetime value.",
    behaviors: ["High AOV", "Low churn risk", "Brand advocate"],
    matchScore: 88
  }
];

export const mockPromos: PromoData[] = [
  {
    id: "promo-1",
    name: "Summer Clearance",
    type: "Percentage Off",
    discount: "30% OFF",
    duration: "1 Week",
    marginImpact: "High",
    revenueUplift: "+15%",
    riskTags: ["Margin Erosion"],
    eligibleCategories: ["Apparel", "Footwear", "Accessories"],
    whyRecommended: "Clears excess inventory quickly."
  },
  {
    id: "promo-2",
    name: "New Arrival Special",
    type: "Fixed Amount",
    discount: "$20 OFF",
    duration: "3 Days",
    marginImpact: "Low",
    revenueUplift: "+8%",
    riskTags: [],
    eligibleCategories: ["Bags & Travel", "Jewelry & Watches", "Accessories"],
    recommended: true,
    whyRecommended: "Great for driving trial of new products without deep discounting."
  },
  {
    id: "promo-3",
    name: "Bundle & Save",
    type: "BOGO",
    discount: "Buy 1 Get 1 50% Off",
    duration: "Weekend",
    marginImpact: "Medium",
    revenueUplift: "+12%",
    riskTags: ["Inventory Depletion"],
    eligibleCategories: ["Pet Supplies", "Pet Accessories", "Pet Apparel", "Outdoor & Active"]
  }
];
