"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  TrendingUp,
  TrendingDown,
  Minus,
  Tag,
  Package,
  X,
  ChevronRight,
  Info,
} from "lucide-react";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

// Sparkline data for trends
const markdownTrendData = [
  { week: "W1", value: 18 },
  { week: "W2", value: 20 },
  { week: "W3", value: 22 },
  { week: "W4", value: 24 },
  { week: "W5", value: 26 },
  { week: "W6", value: 28 },
];

const clearanceTrendData = [
  { week: "W1", value: 15 },
  { week: "W2", value: 14 },
  { week: "W3", value: 13 },
  { week: "W4", value: 14 },
  { week: "W5", value: 13 },
  { week: "W6", value: 12 },
];

// Mock SKU data for drawer
const markdownSKUs = [
  { sku: "SKU-001234", name: "Men's Cotton T-Shirt", category: "Apparel", discount: "25%", originalPrice: "$29.99", currentPrice: "$22.49" },
  { sku: "SKU-001235", name: "Women's Denim Jeans", category: "Apparel", discount: "30%", originalPrice: "$59.99", currentPrice: "$41.99" },
  { sku: "SKU-002341", name: "Kitchen Blender Pro", category: "Home", discount: "20%", originalPrice: "$89.99", currentPrice: "$71.99" },
  { sku: "SKU-003456", name: "Wireless Earbuds", category: "Electronics", discount: "15%", originalPrice: "$49.99", currentPrice: "$42.49" },
  { sku: "SKU-004567", name: "Organic Coffee Beans", category: "Grocery", discount: "10%", originalPrice: "$14.99", currentPrice: "$13.49" },
];

const clearanceSKUs = [
  { sku: "SKU-009876", name: "Winter Jacket (Last Season)", category: "Apparel", discount: "50%", originalPrice: "$149.99", currentPrice: "$74.99" },
  { sku: "SKU-009877", name: "Holiday Decor Set", category: "Home", discount: "60%", originalPrice: "$39.99", currentPrice: "$15.99" },
  { sku: "SKU-009878", name: "Summer Sandals", category: "Footwear", discount: "45%", originalPrice: "$34.99", currentPrice: "$19.24" },
];

interface MarkdownSKUExposureCardProps {
  index?: number;
}

export default function MarkdownSKUExposureCard({ index = 0 }: MarkdownSKUExposureCardProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerType, setDrawerType] = useState<"markdown" | "clearance">("markdown");

  const openDrawer = (type: "markdown" | "clearance") => {
    setDrawerType(type);
    setDrawerOpen(true);
  };

  const TrendBadge = ({ value, label }: { value: number; label: string }) => {
    const isPositive = value > 0;
    const isNegative = value < 0;
    const Icon = isPositive ? TrendingUp : isNegative ? TrendingDown : Minus;
    const colorClass = isPositive 
      ? "bg-emerald-50 text-emerald-700 border-emerald-200" 
      : isNegative 
      ? "bg-red-50 text-red-700 border-red-200" 
      : "bg-gray-50 text-gray-600 border-gray-200";

    return (
      <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-medium rounded-full border ${colorClass}`}>
        <Icon className="w-3 h-3" />
        {isPositive ? "+" : ""}{value} pts {label}
      </span>
    );
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        className="bg-white rounded-2xl border border-gray-100/80 p-5 hover:shadow-lg hover:shadow-gray-200/50 hover:border-gray-200/80 transition-all duration-300 group"
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-[13px] font-semibold text-gray-900">Markdown SKU Exposure</h3>
            <p className="text-[11px] text-gray-500 mt-0.5">Share of assortment under discounting</p>
          </div>
          <div className="p-2 rounded-lg bg-orange-50 group-hover:bg-orange-100 transition-colors">
            <Tag className="w-4 h-4 text-orange-600" />
          </div>
        </div>

        {/* Main Metrics */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          {/* Markdown SKU % */}
          <div 
            className="cursor-pointer hover:bg-gray-50 rounded-xl p-3 -m-3 transition-colors"
            onClick={() => openDrawer("markdown")}
            title="Markdown SKUs: 5,320 SKUs"
          >
            <div className="flex items-baseline gap-2">
              <span className="text-[28px] font-bold text-gray-900 tracking-tight">28%</span>
              <TrendBadge value={6} label="WoW" />
            </div>
            <p className="text-[11px] text-gray-500 mt-1 flex items-center gap-1">
              <Package className="w-3 h-3" />
              SKUs under Markdown
            </p>
            {/* Sparkline */}
            <div className="h-8 mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={markdownTrendData}>
                  <defs>
                    <linearGradient id="markdownGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-gray-900 text-white text-[10px] px-2 py-1 rounded shadow-lg">
                            {payload[0].payload.week}: {payload[0].value}%
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#f97316"
                    strokeWidth={2}
                    fill="url(#markdownGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Clearance SKU % */}
          <div 
            className="cursor-pointer hover:bg-gray-50 rounded-xl p-3 -m-3 transition-colors"
            onClick={() => openDrawer("clearance")}
            title="Clearance SKUs: 1,940 SKUs"
          >
            <div className="flex items-baseline gap-2">
              <span className="text-[28px] font-bold text-gray-900 tracking-tight">12%</span>
              <TrendBadge value={-3} label="WoW" />
            </div>
            <p className="text-[11px] text-gray-500 mt-1 flex items-center gap-1">
              <Package className="w-3 h-3" />
              SKUs under Clearance
            </p>
            {/* Sparkline */}
            <div className="h-8 mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={clearanceTrendData}>
                  <defs>
                    <linearGradient id="clearanceGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-gray-900 text-white text-[10px] px-2 py-1 rounded shadow-lg">
                            {payload[0].payload.week}: {payload[0].value}%
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#a855f7"
                    strokeWidth={2}
                    fill="url(#clearanceGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* AI Insight */}
        <div className="pt-3 border-t border-gray-100">
          <div className="flex items-start gap-2">
            <div className="p-1 rounded bg-amber-50 flex-shrink-0 mt-0.5">
              <Sparkles className="w-3 h-3 text-amber-600" />
            </div>
            <p className="text-[11px] text-gray-600 leading-relaxed">
              <span className="font-medium text-gray-700">AI Insight:</span> Markdown exposure is trending upward due to Apparel overstock. Consider targeted category clearance.
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-2 mt-3">
          <button 
            onClick={() => openDrawer("markdown")}
            className="flex-1 text-[10px] px-3 py-1.5 rounded-lg bg-orange-50 text-orange-700 hover:bg-orange-100 transition-colors flex items-center justify-center gap-1"
          >
            View Markdown SKUs
            <ChevronRight className="w-3 h-3" />
          </button>
          <button 
            onClick={() => openDrawer("clearance")}
            className="flex-1 text-[10px] px-3 py-1.5 rounded-lg bg-purple-50 text-purple-700 hover:bg-purple-100 transition-colors flex items-center justify-center gap-1"
          >
            View Clearance SKUs
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      </motion.div>

      {/* SKU List Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/20 backdrop-blur-sm"
              onClick={() => setDrawerOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-md bg-white shadow-2xl overflow-y-auto"
            >
              {/* Drawer Header */}
              <div className="sticky top-0 bg-white border-b border-gray-100 p-5 z-10">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 text-[10px] font-medium rounded-full ${
                        drawerType === "markdown" 
                          ? "bg-orange-100 text-orange-700 border border-orange-200" 
                          : "bg-purple-100 text-purple-700 border border-purple-200"
                      }`}>
                        <Tag className="w-3 h-3" />
                        {drawerType === "markdown" ? "Markdown" : "Clearance"}
                      </span>
                    </div>
                    <h2 className="text-[18px] font-bold text-gray-900">
                      {drawerType === "markdown" ? "Markdown SKUs" : "Clearance SKUs"}
                    </h2>
                    <p className="text-[13px] text-gray-500">
                      {drawerType === "markdown" ? "5,320 SKUs under markdown pricing" : "1,940 SKUs under clearance pricing"}
                    </p>
                  </div>
                  <button
                    onClick={() => setDrawerOpen(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-400" />
                  </button>
                </div>
              </div>

              {/* Drawer Content */}
              <div className="p-5 space-y-4">
                {/* Summary Stats */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-gray-50 rounded-xl p-3 text-center">
                    <p className="text-[20px] font-bold text-gray-900">
                      {drawerType === "markdown" ? "5,320" : "1,940"}
                    </p>
                    <p className="text-[10px] text-gray-500">Total SKUs</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3 text-center">
                    <p className="text-[20px] font-bold text-gray-900">
                      {drawerType === "markdown" ? "28%" : "12%"}
                    </p>
                    <p className="text-[10px] text-gray-500">of Assortment</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3 text-center">
                    <p className="text-[20px] font-bold text-gray-900">
                      {drawerType === "markdown" ? "22%" : "48%"}
                    </p>
                    <p className="text-[10px] text-gray-500">Avg Discount</p>
                  </div>
                </div>

                {/* SKU List */}
                <div>
                  <h3 className="text-[12px] font-semibold text-gray-700 mb-3">Sample SKUs</h3>
                  <div className="space-y-2">
                    {(drawerType === "markdown" ? markdownSKUs : clearanceSKUs).map((sku) => (
                      <div
                        key={sku.sku}
                        className="bg-gray-50 rounded-xl p-3 hover:bg-gray-100 transition-colors cursor-pointer"
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-[12px] font-semibold text-gray-900">{sku.name}</p>
                            <p className="text-[10px] text-gray-500">{sku.sku} • {sku.category}</p>
                          </div>
                          <span className={`px-2 py-0.5 text-[10px] font-medium rounded-full ${
                            drawerType === "markdown"
                              ? "bg-orange-100 text-orange-700"
                              : "bg-purple-100 text-purple-700"
                          }`}>
                            {sku.discount} off
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-[11px] text-gray-400 line-through">{sku.originalPrice}</span>
                          <span className="text-[12px] font-semibold text-gray-900">{sku.currentPrice}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* AI Recommendation */}
                <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
                  <div className="flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[12px] font-semibold text-amber-800 mb-1">AI Recommendation</p>
                      <p className="text-[11px] text-amber-700 leading-relaxed">
                        {drawerType === "markdown"
                          ? "Consider converting 15% of long-standing markdown SKUs to clearance to accelerate inventory turnover and free up shelf space for new arrivals."
                          : "Clearance inventory is well-managed. Focus on promoting these items through targeted email campaigns to loyal customers."}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
