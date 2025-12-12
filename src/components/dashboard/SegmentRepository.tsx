"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users, Search, Filter, Save, X, ChevronRight, ChevronDown, ChevronUp,
  Plus, Trash2, Sparkles, Bot, AlertTriangle, CheckCircle, TrendingUp,
  TrendingDown, Edit3, Copy, MoreVertical, Clock, User, History,
  Shield, Star, RefreshCw, Eye, Loader2, AlertCircle, Check,
  BarChart3, Activity, Percent, Globe, Package, Target, Zap, Layers,
  ArrowRight, FileText, Calendar, Lock, Unlock, GitBranch, Archive,
  Store, Wand2
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Helper to format dates consistently (avoids hydration mismatch)
const formatDate = (date: Date): string => {
  const d = new Date(date);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
};

const formatTime = (date: Date): string => {
  const d = new Date(date);
  const hours = d.getHours();
  const minutes = d.getMinutes().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
};

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

interface SegmentRule {
  id: string;
  name: string;
  description: string;
  version: number;
  isDefault: boolean;
  isLocked: boolean;
  status: "active" | "draft" | "archived";
  segmentTypes: string[];
  buckets: Record<string, string[]>;
  logic: "AND" | "OR";
  filters: {
    channel: string[];
    categories: string[];
    duration: string;
    region: string[];
  };
  metrics: {
    size: number;
    percentage: number;
    avgOrderValue: number;
    promoUsage: number;
    trend: number;
  };
  usedIn: string[];
  createdBy: string;
  createdAt: Date;
  lastModifiedBy: string;
  lastModifiedAt: Date;
  versionHistory: VersionEntry[];
}

interface VersionEntry {
  version: number;
  modifiedBy: string;
  modifiedAt: Date;
  changes: string;
}

// ============================================================================
// MOCK DATA
// ============================================================================

const segmentTypeLabels: Record<string, { name: string; color: string; bgColor: string; icon: React.ElementType }> = {
  "rfm": { name: "RFM", color: "text-blue-600", bgColor: "bg-blue-50", icon: BarChart3 },
  "lifecycle": { name: "Lifecycle", color: "text-emerald-600", bgColor: "bg-emerald-50", icon: Activity },
  "value-tier": { name: "Value Tier", color: "text-amber-600", bgColor: "bg-amber-50", icon: Star },
  "promo-sensitivity": { name: "Promo Sensitivity", color: "text-purple-600", bgColor: "bg-purple-50", icon: Percent },
  "channel-preference": { name: "Channel", color: "text-cyan-600", bgColor: "bg-cyan-50", icon: Globe },
  "category-affinity": { name: "Category", color: "text-rose-600", bgColor: "bg-rose-50", icon: Package },
};

const initialSegmentRules: SegmentRule[] = [
  {
    id: "seg-001",
    name: "High Value Promo Responders",
    description: "Premium customers who actively engage with promotional offers and drive significant revenue",
    version: 3,
    isDefault: true,
    isLocked: false,
    status: "active",
    segmentTypes: ["value-tier", "promo-sensitivity"],
    buckets: { "value-tier": ["high"], "promo-sensitivity": ["promo-driven"] },
    logic: "AND",
    filters: { channel: ["online"], categories: ["electronics", "apparel"], duration: "90", region: [] },
    metrics: { size: 245000, percentage: 12.4, avgOrderValue: 187.50, promoUsage: 68, trend: 4.2 },
    usedIn: ["Promo Recommendation", "Campaign Asset Generator", "Performance Dashboard"],
    createdBy: "Sarah Chen",
    createdAt: new Date("2024-01-05"),
    lastModifiedBy: "John Smith",
    lastModifiedAt: new Date("2024-01-12T14:30:00"),
    versionHistory: [
      { version: 3, modifiedBy: "John Smith", modifiedAt: new Date("2024-01-12T14:30:00"), changes: "Added electronics category filter" },
      { version: 2, modifiedBy: "Sarah Chen", modifiedAt: new Date("2024-01-08T10:15:00"), changes: "Changed logic from OR to AND" },
      { version: 1, modifiedBy: "Sarah Chen", modifiedAt: new Date("2024-01-05T09:00:00"), changes: "Initial creation" },
    ],
  },
  {
    id: "seg-002",
    name: "At-Risk Loyalists",
    description: "Previously loyal customers showing early signs of churn who need re-engagement",
    version: 2,
    isDefault: false,
    isLocked: false,
    status: "active",
    segmentTypes: ["lifecycle", "rfm"],
    buckets: { "lifecycle": ["lapsing"], "rfm": ["at-risk", "loyal"] },
    logic: "AND",
    filters: { channel: [], categories: [], duration: "180", region: [] },
    metrics: { size: 128400, percentage: 6.5, avgOrderValue: 142.30, promoUsage: 45, trend: -2.1 },
    usedIn: ["Promo Recommendation", "Win-Back Campaign"],
    createdBy: "Mike Johnson",
    createdAt: new Date("2024-01-03"),
    lastModifiedBy: "Mike Johnson",
    lastModifiedAt: new Date("2024-01-10T16:45:00"),
    versionHistory: [
      { version: 2, modifiedBy: "Mike Johnson", modifiedAt: new Date("2024-01-10T16:45:00"), changes: "Extended duration to 180 days" },
      { version: 1, modifiedBy: "Mike Johnson", modifiedAt: new Date("2024-01-03T11:20:00"), changes: "Initial creation" },
    ],
  },
  {
    id: "seg-003",
    name: "New Online Shoppers",
    description: "Recently acquired customers who prefer online shopping channel",
    version: 1,
    isDefault: false,
    isLocked: false,
    status: "active",
    segmentTypes: ["lifecycle", "channel-preference"],
    buckets: { "lifecycle": ["new"], "channel-preference": ["online-first"] },
    logic: "AND",
    filters: { channel: ["online"], categories: [], duration: "30", region: [] },
    metrics: { size: 89200, percentage: 4.5, avgOrderValue: 95.80, promoUsage: 52, trend: 8.7 },
    usedIn: ["Welcome Series", "Campaign Asset Generator"],
    createdBy: "Emily Davis",
    createdAt: new Date("2024-01-11"),
    lastModifiedBy: "Emily Davis",
    lastModifiedAt: new Date("2024-01-11T09:30:00"),
    versionHistory: [
      { version: 1, modifiedBy: "Emily Davis", modifiedAt: new Date("2024-01-11T09:30:00"), changes: "Initial creation" },
    ],
  },
  {
    id: "seg-004",
    name: "Multi-Category Champions",
    description: "Best customers who shop across multiple categories with high frequency",
    version: 4,
    isDefault: false,
    isLocked: true,
    status: "active",
    segmentTypes: ["rfm", "category-affinity"],
    buckets: { "rfm": ["champions"], "category-affinity": ["cross-category"] },
    logic: "AND",
    filters: { channel: [], categories: [], duration: "365", region: [] },
    metrics: { size: 67800, percentage: 3.4, avgOrderValue: 312.40, promoUsage: 35, trend: 2.8 },
    usedIn: ["VIP Program", "Promo Recommendation", "Performance Dashboard", "Executive Reports"],
    createdBy: "Admin",
    createdAt: new Date("2023-12-01"),
    lastModifiedBy: "Sarah Chen",
    lastModifiedAt: new Date("2024-01-09T11:00:00"),
    versionHistory: [
      { version: 4, modifiedBy: "Sarah Chen", modifiedAt: new Date("2024-01-09T11:00:00"), changes: "Locked rule for stability" },
      { version: 3, modifiedBy: "Admin", modifiedAt: new Date("2023-12-20T14:00:00"), changes: "Added cross-category requirement" },
      { version: 2, modifiedBy: "Admin", modifiedAt: new Date("2023-12-15T10:00:00"), changes: "Refined RFM criteria" },
      { version: 1, modifiedBy: "Admin", modifiedAt: new Date("2023-12-01T09:00:00"), changes: "Initial creation" },
    ],
  },
  {
    id: "seg-005",
    name: "Store-First Value Seekers",
    description: "Mid-value customers who prefer in-store shopping and respond to promotions",
    version: 1,
    isDefault: false,
    isLocked: false,
    status: "draft",
    segmentTypes: ["value-tier", "channel-preference", "promo-sensitivity"],
    buckets: { "value-tier": ["mid"], "channel-preference": ["store-first"], "promo-sensitivity": ["light-promo"] },
    logic: "AND",
    filters: { channel: ["store"], categories: [], duration: "90", region: ["north", "central"] },
    metrics: { size: 156000, percentage: 7.9, avgOrderValue: 78.20, promoUsage: 28, trend: 1.2 },
    usedIn: [],
    createdBy: "John Smith",
    createdAt: new Date("2024-01-12"),
    lastModifiedBy: "John Smith",
    lastModifiedAt: new Date("2024-01-12T16:00:00"),
    versionHistory: [
      { version: 1, modifiedBy: "John Smith", modifiedAt: new Date("2024-01-12T16:00:00"), changes: "Initial draft" },
    ],
  },
];

// Segment Builder Data
const channelOptions = [
  { id: "store", label: "Store", icon: Store },
  { id: "online", label: "Online", icon: Globe },
  { id: "omni", label: "Omnichannel", icon: Layers },
];

const categoryOptions = [
  { id: "electronics", label: "Electronics" },
  { id: "apparel", label: "Apparel" },
  { id: "beauty", label: "Beauty" },
  { id: "grocery", label: "Grocery" },
  { id: "home", label: "Home & Garden" },
  { id: "sports", label: "Sports & Outdoors" },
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

interface SegmentationType {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  borderColor: string;
  buckets: { id: string; name: string; description: string }[];
}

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
      { id: "champions", name: "Champions", description: "Best customers" },
      { id: "loyal", name: "Loyal Customers", description: "Regular buyers" },
      { id: "potential", name: "Potential Loyalists", description: "Recent with potential" },
      { id: "new", name: "New Customers", description: "Recently acquired" },
      { id: "at-risk", name: "At Risk", description: "Haven't purchased recently" },
      { id: "hibernating", name: "Hibernating", description: "Low activity" },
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
      { id: "new", name: "New", description: "First 30 days" },
      { id: "active", name: "Active", description: "Within expected cycle" },
      { id: "lapsing", name: "Lapsing", description: "Overdue for purchase" },
      { id: "dormant", name: "Dormant", description: "No activity" },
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
      { id: "high", name: "High Value", description: "Top 20%" },
      { id: "mid", name: "Mid Value", description: "Middle 50%" },
      { id: "low", name: "Low Value", description: "Bottom 30%" },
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
      { id: "non-promo", name: "Non-Promo", description: "Rarely uses promos" },
      { id: "light-promo", name: "Light-Promo", description: "Occasional usage" },
      { id: "promo-driven", name: "Promo-Driven", description: "Heavy reliance" },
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
      { id: "store-first", name: "Store-First", description: ">70% in-store" },
      { id: "online-first", name: "Online-First", description: ">70% online" },
      { id: "omnichannel", name: "Omnichannel", description: "Balanced" },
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
      { id: "single-category", name: "Single Category", description: "One category" },
      { id: "multi-category", name: "Multi-Category", description: "2-3 categories" },
      { id: "cross-category", name: "Cross-Category", description: "4+ categories" },
    ],
  },
];

// ============================================================================
// HELPER COMPONENTS
// ============================================================================

// Status Badge
const StatusBadge = ({ status }: { status: SegmentRule["status"] }) => {
  const config = {
    active: { label: "Active", color: "text-emerald-700", bg: "bg-emerald-50", border: "border-emerald-200" },
    draft: { label: "Draft", color: "text-amber-700", bg: "bg-amber-50", border: "border-amber-200" },
    archived: { label: "Archived", color: "text-gray-500", bg: "bg-gray-100", border: "border-gray-200" },
  };
  const c = config[status];
  return (
    <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium border", c.color, c.bg, c.border)}>
      {c.label}
    </span>
  );
};


// Locked Badge
const LockedBadge = () => (
  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600 border border-gray-200">
    <Lock className="w-3 h-3" />
    Locked
  </span>
);

// Segment Rule Card
const SegmentRuleCard = ({
  rule,
  onEdit,
  onClone,
  onDelete,
  onViewHistory,
  onToggleLock,
}: {
  rule: SegmentRule;
  onEdit: () => void;
  onClone: () => void;
  onDelete: () => void;
  onViewHistory: () => void;
  onToggleLock: () => void;
}) => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all"
    >
      {/* Header */}
      <div className="p-5 border-b border-gray-100">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-gray-900">{rule.name}</h3>
            </div>
            <p className="text-sm text-gray-500 line-clamp-2">{rule.description}</p>
          </div>
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <MoreVertical className="w-4 h-4 text-gray-400" />
            </button>
            <AnimatePresence>
              {showMenu && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute right-0 top-10 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50 max-h-64 overflow-y-auto"
                >
                  <button
                    onClick={() => { onEdit(); setShowMenu(false); }}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    disabled={rule.isLocked}
                  >
                    <Edit3 className="w-4 h-4" />
                    Edit Rule
                  </button>
                  <button
                    onClick={() => { onClone(); setShowMenu(false); }}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    <Copy className="w-4 h-4" />
                    Clone as New
                  </button>
                  <button
                    onClick={() => { onViewHistory(); setShowMenu(false); }}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    <History className="w-4 h-4" />
                    Version History
                  </button>
                  <button
                    onClick={() => { onToggleLock(); setShowMenu(false); }}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    {rule.isLocked ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                    {rule.isLocked ? "Unlock Rule" : "Lock Rule"}
                  </button>
                  <div className="h-px bg-gray-100 my-1" />
                  <button
                    onClick={() => { onDelete(); setShowMenu(false); }}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    disabled={rule.isDefault}
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete Rule
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          <StatusBadge status={rule.status} />
          {rule.segmentTypes.map((type) => {
            const config = segmentTypeLabels[type];
            if (!config) return null;
            return (
              <span key={type} className={cn("px-2 py-0.5 rounded-full text-xs font-medium", config.bgColor, config.color)}>
                {config.name}
              </span>
            );
          })}
          <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
            v{rule.version}
          </span>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-4 gap-3">
          <div className="text-center p-2 bg-gray-50 rounded-lg">
            <p className="text-lg font-bold text-gray-900">{(rule.metrics.size / 1000).toFixed(0)}K</p>
            <p className="text-xs text-gray-500">Customers</p>
          </div>
          <div className="text-center p-2 bg-gray-50 rounded-lg">
            <p className="text-lg font-bold text-gray-900">{rule.metrics.percentage}%</p>
            <p className="text-xs text-gray-500">of Total</p>
          </div>
          <div className="text-center p-2 bg-gray-50 rounded-lg">
            <p className="text-lg font-bold text-gray-900">${rule.metrics.avgOrderValue.toFixed(0)}</p>
            <p className="text-xs text-gray-500">Avg Order</p>
          </div>
          <div className="text-center p-2 bg-gray-50 rounded-lg">
            <div className={cn(
              "flex items-center justify-center gap-1 text-lg font-bold",
              rule.metrics.trend > 0 ? "text-emerald-600" : "text-red-500"
            )}>
              {rule.metrics.trend > 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              {Math.abs(rule.metrics.trend).toFixed(1)}%
            </div>
            <p className="text-xs text-gray-500">Trend</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-3 bg-gray-50 flex items-center justify-between">
        <div className="flex items-center gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <User className="w-3.5 h-3.5" />
            <span>{rule.lastModifiedBy}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{formatDate(rule.lastModifiedAt)}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
        </div>
      </div>
    </motion.div>
  );
};

// Edit Modal
const EditModal = ({
  rule,
  isOpen,
  onClose,
  onSave,
  onSaveAsNew,
}: {
  rule: SegmentRule | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (rule: SegmentRule, changes: string) => void;
  onSaveAsNew: (rule: SegmentRule) => void;
}) => {
  const [editedRule, setEditedRule] = useState<SegmentRule | null>(null);
  const [changes, setChanges] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [showOverwriteWarning, setShowOverwriteWarning] = useState(false);

  React.useEffect(() => {
    if (rule) {
      setEditedRule({ ...rule });
      setChanges("");
      setShowOverwriteWarning(false);
    }
  }, [rule]);

  if (!isOpen || !editedRule) return null;

  const handleSave = async () => {
    if (editedRule.isDefault && !showOverwriteWarning) {
      setShowOverwriteWarning(true);
      return;
    }
    setIsSaving(true);
    await new Promise((r) => setTimeout(r, 1500));
    onSave(editedRule, changes);
    setIsSaving(false);
  };

  const handleSaveAsNew = async () => {
    setIsSaving(true);
    await new Promise((r) => setTimeout(r, 1500));
    onSaveAsNew({
      ...editedRule,
      id: `seg-${Date.now()}`,
      name: `${editedRule.name} — v2`,
      version: 1,
      isDefault: false,
      createdAt: new Date(),
      lastModifiedAt: new Date(),
      versionHistory: [
        { version: 1, modifiedBy: "Current User", modifiedAt: new Date(), changes: "Cloned from " + rule?.name },
      ],
    });
    setIsSaving(false);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-xl"
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                <Edit3 className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Edit Segment Rule</h2>
                <p className="text-sm text-gray-500">Modify the rule configuration</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh] space-y-5">
          {/* Overwrite Warning */}
          <AnimatePresence>
            {showOverwriteWarning && editedRule.isDefault && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="p-4 bg-amber-50 rounded-xl border border-amber-200"
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-amber-800 text-sm">Modifying a DEFAULT Segment</h4>
                    <p className="text-sm text-amber-700 mt-1">
                      This will update recommendations & analytics everywhere this segment is used.
                      Consider saving as a new rule to preserve the original.
                    </p>
                    <div className="flex items-center gap-2 mt-3">
                      <Button size="sm" variant="outline" onClick={handleSaveAsNew} disabled={isSaving}>
                        <Copy className="w-3.5 h-3.5 mr-1.5" />
                        Save as New Rule
                      </Button>
                      <Button size="sm" className="bg-amber-600 hover:bg-amber-700" onClick={handleSave} disabled={isSaving}>
                        {isSaving ? <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" /> : <Check className="w-3.5 h-3.5 mr-1.5" />}
                        Confirm Overwrite
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Rule Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Rule Name</label>
            <input
              type="text"
              value={editedRule.name}
              onChange={(e) => setEditedRule({ ...editedRule, name: e.target.value })}
              className="w-full text-sm border border-gray-200 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
            <textarea
              value={editedRule.description}
              onChange={(e) => setEditedRule({ ...editedRule, description: e.target.value })}
              rows={2}
              className="w-full text-sm border border-gray-200 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none resize-none"
            />
          </div>

          {/* Logic Toggle */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Combination Logic</label>
            <div className="flex items-center bg-gray-100 rounded-lg p-1 w-fit">
              <button
                onClick={() => setEditedRule({ ...editedRule, logic: "AND" })}
                className={cn(
                  "px-4 py-2 rounded-md text-sm font-medium transition-all",
                  editedRule.logic === "AND" ? "bg-white shadow-sm text-gray-900" : "text-gray-600"
                )}
              >
                Match ALL (AND)
              </button>
              <button
                onClick={() => setEditedRule({ ...editedRule, logic: "OR" })}
                className={cn(
                  "px-4 py-2 rounded-md text-sm font-medium transition-all",
                  editedRule.logic === "OR" ? "bg-white shadow-sm text-gray-900" : "text-gray-600"
                )}
              >
                Match ANY (OR)
              </button>
            </div>
          </div>

          {/* Segment Types Display */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Segment Types</label>
            <div className="flex flex-wrap gap-2">
              {editedRule.segmentTypes.map((type) => {
                const config = segmentTypeLabels[type];
                if (!config) return null;
                const Icon = config.icon;
                return (
                  <div key={type} className={cn("flex items-center gap-2 px-3 py-2 rounded-lg border", config.bgColor)}>
                    <Icon className={cn("w-4 h-4", config.color)} />
                    <span className={cn("text-sm font-medium", config.color)}>{config.name}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Status & Default Settings */}
          <div className="grid grid-cols-2 gap-4">
            {/* Status */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Status</label>
              <div className="flex items-center bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setEditedRule({ ...editedRule, status: "active" })}
                  className={cn(
                    "flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all",
                    editedRule.status === "active" ? "bg-white shadow-sm text-emerald-600" : "text-gray-600"
                  )}
                >
                  Active
                </button>
                <button
                  onClick={() => setEditedRule({ ...editedRule, status: "draft" })}
                  className={cn(
                    "flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all",
                    editedRule.status === "draft" ? "bg-white shadow-sm text-amber-600" : "text-gray-600"
                  )}
                >
                  Draft
                </button>
              </div>
            </div>

            {/* Set as Default */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Default Rule</label>
              <button
                onClick={() => {
                  if (!editedRule.isDefault) {
                    setEditedRule({ ...editedRule, isDefault: true });
                  } else {
                    setEditedRule({ ...editedRule, isDefault: false });
                  }
                }}
                className={cn(
                  "w-full px-3 py-2 rounded-lg text-sm font-medium transition-all border-2",
                  editedRule.isDefault 
                    ? "bg-blue-50 border-blue-500 text-blue-700" 
                    : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
                )}
              >
                {editedRule.isDefault ? (
                  <span className="flex items-center justify-center gap-2">
                    <Star className="w-4 h-4 fill-current" />
                    Default for Recommendations
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <Star className="w-4 h-4" />
                    Set as Default
                  </span>
                )}
              </button>
              <p className="text-xs text-gray-500 mt-1">Takes effect from next day</p>
            </div>
          </div>

          {/* Change Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              What changed? <span className="text-gray-400 font-normal">(for version history)</span>
            </label>
            <input
              type="text"
              value={changes}
              onChange={(e) => setChanges(e.target.value)}
              placeholder="e.g., Updated logic to AND, added new category filter"
              className="w-full text-sm border border-gray-200 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
            />
          </div>

          {/* Used In Warning */}
          {editedRule.usedIn.length > 0 && (
            <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-blue-600 mt-0.5" />
                <div>
                  <p className="text-sm text-blue-800">
                    <strong>This segment is used in {editedRule.usedIn.length} workflows:</strong>
                  </p>
                  <ul className="text-sm text-blue-700 mt-1 space-y-0.5">
                    {editedRule.usedIn.map((workflow) => (
                      <li key={workflow}>• {workflow}</li>
                    ))}
                  </ul>
                  <p className="text-xs text-blue-600 mt-2">
                    Changes will automatically update these workflows after saving.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
          <Button variant="ghost" onClick={onClose} disabled={isSaving}>
            Cancel
          </Button>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={handleSaveAsNew} disabled={isSaving}>
              <Copy className="w-4 h-4 mr-2" />
              Save as New Rule
            </Button>
            {!showOverwriteWarning && (
              <Button onClick={handleSave} disabled={isSaving || !changes.trim()}>
                {isSaving ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// Version History Modal
const VersionHistoryModal = ({
  rule,
  isOpen,
  onClose,
}: {
  rule: SegmentRule | null;
  isOpen: boolean;
  onClose: () => void;
}) => {
  if (!isOpen || !rule) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-2xl w-full max-w-lg max-h-[80vh] overflow-hidden shadow-xl"
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                <History className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Version History</h2>
                <p className="text-sm text-gray-500">{rule.name}</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200" />

            {/* Version entries */}
            <div className="space-y-6">
              {rule.versionHistory.map((entry, index) => (
                <div key={entry.version} className="relative flex gap-4">
                  {/* Timeline dot */}
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center z-10 flex-shrink-0",
                    index === 0 ? "bg-primary text-white" : "bg-gray-200 text-gray-600"
                  )}>
                    <span className="text-xs font-bold">v{entry.version}</span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-2">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-gray-900 text-sm">{entry.modifiedBy}</span>
                      {index === 0 && (
                        <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mb-2">
                      {formatDate(entry.modifiedAt)} at {formatTime(entry.modifiedAt)}
                    </p>
                    <p className="text-sm text-gray-700 bg-gray-50 rounded-lg p-3">
                      {entry.changes}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100 bg-gray-50">
          <Button variant="outline" className="w-full" onClick={onClose}>
            Close
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

// Recalculation Toast
const RecalculationToast = ({ isVisible, segmentName }: { isVisible: boolean; segmentName: string }) => (
  <AnimatePresence>
    {isVisible && (
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 50 }}
        className="fixed bottom-6 right-6 bg-white rounded-xl shadow-lg border border-gray-200 p-4 max-w-sm z-50"
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
            <RefreshCw className="w-5 h-5 text-emerald-600 animate-spin" />
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 text-sm">Recalculating Segment</h4>
            <p className="text-xs text-gray-500 mt-0.5">{segmentName}</p>
            <div className="mt-2 space-y-1">
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>Updating membership</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <Loader2 className="w-3.5 h-3.5 text-blue-500 animate-spin" />
                <span>Refreshing downstream workflows...</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);

// Segmentation Method Options
type SegmentationMethod = "rule-based" | "statistical" | "hybrid";

const segmentationMethods = [
  {
    id: "rule-based" as SegmentationMethod,
    name: "Rule-Based Segmentation",
    description: "Define segments using business rules like lifecycle stages, RFM tiers, promo sensitivity, and channel preferences.",
    icon: Layers,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    features: ["Lifecycle Windows", "RFM Tiers", "Promo Sensitivity", "Channel Preference", "Category Affinity"],
  },
  {
    id: "statistical" as SegmentationMethod,
    name: "Statistical (ML Clustering)",
    description: "Let machine learning algorithms automatically discover customer segments based on behavioral patterns.",
    icon: BarChart3,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
    features: ["K-Means Clustering", "Auto-Feature Selection", "PCA Visualization", "Auto-Labeling"],
  },
  {
    id: "hybrid" as SegmentationMethod,
    name: "Hybrid Approach",
    description: "Combine ML-generated clusters with business rule overrides for maximum flexibility and control.",
    icon: Wand2,
    color: "text-amber-600",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200",
    features: ["ML Clusters + Rules", "Business Overrides", "Custom Thresholds", "Best of Both"],
  },
];

// Statistical clustering algorithms
const clusteringAlgorithms = [
  { id: "kmeans", name: "K-Means", description: "Most common, works well for spherical clusters" },
  { id: "gmm", name: "Gaussian Mixture", description: "Handles overlapping clusters with soft assignments" },
  { id: "hierarchical", name: "Hierarchical", description: "Creates nested cluster hierarchy" },
  { id: "dbscan", name: "DBSCAN", description: "Detects noise and outliers automatically" },
];

// ML Features for clustering
const mlFeatures = [
  { id: "recency", name: "Recency", category: "RFM", quality: 95 },
  { id: "frequency", name: "Frequency", category: "RFM", quality: 92 },
  { id: "monetary", name: "Monetary", category: "RFM", quality: 94 },
  { id: "aov", name: "Avg Order Value", category: "Transaction", quality: 91 },
  { id: "promo_sensitivity", name: "Promo Sensitivity", category: "Behavior", quality: 88 },
  { id: "category_affinity", name: "Category Affinity", category: "Preference", quality: 90 },
  { id: "channel_mix", name: "Channel Mix", category: "Preference", quality: 93 },
  { id: "tenure", name: "Customer Tenure", category: "Lifecycle", quality: 97 },
  { id: "visit_frequency", name: "Visit Frequency", category: "Behavior", quality: 89 },
];

// Create Rule Panel (Slide-over with full Segment Builder)
const CreateRulePanel = ({
  isOpen,
  onClose,
  onSave,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSave: (rule: SegmentRule) => void;
}) => {
  // Default all selected
  const allChannels = channelOptions.map((c) => c.id);
  const allCategories = categoryOptions.map((c) => c.id);
  const allRegions = regionOptions.map((r) => r.id);

  // Builder State
  const [step, setStep] = useState(0); // Start at step 0 for method selection
  const [segmentationMethod, setSegmentationMethod] = useState<SegmentationMethod | null>(null);
  const [filters, setFilters] = useState({
    channel: allChannels,
    categories: allCategories,
    duration: "180",
    region: allRegions,
  });
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedBuckets, setSelectedBuckets] = useState<Record<string, string[]>>({});
  const [logic, setLogic] = useState<"AND" | "OR">("AND");
  const [ruleName, setRuleName] = useState("");
  const [ruleDescription, setRuleDescription] = useState("");
  const [ruleStatus, setRuleStatus] = useState<"active" | "draft">("active");
  const [isDefaultRule, setIsDefaultRule] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Statistical/ML specific state
  const [selectedAlgorithm, setSelectedAlgorithm] = useState("kmeans");
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(["recency", "frequency", "monetary", "aov"]);
  const [clusterCount, setClusterCount] = useState(5);
  const [isGeneratingClusters, setIsGeneratingClusters] = useState(false);
  const [generatedClusters, setGeneratedClusters] = useState<{id: string; name: string; size: number; description: string}[]>([]);

  // Hybrid specific state
  const [businessOverrides, setBusinessOverrides] = useState<{condition: string; action: string}[]>([]);

  // Dropdown open states
  const [channelDropdownOpen, setChannelDropdownOpen] = useState(false);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [regionDropdownOpen, setRegionDropdownOpen] = useState(false);

  // Reset on close
  React.useEffect(() => {
    if (!isOpen) {
      setStep(0);
      setSegmentationMethod(null);
      setFilters({ channel: allChannels, categories: allCategories, duration: "180", region: allRegions });
      setSelectedTypes([]);
      setSelectedBuckets({});
      setLogic("AND");
      setRuleName("");
      setRuleDescription("");
      setRuleStatus("active");
      setIsDefaultRule(false);
      setChannelDropdownOpen(false);
      setCategoryDropdownOpen(false);
      setRegionDropdownOpen(false);
      setSelectedAlgorithm("kmeans");
      setSelectedFeatures(["recency", "frequency", "monetary", "aov"]);
      setClusterCount(5);
      setGeneratedClusters([]);
      setBusinessOverrides([]);
    }
  }, [isOpen]);

  // Generate mock clusters for statistical method
  const generateClusters = async () => {
    setIsGeneratingClusters(true);
    await new Promise(r => setTimeout(r, 2000));
    
    // If auto-detect (clusterCount = 0), determine optimal count
    const optimalCount = clusterCount === 0 ? Math.floor(Math.random() * 3) + 4 : clusterCount; // Auto: 4-6 clusters
    
    const allClusters = [
      { id: "c1", name: "High Value Loyalists", size: 45000, description: "Frequent buyers with high monetary value and strong brand loyalty" },
      { id: "c2", name: "Promo-Driven Shoppers", size: 78000, description: "Price-sensitive customers who respond strongly to promotions" },
      { id: "c3", name: "New Digital Natives", size: 52000, description: "Recently acquired customers preferring online channels" },
      { id: "c4", name: "At-Risk Churners", size: 34000, description: "Previously active customers showing declining engagement" },
      { id: "c5", name: "Occasional Browsers", size: 91000, description: "Low frequency visitors with sporadic purchase behavior" },
      { id: "c6", name: "Premium Full-Price Buyers", size: 28000, description: "High-value customers who rarely use promotions" },
      { id: "c7", name: "Category Specialists", size: 42000, description: "Customers with strong affinity to specific categories" },
      { id: "c8", name: "Seasonal Shoppers", size: 65000, description: "Customers who primarily shop during seasonal events" },
    ];
    
    const mockClusters = allClusters.slice(0, optimalCount);
    
    // Update cluster count if auto-detected
    if (clusterCount === 0) {
      setClusterCount(optimalCount);
    }
    
    setGeneratedClusters(mockClusters);
    setIsGeneratingClusters(false);
  };

  const toggleFilter = (type: "channel" | "categories" | "region", value: string) => {
    setFilters((prev) => {
      const current = prev[type];
      if (current.includes(value)) {
        return { ...prev, [type]: current.filter((v) => v !== value) };
      }
      return { ...prev, [type]: [...current, value] };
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
      // Auto-select all buckets when type is selected
      const type = segmentationTypes.find((t) => t.id === typeId);
      if (type) {
        setSelectedBuckets((prevBuckets) => ({
          ...prevBuckets,
          [typeId]: type.buckets.map((b) => b.id),
        }));
      }
      return [...prev, typeId];
    });
  };

  const toggleAllBuckets = (typeId: string) => {
    const type = segmentationTypes.find((t) => t.id === typeId);
    if (!type) return;
    const currentBuckets = selectedBuckets[typeId] || [];
    if (currentBuckets.length === type.buckets.length) {
      // Deselect all
      setSelectedBuckets((prev) => ({ ...prev, [typeId]: [] }));
    } else {
      // Select all
      setSelectedBuckets((prev) => ({ ...prev, [typeId]: type.buckets.map((b) => b.id) }));
    }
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

  const canProceedStep1 = selectedTypes.length > 0;
  const canProceedStep2 = selectedTypes.some((t) => (selectedBuckets[t] || []).length > 0);
  const canSave = canProceedStep2 && ruleName.trim().length > 0;

  // Calculate preview metrics
  const bucketCount = Object.values(selectedBuckets).flat().length;
  const estimatedSize = logic === "AND" ? Math.floor(520000 / Math.max(bucketCount, 1)) : Math.floor(520000 * Math.min(bucketCount, 3) / 3);
  const estimatedPercentage = logic === "AND" ? (18 / Math.max(bucketCount, 1)).toFixed(1) : Math.min(18 * bucketCount / 2, 45).toFixed(1);

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((r) => setTimeout(r, 1500));
    
    const newRule: SegmentRule = {
      id: `seg-${Date.now()}`,
      name: ruleName,
      description: ruleDescription,
      version: 1,
      isDefault: isDefaultRule,
      isLocked: false,
      status: ruleStatus,
      segmentTypes: selectedTypes,
      buckets: selectedBuckets,
      logic,
      filters,
      metrics: {
        size: estimatedSize,
        percentage: parseFloat(estimatedPercentage),
        avgOrderValue: 95 + Math.random() * 100,
        promoUsage: 20 + Math.random() * 50,
        trend: Math.random() > 0.5 ? parseFloat((2 + Math.random() * 5).toFixed(1)) : parseFloat((-(1 + Math.random() * 3)).toFixed(1)),
      },
      usedIn: [],
      createdBy: "Current User",
      createdAt: new Date(),
      lastModifiedBy: "Current User",
      lastModifiedAt: new Date(),
      versionHistory: [
        { version: 1, modifiedBy: "Current User", modifiedAt: new Date(), changes: "Initial creation" },
      ],
    };
    
    onSave(newRule);
    setIsSaving(false);
  };

  // Generate natural language summary
  const getNaturalLanguageSummary = () => {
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
    if (parts.length === 0) return null;
    const connector = logic === "AND" ? " AND " : " OR ";
    return parts.join(connector);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      {/* Slide-over Panel */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        className="absolute right-0 top-0 bottom-0 w-full max-w-3xl bg-white shadow-2xl flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Plus className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Create New Segment</h2>
              <p className="text-sm text-gray-500">
                {step === 0 ? "Choose segmentation method" : `Step ${step} of 4 — ${segmentationMethod === "rule-based" ? "Rule-Based" : segmentationMethod === "statistical" ? "Statistical" : "Hybrid"}`}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Progress Bar - Only show after method selection */}
        {step > 0 && (
          <div className="px-6 py-3 bg-gray-50 border-b border-gray-100">
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4].map((s) => (
                <React.Fragment key={s}>
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all",
                    step >= s ? "bg-primary text-white" : "bg-gray-200 text-gray-500"
                  )}>
                    {step > s ? <Check className="w-4 h-4" /> : s}
                  </div>
                  {s < 4 && (
                    <div className={cn(
                      "flex-1 h-1 rounded-full transition-all",
                      step > s ? "bg-primary" : "bg-gray-200"
                    )} />
                  )}
                </React.Fragment>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-500">
              <span>Configure</span>
              <span>Define Rules</span>
              <span>Review</span>
              <span>Save</span>
            </div>
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            {/* Step 0: Choose Segmentation Method */}
            {step === 0 && (
              <motion.div
                key="step0"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">How would you like to create this segment?</h3>
                  <p className="text-gray-500">Choose a segmentation method based on your needs</p>
                </div>

                <div className="grid gap-4">
                  {segmentationMethods.map((method) => {
                    const Icon = method.icon;
                    const isSelected = segmentationMethod === method.id;
                    return (
                      <button
                        key={method.id}
                        onClick={() => setSegmentationMethod(method.id)}
                        className={cn(
                          "p-5 rounded-xl border-2 text-left transition-all",
                          isSelected 
                            ? `${method.borderColor} ${method.bgColor}` 
                            : "border-gray-200 hover:border-gray-300 bg-white"
                        )}
                      >
                        <div className="flex items-start gap-4">
                          <div className={cn(
                            "w-12 h-12 rounded-xl flex items-center justify-center",
                            method.bgColor
                          )}>
                            <Icon className={cn("w-6 h-6", method.color)} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-semibold text-gray-900">{method.name}</h4>
                              {isSelected && (
                                <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                                  <Check className="w-3 h-3 text-white" />
                                </div>
                              )}
                            </div>
                            <p className="text-sm text-gray-500 mb-3">{method.description}</p>
                            <div className="flex flex-wrap gap-2">
                              {method.features.map((feature) => (
                                <span 
                                  key={feature}
                                  className={cn(
                                    "px-2 py-1 text-xs rounded-full",
                                    isSelected ? `${method.bgColor} ${method.color}` : "bg-gray-100 text-gray-600"
                                  )}
                                >
                                  {feature}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Method comparison info */}
                <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-blue-800 mb-1">Not sure which to choose?</p>
                      <p className="text-xs text-blue-600">
                        <strong>Rule-Based</strong> is best for well-defined business segments. 
                        <strong> Statistical</strong> discovers hidden patterns in your data. 
                        <strong> Hybrid</strong> combines both for maximum flexibility.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 1: Configure based on method (Rule-Based path) */}
            {step === 1 && segmentationMethod === "rule-based" && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {/* Global Filters */}
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                  <h3 className="font-medium text-gray-900 text-sm mb-3 flex items-center gap-2">
                    <Filter className="w-4 h-4 text-gray-500" />
                    Define Customer Universe (Optional)
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {/* Channel Dropdown */}
                    <div className="relative">
                      <label className="text-xs font-medium text-gray-500 mb-2 block">Channel</label>
                      <button
                        onClick={() => setChannelDropdownOpen(!channelDropdownOpen)}
                        className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white flex items-center justify-between"
                      >
                        <span className="truncate">
                          {filters.channel.length === channelOptions.length
                            ? "All Channels"
                            : filters.channel.length === 0
                            ? "Select Channels"
                            : `${filters.channel.length} selected`}
                        </span>
                        <ChevronDown className={cn("w-4 h-4 text-gray-400 transition-transform", channelDropdownOpen && "rotate-180")} />
                      </button>
                      {channelDropdownOpen && (
                        <div className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg py-1">
                          <button
                            onClick={() => setFilters((prev) => ({ ...prev, channel: prev.channel.length === channelOptions.length ? [] : allChannels }))}
                            className="w-full px-3 py-2 text-left text-xs font-medium text-primary hover:bg-gray-50 border-b border-gray-100"
                          >
                            {filters.channel.length === channelOptions.length ? "Deselect All" : "Select All"}
                          </button>
                          {channelOptions.map((opt) => {
                            const Icon = opt.icon;
                            const isSelected = filters.channel.includes(opt.id);
                            return (
                              <button
                                key={opt.id}
                                onClick={() => toggleFilter("channel", opt.id)}
                                className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
                              >
                                <div className={cn(
                                  "w-4 h-4 rounded border flex items-center justify-center",
                                  isSelected ? "bg-primary border-primary" : "border-gray-300"
                                )}>
                                  {isSelected && <Check className="w-3 h-3 text-white" />}
                                </div>
                                <Icon className="w-4 h-4 text-gray-500" />
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Duration Dropdown */}
                    <div>
                      <label className="text-xs font-medium text-gray-500 mb-2 block">Duration</label>
                      <select
                        value={filters.duration}
                        onChange={(e) => setFilters((prev) => ({ ...prev, duration: e.target.value }))}
                        className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white"
                      >
                        {durationOptions.map((opt) => (
                          <option key={opt.id} value={opt.id}>{opt.label}</option>
                        ))}
                      </select>
                    </div>

                    {/* Categories Dropdown */}
                    <div className="relative">
                      <label className="text-xs font-medium text-gray-500 mb-2 block">Categories</label>
                      <button
                        onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
                        className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white flex items-center justify-between"
                      >
                        <span className="truncate">
                          {filters.categories.length === categoryOptions.length
                            ? "All Categories"
                            : filters.categories.length === 0
                            ? "Select Categories"
                            : `${filters.categories.length} selected`}
                        </span>
                        <ChevronDown className={cn("w-4 h-4 text-gray-400 transition-transform", categoryDropdownOpen && "rotate-180")} />
                      </button>
                      {categoryDropdownOpen && (
                        <div className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg py-1 max-h-48 overflow-y-auto">
                          <button
                            onClick={() => setFilters((prev) => ({ ...prev, categories: prev.categories.length === categoryOptions.length ? [] : allCategories }))}
                            className="w-full px-3 py-2 text-left text-xs font-medium text-primary hover:bg-gray-50 border-b border-gray-100 sticky top-0 bg-white"
                          >
                            {filters.categories.length === categoryOptions.length ? "Deselect All" : "Select All"}
                          </button>
                          {categoryOptions.map((cat) => {
                            const isSelected = filters.categories.includes(cat.id);
                            return (
                              <button
                                key={cat.id}
                                onClick={() => toggleFilter("categories", cat.id)}
                                className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
                              >
                                <div className={cn(
                                  "w-4 h-4 rounded border flex items-center justify-center",
                                  isSelected ? "bg-primary border-primary" : "border-gray-300"
                                )}>
                                  {isSelected && <Check className="w-3 h-3 text-white" />}
                                </div>
                                {cat.label}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Region Dropdown */}
                    <div className="relative">
                      <label className="text-xs font-medium text-gray-500 mb-2 block">Region</label>
                      <button
                        onClick={() => setRegionDropdownOpen(!regionDropdownOpen)}
                        className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white flex items-center justify-between"
                      >
                        <span className="truncate">
                          {filters.region.length === regionOptions.length
                            ? "All Regions"
                            : filters.region.length === 0
                            ? "Select Regions"
                            : `${filters.region.length} selected`}
                        </span>
                        <ChevronDown className={cn("w-4 h-4 text-gray-400 transition-transform", regionDropdownOpen && "rotate-180")} />
                      </button>
                      {regionDropdownOpen && (
                        <div className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg py-1">
                          <button
                            onClick={() => setFilters((prev) => ({ ...prev, region: prev.region.length === regionOptions.length ? [] : allRegions }))}
                            className="w-full px-3 py-2 text-left text-xs font-medium text-primary hover:bg-gray-50 border-b border-gray-100"
                          >
                            {filters.region.length === regionOptions.length ? "Deselect All" : "Select All"}
                          </button>
                          {regionOptions.map((reg) => {
                            const isSelected = filters.region.includes(reg.id);
                            return (
                              <button
                                key={reg.id}
                                onClick={() => toggleFilter("region", reg.id)}
                                className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
                              >
                                <div className={cn(
                                  "w-4 h-4 rounded border flex items-center justify-center",
                                  isSelected ? "bg-primary border-primary" : "border-gray-300"
                                )}>
                                  {isSelected && <Check className="w-3 h-3 text-white" />}
                                </div>
                                {reg.label}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Segmentation Types */}
                <div>
                  <h3 className="font-medium text-gray-900 text-sm mb-3">Choose Segmentation Types</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {segmentationTypes.map((type) => {
                      const Icon = type.icon;
                      const isSelected = selectedTypes.includes(type.id);
                      return (
                        <button
                          key={type.id}
                          onClick={() => toggleSegmentationType(type.id)}
                          className={cn(
                            "relative p-4 rounded-xl border-2 text-left transition-all",
                            isSelected ? `${type.borderColor} ${type.bgColor}` : "border-gray-100 hover:border-gray-200"
                          )}
                        >
                          {isSelected && (
                            <div className="absolute top-3 right-3">
                              <div className={cn("w-5 h-5 rounded-full flex items-center justify-center", type.bgColor)}>
                                <Check className={cn("w-3 h-3", type.color)} />
                              </div>
                            </div>
                          )}
                          <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center mb-2", type.bgColor)}>
                            <Icon className={cn("w-4 h-4", type.color)} />
                          </div>
                          <h4 className="font-medium text-gray-900 text-sm">{type.name}</h4>
                          <p className="text-xs text-gray-500 mt-0.5">{type.description}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 1: Configure based on method (Statistical path) */}
            {step === 1 && segmentationMethod === "statistical" && (
              <motion.div
                key="step1-statistical"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {/* Algorithm Selection */}
                <div>
                  <h3 className="font-medium text-gray-900 text-sm mb-3">Choose Clustering Algorithm</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {clusteringAlgorithms.map((algo) => (
                      <button
                        key={algo.id}
                        onClick={() => setSelectedAlgorithm(algo.id)}
                        className={cn(
                          "p-4 rounded-xl border-2 text-left transition-all",
                          selectedAlgorithm === algo.id 
                            ? "border-purple-300 bg-purple-50" 
                            : "border-gray-100 hover:border-gray-200"
                        )}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium text-gray-900 text-sm">{algo.name}</h4>
                          {selectedAlgorithm === algo.id && (
                            <div className="w-4 h-4 rounded-full bg-purple-500 flex items-center justify-center">
                              <Check className="w-2.5 h-2.5 text-white" />
                            </div>
                          )}
                        </div>
                        <p className="text-xs text-gray-500">{algo.description}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Feature Selection */}
                <div>
                  <h3 className="font-medium text-gray-900 text-sm mb-3">Select Input Features</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {mlFeatures.map((feature) => {
                      const isSelected = selectedFeatures.includes(feature.id);
                      return (
                        <button
                          key={feature.id}
                          onClick={() => {
                            setSelectedFeatures(prev => 
                              prev.includes(feature.id) 
                                ? prev.filter(f => f !== feature.id)
                                : [...prev, feature.id]
                            );
                          }}
                          className={cn(
                            "p-3 rounded-lg border text-left transition-all flex items-center justify-between",
                            isSelected 
                              ? "border-purple-300 bg-purple-50" 
                              : "border-gray-200 hover:border-gray-300"
                          )}
                        >
                          <div className="flex items-center gap-2">
                            <div className={cn(
                              "w-4 h-4 rounded border flex items-center justify-center",
                              isSelected ? "bg-purple-500 border-purple-500" : "border-gray-300"
                            )}>
                              {isSelected && <Check className="w-2.5 h-2.5 text-white" />}
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-800">{feature.name}</p>
                              <p className="text-xs text-gray-400">{feature.category}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            <div className="w-8 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-emerald-500 rounded-full" 
                                style={{ width: `${feature.quality}%` }}
                              />
                            </div>
                            <span className="text-[10px] text-gray-400">{feature.quality}%</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Cluster Count */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium text-gray-900 text-sm">Number of Clusters</h3>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setClusterCount(0)}
                        className={cn(
                          "px-3 py-1.5 text-xs font-medium rounded-full transition-all flex items-center gap-1.5",
                          clusterCount === 0
                            ? "bg-purple-100 text-purple-700 border border-purple-300"
                            : "bg-gray-100 text-gray-600 border border-gray-200 hover:border-gray-300"
                        )}
                      >
                        <Sparkles className="w-3 h-3" />
                        Auto-Detect
                      </button>
                      <button
                        onClick={() => setClusterCount(5)}
                        className={cn(
                          "px-3 py-1.5 text-xs font-medium rounded-full transition-all",
                          clusterCount > 0
                            ? "bg-purple-100 text-purple-700 border border-purple-300"
                            : "bg-gray-100 text-gray-600 border border-gray-200 hover:border-gray-300"
                        )}
                      >
                        Manual
                      </button>
                    </div>
                  </div>
                  
                  {clusterCount === 0 ? (
                    <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
                      <div className="flex items-start gap-3">
                        <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-purple-800">Auto-Detect Optimal Clusters</p>
                          <p className="text-xs text-purple-600 mt-1">
                            The algorithm will use the Elbow Method and Silhouette Score to automatically determine the optimal number of clusters (typically 3-8).
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl font-bold text-purple-700">{clusterCount}</span>
                        <span className="text-sm text-gray-500">clusters</span>
                      </div>
                      <input
                        type="range"
                        min={3}
                        max={10}
                        value={clusterCount}
                        onChange={(e) => setClusterCount(parseInt(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-500"
                      />
                      <div className="flex justify-between text-xs text-gray-400 mt-1">
                        <span>3</span>
                        <span>10</span>
                      </div>
                    </>
                  )}
                </div>
              </motion.div>
            )}

            {/* Step 1: Configure based on method (Hybrid path) */}
            {step === 1 && segmentationMethod === "hybrid" && (
              <motion.div
                key="step1-hybrid"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
                  <div className="flex items-start gap-3">
                    <Wand2 className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-amber-800 mb-1">Hybrid Approach</p>
                      <p className="text-xs text-amber-600">
                        First, we'll generate statistical clusters. Then you can apply business rule overrides.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Algorithm Selection (same as statistical) */}
                <div>
                  <h3 className="font-medium text-gray-900 text-sm mb-3">Choose Base Algorithm</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {clusteringAlgorithms.slice(0, 2).map((algo) => (
                      <button
                        key={algo.id}
                        onClick={() => setSelectedAlgorithm(algo.id)}
                        className={cn(
                          "p-4 rounded-xl border-2 text-left transition-all",
                          selectedAlgorithm === algo.id 
                            ? "border-amber-300 bg-amber-50" 
                            : "border-gray-100 hover:border-gray-200"
                        )}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium text-gray-900 text-sm">{algo.name}</h4>
                          {selectedAlgorithm === algo.id && (
                            <div className="w-4 h-4 rounded-full bg-amber-500 flex items-center justify-center">
                              <Check className="w-2.5 h-2.5 text-white" />
                            </div>
                          )}
                        </div>
                        <p className="text-xs text-gray-500">{algo.description}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quick Feature Selection */}
                <div>
                  <h3 className="font-medium text-gray-900 text-sm mb-3">Select Key Features ({selectedFeatures.length} selected)</h3>
                  <div className="flex flex-wrap gap-2">
                    {mlFeatures.map((feature) => {
                      const isSelected = selectedFeatures.includes(feature.id);
                      return (
                        <button
                          key={feature.id}
                          onClick={() => {
                            setSelectedFeatures(prev => 
                              prev.includes(feature.id) 
                                ? prev.filter(f => f !== feature.id)
                                : [...prev, feature.id]
                            );
                          }}
                          className={cn(
                            "px-3 py-1.5 rounded-full text-sm font-medium transition-all",
                            isSelected 
                              ? "bg-amber-100 text-amber-700 border border-amber-300" 
                              : "bg-gray-100 text-gray-600 border border-gray-200 hover:border-gray-300"
                          )}
                        >
                          {feature.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Cluster Count */}
                <div>
                  <h3 className="font-medium text-gray-900 text-sm mb-3">Base Clusters: {clusterCount}</h3>
                  <input
                    type="range"
                    min={3}
                    max={8}
                    value={clusterCount}
                    onChange={(e) => setClusterCount(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>
              </motion.div>
            )}

            {/* Step 2: Define Rules / Generate Clusters */}
            {step === 2 && segmentationMethod === "rule-based" && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {/* Bucket Selection */}
                {selectedTypes.map((typeId) => {
                  const type = segmentationTypes.find((t) => t.id === typeId);
                  if (!type) return null;
                  const Icon = type.icon;
                  return (
                    <div key={typeId} className={cn("rounded-xl border-2 overflow-hidden", type.borderColor)}>
                      <div className={cn("flex items-center justify-between p-4", type.bgColor)}>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-white/80 flex items-center justify-center">
                            <Icon className={cn("w-4 h-4", type.color)} />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900 text-sm">{type.name}</h3>
                            <p className="text-xs text-gray-500">
                              {(selectedBuckets[typeId] || []).length} of {type.buckets.length} selected
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => toggleAllBuckets(typeId)}
                          className={cn(
                            "px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                            (selectedBuckets[typeId] || []).length === type.buckets.length
                              ? "bg-white/80 text-gray-700 hover:bg-white"
                              : "bg-white text-primary hover:bg-white/90"
                          )}
                        >
                          {(selectedBuckets[typeId] || []).length === type.buckets.length ? "Deselect All" : "Select All"}
                        </button>
                      </div>
                      <div className="p-4 bg-white grid grid-cols-2 gap-2">
                        {type.buckets.map((bucket) => {
                          const isSelected = (selectedBuckets[typeId] || []).includes(bucket.id);
                          return (
                            <button
                              key={bucket.id}
                              onClick={() => toggleBucket(typeId, bucket.id)}
                              className={cn(
                                "p-3 rounded-lg border-2 text-left transition-all",
                                isSelected ? `${type.borderColor} ${type.bgColor}` : "border-gray-100 hover:border-gray-200"
                              )}
                            >
                              <div className="flex items-center gap-2">
                                <div className={cn(
                                  "w-4 h-4 rounded-full border-2 flex items-center justify-center",
                                  isSelected ? type.borderColor : "border-gray-300"
                                )}>
                                  {isSelected && <div className="w-2 h-2 rounded-full bg-current" style={{ color: type.color.replace("text-", "") }} />}
                                </div>
                                <span className="font-medium text-sm text-gray-900">{bucket.name}</span>
                              </div>
                              <p className="text-xs text-gray-500 mt-1 ml-6">{bucket.description}</p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}

                {/* Logic Toggle */}
                {selectedTypes.length > 1 && (
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                    <span className="text-sm text-gray-600">Combine traits:</span>
                    <div className="flex items-center bg-white rounded-lg border border-gray-200 p-1">
                      <button
                        onClick={() => setLogic("AND")}
                        className={cn(
                          "px-3 py-1.5 rounded-md text-sm font-medium transition-all",
                          logic === "AND" ? "bg-primary text-white" : "text-gray-600"
                        )}
                      >
                        Match ALL (AND)
                      </button>
                      <button
                        onClick={() => setLogic("OR")}
                        className={cn(
                          "px-3 py-1.5 rounded-md text-sm font-medium transition-all",
                          logic === "OR" ? "bg-primary text-white" : "text-gray-600"
                        )}
                      >
                        Match ANY (OR)
                      </button>
                    </div>
                  </div>
                )}

                {/* Natural Language Summary */}
                {getNaturalLanguageSummary() && (
                  <div className="p-4 bg-gradient-to-r from-violet-50 to-purple-50 rounded-xl border border-violet-200">
                    <div className="flex items-start gap-3">
                      <Wand2 className="w-5 h-5 text-violet-600 mt-0.5" />
                      <div>
                        <p className="text-xs text-violet-600 font-medium mb-1">AI-Generated Definition</p>
                        <p className="text-sm text-gray-800">
                          Customers who are <span className="font-semibold text-violet-700">{getNaturalLanguageSummary()}</span>
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Preview */}
                {canProceedStep2 && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-blue-50 rounded-xl">
                      <p className="text-2xl font-bold text-blue-700">{(estimatedSize / 1000).toFixed(0)}K</p>
                      <p className="text-xs text-blue-600">Estimated Size</p>
                    </div>
                    <div className="p-4 bg-emerald-50 rounded-xl">
                      <p className="text-2xl font-bold text-emerald-700">~{estimatedPercentage}%</p>
                      <p className="text-xs text-emerald-600">of Active Customers</p>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* Step 2: Generate Clusters (Statistical) */}
            {step === 2 && segmentationMethod === "statistical" && (
              <motion.div
                key="step2-statistical"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {generatedClusters.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-4">
                      <BarChart3 className="w-8 h-8 text-purple-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Ready to Generate Clusters</h3>
                    <p className="text-gray-500 mb-6 max-w-md mx-auto">
                      Using {selectedAlgorithm.toUpperCase()} algorithm with {selectedFeatures.length} features
                      {clusterCount === 0 
                        ? " to auto-detect optimal number of segments."
                        : ` to create ${clusterCount} customer segments.`
                      }
                    </p>
                    <Button 
                      onClick={generateClusters}
                      disabled={isGeneratingClusters}
                      className="bg-purple-600 hover:bg-purple-700"
                    >
                      {isGeneratingClusters ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          {clusterCount === 0 ? "Finding Optimal Clusters..." : "Analyzing Patterns..."}
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 mr-2" />
                          Generate Clusters
                        </>
                      )}
                    </Button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900">Generated Clusters</h3>
                        <p className="text-sm text-gray-500">{generatedClusters.length} mutually exclusive segments created</p>
                      </div>
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-full text-xs font-medium">
                        <CheckCircle className="w-3.5 h-3.5" />
                        MECE Validated
                      </div>
                    </div>

                    <div className="space-y-3">
                      {generatedClusters.map((cluster, idx) => (
                        <div key={cluster.id} className="p-4 bg-white border border-gray-200 rounded-xl hover:border-purple-200 transition-all">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-3">
                              <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center text-purple-700 font-semibold text-sm">
                                {idx + 1}
                              </div>
                              <div>
                                <input
                                  type="text"
                                  value={cluster.name}
                                  onChange={(e) => {
                                    setGeneratedClusters(prev => prev.map(c => 
                                      c.id === cluster.id ? {...c, name: e.target.value} : c
                                    ));
                                  }}
                                  className="font-medium text-gray-900 bg-transparent border-b border-transparent hover:border-gray-300 focus:border-purple-500 outline-none"
                                />
                                <p className="text-sm text-gray-500 mt-1">{cluster.description}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-lg font-bold text-gray-900">{(cluster.size / 1000).toFixed(0)}K</p>
                              <p className="text-xs text-gray-500">{((cluster.size / 300000) * 100).toFixed(1)}%</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-purple-800">Clusters are mutually exclusive</p>
                          <p className="text-xs text-purple-600">All customers assigned to exactly one cluster. No overlaps detected.</p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            )}

            {/* Step 2: Generate Clusters + Overrides (Hybrid) */}
            {step === 2 && segmentationMethod === "hybrid" && (
              <motion.div
                key="step2-hybrid"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {generatedClusters.length === 0 ? (
                  <div className="text-center py-8">
                    <Button 
                      onClick={generateClusters}
                      disabled={isGeneratingClusters}
                      className="bg-amber-600 hover:bg-amber-700"
                    >
                      {isGeneratingClusters ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Generating Base Clusters...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 mr-2" />
                          Generate Base Clusters
                        </>
                      )}
                    </Button>
                  </div>
                ) : (
                  <>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-3">Base Clusters ({generatedClusters.length})</h3>
                      <div className="grid grid-cols-2 gap-2">
                        {generatedClusters.map((cluster, idx) => (
                          <div key={cluster.id} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="flex items-center gap-2">
                              <span className="w-6 h-6 rounded bg-amber-100 text-amber-700 text-xs font-medium flex items-center justify-center">{idx + 1}</span>
                              <span className="text-sm font-medium text-gray-800">{cluster.name}</span>
                            </div>
                            <p className="text-xs text-gray-500 mt-1 ml-8">{(cluster.size / 1000).toFixed(0)}K customers</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Business Overrides */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold text-gray-900">Business Rule Overrides</h3>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setBusinessOverrides(prev => [...prev, { condition: "", action: "" }])}
                        >
                          <Plus className="w-3 h-3 mr-1" />
                          Add Override
                        </Button>
                      </div>

                      {businessOverrides.length === 0 ? (
                        <div className="p-4 bg-gray-50 rounded-xl border border-dashed border-gray-300 text-center">
                          <p className="text-sm text-gray-500">No overrides added. Click "Add Override" to apply business rules.</p>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {businessOverrides.map((override, idx) => (
                            <div key={idx} className="p-4 bg-amber-50 rounded-xl border border-amber-200">
                              <div className="flex items-start gap-3">
                                <div className="flex-1 space-y-2">
                                  <div>
                                    <label className="text-xs font-medium text-gray-600">IF condition:</label>
                                    <input
                                      type="text"
                                      value={override.condition}
                                      onChange={(e) => {
                                        setBusinessOverrides(prev => prev.map((o, i) => 
                                          i === idx ? {...o, condition: e.target.value} : o
                                        ));
                                      }}
                                      placeholder="e.g., Promo Sensitivity > 70%"
                                      className="w-full text-sm border border-amber-200 rounded-lg px-3 py-2 bg-white mt-1"
                                    />
                                  </div>
                                  <div>
                                    <label className="text-xs font-medium text-gray-600">THEN assign to:</label>
                                    <input
                                      type="text"
                                      value={override.action}
                                      onChange={(e) => {
                                        setBusinessOverrides(prev => prev.map((o, i) => 
                                          i === idx ? {...o, action: e.target.value} : o
                                        ));
                                      }}
                                      placeholder="e.g., Promo Loyalist segment"
                                      className="w-full text-sm border border-amber-200 rounded-lg px-3 py-2 bg-white mt-1"
                                    />
                                  </div>
                                </div>
                                <button
                                  onClick={() => setBusinessOverrides(prev => prev.filter((_, i) => i !== idx))}
                                  className="p-1.5 hover:bg-amber-100 rounded-lg"
                                >
                                  <Trash2 className="w-4 h-4 text-amber-600" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </>
                )}
              </motion.div>
            )}

            {/* Step 3: Review (for Statistical/Hybrid) */}
            {step === 3 && (segmentationMethod === "statistical" || segmentationMethod === "hybrid") && (
              <motion.div
                key="step3-ml"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-200">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-emerald-800">Segmentation Complete</p>
                      <p className="text-xs text-emerald-600">
                        {generatedClusters.length} segments created using {segmentationMethod === "hybrid" ? "Hybrid" : "Statistical"} method
                        {businessOverrides.length > 0 && ` with ${businessOverrides.length} business overrides`}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Summary Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 bg-blue-50 rounded-xl text-center">
                    <p className="text-2xl font-bold text-blue-700">{generatedClusters.length}</p>
                    <p className="text-xs text-blue-600">Segments</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-xl text-center">
                    <p className="text-2xl font-bold text-purple-700">{(generatedClusters.reduce((sum, c) => sum + c.size, 0) / 1000).toFixed(0)}K</p>
                    <p className="text-xs text-purple-600">Total Customers</p>
                  </div>
                  <div className="p-4 bg-emerald-50 rounded-xl text-center">
                    <p className="text-2xl font-bold text-emerald-700">100%</p>
                    <p className="text-xs text-emerald-600">Coverage</p>
                  </div>
                </div>

                {/* Cluster List */}
                <div>
                  <h3 className="font-medium text-gray-900 text-sm mb-3">Created Segments</h3>
                  <div className="space-y-2">
                    {generatedClusters.map((cluster, idx) => (
                      <div key={cluster.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <span className="w-6 h-6 rounded bg-primary/10 text-primary text-xs font-medium flex items-center justify-center">{idx + 1}</span>
                          <span className="text-sm font-medium text-gray-800">{cluster.name}</span>
                        </div>
                        <span className="text-sm text-gray-500">{(cluster.size / 1000).toFixed(0)}K</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: Review (for Rule-Based) - renamed to step 3 */}
            {step === 3 && segmentationMethod === "rule-based" && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {/* Rule Details */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Rule Name *</label>
                    <input
                      type="text"
                      value={ruleName}
                      onChange={(e) => setRuleName(e.target.value)}
                      placeholder="e.g., High-Value Promo Seekers"
                      className="w-full text-sm border border-gray-200 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                    <textarea
                      value={ruleDescription}
                      onChange={(e) => setRuleDescription(e.target.value)}
                      placeholder="Describe the purpose of this segment..."
                      rows={3}
                      className="w-full text-sm border border-gray-200 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none resize-none"
                    />
                  </div>
                </div>

                {/* Summary Card */}
                <div className="p-5 bg-gray-50 rounded-xl border border-gray-200">
                  <h3 className="font-semibold text-gray-900 text-sm mb-4">Rule Summary</h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Segmentation Types</span>
                      <div className="flex gap-1">
                        {selectedTypes.map((typeId) => {
                          const type = segmentationTypes.find((t) => t.id === typeId);
                          return type ? (
                            <span key={typeId} className={cn("px-2 py-0.5 rounded-full text-xs font-medium", type.bgColor, type.color)}>
                              {type.name}
                            </span>
                          ) : null;
                        })}
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Logic</span>
                      <span className="font-medium text-gray-900">{logic === "AND" ? "Match ALL" : "Match ANY"}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Estimated Size</span>
                      <span className="font-medium text-gray-900">{(estimatedSize / 1000).toFixed(0)}K customers (~{estimatedPercentage}%)</span>
                    </div>
                  </div>

                  {getNaturalLanguageSummary() && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="text-xs text-gray-500 mb-1">Definition</p>
                      <p className="text-sm text-gray-800">{getNaturalLanguageSummary()}</p>
                    </div>
                  )}
                </div>

                {/* Status & Default Settings */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Status */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Status</label>
                    <div className="flex items-center bg-gray-100 rounded-lg p-1">
                      <button
                        onClick={() => setRuleStatus("active")}
                        className={cn(
                          "flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all",
                          ruleStatus === "active" ? "bg-white shadow-sm text-emerald-600" : "text-gray-600"
                        )}
                      >
                        Active
                      </button>
                      <button
                        onClick={() => setRuleStatus("draft")}
                        className={cn(
                          "flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all",
                          ruleStatus === "draft" ? "bg-white shadow-sm text-amber-600" : "text-gray-600"
                        )}
                      >
                        Draft
                      </button>
                    </div>
                  </div>

                  {/* Set as Default */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Default Rule</label>
                    <button
                      onClick={() => setIsDefaultRule(!isDefaultRule)}
                      className={cn(
                        "w-full px-3 py-2 rounded-lg text-sm font-medium transition-all border-2",
                        isDefaultRule 
                          ? "bg-blue-50 border-blue-500 text-blue-700" 
                          : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
                      )}
                    >
                      {isDefaultRule ? (
                        <span className="flex items-center justify-center gap-2">
                          <Star className="w-4 h-4 fill-current" />
                          Default for Recommendations
                        </span>
                      ) : (
                        <span className="flex items-center justify-center gap-2">
                          <Star className="w-4 h-4" />
                          Set as Default
                        </span>
                      )}
                    </button>
                    <p className="text-xs text-gray-500 mt-1">Takes effect from next day</p>
                  </div>
                </div>

                {/* MECE Validation */}
                <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-emerald-800">MECE Validation Passed</p>
                      <p className="text-xs text-emerald-600">No overlapping rules. All customers will fall into exactly one bucket per layer.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 4: Save & Activate (All Methods) */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {/* Segment Details */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Segment Name *</label>
                    <input
                      type="text"
                      value={ruleName}
                      onChange={(e) => setRuleName(e.target.value)}
                      placeholder="e.g., High-Value Promo Seekers"
                      className="w-full text-sm border border-gray-200 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                    <textarea
                      value={ruleDescription}
                      onChange={(e) => setRuleDescription(e.target.value)}
                      placeholder="Describe the purpose and characteristics of this segment..."
                      rows={3}
                      className="w-full text-sm border border-gray-200 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none resize-none"
                    />
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Tags</label>
                  <div className="flex flex-wrap gap-2">
                    {["High Value", "Promo Sensitive", "At-Risk", "New Customer", "Loyalty", "Digital"].map((tag) => (
                      <button
                        key={tag}
                        className="px-3 py-1.5 text-xs font-medium rounded-full border border-gray-200 bg-white text-gray-600 hover:border-primary hover:text-primary transition-all"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Status & Visibility */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Status</label>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setRuleStatus("active")}
                        className={cn(
                          "flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all border",
                          ruleStatus === "active" 
                            ? "bg-emerald-50 border-emerald-300 text-emerald-700" 
                            : "bg-white border-gray-200 text-gray-600"
                        )}
                      >
                        Active
                      </button>
                      <button
                        onClick={() => setRuleStatus("draft")}
                        className={cn(
                          "flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all border",
                          ruleStatus === "draft" 
                            ? "bg-amber-50 border-amber-300 text-amber-700" 
                            : "bg-white border-gray-200 text-gray-600"
                        )}
                      >
                        Draft
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Visibility</label>
                    <select className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white">
                      <option>All Teams</option>
                      <option>Marketing Only</option>
                      <option>Analytics Only</option>
                      <option>Personalization Engine</option>
                    </select>
                  </div>
                </div>

                {/* Summary */}
                <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                  <h4 className="font-medium text-blue-800 text-sm mb-3">Segment Summary</h4>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Method:</span>
                      <span className="font-medium text-gray-800 capitalize">{segmentationMethod?.replace("-", " ")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Version:</span>
                      <span className="font-medium text-gray-800">v1</span>
                    </div>
                    {segmentationMethod === "rule-based" && (
                      <>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Segment Types:</span>
                          <span className="font-medium text-gray-800">{selectedTypes.length}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Est. Size:</span>
                          <span className="font-medium text-gray-800">{(estimatedSize / 1000).toFixed(0)}K</span>
                        </div>
                      </>
                    )}
                    {(segmentationMethod === "statistical" || segmentationMethod === "hybrid") && (
                      <>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Clusters:</span>
                          <span className="font-medium text-gray-800">{generatedClusters.length}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Total Size:</span>
                          <span className="font-medium text-gray-800">{(generatedClusters.reduce((sum, c) => sum + c.size, 0) / 1000).toFixed(0)}K</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* What Happens Next */}
                <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200">
                  <h4 className="font-medium text-emerald-800 text-sm mb-2">What happens when you save?</h4>
                  <ul className="space-y-1.5 text-sm text-emerald-700">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      Segment added to Promo-Recommendation Engine
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      Available in Banner Builder & Campaign Targeting
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      Membership calculated automatically
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      Version controlled & fully traceable
                    </li>
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 bg-gray-50 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => step > 0 ? setStep(step - 1) : onClose()}
          >
            {step > 0 ? "Back" : "Cancel"}
          </Button>
          <div className="flex items-center gap-3">
            {/* Step 0: Method Selection */}
            {step === 0 && (
              <Button
                onClick={() => setStep(1)}
                disabled={!segmentationMethod}
              >
                Continue
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            )}

            {/* Step 1-3: Based on method */}
            {step === 1 && (
              <Button
                onClick={() => setStep(2)}
                disabled={
                  segmentationMethod === "rule-based" 
                    ? !canProceedStep1 
                    : selectedFeatures.length < 2
                }
              >
                Continue
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            )}

            {step === 2 && (
              <Button
                onClick={() => setStep(3)}
                disabled={
                  segmentationMethod === "rule-based" 
                    ? !canProceedStep2 
                    : generatedClusters.length === 0
                }
              >
                Continue
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            )}

            {step === 3 && (
              <Button
                onClick={() => setStep(4)}
                disabled={segmentationMethod === "rule-based" ? !canSave : generatedClusters.length === 0}
              >
                Continue to Save
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            )}

            {step === 4 && (
              <Button onClick={handleSave} disabled={!ruleName.trim() || isSaving}>
                {isSaving ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Save & Activate Segment
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function SegmentRepository() {
  const [rules, setRules] = useState<SegmentRule[]>(initialSegmentRules);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [editingRule, setEditingRule] = useState<SegmentRule | null>(null);
  const [viewingHistory, setViewingHistory] = useState<SegmentRule | null>(null);
  const [isRecalculating, setIsRecalculating] = useState(false);
  const [recalculatingName, setRecalculatingName] = useState("");
  const [isCreatePanelOpen, setIsCreatePanelOpen] = useState(false);

  // Filtered rules
  const filteredRules = useMemo(() => {
    return rules.filter((rule) => {
      const matchesSearch = rule.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rule.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === "all" || 
        (statusFilter === "defaults" ? rule.isDefault : rule.status === statusFilter);
      return matchesSearch && matchesStatus;
    });
  }, [rules, searchQuery, statusFilter]);

  // Stats
  const stats = useMemo(() => ({
    total: rules.length,
    active: rules.filter((r) => r.status === "active").length,
    draft: rules.filter((r) => r.status === "draft").length,
  }), [rules]);

  // Handlers
  const handleSaveRule = (updatedRule: SegmentRule, changes: string) => {
    const newVersion = updatedRule.version + 1;
    
    // If setting as default, remove default from all other rules
    const updatedRules = rules.map(r => {
      if (r.id === updatedRule.id) {
        return {
          ...updatedRule,
          version: newVersion,
          lastModifiedBy: "Current User",
          lastModifiedAt: new Date(),
          versionHistory: [
            { version: newVersion, modifiedBy: "Current User", modifiedAt: new Date(), changes },
            ...updatedRule.versionHistory,
          ],
        };
      }
      // Remove default from other rules if this one is being set as default
      if (updatedRule.isDefault && r.isDefault && r.id !== updatedRule.id) {
        return { ...r, isDefault: false };
      }
      return r;
    });
    
    setRules(updatedRules);
    setEditingRule(null);

    // Show recalculation toast
    setRecalculatingName(updatedRule.name);
    setIsRecalculating(true);
    setTimeout(() => setIsRecalculating(false), 3000);
  };

  const handleSaveAsNew = (newRule: SegmentRule) => {
    setRules((prev) => [newRule, ...prev]);
    setEditingRule(null);

    // Show recalculation toast
    setRecalculatingName(newRule.name);
    setIsRecalculating(true);
    setTimeout(() => setIsRecalculating(false), 3000);
  };

  const handleClone = (rule: SegmentRule) => {
    const clonedRule: SegmentRule = {
      ...rule,
      id: `seg-${Date.now()}`,
      name: `${rule.name} — v2`,
      version: 1,
      isDefault: false,
      isLocked: false,
      status: "draft",
      createdBy: "Current User",
      createdAt: new Date(),
      lastModifiedBy: "Current User",
      lastModifiedAt: new Date(),
      usedIn: [],
      versionHistory: [
        { version: 1, modifiedBy: "Current User", modifiedAt: new Date(), changes: `Cloned from "${rule.name}"` },
      ],
    };
    setRules((prev) => [clonedRule, ...prev]);
  };

  const handleDelete = (ruleId: string) => {
    setRules((prev) => prev.filter((r) => r.id !== ruleId));
  };

  const handleToggleLock = (ruleId: string) => {
    setRules((prev) => prev.map((r) => 
      r.id === ruleId ? { ...r, isLocked: !r.isLocked } : r
    ));
  };

  const handleCreateNewRule = (newRule: SegmentRule) => {
    setRules((prev) => [newRule, ...prev]);
    setIsCreatePanelOpen(false);

    // Show recalculation toast
    setRecalculatingName(newRule.name);
    setIsRecalculating(true);
    setTimeout(() => setIsRecalculating(false), 3000);
  };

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
                Segment Repository
              </h1>
              <p className="text-[14px] text-gray-500 mt-1">
                Source of truth for all customer segmentation rules
              </p>
            </div>
            <Button onClick={() => setIsCreatePanelOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Create New Segment
            </Button>
          </div>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="grid grid-cols-4 gap-4 mb-6"
        >
          <Card className="shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                <Layers className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                <p className="text-xs text-gray-500">Total Rules</p>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.active}</p>
                <p className="text-xs text-gray-500">Active</p>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center">
                <FileText className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.draft}</p>
                <p className="text-xs text-gray-500">Drafts</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Search & Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-4 mb-6"
        >
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search segment rules..."
              className="w-full text-sm border border-gray-200 rounded-lg pl-11 pr-4 py-2.5 bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
            />
          </div>
          <div className="flex items-center gap-2">
            {["all", "active", "draft", "archived"].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                  statusFilter === status
                    ? "bg-primary text-white"
                    : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
                )}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Rules Grid */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-4"
        >
          {filteredRules.map((rule) => (
            <SegmentRuleCard
              key={rule.id}
              rule={rule}
              onEdit={() => setEditingRule(rule)}
              onClone={() => handleClone(rule)}
              onDelete={() => handleDelete(rule.id)}
              onViewHistory={() => setViewingHistory(rule)}
              onToggleLock={() => handleToggleLock(rule.id)}
            />
          ))}
        </motion.div>

        {filteredRules.length === 0 && (
          <div className="text-center py-16">
            <Target className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-1">No segment rules found</h3>
            <p className="text-sm text-gray-500">Try adjusting your search or filters</p>
          </div>
        )}

        {/* What Happens After Edit Info */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 p-6 bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl border border-violet-200"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-violet-100 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-6 h-6 text-violet-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">What Happens When You Edit a Rule?</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-start gap-2">
                  <RefreshCw className="w-4 h-4 text-violet-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-800">Recalculate</p>
                    <p className="text-xs text-gray-500">Membership updates dynamically</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Zap className="w-4 h-4 text-violet-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-800">Auto-Update</p>
                    <p className="text-xs text-gray-500">Downstream workflows refresh</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <GitBranch className="w-4 h-4 text-violet-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-800">Version History</p>
                    <p className="text-xs text-gray-500">v3, v4, etc. tracked</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Shield className="w-4 h-4 text-violet-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-800">Audit Trail</p>
                    <p className="text-xs text-gray-500">Who, when, what changed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Modals */}
      <EditModal
        rule={editingRule}
        isOpen={!!editingRule}
        onClose={() => setEditingRule(null)}
        onSave={handleSaveRule}
        onSaveAsNew={handleSaveAsNew}
      />

      <VersionHistoryModal
        rule={viewingHistory}
        isOpen={!!viewingHistory}
        onClose={() => setViewingHistory(null)}
      />

      {/* Create Rule Panel */}
      <CreateRulePanel
        isOpen={isCreatePanelOpen}
        onClose={() => setIsCreatePanelOpen(false)}
        onSave={handleCreateNewRule}
      />

      {/* Recalculation Toast */}
      <RecalculationToast isVisible={isRecalculating} segmentName={recalculatingName} />
    </div>
  );
}
