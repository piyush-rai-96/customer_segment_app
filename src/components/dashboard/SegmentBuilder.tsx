"use client";

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users, Filter, Save, X, ChevronRight, ChevronDown, ChevronUp,
  Plus, Trash2, Sparkles, Bot, AlertTriangle, CheckCircle, TrendingUp,
  TrendingDown, ShoppingCart, Calendar, Target, Layers, BarChart3,
  Activity, Zap, RefreshCw, Info, Store, Globe, Building2, Clock,
  DollarSign, Percent, Star, ArrowRight, Check, Loader2, MapPin,
  Package, Heart, Eye, Wand2, ArrowUpRight, CircleDot, Minus
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

interface FilterState {
  channel: string[];
  categories: string[];
  subCategories: string[];
  duration: string;
  region: string[];
}

interface SegmentationType {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  borderColor: string;
  buckets: SegmentBucket[];
}

interface SegmentBucket {
  id: string;
  name: string;
  description: string;
}

interface SavedSegment {
  id: string;
  name: string;
  description: string;
  filters: FilterState;
  selectedTypes: string[];
  selectedBuckets: Record<string, string[]>;
  logic: "AND" | "OR";
  size: number;
  percentage: number;
  createdAt: Date;
  trend: number;
}

// ============================================================================
// MOCK DATA
// ============================================================================

const channelOptions = [
  { id: "store", label: "Store", icon: Store },
  { id: "online", label: "Online", icon: Globe },
  { id: "omni", label: "Omnichannel", icon: Layers },
];

const categoryOptions = [
  { id: "electronics", label: "Electronics", subCategories: ["Smartphones", "Laptops", "Audio", "Wearables", "Gaming"] },
  { id: "apparel", label: "Apparel", subCategories: ["Men's Wear", "Women's Wear", "Kids", "Activewear", "Accessories"] },
  { id: "beauty", label: "Beauty", subCategories: ["Skincare", "Makeup", "Haircare", "Fragrance", "Tools"] },
  { id: "grocery", label: "Grocery", subCategories: ["Fresh", "Pantry", "Beverages", "Snacks", "Organic"] },
  { id: "home", label: "Home & Garden", subCategories: ["Furniture", "Decor", "Kitchen", "Garden", "Storage"] },
  { id: "sports", label: "Sports & Outdoors", subCategories: ["Fitness", "Outdoor", "Team Sports", "Water Sports", "Camping"] },
];

const durationOptions = [
  { id: "30", label: "Last 30 Days" },
  { id: "90", label: "Last 90 Days" },
  { id: "180", label: "Last 180 Days" },
  { id: "365", label: "Last 365 Days" },
];

const regionOptions = [
  { id: "north", label: "North" },
  { id: "south", label: "South" },
  { id: "east", label: "East" },
  { id: "west", label: "West" },
  { id: "central", label: "Central" },
];

const segmentationTypes: SegmentationType[] = [
  {
    id: "rfm",
    name: "RFM Analysis",
    description: "Segment by Recency, Frequency & Monetary value",
    icon: BarChart3,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    buckets: [
      { id: "champions", name: "Champions", description: "Best customers - recent, frequent, high spenders" },
      { id: "loyal", name: "Loyal Customers", description: "Regular buyers with good frequency" },
      { id: "potential", name: "Potential Loyalists", description: "Recent customers with potential" },
      { id: "new", name: "New Customers", description: "Recently acquired, low frequency" },
      { id: "at-risk", name: "At Risk", description: "Were good customers, haven't purchased recently" },
      { id: "hibernating", name: "Hibernating", description: "Low recency, frequency, and monetary" },
    ],
  },
  {
    id: "lifecycle",
    name: "Lifecycle Stage",
    description: "Based on customer journey position",
    icon: Activity,
    color: "text-emerald-600",
    bgColor: "bg-emerald-50",
    borderColor: "border-emerald-200",
    buckets: [
      { id: "new", name: "New", description: "First 30 days since first purchase" },
      { id: "active", name: "Active", description: "Purchased within expected cycle" },
      { id: "lapsing", name: "Lapsing", description: "Overdue for next purchase" },
      { id: "dormant", name: "Dormant", description: "No activity for extended period" },
      { id: "reactivated", name: "Reactivated", description: "Returned after dormancy" },
    ],
  },
  {
    id: "value-tier",
    name: "Value Tier",
    description: "Customer lifetime value classification",
    icon: Star,
    color: "text-amber-600",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200",
    buckets: [
      { id: "high", name: "High Value", description: "Top 20% by lifetime value" },
      { id: "mid", name: "Mid Value", description: "Middle 50% by lifetime value" },
      { id: "low", name: "Low Value", description: "Bottom 30% by lifetime value" },
    ],
  },
  {
    id: "promo-sensitivity",
    name: "Promo Sensitivity",
    description: "Response to promotional offers",
    icon: Percent,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
    buckets: [
      { id: "non-promo", name: "Non-Promo", description: "Rarely uses promotions (<10%)" },
      { id: "light-promo", name: "Light-Promo", description: "Occasional promo usage (10-40%)" },
      { id: "promo-driven", name: "Promo-Driven", description: "Heavy promo reliance (>40%)" },
    ],
  },
  {
    id: "channel-preference",
    name: "Channel Preference",
    description: "Preferred shopping channel",
    icon: Globe,
    color: "text-cyan-600",
    bgColor: "bg-cyan-50",
    borderColor: "border-cyan-200",
    buckets: [
      { id: "store-first", name: "Store-First", description: ">70% purchases in-store" },
      { id: "online-first", name: "Online-First", description: ">70% purchases online" },
      { id: "omnichannel", name: "Omnichannel", description: "Balanced across channels" },
    ],
  },
  {
    id: "category-affinity",
    name: "Category Affinity",
    description: "Product category preferences",
    icon: Package,
    color: "text-rose-600",
    bgColor: "bg-rose-50",
    borderColor: "border-rose-200",
    buckets: [
      { id: "single-category", name: "Single Category", description: "Focused on one category" },
      { id: "multi-category", name: "Multi-Category", description: "Shops across 2-3 categories" },
      { id: "cross-category", name: "Cross-Category", description: "Shops 4+ categories" },
    ],
  },
];

// Initial saved segments
const initialSavedSegments: SavedSegment[] = [
  {
    id: "seg-1",
    name: "High-Value Promo Seekers",
    description: "Premium customers who respond well to promotions",
    filters: { channel: ["online"], categories: ["electronics"], subCategories: [], duration: "90", region: [] },
    selectedTypes: ["value-tier", "promo-sensitivity"],
    selectedBuckets: { "value-tier": ["high"], "promo-sensitivity": ["promo-driven"] },
    logic: "AND",
    size: 45200,
    percentage: 8.7,
    createdAt: new Date("2024-01-10"),
    trend: 4.2,
  },
  {
    id: "seg-2",
    name: "At-Risk Loyalists",
    description: "Previously loyal customers showing signs of churn",
    filters: { channel: [], categories: [], subCategories: [], duration: "180", region: [] },
    selectedTypes: ["lifecycle", "rfm"],
    selectedBuckets: { "lifecycle": ["lapsing"], "rfm": ["at-risk", "loyal"] },
    logic: "AND",
    size: 28400,
    percentage: 5.5,
    createdAt: new Date("2024-01-08"),
    trend: -2.1,
  },
];

// ============================================================================
// HELPER COMPONENTS
// ============================================================================

// Filter Chip Component
const FilterChip = ({ label, onRemove }: { label: string; onRemove: () => void }) => (
  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-full text-sm text-gray-700 shadow-sm">
    {label}
    <button onClick={onRemove} className="hover:bg-gray-100 rounded-full p-0.5">
      <X className="w-3 h-3 text-gray-400" />
    </button>
  </span>
);

// Customer Base Preview
const CustomerBasePreview = ({ filters, customerCount }: { filters: FilterState; customerCount: number }) => {
  const channelText = filters.channel.length > 0 
    ? filters.channel.map(c => channelOptions.find(o => o.id === c)?.label).join(", ")
    : "All Channels";
  const categoryText = filters.categories.length > 0
    ? `${filters.categories.length} categories`
    : "All Categories";
  const durationText = durationOptions.find(d => d.id === filters.duration)?.label || "Last 90 Days";

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-4 p-4 bg-gradient-to-r from-primary/5 to-primary/10 rounded-xl border border-primary/20"
    >
      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
        <Users className="w-6 h-6 text-primary" />
      </div>
      <div className="flex-1">
        <p className="text-sm text-gray-600">
          <span className="font-semibold text-gray-900">{(customerCount / 1000000).toFixed(1)}M</span> customers across{" "}
          <span className="font-medium text-gray-800">{categoryText}</span> in{" "}
          <span className="font-medium text-gray-800">{channelText}</span> over{" "}
          <span className="font-medium text-gray-800">{durationText.toLowerCase()}</span>
        </p>
      </div>
      <div className="flex items-center gap-2 text-emerald-600">
        <TrendingUp className="w-4 h-4" />
        <span className="text-sm font-medium">+2.3% WoW</span>
      </div>
    </motion.div>
  );
};

// Segmentation Type Card
const SegmentationTypeCard = ({
  type,
  isSelected,
  onToggle,
}: {
  type: SegmentationType;
  isSelected: boolean;
  onToggle: () => void;
}) => {
  const Icon = type.icon;
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onToggle}
      className={cn(
        "relative p-4 rounded-xl border-2 text-left transition-all w-full",
        isSelected
          ? `${type.borderColor} ${type.bgColor} shadow-md`
          : "border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm"
      )}
    >
      {isSelected && (
        <div className="absolute top-3 right-3">
          <div className={cn("w-5 h-5 rounded-full flex items-center justify-center", type.bgColor)}>
            <Check className={cn("w-3 h-3", type.color)} />
          </div>
        </div>
      )}
      <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center mb-3", type.bgColor)}>
        <Icon className={cn("w-5 h-5", type.color)} />
      </div>
      <h3 className="font-semibold text-gray-900 text-sm mb-1">{type.name}</h3>
      <p className="text-xs text-gray-500 line-clamp-2">{type.description}</p>
    </motion.button>
  );
};

// Bucket Selection Card
const BucketSelectionCard = ({
  type,
  selectedBuckets,
  onToggleBucket,
}: {
  type: SegmentationType;
  selectedBuckets: string[];
  onToggleBucket: (bucketId: string) => void;
}) => {
  const Icon = type.icon;
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("rounded-xl border-2 overflow-hidden", type.borderColor)}
    >
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={cn("w-full flex items-center justify-between p-4", type.bgColor)}
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-white/80 flex items-center justify-center">
            <Icon className={cn("w-4 h-4", type.color)} />
          </div>
          <div className="text-left">
            <h3 className="font-semibold text-gray-900 text-sm">{type.name}</h3>
            <p className="text-xs text-gray-500">
              {selectedBuckets.length} of {type.buckets.length} selected
            </p>
          </div>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-5 h-5 text-gray-400" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-400" />
        )}
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <div className="p-4 bg-white grid grid-cols-2 md:grid-cols-3 gap-2">
              {type.buckets.map((bucket) => {
                const isSelected = selectedBuckets.includes(bucket.id);
                return (
                  <button
                    key={bucket.id}
                    onClick={() => onToggleBucket(bucket.id)}
                    className={cn(
                      "p-3 rounded-lg border-2 text-left transition-all",
                      isSelected
                        ? `${type.borderColor} ${type.bgColor}`
                        : "border-gray-100 hover:border-gray-200"
                    )}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <div className={cn(
                        "w-4 h-4 rounded-full border-2 flex items-center justify-center",
                        isSelected ? type.borderColor : "border-gray-300"
                      )}>
                        {isSelected && <div className={cn("w-2 h-2 rounded-full", type.bgColor.replace("bg-", "bg-").replace("-50", "-500"))} />}
                      </div>
                      <span className="font-medium text-sm text-gray-900">{bucket.name}</span>
                    </div>
                    <p className="text-xs text-gray-500 line-clamp-2 ml-6">{bucket.description}</p>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// Logic Toggle
const LogicToggle = ({ logic, onChange }: { logic: "AND" | "OR"; onChange: (l: "AND" | "OR") => void }) => (
  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
    <span className="text-sm text-gray-600">Combine selected traits:</span>
    <div className="flex items-center bg-white rounded-lg border border-gray-200 p-1">
      <button
        onClick={() => onChange("AND")}
        className={cn(
          "px-4 py-2 rounded-md text-sm font-medium transition-all",
          logic === "AND"
            ? "bg-primary text-white shadow-sm"
            : "text-gray-600 hover:bg-gray-50"
        )}
      >
        Match ALL (AND)
      </button>
      <button
        onClick={() => onChange("OR")}
        className={cn(
          "px-4 py-2 rounded-md text-sm font-medium transition-all",
          logic === "OR"
            ? "bg-primary text-white shadow-sm"
            : "text-gray-600 hover:bg-gray-50"
        )}
      >
        Match ANY (OR)
      </button>
    </div>
  </div>
);

// Natural Language Summary
const NaturalLanguageSummary = ({
  selectedTypes,
  selectedBuckets,
  logic,
}: {
  selectedTypes: string[];
  selectedBuckets: Record<string, string[]>;
  logic: "AND" | "OR";
}) => {
  const parts: string[] = [];
  
  selectedTypes.forEach((typeId) => {
    const type = segmentationTypes.find((t) => t.id === typeId);
    const buckets = selectedBuckets[typeId] || [];
    if (type && buckets.length > 0) {
      const bucketNames = buckets.map((b) => type.buckets.find((tb) => tb.id === b)?.name).filter(Boolean);
      if (bucketNames.length > 0) {
        parts.push(`${bucketNames.join(" or ")} (${type.name})`);
      }
    }
  });

  if (parts.length === 0) {
    return (
      <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
        <p className="text-sm text-gray-500 italic">Select segmentation types and buckets to see your segment definition...</p>
      </div>
    );
  }

  const connector = logic === "AND" ? " AND " : " OR ";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 bg-gradient-to-r from-violet-50 to-purple-50 rounded-xl border border-violet-200"
    >
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg bg-violet-100 flex items-center justify-center flex-shrink-0">
          <Wand2 className="w-4 h-4 text-violet-600" />
        </div>
        <div>
          <p className="text-xs text-violet-600 font-medium mb-1">AI-Generated Segment Definition</p>
          <p className="text-sm text-gray-800">
            Creating segment of customers who are{" "}
            <span className="font-semibold text-violet-700">{parts.join(connector)}</span>
          </p>
        </div>
      </div>
    </motion.div>
  );
};

// Segment Preview Panel
const SegmentPreviewPanel = ({
  selectedTypes,
  selectedBuckets,
  logic,
}: {
  selectedTypes: string[];
  selectedBuckets: Record<string, string[]>;
  logic: "AND" | "OR";
}) => {
  // Calculate mock preview data based on selections
  const hasSelections = selectedTypes.some((t) => (selectedBuckets[t] || []).length > 0);
  
  if (!hasSelections) {
    return (
      <div className="p-8 bg-gray-50 rounded-xl border border-gray-200 text-center">
        <Eye className="w-10 h-10 text-gray-300 mx-auto mb-3" />
        <p className="text-sm text-gray-500">Select buckets to preview your segment</p>
      </div>
    );
  }

  // Mock calculations
  const bucketCount = Object.values(selectedBuckets).flat().length;
  const baseSize = logic === "AND" ? 520000 / bucketCount : 520000 * Math.min(bucketCount, 3) / 3;
  const percentage = logic === "AND" ? 18 / bucketCount : Math.min(18 * bucketCount / 2, 45);
  const trend = Math.random() > 0.5 ? 4.2 : -2.1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {/* Size Card */}
      <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">Segment Preview</h3>
          <div className={cn(
            "flex items-center gap-1 text-sm font-medium",
            trend > 0 ? "text-emerald-600" : "text-red-500"
          )}>
            {trend > 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            {trend > 0 ? "+" : ""}{trend}% WoW
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <p className="text-2xl font-bold text-blue-700">{(baseSize / 1000).toFixed(0)}K</p>
            <p className="text-xs text-blue-600">Estimated Size</p>
          </div>
          <div className="p-4 bg-emerald-50 rounded-lg">
            <p className="text-2xl font-bold text-emerald-700">~{percentage.toFixed(0)}%</p>
            <p className="text-xs text-emerald-600">of Active Customers</p>
          </div>
        </div>
      </div>

      {/* Key Traits */}
      <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm">
        <h4 className="font-medium text-gray-900 text-sm mb-3">Key Traits</h4>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Avg Order Value</span>
            <span className="font-medium text-gray-900">$127.50</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Promo Usage Rate</span>
            <span className="font-medium text-gray-900">42%</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Online Mix</span>
            <span className="font-medium text-gray-900">65%</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Top Category</span>
            <span className="font-medium text-gray-900">Electronics</span>
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
        <div className="flex items-start gap-2">
          <Sparkles className="w-4 h-4 text-amber-600 mt-0.5" />
          <div>
            <p className="text-xs font-medium text-amber-700 mb-1">AI Insight</p>
            <p className="text-xs text-amber-800">
              This segment shows high engagement with flash sales. Consider targeting with time-limited offers for best results.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Saved Segment Card
const SavedSegmentCard = ({
  segment,
  onSelect,
  onDelete,
}: {
  segment: SavedSegment;
  onSelect: () => void;
  onDelete: () => void;
}) => (
  <motion.div
    whileHover={{ scale: 1.01 }}
    className="p-4 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all"
  >
    <div className="flex items-start justify-between mb-3">
      <div>
        <h3 className="font-semibold text-gray-900 text-sm">{segment.name}</h3>
        <p className="text-xs text-gray-500 mt-0.5">{segment.description}</p>
      </div>
      <div className={cn(
        "flex items-center gap-1 text-xs font-medium",
        segment.trend > 0 ? "text-emerald-600" : "text-red-500"
      )}>
        {segment.trend > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
        {segment.trend > 0 ? "+" : ""}{segment.trend}%
      </div>
    </div>
    
    <div className="flex items-center gap-4 mb-3">
      <div className="flex items-center gap-1.5">
        <Users className="w-3.5 h-3.5 text-gray-400" />
        <span className="text-sm font-medium text-gray-700">{(segment.size / 1000).toFixed(0)}K</span>
      </div>
      <div className="flex items-center gap-1.5">
        <Percent className="w-3.5 h-3.5 text-gray-400" />
        <span className="text-sm text-gray-600">{segment.percentage}%</span>
      </div>
    </div>

    <div className="flex flex-wrap gap-1.5 mb-3">
      {segment.selectedTypes.map((typeId) => {
        const type = segmentationTypes.find((t) => t.id === typeId);
        return type ? (
          <span key={typeId} className={cn("px-2 py-0.5 rounded-full text-xs font-medium", type.bgColor, type.color)}>
            {type.name}
          </span>
        ) : null;
      })}
    </div>

    <div className="flex items-center gap-2">
      <Button size="sm" variant="outline" className="flex-1" onClick={onSelect}>
        <Eye className="w-3.5 h-3.5 mr-1.5" />
        View
      </Button>
      <Button size="sm" variant="ghost" className="text-red-500 hover:text-red-600 hover:bg-red-50" onClick={onDelete}>
        <Trash2 className="w-3.5 h-3.5" />
      </Button>
    </div>
  </motion.div>
);

// Save Modal
const SaveModal = ({
  isOpen,
  onClose,
  onSave,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string, description: string) => void;
}) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((r) => setTimeout(r, 1500));
    onSave(name, description);
    setIsSaving(false);
    setName("");
    setDescription("");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Save className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Save Segment Rule</h2>
            <p className="text-sm text-gray-500">This segment will be available across all workflows</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Segment Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., High-Value Promo Seekers"
              className="w-full text-sm border border-gray-200 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the purpose of this segment..."
              rows={3}
              className="w-full text-sm border border-gray-200 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none resize-none"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 mt-6">
          <Button variant="outline" className="flex-1" onClick={onClose} disabled={isSaving}>
            Cancel
          </Button>
          <Button className="flex-1" onClick={handleSave} disabled={!name.trim() || isSaving}>
            {isSaving ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save Segment
              </>
            )}
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================

interface SegmentBuilderProps {
  onSegmentSaved?: (segment: SavedSegment) => void;
}

export default function SegmentBuilder({ onSegmentSaved }: SegmentBuilderProps) {
  // Filter State
  const [filters, setFilters] = useState<FilterState>({
    channel: [],
    categories: [],
    subCategories: [],
    duration: "90",
    region: [],
  });

  // Segmentation State
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedBuckets, setSelectedBuckets] = useState<Record<string, string[]>>({});
  const [logic, setLogic] = useState<"AND" | "OR">("AND");

  // UI State
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const [savedSegments, setSavedSegments] = useState<SavedSegment[]>(initialSavedSegments);
  const [showFilters, setShowFilters] = useState(true);

  // Calculate customer count based on filters
  const customerCount = useMemo(() => {
    let base = 5200000;
    if (filters.channel.length > 0) base *= 0.6;
    if (filters.categories.length > 0) base *= (0.3 * filters.categories.length);
    if (filters.region.length > 0) base *= (0.25 * filters.region.length);
    return Math.max(base, 100000);
  }, [filters]);

  // Handlers
  const toggleFilter = (type: keyof FilterState, value: string) => {
    setFilters((prev) => {
      const current = prev[type] as string[];
      if (current.includes(value)) {
        return { ...prev, [type]: current.filter((v) => v !== value) };
      }
      return { ...prev, [type]: [...current, value] };
    });
  };

  const clearAllFilters = () => {
    setFilters({
      channel: [],
      categories: [],
      subCategories: [],
      duration: "90",
      region: [],
    });
  };

  const toggleSegmentationType = (typeId: string) => {
    setSelectedTypes((prev) => {
      if (prev.includes(typeId)) {
        const newBuckets = { ...selectedBuckets };
        delete newBuckets[typeId];
        setSelectedBuckets(newBuckets);
        return prev.filter((t) => t !== typeId);
      }
      return [...prev, typeId];
    });
  };

  const toggleBucket = (typeId: string, bucketId: string) => {
    setSelectedBuckets((prev) => {
      const current = prev[typeId] || [];
      if (current.includes(bucketId)) {
        return { ...prev, [typeId]: current.filter((b) => b !== bucketId) };
      }
      return { ...prev, [typeId]: [...current, bucketId] };
    });
  };

  const handleSaveSegment = (name: string, description: string) => {
    const bucketCount = Object.values(selectedBuckets).flat().length;
    const newSegment: SavedSegment = {
      id: `seg-${Date.now()}`,
      name,
      description,
      filters,
      selectedTypes,
      selectedBuckets,
      logic,
      size: logic === "AND" ? 520000 / bucketCount : 520000 * Math.min(bucketCount, 3) / 3,
      percentage: logic === "AND" ? 18 / bucketCount : Math.min(18 * bucketCount / 2, 45),
      createdAt: new Date(),
      trend: Math.random() > 0.5 ? 4.2 : -2.1,
    };
    setSavedSegments((prev) => [newSegment, ...prev]);
    setIsSaveModalOpen(false);
    onSegmentSaved?.(newSegment);

    // Reset form
    setSelectedTypes([]);
    setSelectedBuckets({});
  };

  const handleDeleteSegment = (segmentId: string) => {
    setSavedSegments((prev) => prev.filter((s) => s.id !== segmentId));
  };

  const hasActiveFilters = filters.channel.length > 0 || filters.categories.length > 0 || filters.region.length > 0;
  const canSave = selectedTypes.some((t) => (selectedBuckets[t] || []).length > 0);

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      <div className="max-w-[1600px] mx-auto px-6 py-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">
                Create Customer Segment
              </h1>
              <p className="text-[14px] text-gray-500 mt-1">
                Define your target audience using AI-powered segmentation
              </p>
            </div>
            <Button
              onClick={() => setIsSaveModalOpen(true)}
              disabled={!canSave}
              className="shadow-lg"
            >
              <Save className="w-4 h-4 mr-2" />
              Save Segment Rule
            </Button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content - Left 2 Columns */}
          <div className="lg:col-span-2 space-y-6">
            {/* 1️⃣ Global Filter Bar */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
            >
              <Card className="shadow-sm">
                <CardContent className="p-0">
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                        <Filter className="w-4 h-4 text-gray-600" />
                      </div>
                      <div className="text-left">
                        <h2 className="font-semibold text-gray-900 text-sm">Define Customer Universe</h2>
                        <p className="text-xs text-gray-500">Filter by channel, category, duration & region</p>
                      </div>
                    </div>
                    {showFilters ? (
                      <ChevronUp className="w-5 h-5 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    )}
                  </button>

                  <AnimatePresence>
                    {showFilters && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="p-4 pt-0 space-y-4">
                          {/* Channel Filter */}
                          <div>
                            <label className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2 block">Channel</label>
                            <div className="flex flex-wrap gap-2">
                              {channelOptions.map((opt) => {
                                const Icon = opt.icon;
                                const isSelected = filters.channel.includes(opt.id);
                                return (
                                  <button
                                    key={opt.id}
                                    onClick={() => toggleFilter("channel", opt.id)}
                                    className={cn(
                                      "flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all",
                                      isSelected
                                        ? "border-primary bg-primary/5 text-primary"
                                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                                    )}
                                  >
                                    <Icon className="w-4 h-4" />
                                    <span className="text-sm font-medium">{opt.label}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Category Filter */}
                          <div>
                            <label className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2 block">Category</label>
                            <div className="flex flex-wrap gap-2">
                              {categoryOptions.map((cat) => {
                                const isSelected = filters.categories.includes(cat.id);
                                return (
                                  <button
                                    key={cat.id}
                                    onClick={() => toggleFilter("categories", cat.id)}
                                    className={cn(
                                      "px-4 py-2 rounded-lg border-2 text-sm font-medium transition-all",
                                      isSelected
                                        ? "border-primary bg-primary/5 text-primary"
                                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                                    )}
                                  >
                                    {cat.label}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Duration & Region */}
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2 block">Duration</label>
                              <select
                                value={filters.duration}
                                onChange={(e) => setFilters((prev) => ({ ...prev, duration: e.target.value }))}
                                className="w-full text-sm border border-gray-200 rounded-lg px-4 py-2.5 bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                              >
                                {durationOptions.map((opt) => (
                                  <option key={opt.id} value={opt.id}>{opt.label}</option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <label className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2 block">Region</label>
                              <div className="flex flex-wrap gap-1.5">
                                {regionOptions.map((reg) => {
                                  const isSelected = filters.region.includes(reg.id);
                                  return (
                                    <button
                                      key={reg.id}
                                      onClick={() => toggleFilter("region", reg.id)}
                                      className={cn(
                                        "px-3 py-1.5 rounded-full text-xs font-medium transition-all",
                                        isSelected
                                          ? "bg-primary text-white"
                                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                      )}
                                    >
                                      {reg.label}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          </div>

                          {/* Filter Chips & Clear */}
                          {hasActiveFilters && (
                            <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
                              <span className="text-xs text-gray-500">Active:</span>
                              <div className="flex flex-wrap gap-2 flex-1">
                                {filters.channel.map((c) => (
                                  <FilterChip
                                    key={c}
                                    label={channelOptions.find((o) => o.id === c)?.label || c}
                                    onRemove={() => toggleFilter("channel", c)}
                                  />
                                ))}
                                {filters.categories.map((c) => (
                                  <FilterChip
                                    key={c}
                                    label={categoryOptions.find((o) => o.id === c)?.label || c}
                                    onRemove={() => toggleFilter("categories", c)}
                                  />
                                ))}
                                {filters.region.map((r) => (
                                  <FilterChip
                                    key={r}
                                    label={regionOptions.find((o) => o.id === r)?.label || r}
                                    onRemove={() => toggleFilter("region", r)}
                                  />
                                ))}
                              </div>
                              <Button variant="ghost" size="sm" onClick={clearAllFilters} className="text-gray-500">
                                Clear All
                              </Button>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>

              {/* Customer Base Preview */}
              <div className="mt-4">
                <CustomerBasePreview filters={filters} customerCount={customerCount} />
              </div>
            </motion.section>

            {/* 2️⃣ Segment Definition Panel */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="mb-4">
                <h2 className="text-[11px] font-semibold text-gray-400 uppercase tracking-[0.1em]">
                  Choose Segmentation Types
                </h2>
                <p className="text-[13px] text-gray-500 mt-1">
                  Select one or more segmentation models
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {segmentationTypes.map((type) => (
                  <SegmentationTypeCard
                    key={type.id}
                    type={type}
                    isSelected={selectedTypes.includes(type.id)}
                    onToggle={() => toggleSegmentationType(type.id)}
                  />
                ))}
              </div>
            </motion.section>

            {/* 3️⃣ Bucket Selection */}
            {selectedTypes.length > 0 && (
              <motion.section
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
              >
                <div className="mb-4">
                  <h2 className="text-[11px] font-semibold text-gray-400 uppercase tracking-[0.1em]">
                    Select Segment Buckets
                  </h2>
                  <p className="text-[13px] text-gray-500 mt-1">
                    Choose which customer groups to include
                  </p>
                </div>

                <div className="space-y-4">
                  {selectedTypes.map((typeId) => {
                    const type = segmentationTypes.find((t) => t.id === typeId);
                    if (!type) return null;
                    return (
                      <BucketSelectionCard
                        key={typeId}
                        type={type}
                        selectedBuckets={selectedBuckets[typeId] || []}
                        onToggleBucket={(bucketId) => toggleBucket(typeId, bucketId)}
                      />
                    );
                  })}
                </div>
              </motion.section>
            )}

            {/* 4️⃣ Logic Configuration */}
            {selectedTypes.length > 1 && (
              <motion.section
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <LogicToggle logic={logic} onChange={setLogic} />
              </motion.section>
            )}

            {/* 5️⃣ Natural Language Summary */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
            >
              <NaturalLanguageSummary
                selectedTypes={selectedTypes}
                selectedBuckets={selectedBuckets}
                logic={logic}
              />
            </motion.section>
          </div>

          {/* Right Column - Preview & Saved Segments */}
          <div className="space-y-6">
            {/* Segment Preview */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="mb-4">
                <h2 className="text-[11px] font-semibold text-gray-400 uppercase tracking-[0.1em]">
                  Segment Preview
                </h2>
              </div>
              <SegmentPreviewPanel
                selectedTypes={selectedTypes}
                selectedBuckets={selectedBuckets}
                logic={logic}
              />
            </motion.section>

            {/* Saved Segments */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-[11px] font-semibold text-gray-400 uppercase tracking-[0.1em]">
                  Saved Segments ({savedSegments.length})
                </h2>
              </div>
              <div className="space-y-3">
                {savedSegments.map((segment) => (
                  <SavedSegmentCard
                    key={segment.id}
                    segment={segment}
                    onSelect={() => {
                      setFilters(segment.filters);
                      setSelectedTypes(segment.selectedTypes);
                      setSelectedBuckets(segment.selectedBuckets);
                      setLogic(segment.logic);
                    }}
                    onDelete={() => handleDeleteSegment(segment.id)}
                  />
                ))}
                {savedSegments.length === 0 && (
                  <div className="p-8 bg-gray-50 rounded-xl border border-gray-200 text-center">
                    <Target className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                    <p className="text-sm text-gray-500">No saved segments yet</p>
                  </div>
                )}
              </div>
            </motion.section>

            {/* Where Segments Are Used */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border border-gray-200">
                <h3 className="font-semibold text-gray-900 text-sm mb-3">Segments Power Your Workflows</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Target className="w-4 h-4 text-blue-500" />
                    <span>Promo Recommendation Hub</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Sparkles className="w-4 h-4 text-purple-500" />
                    <span>Campaign Asset Generator</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <BarChart3 className="w-4 h-4 text-emerald-500" />
                    <span>Performance Analytics</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Bot className="w-4 h-4 text-amber-500" />
                    <span>AI Monitoring & Alerts</span>
                  </div>
                </div>
              </div>
            </motion.section>
          </div>
        </div>
      </div>

      {/* Save Modal */}
      <SaveModal
        isOpen={isSaveModalOpen}
        onClose={() => setIsSaveModalOpen(false)}
        onSave={handleSaveSegment}
      />
    </div>
  );
}
