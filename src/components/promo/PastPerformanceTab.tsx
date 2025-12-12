"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  Search,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Eye,
  Percent,
  DollarSign,
  ArrowLeftRight,
  Package,
  Minus,
  X,
  MoreHorizontal,
  ArrowDown,
  Download,
  Calendar,
  Tag,
  Users,
  ShoppingCart,
  Target,
  Filter,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
  Label,
} from "recharts";
import { Sparkles, Zap, Activity } from "lucide-react";
import PromoKPICard, { PromoKPIData } from "./PromoKPICard";
import PromoAgenticPanel from "./PromoAgenticPanel";

interface PastPerformanceTabProps {
  filters: {
    dateRange: string;
    channel: string;
    offerType: string;
    category: string;
    season: string;
  };
}

// Mock data for KPIs - matching Customer Hub KPICard format
const kpiData: PromoKPIData[] = [
  {
    title: "Promo Coverage",
    value: "34.2%",
    change: -3,
    changeLabel: "vs last week",
    sparklineData: [38, 37, 36, 35, 34.5, 34.2, 34.2],
    insight: "Coverage dropped −3pts vs LW. SKU participation in promos declining - consider expanding eligible products.",
  },
  {
    title: "Promo Penetration",
    value: "67.8%",
    change: 8,
    changeLabel: "vs last week",
    sparklineData: [58, 60, 62, 64, 66, 67, 67.8],
    insight: "Reach +8% among Promo-Driven segment. Strong customer engagement with current promotional mix.",
  },
  {
    title: "Sales Contribution",
    value: "52.3%",
    change: 4.2,
    changeLabel: "vs last week",
    sparklineData: [45, 47, 48, 50, 51, 52, 52.3],
    insight: "Promos drove 52% of revenue. Consider balancing with full-price strategies to protect margin.",
  },
  {
    title: "Promo Lift",
    value: "+18.4%",
    change: -2.1,
    changeLabel: "vs last week",
    sparklineData: [22, 21, 20, 19.5, 19, 18.8, 18.4],
    insight: "Lift softened due to weak % Off performance. BOGO and Bundle mechanics showing stronger results.",
  },
  {
    title: "GM Impact",
    value: "-1.4 pts",
    change: -1.4,
    changeLabel: "margin",
    sparklineData: [-0.8, -0.9, -1.0, -1.1, -1.2, -1.3, -1.4],
    insight: "Margin −1.4 pts from deep markdowns in Grocery. Review discount depth strategy for at-risk categories.",
  },
];

// Mock trend data with enhanced structure for rich tooltips
const promoSalesTrend = [
  { week: "W1", revenue: 0.248, lastYear: 0.22, insight: "Baseline week with steady performance." },
  { week: "W2", revenue: 0.264, lastYear: 0.24, insight: "Apparel flash sale drove +6.5% WoW." },
  { week: "W3", revenue: 0.236, lastYear: 0.21, insight: "Dip due to inventory constraints." },
  { week: "W4", revenue: 0.290, lastYear: 0.26, insight: "Electronics promo boosted sales." },
  { week: "W5", revenue: 0.304, lastYear: 0.27, insight: "Peak driven by % Off Tools promo." },
  { week: "W6", revenue: 0.296, lastYear: 0.25, insight: "Strong close with Bundle offers." },
];

// Calculate average and peak for annotations
const avgRevenue = promoSalesTrend.reduce((sum, d) => sum + d.revenue, 0) / promoSalesTrend.length;
const peakWeek = promoSalesTrend.reduce((max, d) => d.revenue > max.revenue ? d : max, promoSalesTrend[0]);

// Enhanced promo lift data with insights
const promoLiftTrend = [
  { week: "W1", lift: 22.4, insight: "Strong start with Electronics BOGO." },
  { week: "W2", lift: 24.1, insight: "Peak lift from Apparel flash sale." },
  { week: "W3", lift: 19.8, insight: "Lift dipped due to weak Markdown performance." },
  { week: "W4", lift: 21.2, insight: "Recovery driven by Bundle offers." },
  { week: "W5", lift: 18.4, insight: "Lower lift from saturated % Off promos." },
  { week: "W6", lift: 17.9, insight: "Lowest lift—consider refreshing promo mix." },
];

// Calculate lift statistics
const avgLift = promoLiftTrend.reduce((sum, d) => sum + d.lift, 0) / promoLiftTrend.length;
const peakLift = promoLiftTrend.reduce((max, d) => d.lift > max.lift ? d : max, promoLiftTrend[0]);
const lowestLift = promoLiftTrend.reduce((min, d) => d.lift < min.lift ? d : min, promoLiftTrend[0]);

// Enhanced offer mix data with insights
const offerMixTrend = [
  { week: "W1", percentOff: 35, dollarOff: 28, bogo: 22, bundle: 15, insight: "Balanced mix at start of period." },
  { week: "W2", percentOff: 38, dollarOff: 26, bogo: 21, bundle: 15, insight: "% Off gaining share from $ Off." },
  { week: "W3", percentOff: 40, dollarOff: 25, bogo: 20, bundle: 15, insight: "% Off continues to dominate." },
  { week: "W4", percentOff: 42, dollarOff: 24, bogo: 19, bundle: 15, insight: "% Off grew +7 pts since W1." },
  { week: "W5", percentOff: 44, dollarOff: 23, bogo: 18, bundle: 15, insight: "Peak % Off share—consider diversifying." },
  { week: "W6", percentOff: 42, dollarOff: 24, bogo: 19, bundle: 15, insight: "Slight rebalancing toward BOGO." },
];

// Offer type colors (muted tones)
const offerColors = {
  percentOff: '#6366f1', // Blue
  dollarOff: '#10b981',  // Green
  bogo: '#f59e0b',       // Amber
  bundle: '#ec4899',     // Pink
};

// Find major shifts
const percentOffGrowth = offerMixTrend[4].percentOff - offerMixTrend[0].percentOff;

const topCategories = [
  { name: "Electronics", lift: 28.4, margin: 2.1 },
  { name: "Apparel", lift: 24.2, margin: 1.8 },
  { name: "Home & Garden", lift: 22.1, margin: 1.5 },
  { name: "Beauty", lift: 19.8, margin: 1.2 },
  { name: "Sports", lift: 18.4, margin: 0.9 },
];

const bottomCategories = [
  { name: "Grocery", lift: 8.2, margin: -0.8 },
  { name: "Toys", lift: 9.4, margin: -0.5 },
  { name: "Books", lift: 10.1, margin: -0.3 },
  { name: "Pet Supplies", lift: 11.2, margin: 0.1 },
  { name: "Office", lift: 12.4, margin: 0.2 },
];

// Promo Intensity by Week data (16 weeks)
const promoIntensityData = [
  { week: 'W1', promos: 8, insight: 'Standard promo week with balanced mix.' },
  { week: 'W2', promos: 6, insight: 'Light week following holiday period.' },
  { week: 'W3', promos: 4, insight: 'Lowest activity—inventory clearance only.' },
  { week: 'W4', promos: 18, insight: 'Peak week: % Off + BOGO stack drove volume.' },
  { week: 'W5', promos: 12, insight: 'Strong follow-up to W4 momentum.' },
  { week: 'W6', promos: 9, insight: 'Moderate activity across categories.' },
  { week: 'W7', promos: 11, insight: 'Electronics flash sale boosted numbers.' },
  { week: 'W8', promos: 7, insight: 'Reduced promos to protect margins.' },
  { week: 'W9', promos: 16, insight: 'High activity: seasonal campaign launch.' },
  { week: 'W10', promos: 10, insight: 'Balanced week with good ROI.' },
  { week: 'W11', promos: 5, insight: 'Low week—strategic pause before Q2.' },
  { week: 'W12', promos: 13, insight: 'Bundle promos drove basket size.' },
  { week: 'W13', promos: 17, insight: 'Second peak: end-of-quarter push.' },
  { week: 'W14', promos: 9, insight: 'Normalized activity post-peak.' },
  { week: 'W15', promos: 8, insight: 'Steady state with $ Off focus.' },
  { week: 'W16', promos: 11, insight: 'Current week: category-specific campaigns.' },
];

// Calculate high and low weeks
const sortedByPromos = [...promoIntensityData].sort((a, b) => b.promos - a.promos);
const highWeeks = sortedByPromos.slice(0, 3);
const lowWeeks = sortedByPromos.slice(-3).reverse();
const maxPromos = Math.max(...promoIntensityData.map(d => d.promos));
const avgPromos = promoIntensityData.reduce((sum, d) => sum + d.promos, 0) / promoIntensityData.length;

// Enhanced Promo performance table data
const promoTableData = [
  {
    id: "PROMO-2024-001",
    name: "Spring Electronics Sale",
    type: "% Off",
    lift: 24.5,
    marginImpact: -1.2,
    unitsSold: 4520,
    customerReach: 12400,
    category: "Electronics",
    status: "completed",
    healthScore: "Strong",
    dateRange: "Mar 1 - Mar 15, 2024",
    discountDepth: "25%",
    channel: "Omni",
    mechanic: "25% off all Electronics",
    insight: "Lift driven by strong TV & Audio sales.",
    skus: [
      { id: "SKU-001", name: "Samsung 55\" 4K TV", category: "TV", originalPrice: 799, promoPrice: 599, unitsSold: 1240 },
      { id: "SKU-002", name: "Sony Headphones WH-1000", category: "Audio", originalPrice: 349, promoPrice: 262, unitsSold: 890 },
      { id: "SKU-003", name: "Apple iPad Air", category: "Tablets", originalPrice: 599, promoPrice: 449, unitsSold: 720 },
      { id: "SKU-004", name: "Bose Soundbar 700", category: "Audio", originalPrice: 899, promoPrice: 674, unitsSold: 450 },
      { id: "SKU-005", name: "LG Monitor 27\"", category: "Monitors", originalPrice: 299, promoPrice: 224, unitsSold: 1220 },
    ],
    similarPromos: [
      { id: "PROMO-2023-089", type: "% Off", lift: 22.1, margin: -1.0, category: "Electronics", tags: ["Seasonal", "High Engagement"] },
      { id: "PROMO-2023-045", type: "% Off", lift: 19.8, margin: -0.8, category: "Electronics", tags: ["Margin Safe"] },
    ],
  },
  {
    id: "PROMO-2024-002",
    name: "BOGO Apparel Event",
    type: "BOGO",
    lift: 32.1,
    marginImpact: -2.4,
    unitsSold: 6840,
    customerReach: 18200,
    category: "Apparel",
    status: "completed",
    healthScore: "Strong",
    dateRange: "Feb 14 - Feb 28, 2024",
    discountDepth: "50%",
    channel: "Store",
    mechanic: "Buy One Get One Free",
    insight: "High engagement from Promo-Driven customers.",
    skus: [
      { id: "SKU-101", name: "Men's Casual Shirt", category: "Men's", originalPrice: 49, promoPrice: 24.5, unitsSold: 2100 },
      { id: "SKU-102", name: "Women's Jeans", category: "Women's", originalPrice: 69, promoPrice: 34.5, unitsSold: 1850 },
      { id: "SKU-103", name: "Kids T-Shirt Pack", category: "Kids", originalPrice: 29, promoPrice: 14.5, unitsSold: 1420 },
    ],
    similarPromos: [
      { id: "PROMO-2023-078", type: "BOGO", lift: 29.5, margin: -2.1, category: "Apparel", tags: ["High Engagement"] },
    ],
  },
  {
    id: "PROMO-2024-003",
    name: "Home Essentials $10 Off",
    type: "$ Off",
    lift: 18.2,
    marginImpact: -0.8,
    unitsSold: 3210,
    customerReach: 9800,
    category: "Home & Garden",
    status: "completed",
    healthScore: "Moderate",
    dateRange: "Mar 5 - Mar 20, 2024",
    discountDepth: "$10",
    channel: "Online",
    mechanic: "$10 off orders over $50",
    insight: "Moderate lift; consider increasing threshold.",
    skus: [
      { id: "SKU-201", name: "Garden Tool Set", category: "Garden", originalPrice: 89, promoPrice: 79, unitsSold: 890 },
      { id: "SKU-202", name: "Indoor Plant Pot", category: "Decor", originalPrice: 45, promoPrice: 35, unitsSold: 1200 },
    ],
    similarPromos: [
      { id: "PROMO-2023-056", type: "$ Off", lift: 16.4, margin: -0.5, category: "Home & Garden", tags: ["Margin Safe"] },
    ],
  },
  {
    id: "PROMO-2024-004",
    name: "Beauty Bundle Deal",
    type: "Bundle",
    lift: 28.4,
    marginImpact: 0.5,
    unitsSold: 2890,
    customerReach: 7600,
    category: "Beauty",
    status: "completed",
    healthScore: "Strong",
    dateRange: "Feb 1 - Feb 14, 2024",
    discountDepth: "20%",
    channel: "Omni",
    mechanic: "Buy 3 Get 20% Off",
    insight: "Positive margin from basket size increase.",
    skus: [
      { id: "SKU-301", name: "Skincare Set", category: "Skincare", originalPrice: 120, promoPrice: 96, unitsSold: 980 },
      { id: "SKU-302", name: "Makeup Palette", category: "Makeup", originalPrice: 65, promoPrice: 52, unitsSold: 1100 },
    ],
    similarPromos: [
      { id: "PROMO-2023-092", type: "Bundle", lift: 25.2, margin: 0.3, category: "Beauty", tags: ["Margin Safe", "High Engagement"] },
    ],
  },
  {
    id: "PROMO-2024-005",
    name: "Grocery Markdown Week",
    type: "Markdown",
    lift: 15.8,
    marginImpact: -3.1,
    unitsSold: 5420,
    customerReach: 14200,
    category: "Grocery",
    status: "completed",
    healthScore: "Needs Review",
    dateRange: "Mar 10 - Mar 17, 2024",
    discountDepth: "40%",
    channel: "Store",
    mechanic: "Up to 40% off clearance items",
    insight: "Margin decline due to deep discount depth.",
    skus: [
      { id: "SKU-401", name: "Organic Snack Box", category: "Snacks", originalPrice: 24, promoPrice: 14.4, unitsSold: 2100 },
      { id: "SKU-402", name: "Premium Coffee Beans", category: "Beverages", originalPrice: 18, promoPrice: 10.8, unitsSold: 1800 },
    ],
    similarPromos: [
      { id: "PROMO-2023-034", type: "Markdown", lift: 14.2, margin: -2.8, category: "Grocery", tags: ["Clearance"] },
    ],
  },
  {
    id: "PROMO-2024-006",
    name: "Tech Accessories Flash",
    type: "% Off",
    lift: 21.3,
    marginImpact: -0.9,
    unitsSold: 3890,
    customerReach: 10500,
    category: "Electronics",
    status: "completed",
    healthScore: "Strong",
    dateRange: "Mar 20 - Mar 25, 2024",
    discountDepth: "30%",
    channel: "Online",
    mechanic: "30% off accessories",
    insight: "Strong online conversion rate.",
    skus: [
      { id: "SKU-501", name: "Wireless Charger", category: "Accessories", originalPrice: 49, promoPrice: 34.3, unitsSold: 1500 },
      { id: "SKU-502", name: "Phone Case Bundle", category: "Accessories", originalPrice: 35, promoPrice: 24.5, unitsSold: 1200 },
    ],
    similarPromos: [],
  },
  {
    id: "PROMO-2024-007",
    name: "Spring Fashion BOGO",
    type: "BOGO",
    lift: 26.8,
    marginImpact: -1.8,
    unitsSold: 4200,
    customerReach: 11800,
    category: "Apparel",
    status: "completed",
    healthScore: "Moderate",
    dateRange: "Mar 15 - Mar 30, 2024",
    discountDepth: "50%",
    channel: "Omni",
    mechanic: "Buy One Get One 50% Off",
    insight: "Good lift but margin pressure from deep discount.",
    skus: [
      { id: "SKU-601", name: "Spring Dress Collection", category: "Women's", originalPrice: 79, promoPrice: 59.25, unitsSold: 1800 },
    ],
    similarPromos: [],
  },
  {
    id: "PROMO-2024-008",
    name: "Pet Supplies Bundle",
    type: "Bundle",
    lift: 19.5,
    marginImpact: 0.2,
    unitsSold: 2100,
    customerReach: 5800,
    category: "Pet Supplies",
    status: "completed",
    healthScore: "Moderate",
    dateRange: "Feb 20 - Mar 5, 2024",
    discountDepth: "15%",
    channel: "Store",
    mechanic: "Buy 2 Get 15% Off",
    insight: "Steady performance with positive margin.",
    skus: [
      { id: "SKU-701", name: "Premium Dog Food", category: "Dog", originalPrice: 55, promoPrice: 46.75, unitsSold: 1100 },
    ],
    similarPromos: [],
  },
];

// Filter chip options
const filterChips = [
  { id: "strong", label: "Strong Performance", filter: (p: typeof promoTableData[0]) => p.healthScore === "Strong" },
  { id: "review", label: "Needs Review", filter: (p: typeof promoTableData[0]) => p.healthScore === "Needs Review" },
  { id: "highReach", label: "High Customer Reach", filter: (p: typeof promoTableData[0]) => p.customerReach > 10000 },
  { id: "topLift", label: "Top Lift", filter: (p: typeof promoTableData[0]) => p.lift > 25 },
  { id: "recent", label: "Recent Promos", filter: (p: typeof promoTableData[0]) => p.dateRange.includes("Mar") },
];

// Type icon mapping
const typeIcons: Record<string, React.ReactNode> = {
  "% Off": <Percent className="w-3 h-3" />,
  "$ Off": <DollarSign className="w-3 h-3" />,
  "BOGO": <ArrowLeftRight className="w-3 h-3" />,
  "Bundle": <Package className="w-3 h-3" />,
  "Markdown": <ArrowDown className="w-3 h-3" />,
};

// Type color mapping
const typeColors: Record<string, string> = {
  "% Off": "bg-blue-50 text-blue-700 border-blue-200",
  "$ Off": "bg-teal-50 text-teal-700 border-teal-200",
  "BOGO": "bg-amber-50 text-amber-700 border-amber-200",
  "Bundle": "bg-rose-50 text-rose-700 border-rose-200",
  "Markdown": "bg-purple-50 text-purple-700 border-purple-200",
};

// Health score config
const healthConfig: Record<string, { color: string; bg: string; icon: string }> = {
  "Strong": { color: "text-emerald-700", bg: "bg-emerald-50", icon: "🟢" },
  "Moderate": { color: "text-amber-700", bg: "bg-amber-50", icon: "🟡" },
  "Needs Review": { color: "text-red-600", bg: "bg-red-50", icon: "🔴" },
};

export default function PastPerformanceTab({ filters }: PastPerformanceTabProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState<string>("lift");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedPromo, setSelectedPromo] = useState<typeof promoTableData[0] | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  const toggleFilter = (filterId: string) => {
    setActiveFilters(prev => 
      prev.includes(filterId) 
        ? prev.filter(f => f !== filterId)
        : [...prev, filterId]
    );
    setCurrentPage(1);
  };

  const openDrawer = (promo: typeof promoTableData[0]) => {
    setSelectedPromo(promo);
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setTimeout(() => setSelectedPromo(null), 300);
  };

  // Filter and sort promos
  const filteredPromos = promoTableData
    .filter((promo) => {
      // Search filter
      const searchMatch = 
        promo.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        promo.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        promo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        promo.category.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Category filter
      const categoryMatch = !categoryFilter || promo.category === categoryFilter;
      
      // Chip filters
      const chipMatch = activeFilters.length === 0 || 
        activeFilters.some(filterId => {
          const chip = filterChips.find(c => c.id === filterId);
          return chip ? chip.filter(promo) : false;
        });
      
      return searchMatch && categoryMatch && chipMatch;
    })
    .sort((a, b) => {
      const aVal = a[sortField as keyof typeof a];
      const bVal = b[sortField as keyof typeof b];
      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortDirection === "asc" ? aVal - bVal : bVal - aVal;
      }
      return 0;
    });

  // Pagination
  const totalPages = Math.ceil(filteredPromos.length / pageSize);
  const paginatedPromos = filteredPromos.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="space-y-6">
      {/* KPI Cards - Using same component style as Customer Hub */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {kpiData.map((kpi, index) => (
          <PromoKPICard key={kpi.title} data={kpi} index={index} />
        ))}
      </div>

      {/* Performance Trends */}
      <div className="grid grid-cols-2 gap-6">
        {/* Promo Sales Trend - Redesigned */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="bg-white rounded-2xl border border-gray-100/80 p-5 shadow-sm hover:shadow-lg hover:shadow-gray-200/50 transition-all duration-300">
            {/* Header with Title & Subtitle */}
            <div className="mb-4">
              <h3 className="text-[15px] font-semibold text-gray-900 tracking-tight">
                Promo Sales Trend
              </h3>
              <p className="text-[12px] text-gray-500 mt-0.5">
                Weekly promo-driven sales (in $M)
              </p>
            </div>

            {/* Chart */}
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart 
                  data={promoSalesTrend} 
                  margin={{ top: 20, right: 20, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="promoSalesGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.25} />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  
                  {/* Light dotted gridlines */}
                  <CartesianGrid 
                    strokeDasharray="3 3" 
                    stroke="#e5e7eb" 
                    strokeOpacity={0.6}
                    vertical={false}
                  />
                  
                  {/* X-Axis */}
                  <XAxis 
                    dataKey="week" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 11, fill: '#6b7280' }}
                    dy={8}
                  />
                  
                  {/* Y-Axis with $M formatting */}
                  <YAxis 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 11, fill: '#6b7280' }}
                    tickFormatter={(value) => `$${value.toFixed(2)}M`}
                    domain={[0.15, 0.35]}
                    ticks={[0.20, 0.25, 0.30, 0.35]}
                    dx={-5}
                  />
                  
                  {/* Average Reference Line */}
                  <ReferenceLine 
                    y={avgRevenue} 
                    stroke="#9ca3af" 
                    strokeDasharray="4 4"
                    strokeOpacity={0.7}
                  >
                    <Label 
                      value={`Avg: $${avgRevenue.toFixed(2)}M`}
                      position="right"
                      fill="#6b7280"
                      fontSize={10}
                      offset={5}
                    />
                  </ReferenceLine>
                  
                  {/* Rich Tooltip */}
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        const currentRevenue = data.revenue;
                        const prevIndex = promoSalesTrend.findIndex(d => d.week === label) - 1;
                        const prevRevenue = prevIndex >= 0 ? promoSalesTrend[prevIndex].revenue : currentRevenue;
                        const wowChange = ((currentRevenue - prevRevenue) / prevRevenue * 100).toFixed(1);
                        const isPositive = parseFloat(wowChange) >= 0;
                        const isPeak = data.week === peakWeek.week;
                        
                        return (
                          <div className="bg-gray-900 text-white rounded-xl px-4 py-3 shadow-xl border-0 min-w-[200px]">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-[13px] font-medium">{label}</span>
                              {isPeak && (
                                <span className="text-[10px] bg-amber-500/20 text-amber-400 px-1.5 py-0.5 rounded-full">
                                  Peak Week
                                </span>
                              )}
                            </div>
                            <div className="space-y-1.5">
                              <div className="flex items-center justify-between">
                                <span className="text-[12px] text-gray-400">Promo Sales</span>
                                <span className="text-[14px] font-semibold">${currentRevenue.toFixed(2)}M</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-[12px] text-gray-400">Last Year</span>
                                <span className="text-[12px] text-gray-300">${data.lastYear.toFixed(2)}M</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-[12px] text-gray-400">WoW Change</span>
                                <span className={`text-[12px] font-medium ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
                                  {isPositive ? '+' : ''}{wowChange}%
                                </span>
                              </div>
                              <div className="pt-2 mt-2 border-t border-gray-700">
                                <div className="flex items-start gap-1.5">
                                  <Sparkles className="w-3 h-3 text-blue-400 mt-0.5 flex-shrink-0" />
                                  <p className="text-[11px] text-gray-300 leading-relaxed">{data.insight}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  
                  {/* Legend */}
                  <Legend 
                    verticalAlign="top"
                    align="right"
                    height={30}
                    iconType="line"
                    wrapperStyle={{ fontSize: '11px', paddingBottom: '10px' }}
                    formatter={(value) => (
                      <span className="text-gray-600 text-[11px]">
                        {value === 'revenue' ? 'This Year' : 'Last Year'}
                      </span>
                    )}
                  />
                  
                  {/* Last Year Line (dashed) */}
                  <Line
                    type="monotone"
                    dataKey="lastYear"
                    stroke="#9ca3af"
                    strokeWidth={1.5}
                    strokeDasharray="5 5"
                    dot={false}
                    name="lastYear"
                  />
                  
                  {/* This Year Area + Line */}
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#3b82f6"
                    strokeWidth={2.5}
                    fill="url(#promoSalesGradient)"
                    name="revenue"
                    dot={{ 
                      fill: '#3b82f6', 
                      stroke: '#fff', 
                      strokeWidth: 2, 
                      r: 4 
                    }}
                    activeDot={{ 
                      fill: '#3b82f6', 
                      stroke: '#fff', 
                      strokeWidth: 2, 
                      r: 6 
                    }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Peak Week Annotation */}
            <div className="mt-3 flex items-center justify-between text-[11px]">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-amber-50 text-amber-700 rounded-full">
                  <TrendingUp className="w-3 h-3" />
                  Peak: {peakWeek.week} – ${peakWeek.revenue.toFixed(2)}M
                </span>
              </div>
              <span className="text-gray-500">
                Avg: ${avgRevenue.toFixed(2)}M
              </span>
            </div>
          </div>
        </motion.div>

        {/* Promo Lift Trend - Redesigned */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <div className="bg-white rounded-2xl border border-gray-100/80 p-5 shadow-sm hover:shadow-lg hover:shadow-gray-200/50 transition-all duration-300">
            {/* Header with Title & Subtitle */}
            <div className="mb-4">
              <h3 className="text-[15px] font-semibold text-gray-900 tracking-tight">
                Promo Lift Trend
              </h3>
              <p className="text-[12px] text-gray-500 mt-0.5">
                Weekly incremental lift (%)
              </p>
            </div>

            {/* Chart */}
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart 
                  data={promoLiftTrend} 
                  margin={{ top: 25, right: 20, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="liftGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity={0.20} />
                      <stop offset="100%" stopColor="#10b981" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  
                  {/* Light dotted gridlines */}
                  <CartesianGrid 
                    strokeDasharray="3 3" 
                    stroke="#e5e7eb" 
                    strokeOpacity={0.6}
                    vertical={false}
                  />
                  
                  {/* X-Axis */}
                  <XAxis 
                    dataKey="week" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 11, fill: '#6b7280' }}
                    dy={8}
                  />
                  
                  {/* Y-Axis with % formatting */}
                  <YAxis 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 11, fill: '#6b7280' }}
                    tickFormatter={(value) => `${value}%`}
                    domain={[0, 30]}
                    ticks={[0, 10, 20, 30]}
                    dx={-5}
                  />
                  
                  {/* Average Reference Line */}
                  <ReferenceLine 
                    y={avgLift} 
                    stroke="#9ca3af" 
                    strokeDasharray="4 4"
                    strokeOpacity={0.7}
                  >
                    <Label 
                      value={`Avg Lift = ${avgLift.toFixed(1)}%`}
                      position="right"
                      fill="#6b7280"
                      fontSize={10}
                      offset={5}
                    />
                  </ReferenceLine>
                  
                  {/* Rich Tooltip */}
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        const currentLift = data.lift;
                        const prevIndex = promoLiftTrend.findIndex(d => d.week === label) - 1;
                        const prevLift = prevIndex >= 0 ? promoLiftTrend[prevIndex].lift : currentLift;
                        const wowChange = ((currentLift - prevLift) / prevLift * 100).toFixed(1);
                        const isPositive = parseFloat(wowChange) >= 0;
                        const isPeak = data.week === peakLift.week;
                        const isLowest = data.week === lowestLift.week;
                        
                        return (
                          <div className="bg-gray-900 text-white rounded-xl px-4 py-3 shadow-xl border-0 min-w-[200px]">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-[13px] font-medium">{label}</span>
                              {isPeak && (
                                <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded-full">
                                  Peak Lift
                                </span>
                              )}
                              {isLowest && (
                                <span className="text-[10px] bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded-full">
                                  Lowest Lift
                                </span>
                              )}
                            </div>
                            <div className="space-y-1.5">
                              <div className="flex items-center justify-between">
                                <span className="text-[12px] text-gray-400">Promo Lift</span>
                                <span className="text-[14px] font-semibold">{currentLift.toFixed(1)}%</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-[12px] text-gray-400">WoW Change</span>
                                <span className={`text-[12px] font-medium ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
                                  {isPositive ? '+' : ''}{wowChange}%
                                </span>
                              </div>
                              <div className="pt-2 mt-2 border-t border-gray-700">
                                <div className="flex items-start gap-1.5">
                                  <Sparkles className="w-3 h-3 text-emerald-400 mt-0.5 flex-shrink-0" />
                                  <p className="text-[11px] text-gray-300 leading-relaxed">{data.insight}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  
                  {/* Area fill with gradient */}
                  <Area
                    type="monotone"
                    dataKey="lift"
                    stroke="#10b981"
                    strokeWidth={2.5}
                    fill="url(#liftGradient)"
                    dot={({ cx, cy, payload }) => {
                      const isPeak = payload.week === peakLift.week;
                      const isLowest = payload.week === lowestLift.week;
                      return (
                        <g key={payload.week}>
                          <circle
                            cx={cx}
                            cy={cy}
                            r={isPeak || isLowest ? 6 : 4}
                            fill={isPeak ? '#10b981' : isLowest ? '#ef4444' : '#10b981'}
                            stroke="#fff"
                            strokeWidth={2}
                          />
                          {/* Value label above each point */}
                          <text
                            x={cx}
                            y={cy - 12}
                            textAnchor="middle"
                            fill={isPeak ? '#10b981' : isLowest ? '#ef4444' : '#6b7280'}
                            fontSize={10}
                            fontWeight={isPeak || isLowest ? 600 : 500}
                          >
                            {payload.lift.toFixed(1)}%
                          </text>
                        </g>
                      );
                    }}
                    activeDot={{ 
                      fill: '#10b981', 
                      stroke: '#fff', 
                      strokeWidth: 2, 
                      r: 6 
                    }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Peak & Lowest Annotations */}
            <div className="mt-3 flex items-center justify-between text-[11px]">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-emerald-50 text-emerald-700 rounded-full">
                  <TrendingUp className="w-3 h-3" />
                  Peak: {peakLift.week} – {peakLift.lift.toFixed(1)}%
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-50 text-red-700 rounded-full">
                  <TrendingDown className="w-3 h-3" />
                  Lowest: {lowestLift.week} – {lowestLift.lift.toFixed(1)}%
                </span>
              </div>
              <span className="text-gray-500">
                Avg: {avgLift.toFixed(1)}%
              </span>
            </div>
          </div>
        </motion.div>

        {/* Offer Type Mix - Compact Product-Grade Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="bg-white rounded-2xl border border-gray-100/80 p-5 shadow-sm hover:shadow-md transition-all duration-300">
            {/* Header with Title & Insight Badge */}
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-[15px] font-semibold text-gray-900 tracking-tight">
                  Offer Type Mix
                </h3>
                <p className="text-[12px] text-gray-500 mt-0.5">
                  Overall share distribution (%)
                </p>
              </div>
              {/* Floating Insight Badge */}
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 text-[10px] font-medium rounded-full border border-blue-100/50">
                <Sparkles className="w-3 h-3 text-blue-500" />
                % Off dominates at 42%
              </span>
            </div>

            {/* Offer Type List - Compact */}
            <div className="space-y-3">
              {/* % Off */}
              <div className="group">
                <div className="flex items-center gap-3 mb-1.5">
                  {/* Icon */}
                  <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                    <Percent className="w-4 h-4 text-blue-600" />
                  </div>
                  {/* Label */}
                  <span className="text-[13px] font-medium text-gray-800 w-14">% Off</span>
                  {/* Progress Bar - Thick */}
                  <div className="flex-1 h-4 bg-gray-100 rounded-lg overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '84%' }}
                      transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                      className="h-full rounded-lg relative"
                      style={{ background: 'linear-gradient(90deg, #a5b4fc 0%, #6366f1 100%)' }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-b from-white/25 to-transparent rounded-lg" />
                    </motion.div>
                  </div>
                  {/* Trend Badge */}
                  <div className="flex items-center gap-0.5 text-emerald-600 w-12">
                    <TrendingUp className="w-3 h-3" />
                    <span className="text-[10px] font-medium">+3pts</span>
                  </div>
                  {/* Percentage */}
                  <span className="text-[15px] font-bold text-gray-900 w-10 text-right">42%</span>
                  {/* Mini Sparkline */}
                  <div className="w-14 h-6">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={[{v:35},{v:38},{v:40},{v:42},{v:44},{v:42}]} margin={{top:0,right:0,left:0,bottom:0}}>
                        <defs>
                          <linearGradient id="sparkPercentOff3" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                            <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <Area type="monotone" dataKey="v" stroke="#6366f1" strokeWidth={1.5} fill="url(#sparkPercentOff3)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* $ Off */}
              <div className="group">
                <div className="flex items-center gap-3 mb-1.5">
                  {/* Icon */}
                  <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center flex-shrink-0">
                    <DollarSign className="w-4 h-4 text-teal-600" />
                  </div>
                  {/* Label */}
                  <span className="text-[13px] font-medium text-gray-800 w-14">$ Off</span>
                  {/* Progress Bar - Thick */}
                  <div className="flex-1 h-4 bg-gray-100 rounded-lg overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '48%' }}
                      transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
                      className="h-full rounded-lg relative"
                      style={{ background: 'linear-gradient(90deg, #5eead4 0%, #14b8a6 100%)' }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-b from-white/25 to-transparent rounded-lg" />
                    </motion.div>
                  </div>
                  {/* Trend Badge */}
                  <div className="flex items-center gap-0.5 text-red-500 w-12">
                    <TrendingDown className="w-3 h-3" />
                    <span className="text-[10px] font-medium">–2pts</span>
                  </div>
                  {/* Percentage */}
                  <span className="text-[15px] font-bold text-gray-900 w-10 text-right">24%</span>
                  {/* Mini Sparkline */}
                  <div className="w-14 h-6">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={[{v:28},{v:26},{v:25},{v:24},{v:23},{v:24}]} margin={{top:0,right:0,left:0,bottom:0}}>
                        <defs>
                          <linearGradient id="sparkDollarOff3" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#14b8a6" stopOpacity={0.3} />
                            <stop offset="100%" stopColor="#14b8a6" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <Area type="monotone" dataKey="v" stroke="#14b8a6" strokeWidth={1.5} fill="url(#sparkDollarOff3)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* BOGO */}
              <div className="group">
                <div className="flex items-center gap-3 mb-1.5">
                  {/* Icon */}
                  <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center flex-shrink-0">
                    <ArrowLeftRight className="w-4 h-4 text-amber-600" />
                  </div>
                  {/* Label */}
                  <span className="text-[13px] font-medium text-gray-800 w-14">BOGO</span>
                  {/* Progress Bar - Thick */}
                  <div className="flex-1 h-4 bg-gray-100 rounded-lg overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '38%' }}
                      transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
                      className="h-full rounded-lg relative"
                      style={{ background: 'linear-gradient(90deg, #fcd34d 0%, #f59e0b 100%)' }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-b from-white/25 to-transparent rounded-lg" />
                    </motion.div>
                  </div>
                  {/* Trend Badge */}
                  <div className="flex items-center gap-0.5 text-red-500 w-12">
                    <TrendingDown className="w-3 h-3" />
                    <span className="text-[10px] font-medium">–1pt</span>
                  </div>
                  {/* Percentage */}
                  <span className="text-[15px] font-bold text-gray-900 w-10 text-right">19%</span>
                  {/* Mini Sparkline */}
                  <div className="w-14 h-6">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={[{v:22},{v:21},{v:20},{v:19},{v:18},{v:19}]} margin={{top:0,right:0,left:0,bottom:0}}>
                        <defs>
                          <linearGradient id="sparkBogo3" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.3} />
                            <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <Area type="monotone" dataKey="v" stroke="#f59e0b" strokeWidth={1.5} fill="url(#sparkBogo3)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Bundle */}
              <div className="group">
                <div className="flex items-center gap-3 mb-1.5">
                  {/* Icon */}
                  <div className="w-8 h-8 rounded-lg bg-pink-50 flex items-center justify-center flex-shrink-0">
                    <Package className="w-4 h-4 text-pink-600" />
                  </div>
                  {/* Label */}
                  <span className="text-[13px] font-medium text-gray-800 w-14">Bundle</span>
                  {/* Progress Bar - Thick */}
                  <div className="flex-1 h-4 bg-gray-100 rounded-lg overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '30%' }}
                      transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
                      className="h-full rounded-lg relative"
                      style={{ background: 'linear-gradient(90deg, #f9a8d4 0%, #ec4899 100%)' }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-b from-white/25 to-transparent rounded-lg" />
                    </motion.div>
                  </div>
                  {/* Trend Badge */}
                  <div className="flex items-center gap-0.5 text-gray-400 w-12">
                    <Minus className="w-3 h-3" />
                    <span className="text-[10px] font-medium">flat</span>
                  </div>
                  {/* Percentage */}
                  <span className="text-[15px] font-bold text-gray-900 w-10 text-right">15%</span>
                  {/* Mini Sparkline */}
                  <div className="w-14 h-6">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={[{v:15},{v:15.2},{v:14.8},{v:15},{v:15.1},{v:15}]} margin={{top:0,right:0,left:0,bottom:0}}>
                        <defs>
                          <linearGradient id="sparkBundle3" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#ec4899" stopOpacity={0.3} />
                            <stop offset="100%" stopColor="#ec4899" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <Area type="monotone" dataKey="v" stroke="#ec4899" strokeWidth={1.5} fill="url(#sparkBundle3)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>

            {/* Agentic Insight Footer */}
            <div className="mt-4 pt-3 border-t border-gray-100">
              <div className="flex items-start gap-2.5 p-3 bg-gradient-to-r from-amber-50/80 to-orange-50/50 rounded-xl">
                <div className="w-7 h-7 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-amber-800 mb-0.5">AI Insight</p>
                  <p className="text-[12px] text-gray-700 leading-relaxed">
                    % Off promos dominate but show declining lift. Consider shifting 5–10pts to BOGO for improved ROI.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Category Performance - Modern Redesign */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          <div className="bg-white rounded-2xl border border-gray-100/80 p-5 shadow-sm hover:shadow-md transition-all duration-300">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-[15px] font-semibold text-gray-900 tracking-tight">
                  Category Performance
                </h3>
                <p className="text-[12px] text-gray-500 mt-0.5">
                  Promo lift by category
                </p>
              </div>
              <div className="flex items-center gap-3 text-[10px]">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-gray-500">Top performers</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-orange-400" />
                  <span className="text-gray-500">Needs attention</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {/* Top Categories */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 rounded-lg bg-emerald-50 flex items-center justify-center">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                  <span className="text-[12px] font-semibold text-emerald-700">Top 5 Categories</span>
                </div>
                <div className="space-y-2">
                  {topCategories.map((cat, i) => (
                    <div 
                      key={cat.name} 
                      className="group flex items-center gap-3 p-2 -mx-2 rounded-lg hover:bg-emerald-50/50 transition-colors"
                    >
                      {/* Rank Badge */}
                      <div className="w-5 h-5 rounded-md bg-emerald-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-[10px] font-bold text-emerald-700">{i + 1}</span>
                      </div>
                      {/* Category Name */}
                      <span className="text-[12px] font-medium text-gray-700 flex-1">{cat.name}</span>
                      {/* Mini Bar */}
                      <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(cat.lift / 30) * 100}%` }}
                          transition={{ duration: 0.6, delay: 0.1 * i }}
                          className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500"
                        />
                      </div>
                      {/* Lift Value */}
                      <span className="text-[12px] font-bold text-emerald-600 w-12 text-right">
                        +{cat.lift}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Categories */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 rounded-lg bg-orange-50 flex items-center justify-center">
                    <TrendingDown className="w-3.5 h-3.5 text-orange-500" />
                  </div>
                  <span className="text-[12px] font-semibold text-orange-600">Bottom 5 Categories</span>
                </div>
                <div className="space-y-2">
                  {bottomCategories.map((cat, i) => (
                    <div 
                      key={cat.name} 
                      className="group flex items-center gap-3 p-2 -mx-2 rounded-lg hover:bg-orange-50/50 transition-colors"
                    >
                      {/* Rank Badge */}
                      <div className="w-5 h-5 rounded-md bg-orange-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-[10px] font-bold text-orange-600">{i + 1}</span>
                      </div>
                      {/* Category Name */}
                      <span className="text-[12px] font-medium text-gray-700 flex-1">{cat.name}</span>
                      {/* Mini Bar */}
                      <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(cat.lift / 30) * 100}%` }}
                          transition={{ duration: 0.6, delay: 0.1 * i }}
                          className="h-full rounded-full bg-gradient-to-r from-orange-300 to-orange-400"
                        />
                      </div>
                      {/* Lift Value */}
                      <span className="text-[12px] font-bold text-orange-500 w-12 text-right">
                        +{cat.lift}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Insight */}
            <div className="mt-4 pt-3 border-t border-gray-100">
              <div className="flex items-center gap-2 text-[11px] text-gray-500">
                <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                <span>
                  <span className="font-medium text-gray-700">Electronics</span> leads with +28.4% lift. 
                  <span className="font-medium text-gray-700"> Grocery</span> underperforms—review discount strategy.
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Promo Intensity by Week - Modern Bar Chart */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="bg-white rounded-2xl border border-gray-100/80 p-5 shadow-sm hover:shadow-md transition-all duration-300">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-[15px] font-semibold text-gray-900 tracking-tight flex items-center gap-2">
                <Activity className="w-4 h-4 text-blue-600" />
                Promo Intensity by Week
              </h3>
              <p className="text-[12px] text-gray-500 mt-0.5">
                Last 16 weeks (higher bar = more promos)
              </p>
            </div>
            {/* Legend */}
            <div className="flex items-center gap-3 text-[10px]">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-blue-600" />
                <span className="text-gray-500">High intensity</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-blue-200" />
                <span className="text-gray-500">Low intensity</span>
              </div>
            </div>
          </div>

          {/* Bar Chart */}
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={promoIntensityData} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="barGradientHigh" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={1} />
                    <stop offset="100%" stopColor="#1d4ed8" stopOpacity={1} />
                  </linearGradient>
                  <linearGradient id="barGradientMid" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#60a5fa" stopOpacity={1} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={1} />
                  </linearGradient>
                  <linearGradient id="barGradientLow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#bfdbfe" stopOpacity={1} />
                    <stop offset="100%" stopColor="#93c5fd" stopOpacity={1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis 
                  dataKey="week" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#94a3b8' }}
                  interval={0}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#94a3b8' }}
                  domain={[0, 20]}
                  ticks={[0, 5, 10, 15, 20]}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      const weekIndex = promoIntensityData.findIndex(d => d.week === data.week);
                      const prevWeek = weekIndex > 0 ? promoIntensityData[weekIndex - 1].promos : data.promos;
                      const change = data.promos - prevWeek;
                      const isHigh = highWeeks.some(w => w.week === data.week);
                      const isLow = lowWeeks.some(w => w.week === data.week);
                      
                      return (
                        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-3 min-w-[200px]">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[13px] font-semibold text-gray-900">{data.week}</span>
                            {isHigh && (
                              <span className="text-[9px] font-medium px-1.5 py-0.5 bg-blue-100 text-blue-700 rounded-full">Peak</span>
                            )}
                            {isLow && (
                              <span className="text-[9px] font-medium px-1.5 py-0.5 bg-orange-100 text-orange-600 rounded-full">Low</span>
                            )}
                          </div>
                          <div className="flex items-baseline gap-2 mb-1">
                            <span className="text-[20px] font-bold text-gray-900">{data.promos}</span>
                            <span className="text-[11px] text-gray-500">promos</span>
                          </div>
                          <div className={`text-[11px] font-medium mb-2 ${change >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                            {change >= 0 ? '+' : ''}{change} vs prior week
                          </div>
                          <div className="pt-2 border-t border-gray-100">
                            <div className="flex items-start gap-1.5">
                              <Sparkles className="w-3 h-3 text-amber-500 mt-0.5 flex-shrink-0" />
                              <p className="text-[10px] text-gray-600 leading-relaxed">{data.insight}</p>
                            </div>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <ReferenceLine y={avgPromos} stroke="#94a3b8" strokeDasharray="4 4" strokeWidth={1}>
                  <Label value={`Avg: ${avgPromos.toFixed(0)}`} position="right" fill="#94a3b8" fontSize={9} />
                </ReferenceLine>
                <Bar 
                  dataKey="promos" 
                  radius={[4, 4, 0, 0]}
                  maxBarSize={28}
                >
                  {promoIntensityData.map((entry, index) => {
                    const isHigh = highWeeks.some(w => w.week === entry.week);
                    const isLow = lowWeeks.some(w => w.week === entry.week);
                    let fill = 'url(#barGradientMid)';
                    if (isHigh) fill = 'url(#barGradientHigh)';
                    if (isLow) fill = 'url(#barGradientLow)';
                    return (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={fill}
                        stroke={isHigh ? '#1d4ed8' : isLow ? '#fdba74' : 'transparent'}
                        strokeWidth={isHigh || isLow ? 2 : 0}
                      />
                    );
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Agentic Insight */}
          <div className="flex items-start gap-2.5 p-3 bg-gradient-to-r from-blue-50/80 to-indigo-50/50 rounded-xl">
            <div className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-blue-800 mb-0.5">AI Insight</p>
              <p className="text-[12px] text-gray-700 leading-relaxed">
                Weeks {highWeeks.map(w => w.week.replace('W', '')).join(', ')} carried the heaviest promo load. 
                Weeks {lowWeeks.map(w => w.week.replace('W', '')).join(', ')} were light, indicating room to rebalance intensity across the quarter.
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Promo Performance Summary - Enhanced Table */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
      >
        <div className="bg-white rounded-2xl border border-gray-100/80 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden">
          {/* Header */}
          <div className="p-5 border-b border-gray-100">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-[15px] font-semibold text-gray-900 tracking-tight flex items-center gap-2">
                  <Target className="w-4 h-4 text-blue-600" />
                  Promo Performance Summary
                </h3>
                <p className="text-[12px] text-gray-500 mt-0.5">
                  {filteredPromos.length} promotions • Click Promo ID for details
                </p>
              </div>
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search Promo ID, Type, or Category..."
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                  className="pl-9 pr-4 py-2 text-[12px] w-64 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
                />
              </div>
            </div>

            {/* Filter Chips */}
            <div className="flex items-center gap-2 flex-wrap">
              <Filter className="w-3.5 h-3.5 text-gray-400" />
              {filterChips.map((chip) => (
                <button
                  key={chip.id}
                  onClick={() => toggleFilter(chip.id)}
                  className={`px-3 py-1.5 text-[11px] font-medium rounded-full border transition-all ${
                    activeFilters.includes(chip.id)
                      ? 'bg-blue-50 text-blue-700 border-blue-200'
                      : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {chip.label}
                </button>
              ))}
              {(activeFilters.length > 0 || categoryFilter) && (
                <button
                  onClick={() => { setActiveFilters([]); setCategoryFilter(null); }}
                  className="px-2 py-1 text-[10px] text-gray-500 hover:text-gray-700"
                >
                  Clear all
                </button>
              )}
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50/80">
                  <th className="py-3 px-4 text-left text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Promo ID</th>
                  <th className="py-3 px-4 text-left text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Type</th>
                  <th 
                    className="py-3 px-4 text-right text-[11px] font-semibold text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-700"
                    onClick={() => handleSort("lift")}
                  >
                    <div className="flex items-center justify-end gap-1">
                      Lift
                      {sortField === "lift" && (sortDirection === "desc" ? <ChevronDown className="h-3 w-3" /> : <ChevronUp className="h-3 w-3" />)}
                    </div>
                  </th>
                  <th 
                    className="py-3 px-4 text-right text-[11px] font-semibold text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-700"
                    onClick={() => handleSort("marginImpact")}
                  >
                    <div className="flex items-center justify-end gap-1">
                      Margin
                      {sortField === "marginImpact" && (sortDirection === "desc" ? <ChevronDown className="h-3 w-3" /> : <ChevronUp className="h-3 w-3" />)}
                    </div>
                  </th>
                  <th 
                    className="py-3 px-4 text-right text-[11px] font-semibold text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-700"
                    onClick={() => handleSort("unitsSold")}
                  >
                    <div className="flex items-center justify-end gap-1">
                      Units
                      {sortField === "unitsSold" && (sortDirection === "desc" ? <ChevronDown className="h-3 w-3" /> : <ChevronUp className="h-3 w-3" />)}
                    </div>
                  </th>
                  <th 
                    className="py-3 px-4 text-right text-[11px] font-semibold text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-700"
                    onClick={() => handleSort("customerReach")}
                  >
                    <div className="flex items-center justify-end gap-1">
                      Reach
                      {sortField === "customerReach" && (sortDirection === "desc" ? <ChevronDown className="h-3 w-3" /> : <ChevronUp className="h-3 w-3" />)}
                    </div>
                  </th>
                  <th className="py-3 px-4 text-left text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="py-3 px-4 text-center text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Health</th>
                </tr>
              </thead>
              <tbody>
                {paginatedPromos.map((promo, idx) => (
                  <tr 
                    key={promo.id} 
                    className={`border-b border-gray-50 hover:bg-gray-50/50 transition-colors ${idx % 2 === 1 ? 'bg-gray-50/30' : ''}`}
                  >
                    {/* Promo ID */}
                    <td className="py-3 px-4">
                      <button 
                        className="text-[12px] font-semibold text-blue-600 hover:text-blue-800 hover:underline cursor-pointer"
                        onClick={() => openDrawer(promo)}
                      >
                        {promo.id}
                      </button>
                      <p className="text-[10px] text-gray-400 mt-0.5">{promo.name}</p>
                    </td>
                    {/* Type */}
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 text-[10px] font-medium rounded-full border ${typeColors[promo.type]}`}>
                        {typeIcons[promo.type]}
                        {promo.type}
                      </span>
                    </td>
                    {/* Lift */}
                    <td className="py-3 px-4 text-right">
                      <div className="flex flex-col items-end">
                        <span className={`text-[13px] font-bold flex items-center gap-0.5 ${promo.lift >= 20 ? 'text-emerald-600' : 'text-gray-700'}`}>
                          {promo.lift >= 20 ? <TrendingUp className="w-3 h-3" /> : null}
                          +{promo.lift}%
                        </span>
                        <span className="text-[9px] text-gray-400 mt-0.5 max-w-[120px] truncate">{promo.insight}</span>
                      </div>
                    </td>
                    {/* Margin */}
                    <td className="py-3 px-4 text-right">
                      <span className={`text-[13px] font-semibold flex items-center justify-end gap-0.5 ${promo.marginImpact >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                        {promo.marginImpact >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        {promo.marginImpact > 0 ? '+' : ''}{promo.marginImpact} pts
                      </span>
                    </td>
                    {/* Units */}
                    <td className="py-3 px-4 text-right">
                      <span className="text-[12px] font-medium text-gray-700">{promo.unitsSold.toLocaleString()}</span>
                    </td>
                    {/* Reach */}
                    <td className="py-3 px-4 text-right">
                      <span className="text-[12px] font-medium text-gray-700">{promo.customerReach.toLocaleString()}</span>
                    </td>
                    {/* Category */}
                    <td className="py-3 px-4">
                      <button 
                        className="text-[11px] text-gray-600 hover:text-blue-600 hover:underline"
                        onClick={(e) => { e.stopPropagation(); setCategoryFilter(promo.category === categoryFilter ? null : promo.category); setCurrentPage(1); }}
                      >
                        {promo.category}
                      </button>
                    </td>
                    {/* Health Score */}
                    <td className="py-3 px-4 text-center">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 text-[10px] font-medium rounded-full ${healthConfig[promo.healthScore].bg} ${healthConfig[promo.healthScore].color}`}>
                        {healthConfig[promo.healthScore].icon} {promo.healthScore}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2 text-[11px] text-gray-500">
              <span>Show</span>
              <select 
                value={pageSize} 
                onChange={(e) => { setPageSize(Number(e.target.value)); setCurrentPage(1); }}
                className="px-2 py-1 border border-gray-200 rounded-lg bg-white text-[11px] focus:outline-none focus:ring-1 focus:ring-blue-400"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
              <span>of {filteredPromos.length} results</span>
            </div>
            <div className="flex items-center gap-1">
              <button 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4 text-gray-600" />
              </button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum = i + 1;
                if (totalPages > 5) {
                  if (currentPage > 3) pageNum = currentPage - 2 + i;
                  if (currentPage > totalPages - 2) pageNum = totalPages - 4 + i;
                }
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-8 h-8 text-[11px] font-medium rounded-lg transition-colors ${
                      currentPage === pageNum 
                        ? 'bg-blue-600 text-white' 
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              <button 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Divider */}
      <div className="h-px bg-gray-200/60 my-8" />

      {/* Agentic Experience Layer - Ask Alan & Quick Insights */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <PromoAgenticPanel activeTab="past-performance" />
      </motion.section>

      {/* Promo Detail Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/20 backdrop-blur-sm"
            onClick={closeDrawer}
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-xl bg-white shadow-2xl overflow-y-auto"
          >
            {selectedPromo && (
              <div className="h-full flex flex-col">
                {/* Drawer Header */}
                <div className="sticky top-0 bg-white border-b border-gray-100 p-5 z-10">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 text-[10px] font-medium rounded-full border ${typeColors[selectedPromo.type]}`}>
                          {typeIcons[selectedPromo.type]}
                          {selectedPromo.type}
                        </span>
                        <span className={`inline-flex items-center gap-1 px-2 py-1 text-[10px] font-medium rounded-full ${healthConfig[selectedPromo.healthScore].bg} ${healthConfig[selectedPromo.healthScore].color}`}>
                          {healthConfig[selectedPromo.healthScore].icon} {selectedPromo.healthScore}
                        </span>
                      </div>
                      <h2 className="text-[18px] font-bold text-gray-900">{selectedPromo.id}</h2>
                      <p className="text-[13px] text-gray-500">{selectedPromo.name}</p>
                    </div>
                    <button 
                      onClick={closeDrawer}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <X className="w-5 h-5 text-gray-400" />
                    </button>
                  </div>
                </div>

                {/* Drawer Content */}
                <div className="flex-1 p-5 space-y-5">
                  {/* Overview Section */}
                  <div>
                    <h3 className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider mb-3">Promo Overview</h3>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 bg-gray-50 rounded-xl">
                        <div className="flex items-center gap-2 text-[10px] text-gray-500 mb-1">
                          <Calendar className="w-3 h-3" /> Date Range
                        </div>
                        <p className="text-[12px] font-semibold text-gray-800">{selectedPromo.dateRange}</p>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-xl">
                        <div className="flex items-center gap-2 text-[10px] text-gray-500 mb-1">
                          <Tag className="w-3 h-3" /> Discount Depth
                        </div>
                        <p className="text-[12px] font-semibold text-gray-800">{selectedPromo.discountDepth}</p>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-xl">
                        <div className="flex items-center gap-2 text-[10px] text-gray-500 mb-1">
                          <ShoppingCart className="w-3 h-3" /> Channel
                        </div>
                        <p className="text-[12px] font-semibold text-gray-800">{selectedPromo.channel}</p>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-xl">
                        <div className="flex items-center gap-2 text-[10px] text-gray-500 mb-1">
                          <Package className="w-3 h-3" /> Category
                        </div>
                        <p className="text-[12px] font-semibold text-gray-800">{selectedPromo.category}</p>
                      </div>
                    </div>
                    <div className="mt-3 p-3 bg-blue-50/50 rounded-xl">
                      <p className="text-[11px] text-gray-500 mb-1">Offer Mechanic</p>
                      <p className="text-[12px] font-medium text-gray-800">{selectedPromo.mechanic}</p>
                    </div>
                  </div>

                  {/* KPI Cards */}
                  <div>
                    <h3 className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider mb-3">Performance Metrics</h3>
                    <div className="grid grid-cols-4 gap-2">
                      <div className="p-3 bg-emerald-50 rounded-xl text-center">
                        <p className="text-[18px] font-bold text-emerald-700">+{selectedPromo.lift}%</p>
                        <p className="text-[10px] text-emerald-600">Lift</p>
                      </div>
                      <div className={`p-3 rounded-xl text-center ${selectedPromo.marginImpact >= 0 ? 'bg-emerald-50' : 'bg-red-50'}`}>
                        <p className={`text-[18px] font-bold ${selectedPromo.marginImpact >= 0 ? 'text-emerald-700' : 'text-red-600'}`}>
                          {selectedPromo.marginImpact > 0 ? '+' : ''}{selectedPromo.marginImpact}
                        </p>
                        <p className={`text-[10px] ${selectedPromo.marginImpact >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>Margin pts</p>
                      </div>
                      <div className="p-3 bg-blue-50 rounded-xl text-center">
                        <p className="text-[18px] font-bold text-blue-700">{(selectedPromo.unitsSold / 1000).toFixed(1)}K</p>
                        <p className="text-[10px] text-blue-600">Units</p>
                      </div>
                      <div className="p-3 bg-purple-50 rounded-xl text-center">
                        <p className="text-[18px] font-bold text-purple-700">{(selectedPromo.customerReach / 1000).toFixed(1)}K</p>
                        <p className="text-[10px] text-purple-600">Reach</p>
                      </div>
                    </div>
                  </div>

                  {/* Affected SKUs */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider">Affected SKUs ({selectedPromo.skus.length})</h3>
                      <button className="flex items-center gap-1 px-2 py-1 text-[10px] font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Download className="w-3 h-3" /> Export
                      </button>
                    </div>
                    <div className="border border-gray-100 rounded-xl overflow-hidden">
                      <table className="w-full">
                        <thead>
                          <tr className="bg-gray-50">
                            <th className="py-2 px-3 text-left text-[10px] font-semibold text-gray-500">SKU</th>
                            <th className="py-2 px-3 text-left text-[10px] font-semibold text-gray-500">Product</th>
                            <th className="py-2 px-3 text-right text-[10px] font-semibold text-gray-500">Original</th>
                            <th className="py-2 px-3 text-right text-[10px] font-semibold text-gray-500">Promo</th>
                            <th className="py-2 px-3 text-right text-[10px] font-semibold text-gray-500">Units</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedPromo.skus.map((sku, idx) => (
                            <tr key={sku.id} className={`border-t border-gray-50 ${idx % 2 === 1 ? 'bg-gray-50/50' : ''}`}>
                              <td className="py-2 px-3 text-[10px] font-medium text-blue-600">{sku.id}</td>
                              <td className="py-2 px-3 text-[10px] text-gray-700 max-w-[150px] truncate">{sku.name}</td>
                              <td className="py-2 px-3 text-[10px] text-gray-500 text-right">${sku.originalPrice}</td>
                              <td className="py-2 px-3 text-[10px] text-emerald-600 font-medium text-right">${sku.promoPrice}</td>
                              <td className="py-2 px-3 text-[10px] text-gray-700 text-right">{sku.unitsSold.toLocaleString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Similar Promos */}
                  {selectedPromo.similarPromos.length > 0 && (
                    <div>
                      <h3 className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider mb-3">Similar Past Promos</h3>
                      <div className="space-y-2">
                        {selectedPromo.similarPromos.map((sim) => (
                          <div key={sim.id} className="p-3 bg-gray-50 rounded-xl flex items-center justify-between">
                            <div>
                              <p className="text-[11px] font-semibold text-gray-800">{sim.id}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-[10px] text-gray-500">{sim.type}</span>
                                <span className="text-[10px] text-emerald-600">+{sim.lift}% lift</span>
                                <span className={`text-[10px] ${sim.margin >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>{sim.margin > 0 ? '+' : ''}{sim.margin} margin</span>
                              </div>
                            </div>
                            <div className="flex gap-1">
                              {sim.tags.map((tag) => (
                                <span key={tag} className="px-2 py-0.5 text-[9px] font-medium bg-white border border-gray-200 rounded-full text-gray-600">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Agentic Insight */}
                  <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50/50 rounded-xl">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
                        <Sparkles className="w-4 h-4 text-amber-600" />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold text-amber-800 mb-1">AI Insight</p>
                        <p className="text-[12px] text-gray-700 leading-relaxed">
                          {selectedPromo.insight} {selectedPromo.marginImpact < 0 
                            ? `Margin decline of ${Math.abs(selectedPromo.marginImpact)} pts was driven by the ${selectedPromo.discountDepth} discount depth. Consider reducing depth to 15-20% in future campaigns for better ROI balance.`
                            : `Positive margin indicates efficient promo execution. This promo type works well for ${selectedPromo.category}.`
                          }
                        </p>
                        {selectedPromo.healthScore === "Needs Review" && (
                          <p className="text-[11px] text-red-600 mt-2 font-medium">
                            ⚠️ Risk: Deep discounting may be eroding brand value. Review pricing strategy.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
}
