"use client";

import React, { useState, useMemo, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Filter, ChevronDown, ChevronUp, ChevronRight, Search, Grid3X3, List,
  Check, X, Sparkles, Users, Tag, Package, AlertTriangle, Loader2,
  Download, Send, Edit3, RotateCcw, CheckCircle, XCircle, Star,
  TrendingUp, Zap, Image as ImageIcon, FileText, Shield, Award,
  ArrowRight, ArrowLeft, RefreshCw, Eye, Copy, ExternalLink, Heart,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  mockSKUs, mockSegments, mockPromos, agentSteps, rejectionReasons,
  channels, seasons, categories, offerTypes, skuBucketTags,
  SKUData, SegmentData, PromoData, BannerVariant,
} from "@/data/creativeData";

// Step indicator component
function StepIndicator({ currentStep, steps }: { currentStep: number; steps: string[] }) {
  return (
    <div className="flex items-center gap-2 px-6 py-4 bg-white border-b">
      {steps.map((step, idx) => (
        <React.Fragment key={step}>
          <div className="flex items-center gap-2">
            <div className={cn(
              "w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold transition-all",
              idx + 1 < currentStep ? "bg-emerald-500 text-white" :
              idx + 1 === currentStep ? "bg-blue-600 text-white" :
              "bg-gray-100 text-gray-400"
            )}>
              {idx + 1 < currentStep ? <Check className="w-4 h-4" /> : idx + 1}
            </div>
            <span className={cn(
              "text-sm font-medium hidden lg:block",
              idx + 1 === currentStep ? "text-gray-900" : "text-gray-400"
            )}>{step}</span>
          </div>
          {idx < steps.length - 1 && (
            <div className={cn(
              "w-8 h-0.5 hidden sm:block",
              idx + 1 < currentStep ? "bg-emerald-500" : "bg-gray-200"
            )} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

// Filter Dropdown Component
function FilterDropdown({
  label,
  value,
  options,
  onChange,
  isOpen,
  onToggle,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="relative">
      <label className="block text-xs font-medium text-gray-500 mb-1.5">{label}</label>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-3 py-2 text-sm bg-white border border-gray-200 rounded-lg hover:border-blue-300 transition-colors"
      >
        <span className="truncate">{value}</span>
        <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden max-h-60 overflow-y-auto"
          >
            {options.map((option) => (
              <button
                key={option}
                onClick={() => {
                  onChange(option);
                  onToggle();
                }}
                className={`w-full px-3 py-2 text-sm text-left hover:bg-gray-50 transition-colors ${
                  value === option ? "bg-blue-50 text-blue-600" : ""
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

// Global Filters Component (Step 1)
function GlobalFilters({ 
  filters, setFilters, onContinue 
}: { 
  filters: { channel: string; season: string; category: string; offerType: string };
  setFilters: React.Dispatch<React.SetStateAction<typeof filters>>;
  onContinue: () => void;
}) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  
  const channelOptions = ["All Channels", ...channels];
  const seasonOptions = ["All Seasons", ...seasons];
  const categoryOptions = ["All Categories", ...Object.keys(categories)];
  const offerTypeOptions = ["All Types", ...offerTypes];
  
  const toggleDropdown = (name: string) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  const resetFilters = () => {
    setFilters({
      channel: "All Channels",
      season: "All Seasons",
      category: "All Categories",
      offerType: "All Types"
    });
  };

  const activeFiltersCount = [filters.channel, filters.season, filters.category, filters.offerType].filter(
    (f) => !f.includes("All")
  ).length;

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-[1600px] mx-auto px-6 py-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">
              Campaign Asset Generator
            </h1>
            <p className="text-[14px] text-gray-500 mt-1">
              Create AI-powered promotional banners and creatives
            </p>
          </div>
        </div>

        {/* Global Filters Panel */}
        <div className="bg-white rounded-xl border border-dashed border-gray-300 p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-900">Global Filters</h3>
            <button
              onClick={resetFilters}
              className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"
            >
              <RefreshCw className="h-3 w-3" />
              Reset
            </button>
          </div>
          <div className="grid grid-cols-4 gap-4">
            <FilterDropdown
              label="Channel"
              value={filters.channel}
              options={channelOptions}
              onChange={(value) => setFilters(prev => ({ ...prev, channel: value }))}
              isOpen={openDropdown === "channel"}
              onToggle={() => toggleDropdown("channel")}
            />
            <FilterDropdown
              label="Season"
              value={filters.season}
              options={seasonOptions}
              onChange={(value) => setFilters(prev => ({ ...prev, season: value }))}
              isOpen={openDropdown === "season"}
              onToggle={() => toggleDropdown("season")}
            />
            <FilterDropdown
              label="Category"
              value={filters.category}
              options={categoryOptions}
              onChange={(value) => setFilters(prev => ({ ...prev, category: value }))}
              isOpen={openDropdown === "category"}
              onToggle={() => toggleDropdown("category")}
            />
            <FilterDropdown
              label="Offer Type"
              value={filters.offerType}
              options={offerTypeOptions}
              onChange={(value) => setFilters(prev => ({ ...prev, offerType: value }))}
              isOpen={openDropdown === "offerType"}
              onToggle={() => toggleDropdown("offerType")}
            />
          </div>
        </div>

        {/* SKU Summary */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
                <Package className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {activeFiltersCount > 0 ? `${activeFiltersCount} filters applied` : "All items selected"}
                </p>
                <p className="text-xs text-gray-500">
                  {mockSKUs.filter(sku => 
                    (filters.category === "All Categories" || filters.category === sku.category)
                  ).length} SKUs available
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={onContinue}
            className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            Continue to SKU Selection <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// SKU Selection Component (Step 2)
function SKUSelection({
  filters, selectedSKUs, setSelectedSKUs, onContinue, onBack
}: {
  filters: { channel: string; season: string; category: string; offerType: string };
  selectedSKUs: SKUData[];
  setSelectedSKUs: React.Dispatch<React.SetStateAction<SKUData[]>>;
  onContinue: () => void;
  onBack: () => void;
}) {
  const [viewMode, setViewMode] = useState<"table" | "card">("table");
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"price" | "inventory" | "category">("price");
  const [showWarning, setShowWarning] = useState<SKUData | null>(null);
  const [showLimitWarning, setShowLimitWarning] = useState(false);

  const filteredSKUs = useMemo(() => {
    let result = mockSKUs;
    if (filters.category !== "All Categories") {
      result = result.filter((sku: SKUData) => filters.category === sku.category);
    }
    if (search) {
      const s = search.toLowerCase();
      result = result.filter((sku: SKUData) => 
        sku.id.toLowerCase().includes(s) || 
        sku.name.toLowerCase().includes(s) ||
        sku.category.toLowerCase().includes(s)
      );
    }
    if (activeTag) {
      result = result.filter((sku: SKUData) => sku.tags.includes(activeTag));
    }
    result = [...result].sort((a, b) => {
      if (sortBy === "price") return a.price - b.price;
      if (sortBy === "category") return a.category.localeCompare(b.category);
      return a.inventoryCount - b.inventoryCount;
    });
    return result;
  }, [filters, search, activeTag, sortBy]);

  const handleSelect = (sku: SKUData) => {
    if (selectedSKUs.find(s => s.id === sku.id)) {
      setSelectedSKUs(prev => prev.filter(s => s.id !== sku.id));
    } else {
      if (selectedSKUs.length >= 5) {
        setShowLimitWarning(true);
        return;
      }
      if (sku.inventoryStatus === "Low" || sku.inventoryStatus === "OOS") {
        setShowWarning(sku);
      } else {
        setSelectedSKUs(prev => [...prev, sku]);
      }
    }
  };

  const handleSelectAll = () => {
    const availableToSelect = filteredSKUs.filter(sku => !selectedSKUs.find(s => s.id === sku.id));
    const canSelect = 5 - selectedSKUs.length;
    if (canSelect <= 0) {
      setShowLimitWarning(true);
      return;
    }
    const toAdd = availableToSelect.slice(0, canSelect);
    setSelectedSKUs(prev => [...prev, ...toAdd]);
    if (availableToSelect.length > canSelect) {
      setShowLimitWarning(true);
    }
  };

  const handleClearAll = () => {
    setSelectedSKUs([]);
  };

  const confirmWarning = () => {
    if (showWarning) {
      setSelectedSKUs(prev => [...prev, showWarning]);
      setShowWarning(null);
    }
  };

  const toggleTag = (tag: string) => {
    setActiveTag(activeTag === tag ? null : tag);
  };

  const inventoryColor = (status: string) => {
    switch (status) {
      case "In Stock": return "text-emerald-600 bg-emerald-50";
      case "Low": return "text-amber-600 bg-amber-50";
      case "OOS": return "text-red-600 bg-red-50";
      case "Overstock": return "text-blue-600 bg-blue-50";
      default: return "text-gray-600 bg-gray-50";
    }
  };

  const statusTextColor = (status: string) => {
    switch (status) {
      case "In Stock": return "text-emerald-600";
      case "Low": return "text-amber-600";
      case "OOS": return "text-red-600";
      case "Overstock": return "text-blue-600";
      default: return "text-gray-600";
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Low Stock Warning Modal */}
      <AnimatePresence>
        {showWarning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white rounded-2xl p-6 max-w-md mx-4 shadow-xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                </div>
                <h3 className="text-lg font-semibold">Low Stock Warning</h3>
              </div>
              <p className="text-gray-600 mb-6">
                Selected SKU has low stock. Creative may lead to customer dissatisfaction. Proceed?
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowWarning(null)}
                  className="flex-1 px-4 py-2 border border-gray-200 rounded-xl font-medium hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmWarning}
                  className="flex-1 px-4 py-2 bg-amber-500 text-white rounded-xl font-medium hover:bg-amber-600"
                >
                  Proceed Anyway
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Limit Warning Modal */}
      <AnimatePresence>
        {showLimitWarning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white rounded-2xl p-6 max-w-md mx-4 shadow-xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="text-lg font-semibold">Selection Limit Reached</h3>
              </div>
              <p className="text-gray-600 mb-6">
                You can only select up to <span className="font-semibold">5 SKUs</span> for a creative campaign. Please deselect some items before adding more.
              </p>
              <button
                onClick={() => setShowLimitWarning(false)}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700"
              >
                Got it
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="p-4 bg-white border-b space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Select SKUs</h2>
            <p className="text-sm text-gray-500">
              <span className={selectedSKUs.length >= 5 ? "text-red-500 font-medium" : ""}>{selectedSKUs.length}/5 selected</span> • {filteredSKUs.length} available
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleSelectAll}
              className="px-3 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            >
              Select All
            </button>
            {selectedSKUs.length > 0 && (
              <button
                onClick={handleClearAll}
                className="px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Clear All
              </button>
            )}
            <div className="h-6 w-px bg-gray-200" />
            <button
              onClick={() => setViewMode("table")}
              className={cn("p-2 rounded-lg", viewMode === "table" ? "bg-blue-100 text-blue-600" : "text-gray-400 hover:bg-gray-100")}
            >
              <List className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode("card")}
              className={cn("p-2 rounded-lg", viewMode === "card" ? "bg-blue-100 text-blue-600" : "text-gray-400 hover:bg-gray-100")}
            >
              <Grid3X3 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Search & Sort */}
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search SKU ID, name, category..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as "price" | "inventory" | "category")}
            className="px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="price">Sort by Price</option>
            <option value="inventory">Sort by Inventory</option>
            <option value="category">Sort by Category</option>
          </select>
        </div>

        {/* Tag Filters - Toggle behavior */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {skuBucketTags.map((tag: string) => (
            <button
              key={tag}
              onClick={() => toggleTag(tag)}
              className={cn(
                "px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all",
                activeTag === tag ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              )}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4">
        {viewMode === "table" ? (
          <div className="bg-white rounded-xl border overflow-hidden">
            <table className="w-full table-fixed">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="w-[50px] px-3 py-3"></th>
                  <th className="w-[70px] text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Image</th>
                  <th className="w-[90px] text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">SKU ID</th>
                  <th className="w-[25%] text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Product Name</th>
                  <th className="w-[15%] text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="w-[80px] text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Price</th>
                  <th className="w-[90px] text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="w-[18%] text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Tags</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredSKUs.slice(0, 50).map((sku: SKUData) => {
                  const isSelected = selectedSKUs.some(s => s.id === sku.id);
                  return (
                    <tr key={sku.id} className={cn("hover:bg-gray-50 transition-colors", isSelected && "bg-blue-50/50")}>
                      <td className="px-3 py-2">
                        <button
                          onClick={() => handleSelect(sku)}
                          className={cn(
                            "w-5 h-5 rounded border-2 flex items-center justify-center transition-all",
                            isSelected ? "bg-blue-600 border-blue-600" : "border-gray-300 hover:border-blue-400"
                          )}
                        >
                          {isSelected && <Check className="w-3 h-3 text-white" />}
                        </button>
                      </td>
                      <td className="px-3 py-2">
                        <div className="w-10 h-10 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                          <img src={sku.imageUrl || "/Assets/Image 1.webp"} alt={sku.name} className="w-full h-full object-cover" />
                        </div>
                      </td>
                      <td className="px-3 py-2 text-sm font-mono text-gray-500">{sku.id}</td>
                      <td className="px-3 py-2">
                        <p className="text-sm font-medium text-gray-900">{sku.name}</p>
                      </td>
                      <td className="px-3 py-2 text-sm text-gray-600">{sku.category}</td>
                      <td className="px-3 py-2 text-sm font-semibold text-gray-900">${sku.price.toFixed(2)}</td>
                      <td className="px-3 py-2">
                        <span className={cn("text-sm font-medium", statusTextColor(sku.inventoryStatus))}>
                          {sku.inventoryStatus}
                        </span>
                      </td>
                      <td className="px-3 py-2">
                        <div className="flex gap-1 flex-wrap">
                          {sku.tags.slice(0, 2).map((tag: string) => (
                            <span key={tag} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">{tag}</span>
                          ))}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredSKUs.slice(0, 50).map((sku: SKUData) => {
              const isSelected = selectedSKUs.some(s => s.id === sku.id);
              return (
                <div
                  key={sku.id}
                  onClick={() => handleSelect(sku)}
                  className={cn(
                    "bg-white rounded-xl border-2 overflow-hidden transition-all cursor-pointer",
                    isSelected ? "border-blue-500 ring-2 ring-blue-100" : "border-gray-200 hover:border-gray-300 hover:shadow-md"
                  )}
                >
                  <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">
                    <img 
                      src={sku.imageUrl || "/Assets/Image 1.webp"} 
                      alt={sku.name} 
                      className="w-full h-full object-cover"
                    />
                    <div
                      className={cn(
                        "absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center transition-all shadow-sm",
                        isSelected ? "bg-blue-600" : "bg-white/90 border border-gray-200"
                      )}
                    >
                      {isSelected && <Check className="w-4 h-4 text-white" />}
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-sm font-semibold text-gray-900 line-clamp-1">{sku.name}</p>
                    <p className="text-xs text-gray-500 mt-1">{sku.category} • ${sku.price.toFixed(2)}</p>
                    <span className={cn("inline-block mt-2 text-xs font-medium", statusTextColor(sku.inventoryStatus))}>
                      {sku.inventoryStatus}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 bg-white border-t flex items-center justify-between">
        <button onClick={onBack} className="px-4 py-2 text-gray-600 hover:text-gray-900 font-medium flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <button
          onClick={onContinue}
          disabled={selectedSKUs.length === 0}
          className={cn(
            "px-6 py-2.5 rounded-xl font-medium flex items-center gap-2 transition-all",
            selectedSKUs.length > 0 ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-gray-100 text-gray-400 cursor-not-allowed"
          )}
        >
          Continue <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// Segment Selection Component (Step 3)
function SegmentSelection({
  selectedSKUs, selectedSegment, setSelectedSegment, onContinue, onBack
}: {
  selectedSKUs: SKUData[];
  selectedSegment: SegmentData | null;
  setSelectedSegment: React.Dispatch<React.SetStateAction<SegmentData | null>>;
  onContinue: () => void;
  onBack: () => void;
}) {
  const segmentIcons = [
    { bg: "from-blue-500 to-indigo-600", icon: Users },
    { bg: "from-purple-500 to-pink-600", icon: Sparkles },
    { bg: "from-emerald-500 to-teal-600", icon: Heart },
  ];

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-gradient-to-br from-gray-50 to-blue-50/30">
      <div className="p-8 flex-1 overflow-auto">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900">Select Target Segment</h2>
            <p className="text-gray-500 mt-2">Choose the customer segment that best matches your campaign goals</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {mockSegments.map((segment: SegmentData, idx: number) => {
              const iconData = segmentIcons[idx % segmentIcons.length];
              const IconComponent = iconData.icon;
              const isSelected = selectedSegment?.id === segment.id;
              
              return (
                <button
                  key={segment.id}
                  onClick={() => setSelectedSegment(segment)}
                  className={cn(
                    "group relative p-6 rounded-2xl text-left transition-all duration-300 transform hover:scale-[1.02]",
                    isSelected
                      ? "bg-white shadow-xl ring-2 ring-blue-500"
                      : "bg-white shadow-md hover:shadow-xl"
                  )}
                >
                  {segment.recommended && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="px-3 py-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-semibold rounded-full flex items-center gap-1 shadow-lg">
                        <Star className="w-3 h-3" /> Recommended
                      </span>
                    </div>
                  )}
                  
                  {/* Icon */}
                  <div className={cn(
                    "w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center mb-4 shadow-lg",
                    iconData.bg
                  )}>
                    <IconComponent className="w-7 h-7 text-white" />
                  </div>

                  {/* Selection indicator */}
                  <div className={cn(
                    "absolute top-4 right-4 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                    isSelected ? "bg-blue-600 border-blue-600" : "border-gray-300 group-hover:border-blue-400"
                  )}>
                    {isSelected && <Check className="w-4 h-4 text-white" />}
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{segment.name}</h3>
                  <p className="text-sm text-blue-600 font-semibold mb-3">{segment.size.toLocaleString()} customers</p>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">{segment.description}</p>
                  
                  {/* Behaviors */}
                  <div className="space-y-2 mb-4">
                    {segment.behaviors.map((b: string, i: number) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                        <div className={cn(
                          "w-1.5 h-1.5 rounded-full",
                          isSelected ? "bg-blue-500" : "bg-gray-400"
                        )} />
                        {b}
                      </div>
                    ))}
                  </div>

                  {/* Match Score */}
                  {segment.matchScore && (
                    <div className={cn(
                      "pt-4 border-t flex items-center gap-2",
                      isSelected ? "border-blue-100" : "border-gray-100"
                    )}>
                      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full transition-all duration-500"
                          style={{ width: `${segment.matchScore}%` }}
                        />
                      </div>
                      <span className="text-sm font-bold text-emerald-600">{segment.matchScore}%</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Selected Summary */}
          {selectedSegment && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 p-4 bg-blue-50 rounded-xl border border-blue-100 flex items-center gap-4"
            >
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
                <Check className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900">Selected: {selectedSegment.name}</p>
                <p className="text-xs text-gray-600">{selectedSegment.size.toLocaleString()} customers will be targeted</p>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <div className="p-4 bg-white border-t flex items-center justify-between">
        <button onClick={onBack} className="px-4 py-2 text-gray-600 hover:text-gray-900 font-medium flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <button
          onClick={onContinue}
          disabled={!selectedSegment}
          className={cn(
            "px-6 py-2.5 rounded-xl font-medium flex items-center gap-2 transition-all",
            selectedSegment ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-gray-100 text-gray-400 cursor-not-allowed"
          )}
        >
          Continue <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// Promotion Selection Component (Step 4)
function PromoSelection({
  selectedSKUs, selectedSegment, selectedPromo, setSelectedPromo, onContinue, onBack
}: {
  selectedSKUs: SKUData[];
  selectedSegment: SegmentData | null;
  selectedPromo: PromoData | null;
  setSelectedPromo: React.Dispatch<React.SetStateAction<PromoData | null>>;
  onContinue: () => void;
  onBack: () => void;
}) {
  const eligiblePromos = mockPromos.filter((promo: PromoData) =>
    selectedSKUs.some(sku => promo.eligibleCategories.includes(sku.category))
  );

  // Sort promos by recommendation and revenue uplift for ranking
  const rankedPromos = [...eligiblePromos].sort((a, b) => {
    if (a.recommended && !b.recommended) return -1;
    if (!a.recommended && b.recommended) return 1;
    const aUplift = parseInt(a.revenueUplift.replace(/[^0-9]/g, '')) || 0;
    const bUplift = parseInt(b.revenueUplift.replace(/[^0-9]/g, '')) || 0;
    return bUplift - aUplift;
  });

  const marginColor = (impact: string) => {
    switch (impact) {
      case "Low": return "text-emerald-600 bg-emerald-50";
      case "Medium": return "text-amber-600 bg-amber-50";
      case "High": return "text-red-600 bg-red-50";
      default: return "text-gray-600 bg-gray-50";
    }
  };

  const getRankBadge = (rank: number) => {
    const badges = [
      { bg: "bg-gradient-to-r from-yellow-400 to-amber-500", text: "text-white", label: "1st" },
      { bg: "bg-gradient-to-r from-gray-300 to-gray-400", text: "text-gray-800", label: "2nd" },
      { bg: "bg-gradient-to-r from-amber-600 to-orange-700", text: "text-white", label: "3rd" },
    ];
    return badges[rank] || { bg: "bg-gray-200", text: "text-gray-600", label: `${rank + 1}th` };
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-gradient-to-br from-gray-50 to-indigo-50/30">
      <div className="p-6 flex-1 overflow-auto">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Select Promotion</h2>
            <p className="text-gray-500 mt-2">Choose the best promotion for your {selectedSKUs.length} selected SKUs and {selectedSegment?.name} segment</p>
          </div>

          {/* Context Summary */}
          <div className="mb-6 p-4 bg-white rounded-xl border border-gray-200 flex items-center gap-4">
            <div className="flex -space-x-2">
              {selectedSKUs.slice(0, 3).map((sku, i) => (
                <div key={sku.id} className="w-10 h-10 rounded-lg border-2 border-white overflow-hidden shadow-sm">
                  <img src={sku.imageUrl} alt={sku.name} className="w-full h-full object-cover" />
                </div>
              ))}
              {selectedSKUs.length > 3 && (
                <div className="w-10 h-10 rounded-lg bg-gray-100 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-600">
                  +{selectedSKUs.length - 3}
                </div>
              )}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">{selectedSKUs.length} SKUs selected</p>
              <p className="text-xs text-gray-500">Target: {selectedSegment?.name} ({selectedSegment?.size.toLocaleString()} customers)</p>
            </div>
          </div>

          {rankedPromos.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl shadow-sm">
              <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No eligible promotions for selected SKUs</p>
            </div>
          ) : (
            <div className="space-y-4">
              {rankedPromos.map((promo: PromoData, index: number) => {
                const rankBadge = getRankBadge(index);
                const isSelected = selectedPromo?.id === promo.id;
                
                return (
                  <button
                    key={promo.id}
                    onClick={() => setSelectedPromo(promo)}
                    className={cn(
                      "w-full p-5 rounded-2xl border-2 text-left transition-all relative group",
                      isSelected
                        ? "border-blue-500 bg-white shadow-lg ring-2 ring-blue-100"
                        : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-md"
                    )}
                  >
                    {/* Rank Badge */}
                    <div className={cn(
                      "absolute -left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shadow-lg",
                      rankBadge.bg, rankBadge.text
                    )}>
                      {rankBadge.label}
                    </div>

                    {promo.recommended && (
                      <span className="absolute -top-2 right-4 px-3 py-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-semibold rounded-full flex items-center gap-1 shadow-md">
                        <Star className="w-3 h-3" /> Recommended
                      </span>
                    )}
                    
                    <div className="flex items-start justify-between ml-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-bold text-gray-900">{promo.name}</h3>
                          <span className="px-2.5 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">{promo.type}</span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                          <span className="font-bold text-2xl text-gray-900">{promo.discount}</span>
                          <span className="text-gray-300">•</span>
                          <span className="text-gray-500">{promo.duration}</span>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap mb-3">
                          <span className={cn("px-3 py-1 rounded-full text-xs font-semibold", marginColor(promo.marginImpact))}>
                            {promo.marginImpact} Margin Impact
                          </span>
                          <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-xs font-semibold">
                            {promo.revenueUplift} Revenue
                          </span>
                          {promo.riskTags.map((tag: string) => (
                            <span key={tag} className="px-3 py-1 bg-amber-50 text-amber-600 rounded-full text-xs font-semibold">
                              {tag}
                            </span>
                          ))}
                        </div>
                        {promo.whyRecommended && (
                          <p className="text-sm text-gray-500 flex items-center gap-1.5 bg-gray-50 px-3 py-2 rounded-lg">
                            <Sparkles className="w-4 h-4 text-purple-500" /> {promo.whyRecommended}
                          </p>
                        )}
                      </div>
                      <div className={cn(
                        "w-7 h-7 rounded-full border-2 flex items-center justify-center flex-shrink-0 ml-4 transition-all",
                        isSelected ? "bg-blue-600 border-blue-600" : "border-gray-300 group-hover:border-blue-400"
                      )}>
                        {isSelected && <Check className="w-4 h-4 text-white" />}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="p-4 bg-white border-t flex items-center justify-between">
        <button onClick={onBack} className="px-4 py-2 text-gray-600 hover:text-gray-900 font-medium flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <button
          onClick={onContinue}
          disabled={!selectedPromo}
          className={cn(
            "px-6 py-2.5 rounded-xl font-medium flex items-center gap-2 transition-all",
            selectedPromo ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-gray-100 text-gray-400 cursor-not-allowed"
          )}
        >
          Continue <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// Creative Brief Component (Step 5)
function CreativeBrief({
  selectedSKUs, selectedSegment, selectedPromo, brief, setBrief, onContinue, onBack
}: {
  selectedSKUs: SKUData[];
  selectedSegment: SegmentData | null;
  selectedPromo: PromoData | null;
  brief: { headline: string; subcopy: string; cta: string; additionalInput: string };
  setBrief: React.Dispatch<React.SetStateAction<typeof brief>>;
  onContinue: () => void;
  onBack: () => void;
}) {
  useEffect(() => {
    if (selectedPromo && selectedSegment && selectedSKUs.length > 0) {
      const sku = selectedSKUs[0];
      setBrief({
        headline: `${selectedPromo.discount} on ${sku.category}!`,
        subcopy: `Exclusive offer for our ${selectedSegment.name.toLowerCase()}. Shop ${sku.name} and more.`,
        cta: "Shop Now",
        additionalInput: "",
      });
    }
  }, [selectedPromo, selectedSegment, selectedSKUs, setBrief]);

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="p-6 flex-1 overflow-auto">
        <div className="max-w-3xl mx-auto">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Creative Brief</h2>
            <p className="text-sm text-gray-500 mt-1">Review and customize your creative content</p>
          </div>

          {/* Summary Cards */}
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
              <p className="text-xs text-blue-600 font-medium mb-1">SKUs Selected</p>
              <p className="font-semibold text-gray-900">{selectedSKUs.length} products</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
              <p className="text-xs text-purple-600 font-medium mb-1">Target Segment</p>
              <p className="font-semibold text-gray-900">{selectedSegment?.name}</p>
            </div>
            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
              <p className="text-xs text-emerald-600 font-medium mb-1">Promotion</p>
              <p className="font-semibold text-gray-900">{selectedPromo?.discount}</p>
            </div>
          </div>

          {/* Editable Fields */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Headline</label>
              <input
                type="text"
                value={brief.headline}
                onChange={e => setBrief(prev => ({ ...prev, headline: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg font-semibold"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Subcopy</label>
              <textarea
                value={brief.subcopy}
                onChange={e => setBrief(prev => ({ ...prev, subcopy: e.target.value }))}
                rows={2}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Call to Action</label>
              <input
                type="text"
                value={brief.cta}
                onChange={e => setBrief(prev => ({ ...prev, cta: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Additional Input <span className="text-gray-400 font-normal">(optional, max 120 chars)</span>
              </label>
              <input
                type="text"
                value={brief.additionalInput}
                onChange={e => setBrief(prev => ({ ...prev, additionalInput: e.target.value.slice(0, 120) }))}
                placeholder="e.g., Highlight grain-free, Emphasize winter warmth"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-gray-400 mt-1">{brief.additionalInput.length}/120</p>
            </div>
          </div>

          {/* System Constraints */}
          <div className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
            <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
              <Shield className="w-4 h-4" /> System-Enforced Guidelines
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> Brand colors, logos, and spacing applied</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> Compliant claim language enforced</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> Image style constraints applied</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="p-4 bg-white border-t flex items-center justify-between">
        <button onClick={onBack} className="px-4 py-2 text-gray-600 hover:text-gray-900 font-medium flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <button
          onClick={onContinue}
          className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 flex items-center gap-2"
        >
          Generate Banners <Sparkles className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// Agent Execution Component (Step 6)
function AgentExecution({
  selectedSKUs, selectedSegment, selectedPromo, brief, onComplete, onBack
}: {
  selectedSKUs: SKUData[];
  selectedSegment: SegmentData | null;
  selectedPromo: PromoData | null;
  brief: { headline: string; subcopy: string; cta: string; additionalInput: string };
  onComplete: (banners: BannerVariant[]) => void;
  onBack: () => void;
}) {
  const [currentStep, setCurrentStep] = useState(0);
  const [stepStatus, setStepStatus] = useState<("pending" | "running" | "done" | "error")[]>(
    agentSteps.map(() => "pending")
  );

  useEffect(() => {
    if (currentStep >= agentSteps.length) {
      // Generate contextual banners based on selections after a brief pause to show all checkmarks
      const discount = selectedPromo?.discount || "Special Offer";
      const promoName = selectedPromo?.name || "Limited Time Offer";
      const promoType = selectedPromo?.type || "Sale";
      const segment = selectedSegment?.name || "Customers";
      const duration = selectedPromo?.duration || "Limited Time";
      const mainProduct = selectedSKUs[0]?.name || "Premium Products";
      const category = selectedSKUs[0]?.category || "Products";
      
      // Category-specific lifestyle/scene banner backgrounds
      const categoryBanners: Record<string, string[]> = {
        "Footwear": [
          "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1200&h=800&fit=crop", // Running track
          "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=800&fit=crop", // Gym workout
          "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=1200&h=800&fit=crop", // Running outdoors
        ],
        "Apparel": [
          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=800&fit=crop", // Fashion store
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop", // Fashion lifestyle
          "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&h=800&fit=crop", // Clothing rack
        ],
        "Jewelry & Watches": [
          "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1200&h=800&fit=crop", // Elegant jewelry
          "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1200&h=800&fit=crop", // Luxury watch
          "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=1200&h=800&fit=crop", // Gold accessories
        ],
        "Electronics": [
          "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=1200&h=800&fit=crop", // Tech gadgets
          "https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=1200&h=800&fit=crop", // Modern tech
          "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=800&fit=crop", // Workspace tech
        ],
        "Home & Living": [
          "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&h=800&fit=crop", // Modern living room
          "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&h=800&fit=crop", // Interior design
          "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=800&fit=crop", // Cozy home
        ],
        "Pet Apparel": [
          "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1200&h=800&fit=crop", // Happy dog
          "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=1200&h=800&fit=crop", // Dogs playing
          "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=1200&h=800&fit=crop", // Pet lifestyle
        ],
        "default": [
          "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&h=800&fit=crop", // Shopping bags
          "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&h=800&fit=crop", // Shopping lifestyle
          "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200&h=800&fit=crop", // Retail store
        ],
      };
      
      // Get banners for the product category
      const bannerImages = categoryBanners[category] || categoryBanners["default"];
      
      // Generate 3 different banner options with unique designs
      const bannerConfigs = [
        {
          format: "16:9 (Email Banner)",
          style: "Bold & Dynamic",
          headline: `${discount} ${promoName}`,
          subcopy: `Exclusive ${segment} offer on ${category}. ${duration} only!`,
          cta: "Shop Now",
          background: bannerImages[0],
          tags: ["Brand Safe", "Top Performer", "Recommended"],
        },
        {
          format: "1:1 (Social Media)",
          style: "Clean & Modern",
          headline: `FLASH SALE: ${discount}`,
          subcopy: `Save big on ${mainProduct} and more. Limited time offer for ${segment}.`,
          cta: "Get Deal",
          background: bannerImages[1],
          tags: ["Brand Safe", "High Engagement"],
        },
        {
          format: "4:5 (Instagram Story)",
          style: "Vibrant & Eye-catching",
          headline: `${segment} Exclusive`,
          subcopy: `${promoType} - ${discount} off ${category}. Don't miss out!`,
          cta: "Claim Offer",
          background: bannerImages[2],
          tags: ["Brand Safe", "Social Optimized"],
        },
      ];
      
      const banners: BannerVariant[] = bannerConfigs.map((config, index) => ({
        id: `B${index + 1}`,
        format: config.format,
        headline: brief.headline || config.headline,
        subcopy: brief.subcopy || config.subcopy,
        cta: brief.cta || config.cta,
        image: config.background,
        complianceScore: 92 + Math.floor(Math.random() * 8),
        performanceScore: 88 + Math.floor(Math.random() * 10),
        tags: config.tags,
        status: "pending" as const,
        promoTag: discount,
        productName: mainProduct.toUpperCase(),
        style: config.style,
      }));
      
      // Wait 800ms to show all checkmarks before transitioning
      setTimeout(() => onComplete(banners), 800);
      return;
    }

    // Mark current step as running
    setStepStatus(prev => {
      const next = [...prev];
      next[currentStep] = "running";
      return next;
    });

    const step = agentSteps[currentStep] as { id: string; name: string; description: string; duration: number };
    const timer = setTimeout(() => {
      // Mark current step as done
      setStepStatus(prev => {
        const next = [...prev];
        next[currentStep] = "done";
        return next;
      });
      // Move to next step
      setCurrentStep(prev => prev + 1);
    }, step.duration);

    return () => clearTimeout(timer);
  }, [currentStep, onComplete, selectedSKUs, selectedSegment, selectedPromo, brief]);

  const retryStep = (idx: number) => {
    setStepStatus(prev => {
      const next = [...prev];
      next[idx] = "pending";
      return next;
    });
    setCurrentStep(idx);
  };

  const progress = Math.round((stepStatus.filter(s => s === "done").length / agentSteps.length) * 100);

  return (
    <div className="flex-1 flex flex-col bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900">
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-2xl w-full">
          {/* Header */}
          <div className="text-center mb-10">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-blue-500/30"
            >
              <Sparkles className="w-10 h-10 text-white" />
            </motion.div>
            <h2 className="text-2xl font-bold text-white mb-2">AI Creative Engine</h2>
            <p className="text-blue-200">Generating optimized banners for your campaign</p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-blue-200 mb-2">
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          {/* Context Card */}
          <div className="mb-6 p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/10 flex items-center gap-4">
            <div className="flex -space-x-2">
              {selectedSKUs.slice(0, 2).map((sku) => (
                <div key={sku.id} className="w-12 h-12 rounded-xl border-2 border-white/20 overflow-hidden">
                  <img src={sku.imageUrl} alt={sku.name} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div className="flex-1 text-white">
              <p className="text-sm font-medium">{selectedSKUs.length} SKUs • {selectedSegment?.name}</p>
              <p className="text-xs text-blue-200">{selectedPromo?.name} - {selectedPromo?.discount}</p>
            </div>
          </div>

          {/* Steps */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 space-y-3">
            {agentSteps.map((step: { id: string; name: string; description: string; duration: number }, idx: number) => (
              <motion.div 
                key={step.id} 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={cn(
                  "flex items-center gap-4 p-3 rounded-xl transition-all",
                  stepStatus[idx] === "running" && "bg-blue-500/20",
                  stepStatus[idx] === "done" && "bg-emerald-500/10"
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all",
                  stepStatus[idx] === "done" ? "bg-emerald-500" :
                  stepStatus[idx] === "running" ? "bg-blue-500" :
                  stepStatus[idx] === "error" ? "bg-red-500" :
                  "bg-white/10"
                )}>
                  {stepStatus[idx] === "done" && <CheckCircle className="w-5 h-5 text-white" />}
                  {stepStatus[idx] === "running" && <Loader2 className="w-5 h-5 text-white animate-spin" />}
                  {stepStatus[idx] === "error" && <XCircle className="w-5 h-5 text-white" />}
                  {stepStatus[idx] === "pending" && <span className="text-white/40 text-sm font-medium">{idx + 1}</span>}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={cn(
                    "text-sm font-medium truncate",
                    stepStatus[idx] === "done" ? "text-emerald-300" :
                    stepStatus[idx] === "running" ? "text-white" :
                    stepStatus[idx] === "error" ? "text-red-300" :
                    "text-white/40"
                  )}>
                    {step.name}
                  </p>
                  {stepStatus[idx] === "running" && (
                    <p className="text-xs text-blue-200 mt-0.5">{step.description}</p>
                  )}
                </div>
                {stepStatus[idx] === "error" && (
                  <button
                    onClick={() => retryStep(idx)}
                    className="text-sm text-red-300 hover:text-red-200 font-medium flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" /> Retry
                  </button>
                )}
              </motion.div>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <button
              onClick={onBack}
              className="px-6 py-2 text-white/60 hover:text-white text-sm transition-colors"
            >
              Cancel Generation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Banner Review Component (Step 7)
function BannerReview({
  banners, setBanners, onBack, onDeploy
}: {
  banners: BannerVariant[];
  setBanners: React.Dispatch<React.SetStateAction<BannerVariant[]>>;
  onBack: () => void;
  onDeploy: () => void;
}) {
  const [editingBanner, setEditingBanner] = useState<BannerVariant | null>(null);
  const [rejectingBanner, setRejectingBanner] = useState<BannerVariant | null>(null);
  const [selectedReason, setSelectedReason] = useState("");

  const updateBannerStatus = (id: string, status: "approved" | "rejected", reason?: string) => {
    setBanners(prev => prev.map(b => 
      b.id === id ? { ...b, status, rejectionReason: reason } : b
    ));
  };

  const approveAll = () => {
    setBanners(prev => prev.map(b => 
      b.tags.includes("Recommended") ? { ...b, status: "approved" } : b
    ));
  };

  const handleReject = () => {
    if (rejectingBanner && selectedReason) {
      updateBannerStatus(rejectingBanner.id, "rejected", selectedReason);
      setRejectingBanner(null);
      setSelectedReason("");
    }
  };

  const approvedCount = banners.filter(b => b.status === "approved").length;

  return (
    <div className="flex-1 flex overflow-hidden">
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="p-4 bg-white border-b flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Review Banners</h2>
            <p className="text-sm text-gray-500">{approvedCount}/{banners.length} approved</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={approveAll}
              className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-xl text-sm font-medium hover:bg-emerald-100 flex items-center gap-2"
            >
              <CheckCircle className="w-4 h-4" /> Approve Recommended
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-6 bg-gray-50">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {banners.map(banner => (
              <div
                key={banner.id}
                className={cn(
                  "bg-white rounded-2xl border-2 overflow-hidden transition-all shadow-sm hover:shadow-lg",
                  banner.status === "approved" ? "border-emerald-300 ring-2 ring-emerald-100" :
                  banner.status === "rejected" ? "border-red-300 opacity-60" :
                  "border-gray-200"
                )}
              >
                {/* Banner Preview - Product as Full Background */}
                <div className={cn(
                  "relative overflow-hidden",
                  banner.format.includes("1:1") ? "aspect-square" :
                  banner.format.includes("4:5") ? "aspect-[4/5]" :
                  banner.format.includes("9:16") ? "aspect-[9/16] max-h-[300px]" :
                  "aspect-video"
                )}>
                  {/* Product Image as Full Banner Background */}
                  <img 
                    src={banner.productImage || banner.image} 
                    alt={banner.productName || banner.headline} 
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Gradient Overlay for Text Readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  
                  {/* Promo Tag Badge */}
                  {banner.promoTag && (
                    <div className="absolute top-3 right-3 px-3 py-1.5 bg-red-600 text-white text-sm font-bold rounded-lg shadow-lg">
                      {banner.promoTag}
                    </div>
                  )}
                  
                  {/* Format & Style Badge */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1">
                    <span className="px-2 py-0.5 bg-black/50 backdrop-blur-sm text-white text-xs rounded-full">{banner.format.split(" ")[0]}</span>
                    {banner.style && (
                      <span className="px-2 py-0.5 bg-white/20 backdrop-blur-sm text-white text-xs rounded-full">{banner.style}</span>
                    )}
                  </div>
                  
                  {/* Banner Content - Bottom */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    {banner.productName && (
                      <p className="text-yellow-400 text-xs font-bold uppercase tracking-wider mb-1">{banner.productName}</p>
                    )}
                    <h3 className="font-black text-xl text-white leading-tight drop-shadow-lg">{banner.headline}</h3>
                    <p className="text-white/90 text-sm mt-1 line-clamp-2">{banner.subcopy}</p>
                    <button className="mt-3 px-4 py-2 bg-yellow-400 text-gray-900 rounded-full text-sm font-bold shadow-lg">
                      {banner.cta} →
                    </button>
                  </div>
                  
                  {/* Status Badge */}
                  {banner.status !== "pending" && (
                    <div className={cn(
                      "absolute top-12 right-3 w-8 h-8 rounded-full flex items-center justify-center shadow-lg",
                      banner.status === "approved" ? "bg-emerald-500" : "bg-red-500"
                    )}>
                      {banner.status === "approved" ? <Check className="w-5 h-5 text-white" /> : <X className="w-5 h-5 text-white" />}
                    </div>
                  )}
                </div>

                {/* Scores, Tags & Actions */}
                <div className="p-4 border-t bg-white">
                  {/* Product & Style Info */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-blue-500" />
                      <span className="text-sm font-medium">{banner.complianceScore || 90}%</span>
                      <span className="text-gray-300">|</span>
                      <TrendingUp className="w-4 h-4 text-emerald-500" />
                      <span className="text-sm font-medium">{banner.performanceScore || 85}%</span>
                    </div>
                  </div>
                  
                  {/* Tags */}
                  <div className="flex gap-1 flex-wrap mb-4">
                    {banner.tags.map((tag: string) => (
                      <span
                        key={tag}
                        className={cn(
                          "px-2 py-0.5 rounded-full text-xs font-medium",
                          tag === "Brand Safe" ? "bg-emerald-50 text-emerald-700" :
                          tag === "Recommended" ? "bg-blue-50 text-blue-700" :
                          tag === "Top Performer" ? "bg-purple-50 text-purple-700" :
                          tag === "High Engagement" ? "bg-orange-50 text-orange-700" :
                          "bg-gray-100 text-gray-700"
                        )}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  {banner.status === "pending" && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => updateBannerStatus(banner.id, "approved")}
                        className="flex-1 px-3 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 flex items-center justify-center gap-1"
                      >
                        <Check className="w-4 h-4" /> Approve
                      </button>
                      <button
                        onClick={() => setEditingBanner(banner)}
                        className="px-3 py-2 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setRejectingBanner(banner)}
                        className="px-3 py-2 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 text-red-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                  {banner.status === "rejected" && banner.rejectionReason && (
                    <p className="text-sm text-red-600">Rejected: {banner.rejectionReason}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t flex items-center justify-between">
          <button onClick={onBack} className="px-4 py-2 text-gray-600 hover:text-gray-900 font-medium flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <div className="flex gap-3">
            <button className="px-4 py-2 border border-gray-200 rounded-xl font-medium hover:bg-gray-50 flex items-center gap-2">
              <Download className="w-4 h-4" /> Download All
            </button>
            <button
              onClick={onDeploy}
              disabled={approvedCount === 0}
              className={cn(
                "px-6 py-2.5 rounded-xl font-medium flex items-center gap-2",
                approvedCount > 0 ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-gray-100 text-gray-400 cursor-not-allowed"
              )}
            >
              <Send className="w-4 h-4" /> Deploy ({approvedCount})
            </button>
          </div>
        </div>
      </div>

      {/* Edit Side Panel */}
      <AnimatePresence>
        {editingBanner && (
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            className="w-96 bg-white border-l flex flex-col"
          >
            <div className="p-4 border-b flex items-center justify-between">
              <h3 className="font-semibold">Edit Banner</h3>
              <button onClick={() => setEditingBanner(null)} className="p-1 hover:bg-gray-100 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-auto p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Headline</label>
                <input
                  type="text"
                  value={editingBanner.headline}
                  onChange={e => setEditingBanner({ ...editingBanner, headline: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subcopy</label>
                <textarea
                  value={editingBanner.subcopy}
                  onChange={e => setEditingBanner({ ...editingBanner, subcopy: e.target.value })}
                  rows={2}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">CTA</label>
                <input
                  type="text"
                  value={editingBanner.cta}
                  onChange={e => setEditingBanner({ ...editingBanner, cta: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="pt-4 space-y-2">
                <button className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 flex items-center justify-center gap-2">
                  <RefreshCw className="w-4 h-4" /> Regenerate Copy
                </button>
                <button className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 flex items-center justify-center gap-2">
                  <ImageIcon className="w-4 h-4" /> Regenerate Visual
                </button>
                {editingBanner.tags.includes("Needs Fix") && (
                  <button className="w-full px-4 py-2 bg-amber-50 text-amber-700 rounded-lg text-sm font-medium hover:bg-amber-100 flex items-center justify-center gap-2">
                    <Zap className="w-4 h-4" /> Auto-fix Compliance
                  </button>
                )}
              </div>
            </div>
            <div className="p-4 border-t">
              <button
                onClick={() => {
                  setBanners(prev => prev.map(b => b.id === editingBanner.id ? editingBanner : b));
                  setEditingBanner(null);
                }}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700"
              >
                Save Changes
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reject Modal */}
      <AnimatePresence>
        {rejectingBanner && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white rounded-2xl p-6 max-w-md mx-4 shadow-xl"
            >
              <h3 className="text-lg font-semibold mb-4">Reject Banner</h3>
              <p className="text-sm text-gray-600 mb-4">Select a reason for rejection:</p>
              <div className="space-y-2 mb-6">
                {rejectionReasons.map(reason => (
                  <button
                    key={reason}
                    onClick={() => setSelectedReason(reason)}
                    className={cn(
                      "w-full px-4 py-2 rounded-lg text-left text-sm font-medium transition-all",
                      selectedReason === reason ? "bg-red-100 text-red-700 border-2 border-red-300" : "bg-gray-50 hover:bg-gray-100"
                    )}
                  >
                    {reason}
                  </button>
                ))}
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => { setRejectingBanner(null); setSelectedReason(""); }}
                  className="flex-1 px-4 py-2 border border-gray-200 rounded-xl font-medium hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleReject}
                  disabled={!selectedReason}
                  className={cn(
                    "flex-1 px-4 py-2 rounded-xl font-medium",
                    selectedReason ? "bg-red-600 text-white hover:bg-red-700" : "bg-gray-100 text-gray-400 cursor-not-allowed"
                  )}
                >
                  Reject
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Deployment Success Component
function DeploymentSuccess({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex-1 flex items-center justify-center p-6">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-emerald-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Banners Deployed!</h2>
        <p className="text-gray-600 mb-8">Your creative assets have been successfully deployed and saved to the asset library.</p>
        <div className="flex flex-col gap-3">
          <button className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 flex items-center justify-center gap-2">
            <ExternalLink className="w-4 h-4" /> View in Asset Library
          </button>
          <button
            onClick={onReset}
            className="px-6 py-3 border border-gray-200 rounded-xl font-medium hover:bg-gray-50"
          >
            Create New Campaign
          </button>
        </div>
      </div>
    </div>
  );
}

// Main Hub Component
export default function CreativeGenerationHub() {
  const [currentStep, setCurrentStep] = useState(1);
  const [filters, setFilters] = useState({ 
    channel: "All Channels", 
    season: "All Seasons", 
    category: "All Categories", 
    offerType: "All Types" 
  });
  const [selectedSKUs, setSelectedSKUs] = useState<SKUData[]>([]);
  const [selectedSegment, setSelectedSegment] = useState<SegmentData | null>(null);
  const [selectedPromo, setSelectedPromo] = useState<PromoData | null>(null);
  const [brief, setBrief] = useState({ headline: "", subcopy: "", cta: "", additionalInput: "" });
  const [banners, setBanners] = useState<BannerVariant[]>([]);
  const [deployed, setDeployed] = useState(false);

  const steps = ["Filters", "SKUs", "Segment", "Promo", "Brief", "Generate", "Review"];

  const reset = () => {
    setCurrentStep(1);
    setFilters({ channel: "All Channels", season: "All Seasons", category: "All Categories", offerType: "All Types" });
    setSelectedSKUs([]);
    setSelectedSegment(null);
    setSelectedPromo(null);
    setBrief({ headline: "", subcopy: "", cta: "", additionalInput: "" });
    setBanners([]);
    setDeployed(false);
  };

  if (deployed) {
    return (
      <div className="h-full flex flex-col bg-gray-50">
        <StepIndicator currentStep={8} steps={steps} />
        <DeploymentSuccess onReset={reset} />
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <StepIndicator currentStep={currentStep} steps={steps} />
      
      {currentStep === 1 && (
        <GlobalFilters
          filters={filters}
          setFilters={setFilters}
          onContinue={() => setCurrentStep(2)}
        />
      )}
      
      {currentStep === 2 && (
        <SKUSelection
          filters={filters}
          selectedSKUs={selectedSKUs}
          setSelectedSKUs={setSelectedSKUs}
          onContinue={() => setCurrentStep(3)}
          onBack={() => setCurrentStep(1)}
        />
      )}
      
      {currentStep === 3 && (
        <SegmentSelection
          selectedSKUs={selectedSKUs}
          selectedSegment={selectedSegment}
          setSelectedSegment={setSelectedSegment}
          onContinue={() => setCurrentStep(4)}
          onBack={() => setCurrentStep(2)}
        />
      )}
      
      {currentStep === 4 && (
        <PromoSelection
          selectedSKUs={selectedSKUs}
          selectedSegment={selectedSegment}
          selectedPromo={selectedPromo}
          setSelectedPromo={setSelectedPromo}
          onContinue={() => setCurrentStep(5)}
          onBack={() => setCurrentStep(3)}
        />
      )}
      
      {currentStep === 5 && (
        <CreativeBrief
          selectedSKUs={selectedSKUs}
          selectedSegment={selectedSegment}
          selectedPromo={selectedPromo}
          brief={brief}
          setBrief={setBrief}
          onContinue={() => setCurrentStep(6)}
          onBack={() => setCurrentStep(4)}
        />
      )}
      
      {currentStep === 6 && (
        <AgentExecution
          selectedSKUs={selectedSKUs}
          selectedSegment={selectedSegment}
          selectedPromo={selectedPromo}
          brief={brief}
          onComplete={(generatedBanners) => {
            setBanners(generatedBanners);
            setCurrentStep(7);
          }}
          onBack={() => setCurrentStep(5)}
        />
      )}
      
      {currentStep === 7 && (
        <BannerReview
          banners={banners}
          setBanners={setBanners}
          onBack={() => setCurrentStep(5)}
          onDeploy={() => setDeployed(true)}
        />
      )}
    </div>
  );
}
