// KPI Data
export interface KPIData {
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  sparklineData: number[];
  insight: string;
}

export const kpiData: KPIData[] = [
  {
    title: "Active Customers",
    value: "124.5K",
    change: 3.2,
    changeLabel: "vs last week",
    sparklineData: [65, 72, 68, 74, 78, 82, 85],
    insight: "Active customer base grew 3.2% WoW, driven primarily by returning customers in the Electronics category.",
  },
  {
    title: "New vs Repeat Ratio",
    value: "32:68",
    change: -1.5,
    changeLabel: "vs last week",
    sparklineData: [35, 34, 33, 34, 32, 33, 32],
    insight: "Repeat customer ratio increased, indicating strong retention. Consider acquisition campaigns to balance growth.",
  },
  {
    title: "Churn Risk %",
    value: "8.4%",
    change: -0.8,
    changeLabel: "vs last week",
    sparklineData: [12, 11, 10, 9.5, 9, 8.8, 8.4],
    insight: "Churn risk decreased due to successful re-engagement campaigns targeting at-risk segments.",
  },
  {
    title: "Avg Spend",
    value: "$847",
    change: 5.1,
    changeLabel: "vs last week",
    sparklineData: [780, 795, 810, 825, 830, 840, 847],
    insight: "Average spend up 5.1% WoW. Premium segment driving growth with 12% increase in basket size.",
  },
  {
    title: "Promo Reliance %",
    value: "42.3%",
    change: 2.1,
    changeLabel: "vs last week",
    sparklineData: [38, 39, 40, 41, 41.5, 42, 42.3],
    insight: "Promo reliance trending up. Consider targeted full-price campaigns for high-value segments.",
  },
  {
    title: "Channel Mix",
    value: "64:36",
    change: 1.8,
    changeLabel: "Online vs Store",
    sparklineData: [58, 59, 60, 61, 62, 63, 64],
    insight: "Online channel share growing steadily. Mobile app conversions up 15% - optimize mobile experience.",
  },
];

// Segment Data
export interface SegmentData {
  id: string;
  persona: string;
  description: string;
  avgAnnualSpend: number;
  avgPurchaseFrequency: number;
  percentOfCustomers: number;
  valueTier: "Premium" | "High" | "Medium" | "Low";
  promoSensitivity: "High" | "Medium" | "Low";
  channelBehavior: "Online" | "Store" | "Omni";
  dominantCategory: string;
  visitToPurchase: number;
  loyaltyTier: "Platinum" | "Gold" | "Silver" | "Bronze";
  opportunity: string | null;
  risk: string | null;
  spendTrend: number[];
}

export const segmentData: SegmentData[] = [
  {
    id: "SEG-001",
    persona: "Premium Loyalists",
    description: "High-value customers with consistent purchasing patterns",
    avgAnnualSpend: 12450,
    avgPurchaseFrequency: 24,
    percentOfCustomers: 8.2,
    valueTier: "Premium",
    promoSensitivity: "Low",
    channelBehavior: "Omni",
    dominantCategory: "Electronics",
    visitToPurchase: 78,
    loyaltyTier: "Platinum",
    opportunity: "Cross-sell premium accessories",
    risk: null,
    spendTrend: [11800, 12000, 12200, 12300, 12400, 12450],
  },
  {
    id: "SEG-002",
    persona: "Deal Seekers",
    description: "Price-sensitive customers who respond to promotions",
    avgAnnualSpend: 3200,
    avgPurchaseFrequency: 18,
    percentOfCustomers: 22.5,
    valueTier: "Medium",
    promoSensitivity: "High",
    channelBehavior: "Online",
    dominantCategory: "Apparel",
    visitToPurchase: 45,
    loyaltyTier: "Silver",
    opportunity: "Bundle offers to increase basket",
    risk: null,
    spendTrend: [3000, 3050, 3100, 3150, 3180, 3200],
  },
  {
    id: "SEG-003",
    persona: "Occasional Browsers",
    description: "Infrequent visitors with low engagement",
    avgAnnualSpend: 890,
    avgPurchaseFrequency: 4,
    percentOfCustomers: 31.2,
    valueTier: "Low",
    promoSensitivity: "Medium",
    channelBehavior: "Store",
    dominantCategory: "Home & Garden",
    visitToPurchase: 22,
    loyaltyTier: "Bronze",
    opportunity: null,
    risk: "High churn probability",
    spendTrend: [950, 920, 900, 890, 885, 890],
  },
  {
    id: "SEG-004",
    persona: "Rising Stars",
    description: "New customers showing rapid engagement growth",
    avgAnnualSpend: 4800,
    avgPurchaseFrequency: 12,
    percentOfCustomers: 12.8,
    valueTier: "High",
    promoSensitivity: "Medium",
    channelBehavior: "Online",
    dominantCategory: "Beauty",
    visitToPurchase: 62,
    loyaltyTier: "Gold",
    opportunity: "Loyalty program upgrade",
    risk: null,
    spendTrend: [3800, 4000, 4200, 4400, 4600, 4800],
  },
  {
    id: "SEG-005",
    persona: "Category Specialists",
    description: "Deep engagement in specific product categories",
    avgAnnualSpend: 6200,
    avgPurchaseFrequency: 15,
    percentOfCustomers: 9.4,
    valueTier: "High",
    promoSensitivity: "Low",
    channelBehavior: "Omni",
    dominantCategory: "Sports",
    visitToPurchase: 71,
    loyaltyTier: "Gold",
    opportunity: "Category expansion campaigns",
    risk: null,
    spendTrend: [5800, 5900, 6000, 6050, 6100, 6200],
  },
  {
    id: "SEG-006",
    persona: "At-Risk Veterans",
    description: "Previously active customers showing declining engagement",
    avgAnnualSpend: 2100,
    avgPurchaseFrequency: 6,
    percentOfCustomers: 15.9,
    valueTier: "Medium",
    promoSensitivity: "High",
    channelBehavior: "Store",
    dominantCategory: "Grocery",
    visitToPurchase: 38,
    loyaltyTier: "Silver",
    opportunity: null,
    risk: "Declining engagement trend",
    spendTrend: [3200, 2900, 2600, 2400, 2200, 2100],
  },
];

// Chart Data - Enhanced with WoW movement and segment type
export interface ValueFrequencyDataPoint {
  name: string;
  value: number;
  frequency: number;
  size: number;
  prevValue: number;
  prevFrequency: number;
  segmentType: "high-value" | "mid-value" | "promo-driven" | "at-risk";
  wowInsight: string;
}

export const valueFrequencyData: ValueFrequencyDataPoint[] = [
  { 
    name: "Premium Loyalists", 
    value: 12450, 
    frequency: 24, 
    size: 8.2,
    prevValue: 11800,
    prevFrequency: 23,
    segmentType: "high-value",
    wowInsight: "Spend increased +5.5% WoW with stable frequency. Top performers driving growth."
  },
  { 
    name: "Deal Seekers", 
    value: 3200, 
    frequency: 18, 
    size: 22.5,
    prevValue: 3400,
    prevFrequency: 17,
    segmentType: "promo-driven",
    wowInsight: "Frequency up +5.9% but spend down -5.9% WoW. Heavy promo dependency detected."
  },
  { 
    name: "Occasional Browsers", 
    value: 890, 
    frequency: 4, 
    size: 31.2,
    prevValue: 920,
    prevFrequency: 4.5,
    segmentType: "at-risk",
    wowInsight: "Both value and frequency declining. High churn risk - re-engagement needed."
  },
  { 
    name: "Rising Stars", 
    value: 4800, 
    frequency: 12, 
    size: 12.8,
    prevValue: 4200,
    prevFrequency: 10,
    segmentType: "high-value",
    wowInsight: "Strong growth trajectory: +14.3% spend, +20% frequency WoW. Prime for loyalty upgrade."
  },
  { 
    name: "Category Specialists", 
    value: 6200, 
    frequency: 15, 
    size: 9.4,
    prevValue: 6000,
    prevFrequency: 14.5,
    segmentType: "mid-value",
    wowInsight: "Steady growth +3.3% spend WoW. Cross-category expansion opportunity."
  },
  { 
    name: "At-Risk Veterans", 
    value: 2100, 
    frequency: 6, 
    size: 15.9,
    prevValue: 2500,
    prevFrequency: 7,
    segmentType: "at-risk",
    wowInsight: "Declining engagement: -16% spend, -14.3% frequency WoW. Urgent intervention required."
  },
];

export const lifecycleData = [
  { stage: "Acquisition", current: 18500, previous: 17200 },
  { stage: "Activation", current: 15200, previous: 14800 },
  { stage: "Retention", current: 42300, previous: 41000 },
  { stage: "Revenue", current: 28400, previous: 27100 },
  { stage: "Referral", current: 8900, previous: 8200 },
];

export const categoryEngagementData = [
  { name: "Electronics", value: 28, children: [
    { name: "Phones", value: 12 },
    { name: "Laptops", value: 10 },
    { name: "Accessories", value: 6 },
  ]},
  { name: "Apparel", value: 24, children: [
    { name: "Women", value: 14 },
    { name: "Men", value: 10 },
  ]},
  { name: "Home & Garden", value: 18, children: [
    { name: "Furniture", value: 10 },
    { name: "Decor", value: 8 },
  ]},
  { name: "Beauty", value: 15, children: [
    { name: "Skincare", value: 9 },
    { name: "Makeup", value: 6 },
  ]},
  { name: "Sports", value: 15, children: [
    { name: "Equipment", value: 9 },
    { name: "Apparel", value: 6 },
  ]},
];

export const promoSensitivityData = [
  { name: "High Sensitivity", value: 35, fill: "#ef4444" },
  { name: "Medium Sensitivity", value: 42, fill: "#f59e0b" },
  { name: "Low Sensitivity", value: 23, fill: "#22c55e" },
];

// Week-over-Week Movement Data
export const wowMovementData = {
  spend: { current: 847, previous: 805, change: 5.2 },
  frequency: { current: 3.2, previous: 3.1, change: 3.2 },
  promoSensitivity: { current: 42.3, previous: 41.4, change: 2.2 },
  churnRisk: { current: 8.4, previous: 9.2, change: -8.7 },
  channelMix: { online: 64, store: 36, onlineChange: 1.8 },
};

// Agent Insights
export const agentInsights = [
  {
    type: "behavior",
    title: "Spending Pattern Shift",
    content: "Premium Loyalists are increasing basket sizes by 12% while maintaining purchase frequency. This indicates successful upselling in the Electronics category.",
  },
  {
    type: "trend",
    title: "Channel Migration",
    content: "15% of Store-primary customers have shifted to Omni-channel behavior in the past 4 weeks, driven by mobile app promotions.",
  },
  {
    type: "opportunity",
    title: "Cross-sell Opportunity",
    content: "Rising Stars segment shows 78% affinity for Beauty products but only 23% penetration in Skincare. Targeted campaigns could yield $2.4M incremental revenue.",
  },
  {
    type: "risk",
    title: "Churn Alert",
    content: "At-Risk Veterans segment showing 34% decline in visit frequency. Immediate re-engagement campaign recommended to prevent $1.8M revenue loss.",
  },
];
