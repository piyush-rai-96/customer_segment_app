"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Eye,
  AlertTriangle,
  CheckCircle,
  X,
  Lightbulb,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Sparkles,
  Activity,
  Target,
  Filter,
  Tag,
  DollarSign,
  Percent,
  Gift,
  ShoppingBag,
  Calendar,
  Package,
  ShoppingCart,
} from "lucide-react";
import PromoAgenticPanel from "./PromoAgenticPanel";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
  Label,
} from "recharts";
import PromoKPICard, { PromoKPIData } from "./PromoKPICard";

interface UpcomingPromotionsTabProps {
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
    title: "Upcoming Promos",
    value: "24",
    change: 6,
    changeLabel: "vs last month",
    sparklineData: [18, 19, 20, 21, 22, 23, 24],
    insight: "Heavy Week 3 scheduling detected. Consider staggering promos to reduce overlap and cannibalization.",
  },
  {
    title: "Promo Coverage",
    value: "42.1%",
    change: 8,
    changeLabel: "forecast",
    sparklineData: [35, 36, 38, 39, 40, 41, 42.1],
    insight: "Coverage high for Q4. Assortment participation trending up - monitor for over-promotion risk.",
  },
  {
    title: "Forecasted Lift",
    value: "+14.2%",
    change: 2.1,
    changeLabel: "vs average",
    sparklineData: [12, 12.5, 13, 13.5, 13.8, 14, 14.2],
    insight: "Expected +14% lift based on ML forecast. Strong performance predicted for Electronics and Apparel.",
  },
  {
    title: "Forecasted Margin Δ",
    value: "-1.8 pts",
    change: -1.8,
    changeLabel: "risk",
    sparklineData: [-1.2, -1.3, -1.4, -1.5, -1.6, -1.7, -1.8],
    insight: "Margin −1.8 pts risk from deep discounts. Review Grocery markdown depth to protect profitability.",
  },
  {
    title: "Markdown SKU Exposure",
    value: "28% / 12%",
    subtitle: "Markdown / Clearance",
    change: 6,
    changeLabel: "WoW",
    sparklineData: [18, 20, 22, 24, 26, 27, 28],
    insight: "Markdown 28% (+6 pts) • Clearance 12% (-3 pts). Apparel overstock driving markdown increase.",
  },
];

// Forecast trend data with insights
const forecastLiftTrend = [
  { week: "W1", lift: 12.4, insight: "Baseline forecast with moderate promo activity" },
  { week: "W2", lift: 14.1, insight: "Electronics BOGO driving expected lift increase" },
  { week: "W3", lift: 15.8, insight: "Peak forecast week - multiple high-impact promos" },
  { week: "W4", lift: 14.2, insight: "Slight pullback expected after peak week" },
  { week: "W5", lift: 13.9, insight: "Steady performance with Apparel focus" },
  { week: "W6", lift: 15.2, insight: "Strong finish with Holiday prep promos" },
];

// Calculate peak, lowest, and average for forecast
const forecastPeakLift = forecastLiftTrend.reduce((max, item) => item.lift > max.lift ? item : max, forecastLiftTrend[0]);
const forecastLowestLift = forecastLiftTrend.reduce((min, item) => item.lift < min.lift ? item : min, forecastLiftTrend[0]);
const forecastAvgLift = forecastLiftTrend.reduce((sum, item) => sum + item.lift, 0) / forecastLiftTrend.length;

const forecastMarginTrend = [
  { week: "W1", margin: -1.2, insight: "Moderate margin pressure from Electronics promos." },
  { week: "W2", margin: -1.5, insight: "Increased discounting in Apparel category." },
  { week: "W3", margin: -2.1, insight: "Peak margin risk - deep discounts for Holiday prep." },
  { week: "W4", margin: -1.8, insight: "Slight recovery as promo intensity decreases." },
  { week: "W5", margin: -1.4, insight: "Improved margin with selective promotions." },
  { week: "W6", margin: -1.6, insight: "Stable margin with balanced promo mix." },
];

// Calculate best (least negative), worst (most negative), and average for margin
const forecastBestMargin = forecastMarginTrend.reduce((best, item) => item.margin > best.margin ? item : best, forecastMarginTrend[0]);
const forecastWorstMargin = forecastMarginTrend.reduce((worst, item) => item.margin < worst.margin ? item : worst, forecastMarginTrend[0]);
const forecastAvgMargin = forecastMarginTrend.reduce((sum, item) => sum + item.margin, 0) / forecastMarginTrend.length;

// Combined forecast data for dual-axis chart
const combinedForecastTrend = forecastLiftTrend.map((item, index) => ({
  ...item,
  margin: forecastMarginTrend[index]?.margin || 0,
  marginInsight: forecastMarginTrend[index]?.insight || "",
}));

const topForecastCategories = [
  { name: "Electronics", forecast: 18.4, confidence: 85 },
  { name: "Apparel", forecast: 16.2, confidence: 82 },
  { name: "Beauty", forecast: 14.8, confidence: 78 },
  { name: "Home & Garden", forecast: 13.2, confidence: 75 },
  { name: "Sports", forecast: 12.1, confidence: 72 },
];

const bottomForecastCategories = [
  { name: "Grocery", forecast: 6.2, confidence: 68 },
  { name: "Books", forecast: 7.4, confidence: 65 },
  { name: "Office", forecast: 8.1, confidence: 70 },
  { name: "Pet Supplies", forecast: 9.2, confidence: 72 },
  { name: "Toys", forecast: 10.4, confidence: 74 },
];

// Upcoming calendar data with insights
const upcomingCalendar = [
  { week: "W1", promos: 4, insight: "Moderate start with Electronics focus." },
  { week: "W2", promos: 6, insight: "Ramping up with Apparel promotions." },
  { week: "W3", promos: 8, insight: "Peak week - Holiday prep promos." },
  { week: "W4", promos: 3, insight: "Post-peak cooldown period." },
  { week: "W5", promos: 2, insight: "Light week for inventory reset." },
  { week: "W6", promos: 1, insight: "Minimal activity before next cycle." },
];

// Calculate high/low weeks and average for upcoming calendar
const upcomingHighWeeks = [...upcomingCalendar].sort((a, b) => b.promos - a.promos).slice(0, 2);
const upcomingLowWeeks = [...upcomingCalendar].sort((a, b) => a.promos - b.promos).slice(0, 2);
const upcomingAvgPromos = upcomingCalendar.reduce((sum, item) => sum + item.promos, 0) / upcomingCalendar.length;

// Upcoming promo table data with segments and status
const upcomingPromoData = [
  {
    id: "PROMO-2025-011",
    name: "Winter Apparel BOGO",
    type: "BOGO",
    dateRange: "15–31 Dec 2025",
    startDate: "Dec 15, 2025",
    endDate: "Dec 31, 2025",
    channel: "Store",
    category: "Apparel",
    productScope: "Jackets, Sweaters",
    season: "Winter 2025",
    segments: ["Value Seekers", "Loyalty Gold"],
    forecastedLift: 28.1,
    forecastedMargin: -2.4,
    status: "Planned",
  },
  {
    id: "PROMO-2025-012",
    name: "New Year Electronics Blast",
    type: "% Off",
    dateRange: "29 Dec – 5 Jan",
    startDate: "Dec 29, 2025",
    endDate: "Jan 5, 2026",
    channel: "Online",
    category: "Electronics",
    productScope: "TVs, Audio Systems",
    season: "New Year 2026",
    segments: ["Electronics Affinity"],
    forecastedLift: 22.5,
    forecastedMargin: -1.5,
    status: "Scheduled",
  },
  {
    id: "PROMO-2025-013",
    name: "Clearance Shoes Promo",
    type: "Markdown",
    dateRange: "10–24 Dec 2025",
    startDate: "Dec 10, 2025",
    endDate: "Dec 24, 2025",
    channel: "Omni",
    category: "Footwear",
    productScope: "Running Shoes, Casual",
    season: "Holiday 2025",
    segments: [],
    forecastedLift: 12.2,
    forecastedMargin: -0.8,
    status: "Planned",
  },
  {
    id: "PROMO-2025-014",
    name: "Beauty Holiday Gift Sets",
    type: "Bundle",
    dateRange: "12–25 Dec 2025",
    startDate: "Dec 12, 2025",
    endDate: "Dec 25, 2025",
    channel: "Online",
    category: "Beauty",
    productScope: "Skincare, Fragrance",
    season: "Holiday 2025",
    segments: ["Beauty Enthusiasts", "Gift Buyers"],
    forecastedLift: 18.2,
    forecastedMargin: 0.5,
    status: "Approved",
  },
  {
    id: "PROMO-2025-015",
    name: "Home Decor Flash Sale",
    type: "$ Off",
    dateRange: "18–22 Dec 2025",
    startDate: "Dec 18, 2025",
    endDate: "Dec 22, 2025",
    channel: "Omni",
    category: "Home & Garden",
    productScope: "Furniture, Decor",
    season: "Holiday 2025",
    segments: ["Home Improvers"],
    forecastedLift: 16.8,
    forecastedMargin: -1.2,
    status: "Planned",
  },
  {
    id: "PROMO-2025-016",
    name: "Sports Gear Clearance",
    type: "Markdown",
    dateRange: "20–31 Dec 2025",
    startDate: "Dec 20, 2025",
    endDate: "Dec 31, 2025",
    channel: "Store",
    category: "Sports",
    productScope: "Fitness Equipment",
    season: "Winter 2025",
    segments: [],
    forecastedLift: 14.5,
    forecastedMargin: -1.8,
    status: "Planned",
  },
  {
    id: "PROMO-2025-017",
    name: "Kids Winter Collection",
    type: "% Off",
    dateRange: "15–28 Dec 2025",
    startDate: "Dec 15, 2025",
    endDate: "Dec 28, 2025",
    channel: "Omni",
    category: "Kids Apparel",
    productScope: "Winter Wear",
    season: "Winter 2025",
    segments: ["Family Shoppers", "Value Seekers"],
    forecastedLift: 19.3,
    forecastedMargin: -1.1,
    status: "Scheduled",
  },
  {
    id: "PROMO-2025-018",
    name: "Grocery Essentials Deal",
    type: "% Off",
    dateRange: "22–31 Dec 2025",
    startDate: "Dec 22, 2025",
    endDate: "Dec 31, 2025",
    channel: "Store",
    category: "Grocery",
    productScope: "Pantry Staples",
    season: "Holiday 2025",
    segments: [],
    forecastedLift: 8.4,
    forecastedMargin: -2.1,
    status: "Planned",
  },
];

// Type icons and colors for upcoming promos
const upcomingTypeIcons: Record<string, React.ReactNode> = {
  "BOGO": <Gift className="w-3 h-3" />,
  "% Off": <Percent className="w-3 h-3" />,
  "$ Off": <DollarSign className="w-3 h-3" />,
  "Bundle": <ShoppingBag className="w-3 h-3" />,
  "Markdown": <Tag className="w-3 h-3" />,
};

const upcomingTypeColors: Record<string, string> = {
  "BOGO": "bg-purple-50 text-purple-700 border-purple-200",
  "% Off": "bg-blue-50 text-blue-700 border-blue-200",
  "$ Off": "bg-green-50 text-green-700 border-green-200",
  "Bundle": "bg-amber-50 text-amber-700 border-amber-200",
  "Markdown": "bg-orange-50 text-orange-700 border-orange-200",
};

// Status configuration
const statusConfig: Record<string, { bg: string; color: string; icon: React.ReactNode }> = {
  "Planned": { bg: "bg-gray-50", color: "text-gray-700", icon: <Calendar className="w-3 h-3" /> },
  "Scheduled": { bg: "bg-blue-50", color: "text-blue-700", icon: <CheckCircle className="w-3 h-3" /> },
  "Approved": { bg: "bg-emerald-50", color: "text-emerald-700", icon: <CheckCircle className="w-3 h-3" /> },
};

// Channel configuration
const channelConfig: Record<string, { bg: string; color: string }> = {
  "Store": { bg: "bg-purple-50", color: "text-purple-700" },
  "Online": { bg: "bg-blue-50", color: "text-blue-700" },
  "Omni": { bg: "bg-indigo-50", color: "text-indigo-700" },
};

// Filter chips for upcoming promos - segment-focused
const upcomingFilterChips = [
  { id: "all", label: "All Promotions", icon: "🟢" },
  { id: "no-segments", label: "No Segments Mapped", icon: "🟡" },
  { id: "has-segments", label: "Segment Mapped", icon: "🔵" },
];

export default function UpcomingPromotionsTab({ filters }: UpcomingPromotionsTabProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState<string>("forecastedLift");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [selectedPromo, setSelectedPromo] = useState<typeof upcomingPromoData[0] | null>(null);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const toggleFilter = (filterId: string) => {
    setActiveFilters(prev => 
      prev.includes(filterId) 
        ? prev.filter(f => f !== filterId)
        : [...prev, filterId]
    );
    setCurrentPage(1);
  };

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  const filteredPromos = upcomingPromoData
    .filter((promo) => {
      // Search filter - search by ID, name, type, category, or segment
      const matchesSearch = 
        promo.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        promo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        promo.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        promo.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        promo.segments.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
      
      // Segment-based filters
      if (activeFilters.length === 0 || activeFilters.includes("all")) return matchesSearch;
      
      let matchesFilters = true;
      if (activeFilters.includes("no-segments")) matchesFilters = matchesFilters && promo.segments.length === 0;
      if (activeFilters.includes("has-segments")) matchesFilters = matchesFilters && promo.segments.length > 0;
      
      return matchesSearch && matchesFilters;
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

      {/* Forecast Charts */}
      <div className="grid grid-cols-2 gap-6">
        {/* Upcoming Promo Calendar - Matching Promo Intensity by Week Style */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="col-span-1"
        >
          <div className="bg-white rounded-2xl border border-gray-100/80 p-5 shadow-sm hover:shadow-md transition-all duration-300">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-[15px] font-semibold text-gray-900 tracking-tight flex items-center gap-2">
                  <Activity className="w-4 h-4 text-blue-600" />
                  Upcoming Promo Calendar
                </h3>
                <p className="text-[12px] text-gray-500 mt-0.5">
                  Next 6 weeks (higher bar = more promos)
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
                <BarChart data={upcomingCalendar} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="upcomingBarGradientHigh" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity={1} />
                      <stop offset="100%" stopColor="#1d4ed8" stopOpacity={1} />
                    </linearGradient>
                    <linearGradient id="upcomingBarGradientMid" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#60a5fa" stopOpacity={1} />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity={1} />
                    </linearGradient>
                    <linearGradient id="upcomingBarGradientLow" x1="0" y1="0" x2="0" y2="1">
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
                    domain={[0, 10]}
                    ticks={[0, 2, 4, 6, 8, 10]}
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        const weekIndex = upcomingCalendar.findIndex(d => d.week === data.week);
                        const prevWeek = weekIndex > 0 ? upcomingCalendar[weekIndex - 1].promos : data.promos;
                        const change = data.promos - prevWeek;
                        const isHigh = upcomingHighWeeks.some(w => w.week === data.week);
                        const isLow = upcomingLowWeeks.some(w => w.week === data.week);
                        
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
                              <span className="text-[11px] text-gray-500">promos planned</span>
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
                  <ReferenceLine y={upcomingAvgPromos} stroke="#94a3b8" strokeDasharray="4 4" strokeWidth={1}>
                    <Label value={`Avg: ${upcomingAvgPromos.toFixed(0)}`} position="right" fill="#94a3b8" fontSize={9} />
                  </ReferenceLine>
                  <Bar 
                    dataKey="promos" 
                    radius={[4, 4, 0, 0]}
                    maxBarSize={28}
                  >
                    {upcomingCalendar.map((entry, index) => {
                      const isHigh = upcomingHighWeeks.some(w => w.week === entry.week);
                      const isLow = upcomingLowWeeks.some(w => w.week === entry.week);
                      let fill = 'url(#upcomingBarGradientMid)';
                      if (isHigh) fill = 'url(#upcomingBarGradientHigh)';
                      if (isLow) fill = 'url(#upcomingBarGradientLow)';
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
            <div className="flex items-start gap-2.5 p-3 bg-gradient-to-r from-blue-50/80 to-indigo-50/50 rounded-xl mt-4">
              <div className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-blue-800 mb-0.5">AI Insight</p>
                <p className="text-[12px] text-gray-700 leading-relaxed">
                  Week {upcomingHighWeeks[0]?.week.replace('W', '')} has the heaviest promo load planned. 
                  Weeks {upcomingLowWeeks.map(w => w.week.replace('W', '')).join(', ')} are light - consider adding promos to balance intensity.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Combined Forecast & Margin Trend */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="col-span-1"
        >
          <div className="bg-white rounded-2xl border border-gray-100/80 p-5 shadow-sm hover:shadow-lg hover:shadow-gray-200/50 transition-all duration-300">
            {/* Header with Title & Subtitle */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-[15px] font-semibold text-gray-900 tracking-tight">
                  Forecast & Margin Trend
                </h3>
                <p className="text-[12px] text-gray-500 mt-0.5">
                  Weekly lift (%) and margin impact (pts)
                </p>
              </div>
              <div className="flex items-center gap-3 text-[10px]">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-0.5 bg-emerald-500 rounded" />
                  <span className="text-gray-600">Lift %</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-0.5 bg-red-500 rounded" />
                  <span className="text-gray-600">Margin pts</span>
                </div>
              </div>
            </div>

            {/* Chart - Combined Lift & Margin */}
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart 
                  data={combinedForecastTrend} 
                  margin={{ top: 20, right: 50, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="forecastLiftGradient" x1="0" y1="0" x2="0" y2="1">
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
                  
                  {/* Left Y-Axis for Lift % */}
                  <YAxis 
                    yAxisId="lift"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 10, fill: '#10b981' }}
                    tickFormatter={(value) => `${value}%`}
                    domain={[0, 20]}
                    ticks={[0, 5, 10, 15, 20]}
                    dx={-5}
                  />
                  
                  {/* Right Y-Axis for Margin pts */}
                  <YAxis 
                    yAxisId="margin"
                    orientation="right"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 10, fill: '#ef4444' }}
                    tickFormatter={(value) => `${value} pts`}
                    domain={[-3, 0]}
                    ticks={[-3, -2, -1, 0]}
                  />
                  
                  {/* Rich Tooltip */}
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        const currentLift = data.lift;
                        const currentMargin = data.margin;
                        const isPeak = data.week === forecastPeakLift.week;
                        const isWorstMargin = data.week === forecastWorstMargin.week;
                        
                        return (
                          <div className="bg-gray-900 text-white rounded-xl px-4 py-3 shadow-xl border-0 min-w-[220px]">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-[13px] font-medium">{label}</span>
                              {isPeak && (
                                <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded-full">
                                  Peak Lift
                                </span>
                              )}
                            </div>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-[12px] text-emerald-400 flex items-center gap-1">
                                  <div className="w-2 h-0.5 bg-emerald-500 rounded" /> Lift
                                </span>
                                <span className="text-[14px] font-semibold text-emerald-400">{currentLift.toFixed(1)}%</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-[12px] text-red-400 flex items-center gap-1">
                                  <div className="w-2 h-0.5 bg-red-500 rounded" /> Margin
                                </span>
                                <span className="text-[14px] font-semibold text-red-400">{currentMargin.toFixed(1)} pts</span>
                              </div>
                              <div className="pt-2 mt-1 border-t border-gray-700">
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
                  
                  {/* Lift Line (Green) */}
                  <Line
                    yAxisId="lift"
                    type="monotone"
                    dataKey="lift"
                    stroke="#10b981"
                    strokeWidth={2.5}
                    dot={{ fill: '#10b981', stroke: '#fff', strokeWidth: 2, r: 4 }}
                    activeDot={{ fill: '#10b981', stroke: '#fff', strokeWidth: 2, r: 6 }}
                  />
                  
                  {/* Margin Line (Red) */}
                  <Line
                    yAxisId="margin"
                    type="monotone"
                    dataKey="margin"
                    stroke="#ef4444"
                    strokeWidth={2.5}
                    strokeDasharray="5 5"
                    dot={{ fill: '#ef4444', stroke: '#fff', strokeWidth: 2, r: 4 }}
                    activeDot={{ fill: '#ef4444', stroke: '#fff', strokeWidth: 2, r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Summary Stats */}
            <div className="mt-3 flex items-center justify-between text-[11px]">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-emerald-50 text-emerald-700 rounded-full">
                  <TrendingUp className="w-3 h-3" />
                  Peak Lift: {forecastPeakLift.week} – {forecastPeakLift.lift.toFixed(1)}%
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-50 text-red-700 rounded-full">
                  <TrendingDown className="w-3 h-3" />
                  Worst Margin: {forecastWorstMargin.week} – {forecastWorstMargin.margin.toFixed(1)} pts
                </span>
              </div>
              <div className="flex items-center gap-3 text-gray-500">
                <span>Avg Lift: {forecastAvgLift.toFixed(1)}%</span>
                <span>Avg Margin: {forecastAvgMargin.toFixed(1)} pts</span>
              </div>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Upcoming Promo Repository - Enhanced Table matching Past Performance style */}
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
                  Upcoming Promo Repository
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

            {/* Filter Pills - Segment-focused */}
            <div className="flex items-center gap-2 flex-wrap">
              {upcomingFilterChips.map((chip) => (
                <button
                  key={chip.id}
                  onClick={() => {
                    if (chip.id === "all") {
                      setActiveFilters([]);
                    } else {
                      setActiveFilters([chip.id]);
                    }
                    setCurrentPage(1);
                  }}
                  className={`px-3 py-1.5 text-[11px] font-medium rounded-full border transition-all flex items-center gap-1.5 ${
                    (chip.id === "all" && activeFilters.length === 0) || activeFilters.includes(chip.id)
                      ? 'bg-blue-50 text-blue-700 border-blue-200'
                      : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  <span>{chip.icon}</span>
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          {/* Table - New Structure */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50/80">
                  <th className="py-3 px-4 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider w-[140px]">Promo ID</th>
                  <th className="py-3 px-4 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="py-3 px-4 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider w-[80px]">Type</th>
                  <th className="py-3 px-4 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider w-[120px]">Date Range</th>
                  <th className="py-3 px-4 text-center text-[10px] font-semibold text-gray-500 uppercase tracking-wider w-[70px]">Channel</th>
                  <th className="py-3 px-4 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider min-w-[180px]">Segments Mapped</th>
                  <th 
                    className="py-3 px-4 text-right text-[10px] font-semibold text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-700 w-[80px]"
                    onClick={() => handleSort("forecastedLift")}
                  >
                    <div className="flex items-center justify-end gap-1">
                      Lift
                      {sortField === "forecastedLift" && (sortDirection === "desc" ? <ChevronDown className="h-3 w-3" /> : <ChevronUp className="h-3 w-3" />)}
                    </div>
                  </th>
                  <th 
                    className="py-3 px-4 text-right text-[10px] font-semibold text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-700 w-[80px]"
                    onClick={() => handleSort("forecastedMargin")}
                  >
                    <div className="flex items-center justify-end gap-1">
                      Margin Δ
                      {sortField === "forecastedMargin" && (sortDirection === "desc" ? <ChevronDown className="h-3 w-3" /> : <ChevronUp className="h-3 w-3" />)}
                    </div>
                  </th>
                  <th className="py-3 px-4 text-center text-[10px] font-semibold text-gray-500 uppercase tracking-wider w-[90px]">Status</th>
                </tr>
              </thead>
              <tbody>
                {paginatedPromos.map((promo, idx) => (
                  <tr 
                    key={promo.id} 
                    className={`border-b border-gray-50 hover:bg-blue-50/30 transition-colors ${idx % 2 === 1 ? 'bg-gray-50/30' : ''}`}
                  >
                    {/* Promo ID */}
                    <td className="py-3 px-4">
                      <button 
                        className="text-[12px] font-semibold text-blue-600 hover:text-blue-800 hover:underline cursor-pointer"
                        onClick={() => setSelectedPromo(promo)}
                      >
                        {promo.id}
                      </button>
                    </td>
                    {/* Name */}
                    <td className="py-3 px-4">
                      <div>
                        <p className="text-[12px] font-medium text-gray-800">{promo.name}</p>
                        <p className="text-[10px] text-gray-400 mt-0.5">{promo.productScope}</p>
                      </div>
                    </td>
                    {/* Type */}
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 text-[10px] font-medium rounded-full border ${upcomingTypeColors[promo.type] || 'bg-gray-50 text-gray-700 border-gray-200'}`}>
                        {upcomingTypeIcons[promo.type]}
                        {promo.type}
                      </span>
                    </td>
                    {/* Date Range */}
                    <td className="py-3 px-4">
                      <span className="text-[11px] text-gray-600">{promo.dateRange}</span>
                    </td>
                    {/* Channel */}
                    <td className="py-3 px-4 text-center">
                      <span className={`inline-flex items-center px-2 py-1 text-[10px] font-medium rounded-full ${channelConfig[promo.channel]?.bg || 'bg-gray-50'} ${channelConfig[promo.channel]?.color || 'text-gray-700'}`}>
                        {promo.channel}
                      </span>
                    </td>
                    {/* Segments Mapped */}
                    <td className="py-3 px-4">
                      {promo.segments.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {promo.segments.map((segment, i) => (
                            <span 
                              key={i}
                              className="inline-flex items-center px-2 py-0.5 text-[10px] font-medium rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100 cursor-pointer hover:bg-indigo-100 transition-colors"
                            >
                              {segment}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="text-[10px] text-gray-400 italic">No segments mapped</span>
                      )}
                    </td>
                    {/* Forecasted Lift */}
                    <td className="py-3 px-4 text-right">
                      <span className={`text-[13px] font-bold flex items-center justify-end gap-0.5 ${promo.forecastedLift >= 20 ? 'text-emerald-600' : promo.forecastedLift >= 15 ? 'text-emerald-500' : 'text-gray-700'}`}>
                        {promo.forecastedLift >= 20 && <TrendingUp className="w-3 h-3" />}
                        +{promo.forecastedLift}%
                      </span>
                    </td>
                    {/* Margin Delta */}
                    <td className="py-3 px-4 text-right">
                      <span className={`text-[12px] font-semibold ${promo.forecastedMargin >= 0 ? 'text-emerald-600' : promo.forecastedMargin <= -2 ? 'text-red-600' : 'text-amber-600'}`}>
                        {promo.forecastedMargin > 0 ? '+' : ''}{promo.forecastedMargin} pts
                      </span>
                    </td>
                    {/* Status */}
                    <td className="py-3 px-4 text-center">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 text-[10px] font-medium rounded-full ${statusConfig[promo.status]?.bg || 'bg-gray-50'} ${statusConfig[promo.status]?.color || 'text-gray-700'}`}>
                        {statusConfig[promo.status]?.icon}
                        {promo.status}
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
                disabled={currentPage === totalPages || totalPages === 0}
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
        <PromoAgenticPanel activeTab="upcoming-promotions" />
      </motion.section>

      {/* Promo Detail Drawer - Updated for new data structure */}
      {selectedPromo && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/20 backdrop-blur-sm"
            onClick={() => setSelectedPromo(null)}
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-xl bg-white shadow-2xl overflow-y-auto"
          >
            <div className="h-full flex flex-col">
              {/* Drawer Header */}
              <div className="sticky top-0 bg-white border-b border-gray-100 p-5 z-10">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 text-[10px] font-medium rounded-full border ${upcomingTypeColors[selectedPromo.type] || 'bg-gray-50 text-gray-700 border-gray-200'}`}>
                        {upcomingTypeIcons[selectedPromo.type]}
                        {selectedPromo.type}
                      </span>
                      <span className={`inline-flex items-center gap-1 px-2 py-1 text-[10px] font-medium rounded-full ${statusConfig[selectedPromo.status]?.bg || 'bg-gray-50'} ${statusConfig[selectedPromo.status]?.color || 'text-gray-700'}`}>
                        {statusConfig[selectedPromo.status]?.icon}
                        {selectedPromo.status}
                      </span>
                    </div>
                    <h2 className="text-[18px] font-bold text-gray-900">{selectedPromo.id}</h2>
                    <p className="text-[13px] text-gray-500">{selectedPromo.name}</p>
                  </div>
                  <button 
                    onClick={() => setSelectedPromo(null)}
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
                    <div className="p-3 bg-gray-50 rounded-xl">
                      <div className="flex items-center gap-2 text-[10px] text-gray-500 mb-1">
                        <Tag className="w-3 h-3" /> Product Scope
                      </div>
                      <p className="text-[12px] font-semibold text-gray-800">{selectedPromo.productScope}</p>
                    </div>
                  </div>
                  <div className="mt-3 p-3 bg-blue-50/50 rounded-xl">
                    <p className="text-[11px] text-gray-500 mb-1">Campaign Season</p>
                    <p className="text-[12px] font-medium text-gray-800">{selectedPromo.season}</p>
                  </div>
                </div>

                {/* Forecast KPI Cards */}
                <div>
                  <h3 className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider mb-3">Forecast Metrics</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-3 bg-emerald-50 rounded-xl text-center">
                      <p className={`text-[18px] font-bold ${selectedPromo.forecastedLift >= 20 ? 'text-emerald-700' : 'text-emerald-600'}`}>+{selectedPromo.forecastedLift}%</p>
                      <p className="text-[10px] text-emerald-600">Forecasted Lift</p>
                    </div>
                    <div className={`p-3 rounded-xl text-center ${selectedPromo.forecastedMargin >= 0 ? 'bg-emerald-50' : selectedPromo.forecastedMargin <= -2 ? 'bg-red-50' : 'bg-amber-50'}`}>
                      <p className={`text-[18px] font-bold ${selectedPromo.forecastedMargin >= 0 ? 'text-emerald-700' : selectedPromo.forecastedMargin <= -2 ? 'text-red-600' : 'text-amber-600'}`}>
                        {selectedPromo.forecastedMargin > 0 ? '+' : ''}{selectedPromo.forecastedMargin} pts
                      </p>
                      <p className={`text-[10px] ${selectedPromo.forecastedMargin >= 0 ? 'text-emerald-600' : selectedPromo.forecastedMargin <= -2 ? 'text-red-500' : 'text-amber-600'}`}>Margin Impact</p>
                    </div>
                  </div>
                </div>

                {/* Segments Mapped */}
                <div>
                  <h3 className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider mb-3">Segments Mapped</h3>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    {selectedPromo.segments.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {selectedPromo.segments.map((segment, i) => (
                          <span 
                            key={i}
                            className="inline-flex items-center px-3 py-1.5 text-[11px] font-medium rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100 cursor-pointer hover:bg-indigo-100 transition-colors"
                          >
                            {segment}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-4">
                        <p className="text-[12px] text-gray-400 italic mb-2">No segments mapped to this promotion</p>
                        <button className="px-4 py-2 text-[11px] font-medium text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors">
                          + Map Segments
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Status & Actions */}
                <div>
                  <h3 className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider mb-3">Status & Actions</h3>
                  <div className="p-4 bg-gray-50 rounded-xl space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] text-gray-600">Current Status</span>
                      <span className={`inline-flex items-center gap-1 px-2 py-1 text-[10px] font-medium rounded-full ${statusConfig[selectedPromo.status]?.bg || 'bg-gray-50'} ${statusConfig[selectedPromo.status]?.color || 'text-gray-700'}`}>
                        {statusConfig[selectedPromo.status]?.icon}
                        {selectedPromo.status}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-[11px]">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-gray-600">Promo details validated</span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px]">
                        {selectedPromo.segments.length > 0 ? (
                          <>
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                            <span className="text-gray-600">Segments mapped ({selectedPromo.segments.length})</span>
                          </>
                        ) : (
                          <>
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                            <span className="text-gray-600">No segments mapped yet</span>
                          </>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-[11px]">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-gray-600">Forecast metrics available</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* AI Recommendations */}
                <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50/50 rounded-xl">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-4 h-4 text-amber-600" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold text-amber-800 mb-1">AI Recommendations</p>
                      <div className="text-[12px] text-gray-700 leading-relaxed space-y-1">
                        {selectedPromo.segments.length === 0 && (
                          <p>• Map customer segments to improve targeting accuracy</p>
                        )}
                        {selectedPromo.forecastedMargin <= -2 && (
                          <p>• Consider adjusting discount depth to protect margin</p>
                        )}
                        {selectedPromo.channel !== "Omni" && (
                          <p>• Extend to {selectedPromo.channel === "Store" ? "Online" : "Store"} channel for +8% reach</p>
                        )}
                        <p>• Target high-value segments for best ROI</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
