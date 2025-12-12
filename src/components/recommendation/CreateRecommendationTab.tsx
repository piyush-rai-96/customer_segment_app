"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, ChevronDown, ChevronUp, TrendingUp, Users, Target, Sparkles, Zap,
  BarChart3, Percent, DollarSign, Gift, Package, Tag, Calendar, Store, X, Check,
  Save, Lightbulb, Layers, MessageSquare, Send, Bot, User, Loader2, Trash2,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FilterProps {
  dateRange: string;
  channel: string;
  offerType: string;
  category: string;
  season: string;
}

interface RecommendedPromo {
  id: string;
  name: string;
  type: string;
  category: string;
  segmentFitScore: number;
  categoryFitScore: number;
  predictedLift: number;
  predictedMargin: number;
  predictedEngagement: number;
  compositeScore: number;
  dateRange: string;
  discountDepth: string;
  channel: string;
  explanation: string;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const availableSegments = [
  { id: "premium", name: "Premium Shoppers", opportunity: "high", customers: 45000 },
  { id: "deal-seekers", name: "Deal Seekers", opportunity: "high", customers: 120000 },
  { id: "loyalists", name: "Brand Loyalists", opportunity: "medium", customers: 35000 },
  { id: "occasional", name: "Occasional Buyers", opportunity: "medium", customers: 80000 },
  { id: "new-customers", name: "New Customers", opportunity: "high", customers: 25000 },
  { id: "at-risk", name: "At-Risk Customers", opportunity: "high", customers: 18000 },
];

const availableCategories = [
  { id: "electronics", name: "Electronics", relevance: "high" },
  { id: "apparel", name: "Apparel", relevance: "high" },
  { id: "beauty", name: "Beauty", relevance: "medium" },
  { id: "grocery", name: "Grocery", relevance: "medium" },
  { id: "home-garden", name: "Home & Garden", relevance: "low" },
  { id: "sports", name: "Sports & Outdoors", relevance: "medium" },
];

const mockRecommendedPromos: RecommendedPromo[] = [
  { id: "REC-2024-001", name: "Premium Electronics Flash Sale", type: "% Off", category: "Electronics", segmentFitScore: 94, categoryFitScore: 92, predictedLift: 28.5, predictedMargin: 1.2, predictedEngagement: 87, compositeScore: 95, dateRange: "Dec 15-22", discountDepth: "20%", channel: "Omni", explanation: "High segment alignment with Premium Shoppers. Historical data shows 28% lift in similar campaigns." },
  { id: "REC-2024-002", name: "Apparel BOGO Holiday Special", type: "BOGO", category: "Apparel", segmentFitScore: 91, categoryFitScore: 89, predictedLift: 32.1, predictedMargin: -0.8, predictedEngagement: 92, compositeScore: 91, dateRange: "Dec 18-25", discountDepth: "50%", channel: "Store", explanation: "BOGO mechanics historically perform well with Deal Seekers. High engagement expected." },
  { id: "REC-2024-003", name: "Beauty Gift Set Bundle", type: "Bundle", category: "Beauty", segmentFitScore: 88, categoryFitScore: 95, predictedLift: 24.3, predictedMargin: 2.1, predictedEngagement: 85, compositeScore: 89, dateRange: "Dec 10-24", discountDepth: "15%", channel: "Online", explanation: "Bundle offers show highest margin retention. Beauty category peaks during holiday gifting." },
  { id: "REC-2024-004", name: "Home Decor Season Sale", type: "$ Off", category: "Home & Garden", segmentFitScore: 82, categoryFitScore: 86, predictedLift: 18.7, predictedMargin: 0.5, predictedEngagement: 78, compositeScore: 82, dateRange: "Dec 12-20", discountDepth: "$15", channel: "Omni", explanation: "Steady performance with $ Off mechanics. Home & Garden shows consistent response." },
  { id: "REC-2024-005", name: "Sports Gear Clearance", type: "Markdown", category: "Sports & Outdoors", segmentFitScore: 76, categoryFitScore: 80, predictedLift: 15.2, predictedMargin: -1.5, predictedEngagement: 72, compositeScore: 76, dateRange: "Dec 20-31", discountDepth: "35%", channel: "Store", explanation: "Markdown effective for inventory clearance. Lower margin but helps clear seasonal stock." },
  { id: "REC-2024-006", name: "Grocery Weekly Deals", type: "% Off", category: "Grocery", segmentFitScore: 70, categoryFitScore: 72, predictedLift: 12.4, predictedMargin: -2.1, predictedEngagement: 68, compositeScore: 70, dateRange: "Dec 15-21", discountDepth: "25%", channel: "Store", explanation: "Lower lift but high frequency. Grocery promos drive store traffic but margin-sensitive." },
  { id: "REC-2024-007", name: "Electronics Doorbusters", type: "% Off", category: "Electronics", segmentFitScore: 89, categoryFitScore: 91, predictedLift: 35.2, predictedMargin: -1.2, predictedEngagement: 94, compositeScore: 88, dateRange: "Dec 26-28", discountDepth: "40%", channel: "Store", explanation: "Post-holiday doorbusters drive high traffic. Strong engagement but watch margin impact." },
  { id: "REC-2024-008", name: "New Year Apparel Refresh", type: "% Off", category: "Apparel", segmentFitScore: 85, categoryFitScore: 87, predictedLift: 22.8, predictedMargin: 0.8, predictedEngagement: 81, compositeScore: 85, dateRange: "Jan 1-7", discountDepth: "30%", channel: "Omni", explanation: "New Year refresh campaigns show strong performance with Brand Loyalists." },
  { id: "REC-2024-009", name: "Beauty Essentials BOGO", type: "BOGO", category: "Beauty", segmentFitScore: 83, categoryFitScore: 88, predictedLift: 26.5, predictedMargin: -0.3, predictedEngagement: 86, compositeScore: 84, dateRange: "Dec 15-20", discountDepth: "50%", channel: "Online", explanation: "BOGO on beauty essentials drives basket size. Online channel preferred for this category." },
  { id: "REC-2024-010", name: "Home Organization Bundle", type: "Bundle", category: "Home & Garden", segmentFitScore: 79, categoryFitScore: 84, predictedLift: 19.3, predictedMargin: 1.5, predictedEngagement: 75, compositeScore: 80, dateRange: "Jan 2-15", discountDepth: "20%", channel: "Omni", explanation: "New Year organization bundles align with seasonal trends. Good margin retention." },
  { id: "REC-2024-011", name: "Winter Sports Flash Sale", type: "% Off", category: "Sports & Outdoors", segmentFitScore: 81, categoryFitScore: 83, predictedLift: 21.7, predictedMargin: 0.2, predictedEngagement: 79, compositeScore: 81, dateRange: "Dec 18-24", discountDepth: "25%", channel: "Store", explanation: "Winter sports equipment peaks during holiday season. In-store experience drives conversion." },
  { id: "REC-2024-012", name: "Grocery Holiday Feast", type: "Bundle", category: "Grocery", segmentFitScore: 74, categoryFitScore: 78, predictedLift: 16.8, predictedMargin: 0.4, predictedEngagement: 71, compositeScore: 75, dateRange: "Dec 20-25", discountDepth: "15%", channel: "Store", explanation: "Holiday meal bundles drive basket size. Better margin than straight discounts." },
];

const typeIcons: Record<string, React.ReactNode> = {
  "BOGO": <Gift className="w-3 h-3" />,
  "% Off": <Percent className="w-3 h-3" />,
  "$ Off": <DollarSign className="w-3 h-3" />,
  "Bundle": <Package className="w-3 h-3" />,
  "Markdown": <Tag className="w-3 h-3" />,
};

const typeColors: Record<string, string> = {
  "BOGO": "bg-purple-50 text-purple-700 border-purple-200",
  "% Off": "bg-blue-50 text-blue-700 border-blue-200",
  "$ Off": "bg-green-50 text-green-700 border-green-200",
  "Bundle": "bg-amber-50 text-amber-700 border-amber-200",
  "Markdown": "bg-red-50 text-red-700 border-red-200",
};

export default function CreateRecommendationTab({ filters }: { filters: FilterProps }) {
  const [selectedSegments, setSelectedSegments] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [segmentDropdownOpen, setSegmentDropdownOpen] = useState(false);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState("compositeScore");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [resultLimit, setResultLimit] = useState<number>(10);
  const [selectedPromos, setSelectedPromos] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedPromoDetail, setSelectedPromoDetail] = useState<RecommendedPromo | null>(null);
  const [draftName, setDraftName] = useState("");
  const [chatExpanded, setChatExpanded] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  
  // Generate state
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);
  const [removedPromos, setRemovedPromos] = useState<string[]>([]);

  const hasSelections = selectedSegments.length > 0 && selectedCategories.length > 0;
  const canGenerate = hasSelections && !hasGenerated;
  const showResults = hasSelections && hasGenerated;
  
  const handleGenerate = () => {
    if (!hasSelections) return;
    setIsGenerating(true);
    // Simulate AI generation with 2-3 second delay
    setTimeout(() => {
      setIsGenerating(false);
      setHasGenerated(true);
    }, 2500);
  };
  
  // Reset generated state when selections change
  useEffect(() => {
    setHasGenerated(false);
  }, [selectedSegments, selectedCategories]);
  const totalReachableCustomers = selectedSegments.reduce((sum, segId) => {
    const seg = availableSegments.find(s => s.id === segId);
    return sum + (seg?.customers || 0);
  }, 0);

  const predictedKPIs = hasSelections ? {
    lift: 24.8 + (selectedSegments.length * 2.1),
    margin: 0.6 + (selectedCategories.length * 0.3),
    reach: totalReachableCustomers,
    engagement: 78 + (selectedSegments.filter(s => availableSegments.find(seg => seg.id === s)?.opportunity === "high").length * 4),
  } : { lift: 0, margin: 0, reach: 0, engagement: 0 };

  const filteredPromos = showResults ? mockRecommendedPromos
    .filter(promo => !removedPromos.includes(promo.id)) // Exclude removed promos
    .filter(promo => !searchQuery || promo.id.toLowerCase().includes(searchQuery.toLowerCase()) || promo.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .filter(promo => filters.offerType === "All Types" || promo.type === filters.offerType)
    .filter(promo => {
      const categoryMatch = selectedCategories.some(catId => {
        const cat = availableCategories.find(c => c.id === catId);
        return cat?.name === promo.category;
      });
      return filters.category === "All Categories" ? categoryMatch : promo.category === filters.category;
    })
    .sort((a, b) => {
      const aVal = a[sortField as keyof RecommendedPromo] as number;
      const bVal = b[sortField as keyof RecommendedPromo] as number;
      return sortDirection === "desc" ? bVal - aVal : aVal - bVal;
    })
    .slice(0, resultLimit === -1 ? undefined : resultLimit)
  : [];

  const handleRemovePromo = (promoId: string) => {
    setRemovedPromos(prev => [...prev, promoId]);
    setSelectedPromos(prev => prev.filter(id => id !== promoId));
  };

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [chatMessages]);

  const handleSort = (field: string) => {
    if (sortField === field) setSortDirection(prev => prev === "desc" ? "asc" : "desc");
    else { setSortField(field); setSortDirection("desc"); }
  };

  const togglePromoSelection = (promoId: string) => {
    setSelectedPromos(prev => prev.includes(promoId) ? prev.filter(id => id !== promoId) : [...prev, promoId]);
  };

  const openPromoDetail = (promo: RecommendedPromo) => { setSelectedPromoDetail(promo); setDrawerOpen(true); };

  const handleSaveDraft = () => {
    if (!draftName.trim() || selectedPromos.length === 0) return;
    setDraftName("");
    setSelectedPromos([]);
  };

  const handleChatSubmit = () => {
    if (!chatInput.trim()) return;
    setChatMessages(prev => [...prev, { id: `msg-${Date.now()}`, role: "user", content: chatInput }]);
    setChatInput("");
    setIsTyping(true);
    setTimeout(() => {
      const response = chatInput.toLowerCase().includes("why") 
        ? `Based on your selection of ${selectedSegments.length} segments and ${selectedCategories.length} categories, the top recommendation scores highest due to:\n\n• 94% Segment Fit - Strong alignment\n• 92% Category Fit - Electronics performs well in Q4\n• +28.5% Predicted Lift - Above historical average`
        : chatInput.toLowerCase().includes("compare")
        ? "Comparing top 2 promos:\n\nREC-2024-001 (% Off): Higher margin (+1.2 pts)\nREC-2024-002 (BOGO): Higher lift (+32.1%), but margin erosion"
        : "I can help you understand the recommendations. Try asking:\n• \"Why is this promo recommended?\"\n• \"Compare these two promos\"\n• \"What's the margin risk?\"";
      setChatMessages(prev => [...prev, { id: `msg-${Date.now() + 1}`, role: "assistant", content: response }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* SEGMENT & CATEGORY SELECTION */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-900">Segment & Category Selection</h3>
            {(selectedSegments.length > 0 || selectedCategories.length > 0) && (
              <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                <Target className="w-3 h-3" />
                <span>{selectedSegments.length} Segments · {selectedCategories.length} Categories</span>
              </div>
            )}
          </div>
          <div className="flex items-start gap-4">
            {/* Segment Multi-Select */}
            <div className="flex-1 relative">
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Customer Segments</label>
              <button onClick={() => { setSegmentDropdownOpen(!segmentDropdownOpen); setCategoryDropdownOpen(false); }} className="w-full flex items-center justify-between px-4 py-2.5 text-sm bg-white border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-blue-500" />
                  <span className="text-gray-700">{selectedSegments.length > 0 ? `${selectedSegments.length} segments selected` : "Select segments..."}</span>
                </div>
                <ChevronDown className={cn("w-4 h-4 text-gray-400 transition-transform", segmentDropdownOpen && "rotate-180")} />
              </button>
              <AnimatePresence>
                {segmentDropdownOpen && (
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 overflow-hidden">
                    <div className="px-3 py-2 bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-100">
                      <div className="flex items-center gap-1.5 text-xs text-amber-700"><Sparkles className="w-3 h-3" /><span className="font-medium">AI suggests high-opportunity segments</span></div>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {availableSegments.map(segment => (
                        <label key={segment.id} className="flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 cursor-pointer">
                          <input type="checkbox" checked={selectedSegments.includes(segment.id)} onChange={(e) => setSelectedSegments(prev => e.target.checked ? [...prev, segment.id] : prev.filter(s => s !== segment.id))} className="rounded border-gray-300 text-blue-600" />
                          <div className="flex-1">
                            <span className="text-sm text-gray-700">{segment.name}</span>
                            <span className="text-xs text-gray-400 ml-2">({(segment.customers / 1000).toFixed(0)}K)</span>
                          </div>
                          {segment.opportunity === "high" && <span className="px-1.5 py-0.5 text-[10px] font-medium bg-green-100 text-green-700 rounded-full">High Opp</span>}
                        </label>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {/* Category Multi-Select */}
            <div className="flex-1 relative">
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Product Categories</label>
              <button onClick={() => { setCategoryDropdownOpen(!categoryDropdownOpen); setSegmentDropdownOpen(false); }} className="w-full flex items-center justify-between px-4 py-2.5 text-sm bg-white border border-gray-200 rounded-lg hover:border-purple-300 transition-colors">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-purple-500" />
                  <span className="text-gray-700">{selectedCategories.length > 0 ? `${selectedCategories.length} categories selected` : "Select categories..."}</span>
                </div>
                <ChevronDown className={cn("w-4 h-4 text-gray-400 transition-transform", categoryDropdownOpen && "rotate-180")} />
              </button>
              <AnimatePresence>
                {categoryDropdownOpen && (
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 overflow-hidden">
                    <div className="px-3 py-2 bg-gradient-to-r from-purple-50 to-indigo-50 border-b border-purple-100">
                      <div className="flex items-center gap-1.5 text-xs text-purple-700"><Sparkles className="w-3 h-3" /><span className="font-medium">AI suggests relevant categories</span></div>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {availableCategories.map(category => (
                        <label key={category.id} className="flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 cursor-pointer">
                          <input type="checkbox" checked={selectedCategories.includes(category.id)} onChange={(e) => setSelectedCategories(prev => e.target.checked ? [...prev, category.id] : prev.filter(c => c !== category.id))} className="rounded border-gray-300 text-purple-600" />
                          <span className="flex-1 text-sm text-gray-700">{category.name}</span>
                          {category.relevance === "high" && <span className="px-1.5 py-0.5 text-[10px] font-medium bg-purple-100 text-purple-700 rounded-full">Relevant</span>}
                        </label>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* CONTENT BASED ON SELECTIONS */}
      {!hasSelections ? (
        /* No selections - show empty state */
        <Card>
          <CardContent className="p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4"><Target className="w-8 h-8 text-gray-400" /></div>
            <h3 className="text-lg font-medium text-gray-700 mb-2">Select Segments & Categories</h3>
            <p className="text-gray-500 max-w-md mx-auto mb-4">Choose at least one customer segment and one product category above to generate AI-powered promo recommendations.</p>
            <div className="flex items-center justify-center gap-4 text-sm text-gray-400">
              <span className="flex items-center gap-1"><Users className="w-4 h-4" /> 0 segments</span>
              <span>·</span>
              <span className="flex items-center gap-1"><Layers className="w-4 h-4" /> 0 categories</span>
            </div>
          </CardContent>
        </Card>
      ) : isGenerating ? (
        /* Loading state - generating recommendations */
        <Card>
          <CardContent className="p-12 text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mx-auto mb-6"
            >
              <Loader2 className="w-10 h-10 text-white animate-spin" />
            </motion.div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Generating Recommendations</h3>
            <p className="text-gray-500 max-w-md mx-auto mb-4">
              AI is analyzing {selectedSegments.length} segments × {selectedCategories.length} categories to find the best promo opportunities...
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-blue-600">
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span>Evaluating fit scores, lift predictions, and margin impact</span>
            </div>
          </CardContent>
        </Card>
      ) : !hasGenerated ? (
        /* Has selections but not generated yet - show Generate button */
        <Card>
          <CardContent className="p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Ready to Generate Recommendations</h3>
            <p className="text-gray-500 max-w-md mx-auto mb-6">
              You&apos;ve selected {selectedSegments.length} segment{selectedSegments.length > 1 ? "s" : ""} and {selectedCategories.length} categor{selectedCategories.length > 1 ? "ies" : "y"}. 
              Click generate to get AI-powered promo recommendations.
            </p>
            <div className="flex items-center justify-center gap-4 text-sm text-gray-500 mb-6">
              <span className="flex items-center gap-1 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full">
                <Users className="w-4 h-4" /> {selectedSegments.length} segments
              </span>
              <span className="flex items-center gap-1 px-3 py-1.5 bg-purple-50 text-purple-700 rounded-full">
                <Layers className="w-4 h-4" /> {selectedCategories.length} categories
              </span>
              <span className="flex items-center gap-1 px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-full">
                <Users className="w-4 h-4" /> {(totalReachableCustomers / 1000).toFixed(0)}K customers
              </span>
            </div>
            <Button onClick={handleGenerate} size="lg" className="gap-2 px-8">
              <Sparkles className="w-5 h-5" />
              Generate Recommendations
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* KPI Summary */}
          <div className="grid grid-cols-4 gap-4">
            <Card><CardContent className="p-4"><div className="flex items-center gap-2 text-gray-500 text-xs mb-2"><TrendingUp className="w-4 h-4 text-emerald-500" />Predicted Lift</div><p className="text-2xl font-bold text-gray-900">+{predictedKPIs.lift.toFixed(1)}%</p><p className="text-xs text-emerald-600 mt-1">Above category average</p></CardContent></Card>
            <Card><CardContent className="p-4"><div className="flex items-center gap-2 text-gray-500 text-xs mb-2"><BarChart3 className="w-4 h-4 text-blue-500" />Predicted Margin Δ</div><p className="text-2xl font-bold text-gray-900">+{predictedKPIs.margin.toFixed(1)} pts</p><p className="text-xs text-blue-600 mt-1">Margin-positive</p></CardContent></Card>
            <Card><CardContent className="p-4"><div className="flex items-center gap-2 text-gray-500 text-xs mb-2"><Users className="w-4 h-4 text-purple-500" />Reachable Customers</div><p className="text-2xl font-bold text-gray-900">{(predictedKPIs.reach / 1000).toFixed(0)}K</p><p className="text-xs text-purple-600 mt-1">Combined audience</p></CardContent></Card>
            <Card><CardContent className="p-4"><div className="flex items-center gap-2 text-gray-500 text-xs mb-2"><Zap className="w-4 h-4 text-amber-500" />Predicted Engagement</div><p className="text-2xl font-bold text-gray-900">{predictedKPIs.engagement}%</p><p className="text-xs text-amber-600 mt-1">High responsiveness</p></CardContent></Card>
          </div>

          {/* AI Summary */}
          <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-amber-50 to-orange-50/50 rounded-xl border border-amber-100">
            <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center"><Sparkles className="w-4 h-4 text-amber-600" /></div>
            <p className="text-sm text-gray-700"><span className="font-medium text-amber-800">AI Summary:</span> For {selectedSegments.length} segments × {selectedCategories.length} categories, top recommendations show {filteredPromos[0]?.compositeScore || "high"}+ composite scores with {predictedKPIs.margin >= 0 ? "positive" : "watch"} margin outlook.</p>
          </div>

          {/* Promo Table */}
          <Card>
            <CardContent className="p-0">
              <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center"><Target className="w-5 h-5 text-white" /></div>
                  <div><h3 className="text-[15px] font-semibold text-gray-900">Recommended Promos</h3><p className="text-[12px] text-gray-500">{filteredPromos.length} recommendations</p></div>
                </div>
                <div className="flex items-center gap-3">
                  {/* Delete Selected */}
                  {selectedPromos.length > 0 && (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => { setRemovedPromos(prev => [...prev, ...selectedPromos]); setSelectedPromos([]); }}
                      className="gap-1.5 text-xs text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
                    >
                      <Trash2 className="w-3 h-3" />
                      Delete ({selectedPromos.length})
                    </Button>
                  )}
                  <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
                    {[5, 10, -1].map((limit) => (
                      <button key={limit} onClick={() => setResultLimit(limit)} className={cn("px-3 py-1 text-xs font-medium rounded-md transition-colors", resultLimit === limit ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700")}>{limit === -1 ? "All" : `Top ${limit}`}</button>
                    ))}
                  </div>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input type="text" placeholder="Search promos..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg w-56" />
                  </div>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100">
                      <th className="py-3 px-4 text-left"><input type="checkbox" checked={selectedPromos.length === filteredPromos.length && filteredPromos.length > 0} onChange={(e) => setSelectedPromos(e.target.checked ? filteredPromos.map(p => p.id) : [])} className="rounded border-gray-300 text-blue-600" /></th>
                      <th className="py-3 px-4 text-left text-[11px] font-semibold text-gray-500 uppercase">Promo ID</th>
                      <th className="py-3 px-4 text-left text-[11px] font-semibold text-gray-500 uppercase">Type</th>
                      <th className="py-3 px-4 text-left text-[11px] font-semibold text-gray-500 uppercase">Category</th>
                      <th className="py-3 px-4 text-center text-[11px] font-semibold text-gray-500 uppercase cursor-pointer" onClick={() => handleSort("segmentFitScore")}>Segment Fit {sortField === "segmentFitScore" && (sortDirection === "desc" ? <ChevronDown className="w-3 h-3 inline" /> : <ChevronUp className="w-3 h-3 inline" />)}</th>
                      <th className="py-3 px-4 text-center text-[11px] font-semibold text-gray-500 uppercase cursor-pointer" onClick={() => handleSort("predictedLift")}>Pred. Lift {sortField === "predictedLift" && (sortDirection === "desc" ? <ChevronDown className="w-3 h-3 inline" /> : <ChevronUp className="w-3 h-3 inline" />)}</th>
                      <th className="py-3 px-4 text-center text-[11px] font-semibold text-gray-500 uppercase cursor-pointer" onClick={() => handleSort("predictedMargin")}>Pred. Margin {sortField === "predictedMargin" && (sortDirection === "desc" ? <ChevronDown className="w-3 h-3 inline" /> : <ChevronUp className="w-3 h-3 inline" />)}</th>
                      <th className="py-3 px-4 text-center text-[11px] font-semibold text-gray-500 uppercase cursor-pointer" onClick={() => handleSort("compositeScore")}>Score {sortField === "compositeScore" && (sortDirection === "desc" ? <ChevronDown className="w-3 h-3 inline" /> : <ChevronUp className="w-3 h-3 inline" />)}</th>
                      <th className="py-3 px-4 text-center text-[11px] font-semibold text-gray-500 uppercase w-16"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPromos.map((promo, idx) => (
                      <tr key={promo.id} className={cn("border-b border-gray-50 hover:bg-blue-50/30", idx % 2 === 1 && "bg-gray-50/30")}>
                        <td className="py-3 px-4"><input type="checkbox" checked={selectedPromos.includes(promo.id)} onChange={() => togglePromoSelection(promo.id)} className="rounded border-gray-300 text-blue-600" /></td>
                        <td className="py-3 px-4">
                          <button onClick={() => openPromoDetail(promo)} className="text-left hover:underline">
                            <p className="text-[13px] font-semibold text-blue-600 hover:text-blue-800">{promo.id}</p>
                            <p className="text-[11px] text-gray-500 truncate max-w-[150px]">{promo.name}</p>
                          </button>
                        </td>
                        <td className="py-3 px-4"><span className={cn("inline-flex items-center gap-1 px-2 py-1 text-[10px] font-medium rounded-full border", typeColors[promo.type])}>{typeIcons[promo.type]}{promo.type}</span></td>
                        <td className="py-3 px-4"><span className="text-[12px] text-gray-700">{promo.category}</span></td>
                        <td className="py-3 px-4 text-center"><div className="flex items-center justify-center gap-2"><div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden"><div className={cn("h-full rounded-full", promo.segmentFitScore >= 90 ? "bg-emerald-500" : promo.segmentFitScore >= 80 ? "bg-amber-500" : "bg-red-500")} style={{ width: `${promo.segmentFitScore}%` }} /></div><span className="text-[12px] font-medium">{promo.segmentFitScore}%</span></div></td>
                        <td className="py-3 px-4 text-center"><span className="text-[13px] font-semibold text-emerald-600">+{promo.predictedLift}%</span></td>
                        <td className="py-3 px-4 text-center"><span className={cn("text-[13px] font-semibold", promo.predictedMargin >= 0 ? "text-emerald-600" : "text-red-600")}>{promo.predictedMargin > 0 ? "+" : ""}{promo.predictedMargin} pts</span></td>
                        <td className="py-3 px-4 text-center"><span className={cn("inline-flex items-center justify-center w-10 h-10 text-[14px] font-bold rounded-full", promo.compositeScore >= 90 ? "bg-emerald-100 text-emerald-700" : promo.compositeScore >= 80 ? "bg-blue-100 text-blue-700" : "bg-amber-100 text-amber-700")}>{promo.compositeScore}</span></td>
                        <td className="py-3 px-4 text-center"><button onClick={() => handleRemovePromo(promo.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Remove recommendation"><Trash2 className="w-4 h-4" /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Agentic Insight Panel */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center"><Lightbulb className="w-4 h-4 text-white" /></div>
                <p className="text-sm text-gray-700"><span className="font-semibold text-purple-700">Best Overall:</span> {filteredPromos[0]?.id || "N/A"} scores highest ({filteredPromos[0]?.compositeScore || 0}). <span className="font-semibold text-blue-700 ml-2">Strategy:</span> % Off for Electronics, BOGO for Apparel. <span className="font-semibold text-amber-700 ml-2">Watch:</span> Grocery margin erosion risk.</p>
              </div>
            </CardContent>
          </Card>

          {/* Action Footer - Plan Level Actions */}
          <Card className="shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-sm text-gray-600">
                    <span className="font-medium text-gray-900">{filteredPromos.length}</span> promos in plan
                  </span>
                  {selectedPromos.length > 0 && (
                    <span className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                      {selectedPromos.length} selected
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  {/* Save Draft */}
                  <div className="flex items-center gap-2">
                    <input 
                      type="text" 
                      placeholder="Plan name..." 
                      value={draftName} 
                      onChange={(e) => setDraftName(e.target.value)} 
                      className="px-3 py-2 text-sm border border-gray-200 rounded-lg w-48" 
                    />
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={handleSaveDraft} 
                      disabled={!draftName.trim() || filteredPromos.length === 0} 
                      className="gap-1.5"
                    >
                      <Save className="w-4 h-4" />
                      Save Draft
                    </Button>
                  </div>
                  <div className="w-px h-8 bg-gray-200" />
                  {/* Plan Level Actions */}
                  <Button 
                    variant="destructive" 
                    size="sm" 
                    disabled={filteredPromos.length === 0} 
                    className="gap-1.5"
                  >
                    <X className="w-4 h-4" />
                    Decline Plan
                  </Button>
                  <Button 
                    size="sm" 
                    disabled={filteredPromos.length === 0} 
                    className="gap-1.5 bg-emerald-600 hover:bg-emerald-700"
                  >
                    <Check className="w-4 h-4" />
                    Approve & Push to Repo
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {/* Ask Alan Style Chat Panel */}
      <Card className={cn(
        "border rounded-xl overflow-hidden transition-colors",
        showResults ? "border-gray-200" : "border-gray-100 bg-gray-50/50"
      )}>
        <CardContent className="p-0">
          {/* Header - Always visible */}
          <button 
            onClick={() => showResults && setChatExpanded(!chatExpanded)} 
            className={cn(
              "w-full px-5 py-4 flex items-center justify-between transition-colors",
              showResults ? "hover:bg-gray-50/50 cursor-pointer" : "cursor-default"
            )}
          >
            <div className="flex items-center gap-3">
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center",
                showResults 
                  ? "bg-gradient-to-br from-blue-500 to-indigo-600" 
                  : "bg-gray-300"
              )}>
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <p className={cn(
                  "text-sm font-semibold",
                  showResults ? "text-gray-900" : "text-gray-500"
                )}>Ask Alan</p>
                {showResults ? (
                  <p className="text-xs text-emerald-600 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                    Online • Ready to help
                  </p>
                ) : (
                  <p className="text-xs text-gray-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                    Offline • Generate recommendations first
                  </p>
                )}
              </div>
            </div>
            {showResults && (
              <ChevronUp className={cn("w-5 h-5 text-gray-400 transition-transform duration-200", !chatExpanded && "rotate-180")} />
            )}
          </button>

          {/* Expandable Content - Only when recommendations are generated */}
          <AnimatePresence>
            {chatExpanded && showResults && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }} 
                animate={{ height: "auto", opacity: 1 }} 
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                {/* Suggestion Pills */}
                <div className="px-5 pb-4">
                  <p className="text-xs text-amber-600 font-medium mb-3 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Try asking:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Which promos show the best ROI?",
                      "What makes BOGO different from % Off?",
                      "Which categories need promo optimization?",
                      "What patterns do our best promos share?"
                    ].map((q) => (
                      <button 
                        key={q} 
                        onClick={() => { setChatInput(q); handleChatSubmit(); }}
                        className="px-3 py-1.5 text-xs font-medium text-gray-700 bg-gray-100 border border-gray-200 rounded-full hover:bg-gray-200 hover:border-gray-300 transition-colors"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Chat Messages Area - Only show if there are messages */}
                {chatMessages.length > 0 && (
                  <div className="px-5 pb-4 max-h-[200px] overflow-y-auto space-y-3">
                    {chatMessages.map((msg) => (
                      <div key={msg.id} className={cn("flex gap-2", msg.role === "user" ? "justify-end" : "justify-start")}>
                        {msg.role === "assistant" && (
                          <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                            <Bot className="w-3 h-3 text-blue-600" />
                          </div>
                        )}
                        <div className={cn(
                          "max-w-[80%] px-3 py-2 rounded-xl text-sm whitespace-pre-wrap",
                          msg.role === "user" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700"
                        )}>
                          {msg.content}
                        </div>
                        {msg.role === "user" && (
                          <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                            <User className="w-3 h-3 text-gray-600" />
                          </div>
                        )}
                      </div>
                    ))}
                    {isTyping && (
                      <div className="flex gap-2">
                        <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
                          <Bot className="w-3 h-3 text-blue-600" />
                        </div>
                        <div className="px-3 py-2 bg-gray-100 rounded-xl">
                          <Loader2 className="w-4 h-4 animate-spin text-gray-400" />
                        </div>
                      </div>
                    )}
                    <div ref={chatEndRef} />
                  </div>
                )}

                {/* Input Area */}
                <div className="px-5 pb-5">
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={chatInput} 
                      onChange={(e) => setChatInput(e.target.value)} 
                      onKeyDown={(e) => e.key === "Enter" && handleChatSubmit()} 
                      placeholder="Ask about your promo performance..." 
                      className="flex-1 px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300 focus:bg-white transition-colors" 
                    />
                    <Button 
                      onClick={handleChatSubmit} 
                      disabled={!chatInput.trim()} 
                      className="px-4 rounded-xl bg-blue-600 hover:bg-blue-700"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>

      {/* Detail Drawer */}
      {drawerOpen && selectedPromoDetail && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setDrawerOpen(false)} />
          <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} transition={{ type: "spring", damping: 25, stiffness: 200 }} className="relative w-full max-w-xl bg-white shadow-2xl overflow-y-auto">
            <div className="h-full flex flex-col">
              <div className="sticky top-0 bg-white border-b border-gray-100 p-5 z-10">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={cn("inline-flex items-center gap-1 px-2 py-1 text-[10px] font-medium rounded-full border", typeColors[selectedPromoDetail.type])}>{typeIcons[selectedPromoDetail.type]}{selectedPromoDetail.type}</span>
                      <span className={cn("px-2 py-1 text-[10px] font-medium rounded-full", selectedPromoDetail.compositeScore >= 90 ? "bg-emerald-100 text-emerald-700" : "bg-blue-100 text-blue-700")}>Score: {selectedPromoDetail.compositeScore}</span>
                    </div>
                    <h2 className="text-[18px] font-bold text-gray-900">{selectedPromoDetail.id}</h2>
                    <p className="text-[13px] text-gray-500">{selectedPromoDetail.name}</p>
                  </div>
                  <button onClick={() => setDrawerOpen(false)} className="p-2 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5 text-gray-400" /></button>
                </div>
              </div>
              <div className="flex-1 p-5 space-y-5">
                <div>
                  <h3 className="text-[12px] font-semibold text-gray-500 uppercase mb-3">Promo Overview</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-gray-50 rounded-xl"><div className="flex items-center gap-2 text-[10px] text-gray-500 mb-1"><Calendar className="w-3 h-3" />Date Range</div><p className="text-[12px] font-semibold text-gray-800">{selectedPromoDetail.dateRange}</p></div>
                    <div className="p-3 bg-gray-50 rounded-xl"><div className="flex items-center gap-2 text-[10px] text-gray-500 mb-1"><Tag className="w-3 h-3" />Discount Depth</div><p className="text-[12px] font-semibold text-gray-800">{selectedPromoDetail.discountDepth}</p></div>
                    <div className="p-3 bg-gray-50 rounded-xl"><div className="flex items-center gap-2 text-[10px] text-gray-500 mb-1"><Store className="w-3 h-3" />Channel</div><p className="text-[12px] font-semibold text-gray-800">{selectedPromoDetail.channel}</p></div>
                    <div className="p-3 bg-gray-50 rounded-xl"><div className="flex items-center gap-2 text-[10px] text-gray-500 mb-1"><Package className="w-3 h-3" />Category</div><p className="text-[12px] font-semibold text-gray-800">{selectedPromoDetail.category}</p></div>
                  </div>
                </div>
                <div>
                  <h3 className="text-[12px] font-semibold text-gray-500 uppercase mb-3">Predicted Metrics</h3>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="p-3 bg-emerald-50 rounded-xl text-center"><p className="text-[18px] font-bold text-emerald-700">+{selectedPromoDetail.predictedLift}%</p><p className="text-[10px] text-emerald-600">Lift</p></div>
                    <div className={cn("p-3 rounded-xl text-center", selectedPromoDetail.predictedMargin >= 0 ? "bg-emerald-50" : "bg-red-50")}><p className={cn("text-[18px] font-bold", selectedPromoDetail.predictedMargin >= 0 ? "text-emerald-700" : "text-red-600")}>{selectedPromoDetail.predictedMargin > 0 ? "+" : ""}{selectedPromoDetail.predictedMargin}</p><p className={cn("text-[10px]", selectedPromoDetail.predictedMargin >= 0 ? "text-emerald-600" : "text-red-500")}>Margin pts</p></div>
                    <div className="p-3 bg-blue-50 rounded-xl text-center"><p className="text-[18px] font-bold text-blue-700">{selectedPromoDetail.predictedEngagement}%</p><p className="text-[10px] text-blue-600">Engagement</p></div>
                  </div>
                </div>
                <div>
                  <h3 className="text-[12px] font-semibold text-gray-500 uppercase mb-3">Fit Scores</h3>
                  <div className="space-y-3">
                    <div className="p-3 bg-gray-50 rounded-xl"><div className="flex items-center justify-between mb-2"><span className="text-[11px] text-gray-600">Segment Fit</span><span className="text-[12px] font-bold">{selectedPromoDetail.segmentFitScore}%</span></div><div className="h-2 bg-gray-200 rounded-full overflow-hidden"><div className={cn("h-full rounded-full", selectedPromoDetail.segmentFitScore >= 90 ? "bg-emerald-500" : "bg-amber-500")} style={{ width: `${selectedPromoDetail.segmentFitScore}%` }} /></div></div>
                    <div className="p-3 bg-gray-50 rounded-xl"><div className="flex items-center justify-between mb-2"><span className="text-[11px] text-gray-600">Category Fit</span><span className="text-[12px] font-bold">{selectedPromoDetail.categoryFitScore}%</span></div><div className="h-2 bg-gray-200 rounded-full overflow-hidden"><div className={cn("h-full rounded-full", selectedPromoDetail.categoryFitScore >= 90 ? "bg-emerald-500" : "bg-amber-500")} style={{ width: `${selectedPromoDetail.categoryFitScore}%` }} /></div></div>
                  </div>
                </div>
                <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50/50 rounded-xl">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center"><Sparkles className="w-4 h-4 text-amber-600" /></div>
                    <div><p className="text-[11px] font-semibold text-amber-800 mb-1">AI Explanation</p><p className="text-[12px] text-gray-700 leading-relaxed">{selectedPromoDetail.explanation}</p></div>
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
