"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  Calendar,
  Filter,
  Download,
  Search,
  ChevronDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  RefreshCcw,
  Info,
  Loader2,
  BarChart3,
  PieChart,
  Target,
  DollarSign,
  Users,
  Package,
  Percent,
  ArrowUpRight,
  ArrowDownRight,
  X,
  RefreshCw,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PastPerformanceTab from "./PastPerformanceTab";
import UpcomingPromotionsTab from "./UpcomingPromotionsTab";

// Filter options - matching Campaign Asset Generator
const dateRangeOptions = ["Last 7 Days", "Last 30 Days", "Last Quarter", "YTD", "Custom"];
const channelOptions = ["All Channels", "Online", "Brick & Mortar", "Omni Channel"];
const offerTypeOptions = ["All Types", "Percentage Off", "BOGO", "Fixed Amount", "Free Gift", "Free Shipping"];
const categoryOptions = ["All Categories", "Accessories", "Apparel", "Footwear", "Bags & Travel", "Jewelry & Watches", "Cold Weather", "Seasonal Styles", "Pet Supplies", "Pet Accessories", "Pet Apparel", "Lifestyle Essentials", "Outdoor & Active"];
const seasonOptions = ["All Seasons", "Spring 2025", "Summer 2025", "Thanksgiving 2025", "Black Friday 2025", "Holiday 2025", "Winter 2025"];

export default function PromoRepositoryHub() {
  const [activeTab, setActiveTab] = useState("past-performance");
  const [showFilters, setShowFilters] = useState(false);
  const [syncStatus, setSyncStatus] = useState<"synced" | "syncing" | "warning">("synced");
  const [lastSynced, setLastSynced] = useState("Dec 9, 2025, 08:23 AM");
  const [showSyncTooltip, setShowSyncTooltip] = useState(false);

  const handleSync = () => {
    setSyncStatus("syncing");
    // Simulate sync process
    setTimeout(() => {
      setSyncStatus("synced");
      const now = new Date();
      setLastSynced(now.toLocaleString("en-US", { 
        month: "short", 
        day: "numeric", 
        year: "numeric", 
        hour: "2-digit", 
        minute: "2-digit",
        hour12: true 
      }));
    }, 2000);
  };
  
  // Filter states
  const [dateRange, setDateRange] = useState("Last 30 Days");
  const [channel, setChannel] = useState("All Channels");
  const [offerType, setOfferType] = useState("All Types");
  const [category, setCategory] = useState("All Categories");
  const [season, setSeason] = useState("All Seasons");

  const resetFilters = () => {
    setDateRange("Last 30 Days");
    setChannel("All Channels");
    setOfferType("All Types");
    setCategory("All Categories");
    setSeason("All Seasons");
  };

  const activeFiltersCount = [dateRange, channel, offerType, category, season].filter(
    (f) => !f.includes("All") && f !== "Last 30 Days"
  ).length;

  return (
    <div className="flex h-full bg-[#f8f9fa]">
      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-[1600px] mx-auto px-6 py-8 space-y-6">
          {/* Header - matching Customer Hub styling */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex items-center justify-between"
          >
            <div>
              <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">
                Promo Repository Hub
              </h1>
              <p className="text-[14px] text-gray-500 mt-1">
                Analyze past promotions and plan upcoming campaigns
              </p>
            </div>
            <div className="flex items-center gap-3">
              {/* Filter Toggle */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className={`gap-2 ${showFilters ? "bg-primary/10 border-primary" : ""}`}
              >
                <Filter className="h-4 w-4" />
                Filters
                {activeFiltersCount > 0 && (
                  <span className="ml-1 px-1.5 py-0.5 text-xs bg-primary text-white rounded-full">
                    {activeFiltersCount}
                  </span>
                )}
              </Button>
              
              {/* Export Button */}
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="h-4 w-4" />
                Export
              </Button>
            </div>
          </motion.div>

          {/* Global Filters Panel */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="border-dashed">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-medium text-foreground">Global Filters</h3>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={resetFilters}
                        className="gap-1 text-muted-foreground hover:text-foreground"
                      >
                        <RefreshCw className="h-3 w-3" />
                        Reset
                      </Button>
                    </div>
                    <div className="grid grid-cols-5 gap-4">
                      {/* Date Range */}
                      <FilterDropdown
                        label="Date Range"
                        value={dateRange}
                        options={dateRangeOptions}
                        onChange={setDateRange}
                      />
                      {/* Channel */}
                      <FilterDropdown
                        label="Channel"
                        value={channel}
                        options={channelOptions}
                        onChange={setChannel}
                      />
                      {/* Offer Type */}
                      <FilterDropdown
                        label="Offer Type"
                        value={offerType}
                        options={offerTypeOptions}
                        onChange={setOfferType}
                      />
                      {/* Category */}
                      <FilterDropdown
                        label="Category"
                        value={category}
                        options={categoryOptions}
                        onChange={setCategory}
                      />
                      {/* Season */}
                      <FilterDropdown
                        label="Season"
                        value={season}
                        options={seasonOptions}
                        onChange={setSeason}
                      />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* PromoSmart Sync Bar */}
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100 p-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                {/* Sync Button */}
                <Button
                  onClick={handleSync}
                  disabled={syncStatus === "syncing"}
                  className="bg-blue-600 hover:bg-blue-700 text-white gap-2"
                  size="sm"
                >
                  {syncStatus === "syncing" ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <RefreshCcw className="h-4 w-4" />
                  )}
                  {syncStatus === "syncing" ? "Syncing..." : "Sync with PromoSmart"}
                </Button>

                {/* Last Synced Timestamp */}
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="h-4 w-4 text-gray-400" />
                  <span>Last synced: <span className="font-medium text-gray-800">{lastSynced}</span></span>
                </div>

                {/* Sync Status Icon */}
                <div className="flex items-center gap-1.5">
                  {syncStatus === "synced" && (
                    <div className="flex items-center gap-1 px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium">
                      <CheckCircle className="h-3.5 w-3.5" />
                      Up to date
                    </div>
                  )}
                  {syncStatus === "syncing" && (
                    <div className="flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Syncing
                    </div>
                  )}
                  {syncStatus === "warning" && (
                    <div className="flex items-center gap-1 px-2 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-medium">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      Sync needed
                    </div>
                  )}
                </div>
              </div>

              {/* Info Tooltip */}
              <div className="relative">
                <button
                  onMouseEnter={() => setShowSyncTooltip(true)}
                  onMouseLeave={() => setShowSyncTooltip(false)}
                  className="p-1.5 rounded-full hover:bg-blue-100 transition-colors"
                >
                  <Info className="h-4 w-4 text-blue-500" />
                </button>
                <AnimatePresence>
                  {showSyncTooltip && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      className="absolute right-0 top-full mt-2 w-72 p-3 bg-gray-900 text-white text-xs rounded-lg shadow-xl z-50"
                    >
                      <p className="font-medium mb-1">What does sync do?</p>
                      <p className="text-gray-300">
                        Fetches the latest forecast metrics, new promotions, and updated segment predictions from PromoSmart. This ensures your data is always current and accurate.
                      </p>
                      <div className="absolute -top-1.5 right-4 w-3 h-3 bg-gray-900 rotate-45" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-2 bg-muted/50">
              <TabsTrigger
                value="past-performance"
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm"
              >
                <Clock className="h-4 w-4 mr-2" />
                Past Performance
              </TabsTrigger>
              <TabsTrigger
                value="upcoming"
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm"
              >
                <Calendar className="h-4 w-4 mr-2" />
                Upcoming Promotions
              </TabsTrigger>
            </TabsList>

            <TabsContent value="past-performance" className="mt-6">
              <PastPerformanceTab filters={{ dateRange, channel, offerType, category, season }} />
            </TabsContent>

            <TabsContent value="upcoming" className="mt-6">
              <UpcomingPromotionsTab filters={{ dateRange, channel, offerType, category, season }} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

// Filter Dropdown Component
function FilterDropdown({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <label className="block text-xs font-medium text-muted-foreground mb-1.5">{label}</label>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-3 py-2 text-sm bg-white border border-border rounded-lg hover:border-primary/50 transition-colors"
      >
        <span className="truncate">{value}</span>
        <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-50 w-full mt-1 bg-white border border-border rounded-lg shadow-lg overflow-hidden"
          >
            {options.map((option) => (
              <button
                key={option}
                onClick={() => {
                  onChange(option);
                  setIsOpen(false);
                }}
                className={`w-full px-3 py-2 text-sm text-left hover:bg-muted/50 transition-colors ${
                  value === option ? "bg-primary/10 text-primary" : ""
                }`}
              >
                {option}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
