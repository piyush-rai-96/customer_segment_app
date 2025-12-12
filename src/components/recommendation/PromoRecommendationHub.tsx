"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Filter,
  Download,
  ChevronDown,
  RefreshCw,
  Sparkles,
  FileText,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CreateRecommendationTab from "./CreateRecommendationTab";
import DraftsTab from "./DraftsTab";

// Filter options (matching Promo Repository)
const dateRangeOptions = ["Last 7 Days", "Last 30 Days", "Last Quarter", "YTD", "Custom"];
const channelOptions = ["All Channels", "Store", "Online", "Omni"];
const offerTypeOptions = ["All Types", "% Off", "$ Off", "BOGO", "Bundle", "Markdown"];
const categoryOptions = ["All Categories", "Electronics", "Apparel", "Home & Garden", "Grocery", "Beauty"];
const seasonOptions = ["All Seasons", "Spring", "Summer", "Fall", "Winter", "Holiday"];

// Filter Dropdown Component (matching Promo Repository)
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

export default function PromoRecommendationHub() {
  const [activeTab, setActiveTab] = useState("create-recommendation");
  const [showFilters, setShowFilters] = useState(false);
  
  // Filter states (matching Promo Repository)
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
          {/* Header - matching Promo Repository styling */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex items-center justify-between"
          >
            <div>
              <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">
                Promo Recommendation
              </h1>
              <p className="text-[14px] text-gray-500 mt-1">
                AI-powered promo suggestions based on segment and category fit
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

          {/* Global Filters Panel - matching Promo Repository */}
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

          {/* Tabs - matching Promo Repository style */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-2 bg-muted/50">
              <TabsTrigger
                value="create-recommendation"
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm"
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Create Recommendation
              </TabsTrigger>
              <TabsTrigger
                value="drafts"
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm"
              >
                <FileText className="h-4 w-4 mr-2" />
                Drafts
              </TabsTrigger>
            </TabsList>

            <TabsContent value="create-recommendation" className="mt-6">
              <CreateRecommendationTab filters={{ dateRange, channel, offerType, category, season }} />
            </TabsContent>

            <TabsContent value="drafts" className="mt-6">
              <DraftsTab filters={{ dateRange, channel, offerType, category, season }} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
