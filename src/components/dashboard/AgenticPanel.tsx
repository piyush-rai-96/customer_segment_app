"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  AlertTriangle,
  Lightbulb,
  Send,
  Users,
  TrendingUp,
  MessageCircle,
  Loader2,
  X,
  RotateCcw,
  Bot,
  User,
  ChevronRight,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  Target,
  DollarSign,
  ShoppingCart,
  Percent,
  Minimize2,
  Maximize2,
  Trash2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { cn, formatCurrency } from "@/lib/utils";
import { agentInsights, segmentData } from "@/data/mockData";

interface AgenticPanelProps {
  selectedSegments: string[];
  onClearSelection?: () => void;
}

interface ChatMessage {
  id: string;
  type: "user" | "agent" | "suggestion" | "comparison";
  content: string;
  timestamp: Date;
  followUps?: string[];
  comparisonData?: ComparisonData;
  actionButtons?: ActionButton[];
}

interface ComparisonData {
  segments: typeof segmentData;
}

interface ActionButton {
  label: string;
  action: string;
  variant: "primary" | "secondary";
}

const insightIcons: Record<string, React.ElementType> = {
  behavior: Users,
  trend: TrendingUp,
  opportunity: Lightbulb,
  risk: AlertTriangle,
};

const insightColors: Record<string, string> = {
  behavior: "bg-blue-50 border-blue-200 text-blue-700",
  trend: "bg-purple-50 border-purple-200 text-purple-700",
  opportunity: "bg-green-50 border-green-200 text-green-700",
  risk: "bg-red-50 border-red-200 text-red-700",
};

// Example prompts for users to try
const examplePrompts = [
  "Which segments show the most growth potential?",
  "What makes Champions different from others?",
  "Which customers are at risk of churning?",
  "What patterns do our best customers share?",
];

// Pre-defined AI responses with follow-ups for demo
const aiResponses: Record<string, { response: string; followUps: string[] }> = {
  "Which segments show the most growth potential?": {
    response: "**Rising Stars** show the highest growth potential with +14.3% spend increase and +20% frequency growth WoW. They represent 12.8% of customers with $4,800 avg spend.\n\n📈 **Key Opportunity:** These customers are prime candidates for loyalty program upgrades and premium tier migration.\n\n💡 **Recommendation:** Launch a targeted \"Rising Star Rewards\" campaign to accelerate their journey to Champions status.",
    followUps: ["How can we convert Rising Stars to Champions?", "What's the revenue potential of this segment?", "Show me their purchase patterns"]
  },
  "What makes Champions different from others?": {
    response: "**Champions** (17.6% of customers) are your most valuable segment:\n\n✅ **Purchase Frequency:** 24/yr (highest)\n✅ **Avg Spend:** $12,450 (premium tier)\n✅ **Promo Sensitivity:** Low - they buy regardless of discounts\n✅ **Channel:** Omni-channel behavior\n✅ **Conversion:** 78% rate\n\n🏆 They're your most stable and profitable segment, contributing 42% of total revenue.",
    followUps: ["How do we retain Champions?", "What categories do Champions prefer?", "Compare Champions vs Rising Stars"]
  },
  "Which customers are at risk of churning?": {
    response: "🚨 **High Churn Risk Detected:**\n\n**At-Risk Veterans:**\n• -16% spend decline WoW\n• -14.3% frequency drop\n• Previously active, now disengaging\n\n**Occasional Browsers:**\n• Declining value and frequency\n• Low engagement scores\n\n💰 **Potential Revenue Loss:** $1.8M if no action taken\n\n⚡ **Urgent:** Recommend immediate re-engagement campaigns for both segments.",
    followUps: ["What re-engagement tactics work best?", "Show me the churn timeline", "How much can we save with intervention?"]
  },
  "What patterns do our best customers share?": {
    response: "🎯 **Top Customer DNA:**\n\n• **Omni-channel:** Shop both online and in-store\n• **High frequency:** 15+ purchases/year\n• **Low promo dependency:** Value quality over discounts\n• **Category diversity:** Explore multiple categories\n• **Loyalty tier:** Gold or Platinum members\n• **Engagement:** Open 60%+ of emails\n\n📊 These patterns predict 3.2x higher lifetime value.",
    followUps: ["How do we find more customers like this?", "What's the acquisition cost for these profiles?", "Which channels attract best customers?"]
  },
  "How can we convert Rising Stars to Champions?": {
    response: "🚀 **Rising Stars → Champions Playbook:**\n\n**1. Personalized Upgrades**\n• Offer exclusive early access to new products\n• Provide loyalty tier fast-track incentives\n\n**2. Engagement Boosters**\n• Send personalized product recommendations\n• Create VIP experiences (events, previews)\n\n**3. Value Acceleration**\n• Bundle offers on complementary categories\n• Introduce subscription options\n\n📈 **Expected Impact:** 23% conversion rate within 90 days",
    followUps: ["What's the cost of this program?", "Show me similar successful campaigns", "Which Rising Stars to prioritize?"]
  },
  "How do we retain Champions?": {
    response: "👑 **Champion Retention Strategy:**\n\n**1. Recognition Program**\n• Exclusive Platinum benefits\n• Personal account manager for top 100\n• Birthday/anniversary surprises\n\n**2. Exclusive Access**\n• Early product launches\n• Members-only sales\n• VIP customer events\n\n**3. Feedback Loop**\n• Quarterly satisfaction surveys\n• Product co-creation opportunities\n\n🎯 **Current Retention:** 94% | **Target:** 97%",
    followUps: ["What's the ROI of retention vs acquisition?", "Which Champions are showing warning signs?", "Compare our retention to industry"]
  },
};

export default function AgenticPanel({ selectedSegments, onClearSelection }: AgenticPanelProps) {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [showChat, setShowChat] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [pendingSuggestion, setPendingSuggestion] = useState<ChatMessage | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const prevSelectionRef = useRef<string[]>([]);

  const selectedSegmentData = segmentData.filter((s) =>
    selectedSegments.includes(s.id)
  );

  // Auto-scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, pendingSuggestion]);

  // When 2+ segments selected, Alan asks if user wants to compare
  useEffect(() => {
    const currentSelection = [...selectedSegments].sort().join(',');
    const prevSelection = [...prevSelectionRef.current].sort().join(',');
    const currentSegmentData = segmentData.filter((s) => selectedSegments.includes(s.id));
    
    if (currentSegmentData.length >= 2 && currentSelection !== prevSelection) {
      prevSelectionRef.current = [...selectedSegments];
      
      const segmentNames = currentSegmentData.map(s => s.persona).join(", ");
      
      // Alan asks if user wants to compare
      const suggestionMessage: ChatMessage = {
        id: Date.now().toString(),
        type: "suggestion",
        content: `I noticed you selected **${currentSegmentData.length} segments**: ${segmentNames}. Would you like me to analyze and compare them?`,
        timestamp: new Date(),
        actionButtons: [
          { label: "Yes, compare them", action: "compare", variant: "primary" },
          { label: "No, thanks", action: "dismiss", variant: "secondary" },
        ]
      };
      
      setPendingSuggestion(suggestionMessage);
      setShowChat(true);
    } else if (currentSegmentData.length < 2) {
      setPendingSuggestion(null);
    }
  }, [selectedSegments]);

  // Generate response based on query
  const generateResponse = (userQuery: string): { response: string; followUps: string[] } => {
    // Check for exact match first
    const exactMatch = aiResponses[userQuery];
    if (exactMatch) return exactMatch;

    // Check for partial matches
    const lowerQuery = userQuery.toLowerCase();
    for (const [key, value] of Object.entries(aiResponses)) {
      if (lowerQuery.includes(key.toLowerCase().split(' ').slice(0, 3).join(' '))) {
        return value;
      }
    }

    // Default response
    return {
      response: "Based on your customer data, I can see interesting patterns. Let me analyze this further...\n\n📊 Your segments show diverse behaviors across value tiers and engagement levels. For detailed insights, try asking about specific segments like Champions, Rising Stars, or At-Risk customers.",
      followUps: ["Which segments show the most growth potential?", "Which customers are at risk of churning?", "What patterns do our best customers share?"]
    };
  };

  // Handle sending a message
  const handleSendMessage = (messageText: string) => {
    if (!messageText.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: "user",
      content: messageText,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setQuery("");
    setIsLoading(true);
    setShowChat(true);

    // Simulate AI thinking
    setTimeout(() => {
      const { response, followUps } = generateResponse(messageText);
      
      const agentMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: "agent",
        content: response,
        timestamp: new Date(),
        followUps,
      };

      setMessages(prev => [...prev, agentMessage]);
      setIsLoading(false);
    }, 1500);
  };

  const handleSubmit = () => {
    handleSendMessage(query);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleClearChat = () => {
    setMessages([]);
    setShowChat(false);
    setQuery("");
  };

  const handleFollowUp = (followUp: string) => {
    handleSendMessage(followUp);
  };

  // Handle action button clicks (for suggestion messages)
  const handleActionButton = (action: string) => {
    if (action === "compare") {
      // User said yes - generate comparison
      setPendingSuggestion(null);
      setIsLoading(true);
      setShowChat(true);
      
      // Simulate AI thinking for 1.5-2 seconds
      setTimeout(() => {
        const currentSegmentData = segmentData.filter((s) => selectedSegments.includes(s.id));
        
        const comparisonMessage: ChatMessage = {
          id: Date.now().toString(),
          type: "comparison",
          content: "Here's my detailed analysis of the selected segments:",
          timestamp: new Date(),
          comparisonData: { segments: currentSegmentData },
          followUps: [
            "Which segment should we prioritize?",
            "What strategies work best for each?",
            "Show me the revenue opportunity"
          ]
        };
        
        setMessages(prev => [...prev, comparisonMessage]);
        setIsLoading(false);
        
        // Clear segment selection after comparison is generated
        onClearSelection?.();
      }, 1800);
    } else if (action === "dismiss") {
      // User said no - dismiss suggestion and clear selection
      setPendingSuggestion(null);
      onClearSelection?.();
    }
  };

  // Render premium comparison card
  const renderComparisonCard = (comparisonData: ComparisonData) => {
    const segments = comparisonData.segments;
    if (segments.length < 2) return null;

    // Find best and worst performers
    const sortedBySpend = [...segments].sort((a, b) => b.avgAnnualSpend - a.avgAnnualSpend);
    const topSpender = sortedBySpend[0];
    const lowestSpender = sortedBySpend[sortedBySpend.length - 1];
    
    const totalCustomers = segments.reduce((sum, s) => sum + s.percentOfCustomers, 0);
    const avgSpend = segments.reduce((sum, s) => sum + s.avgAnnualSpend, 0) / segments.length;

    return (
      <div className="space-y-4">
        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-3 border border-blue-200">
            <div className="flex items-center gap-2 text-blue-600 mb-1">
              <Users className="w-4 h-4" />
              <span className="text-xs font-medium">Segments</span>
            </div>
            <p className="text-2xl font-bold text-blue-700">{segments.length}</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-3 border border-green-200">
            <div className="flex items-center gap-2 text-green-600 mb-1">
              <Percent className="w-4 h-4" />
              <span className="text-xs font-medium">Coverage</span>
            </div>
            <p className="text-2xl font-bold text-green-700">{totalCustomers.toFixed(1)}%</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-3 border border-purple-200">
            <div className="flex items-center gap-2 text-purple-600 mb-1">
              <DollarSign className="w-4 h-4" />
              <span className="text-xs font-medium">Avg Spend</span>
            </div>
            <p className="text-2xl font-bold text-purple-700">{formatCurrency(avgSpend)}</p>
          </div>
        </div>

        {/* Segment Cards */}
        <div className="space-y-3">
          {segments.map((segment, index) => {
            const isTop = segment.id === topSpender.id;
            const isLowest = segment.id === lowestSpender.id && segments.length > 2;
            
            return (
              <motion.div
                key={segment.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  "rounded-xl border p-4 transition-all",
                  isTop ? "bg-gradient-to-r from-amber-50 to-yellow-50 border-amber-200" : 
                  isLowest ? "bg-gradient-to-r from-red-50 to-orange-50 border-red-200" :
                  "bg-white border-gray-200"
                )}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {isTop && <span className="text-lg">🏆</span>}
                    {isLowest && <span className="text-lg">⚠️</span>}
                    <div>
                      <h4 className="font-semibold text-gray-900">{segment.persona}</h4>
                      <p className="text-xs text-gray-500">{segment.description}</p>
                    </div>
                  </div>
                  {isTop && (
                    <span className="px-2 py-1 bg-amber-200 text-amber-800 text-xs font-medium rounded-full">
                      Top Performer
                    </span>
                  )}
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Avg Spend</p>
                    <p className="font-bold text-gray-900">{formatCurrency(segment.avgAnnualSpend)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Frequency</p>
                    <p className="font-bold text-gray-900">{segment.avgPurchaseFrequency}/yr</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Promo Sensitivity</p>
                    <p className={cn(
                      "font-bold",
                      segment.promoSensitivity === "Low" ? "text-green-600" :
                      segment.promoSensitivity === "High" ? "text-red-600" : "text-amber-600"
                    )}>{segment.promoSensitivity}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Customers</p>
                    <p className="font-bold text-gray-900">{segment.percentOfCustomers}%</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* AI Insight */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-xl p-4 border border-primary/20"
        >
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
              <Zap className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="font-medium text-sm text-gray-900 mb-1">💡 Key Insight</p>
              <p className="text-sm text-gray-600">
                <strong>{topSpender.persona}</strong> leads with {formatCurrency(topSpender.avgAnnualSpend)} avg spend 
                ({((topSpender.avgAnnualSpend / lowestSpender.avgAnnualSpend - 1) * 100).toFixed(0)}% higher than {lowestSpender.persona}). 
                Focus on migrating {lowestSpender.persona} customers toward {topSpender.persona} behaviors through 
                {topSpender.promoSensitivity === "Low" ? " value-focused messaging" : " targeted promotions"}.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    );
  };

  // Render message content with markdown-like formatting
  const renderContent = (content: string) => {
    return content.split('\n').map((line, i) => {
      // Bold text
      const parts = line.split('**');
      const formatted = parts.map((part, j) => 
        j % 2 === 1 ? <strong key={j} className="text-gray-900 font-semibold">{part}</strong> : part
      );
      
      return (
        <span key={i} className="block">
          {formatted}
          {i < content.split('\n').length - 1 && <br />}
        </span>
      );
    });
  };

  return (
    <div className="space-y-4">
      {/* Chat Container */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="bg-white rounded-2xl border border-gray-100/80 overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-gray-200/50 hover:border-gray-200/80">
          {/* Chat Header */}
          <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-r from-primary/5 to-primary/10 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary/20 flex items-center justify-center">
                <Bot className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-[13px] font-semibold text-gray-900">Ask Alan</h3>
                <p className="text-[11px] text-gray-500 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  Online • Ready to help
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {/* Clear Chat Button */}
              {messages.length > 0 && (
                <button
                  onClick={handleClearChat}
                  className="flex items-center gap-1.5 text-[11px] text-gray-500 hover:text-gray-700 transition-colors px-2.5 py-1.5 rounded-lg hover:bg-white/60"
                  title="Clear chat"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear</span>
                </button>
              )}
              {/* Minimize/Maximize Button */}
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-white/60 rounded-lg transition-colors"
                title={isMinimized ? "Expand" : "Minimize"}
              >
                {isMinimized ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronUp className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Content Area - Collapsible */}
          <AnimatePresence>
            {!isMinimized && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {/* Messages Area */}
                <AnimatePresence>
              {showChat && (messages.length > 0 || pendingSuggestion || isLoading) && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="max-h-[400px] overflow-y-auto p-4 space-y-4 bg-gray-50/50"
                >
                  {messages.map((message, index) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className={cn(
                        "flex gap-3",
                        message.type === "user" ? "justify-end" : "justify-start"
                      )}
                    >
                      {(message.type === "agent" || message.type === "comparison") && (
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Sparkles className="w-4 h-4 text-primary" />
                        </div>
                      )}
                      
                      <div className={cn(
                        "rounded-2xl",
                        message.type === "user" 
                          ? "max-w-[80%] bg-primary text-white rounded-br-md px-4 py-3" 
                          : message.type === "comparison"
                          ? "max-w-[90%] bg-white border border-gray-100 shadow-sm rounded-bl-md p-4"
                          : "max-w-[80%] bg-white border border-gray-100 shadow-sm rounded-bl-md px-4 py-3"
                      )}>
                        {/* Comparison message with visual cards */}
                        {message.type === "comparison" && message.comparisonData ? (
                          <div>
                            <p className="text-sm text-gray-700 mb-4">{renderContent(message.content)}</p>
                            {renderComparisonCard(message.comparisonData)}
                          </div>
                        ) : (
                          <p className={cn(
                            "text-sm leading-relaxed",
                            message.type === "user" ? "text-white" : "text-gray-700"
                          )}>
                            {message.type === "agent" ? renderContent(message.content) : message.content}
                          </p>
                        )}
                        
                        {/* Follow-up suggestions */}
                        {(message.type === "agent" || message.type === "comparison") && message.followUps && message.followUps.length > 0 && (
                          <div className="mt-4 pt-3 border-t border-gray-100">
                            <p className="text-xs text-gray-500 mb-2">Continue exploring:</p>
                            <div className="flex flex-wrap gap-1.5">
                              {message.followUps.map((followUp, i) => (
                                <button
                                  key={i}
                                  onClick={() => handleFollowUp(followUp)}
                                  className="text-xs px-3 py-1.5 rounded-full bg-primary/5 text-primary hover:bg-primary/10 transition-colors flex items-center gap-1 border border-primary/20"
                                >
                                  <ChevronRight className="w-3 h-3" />
                                  {followUp}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {message.type === "user" && (
                        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                          <User className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </motion.div>
                  ))}
                  
                  {/* Pending Suggestion from Alan */}
                  {pendingSuggestion && !isLoading && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      className="flex gap-3"
                    >
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/20 to-primary/30 flex items-center justify-center flex-shrink-0 ring-2 ring-primary/20 ring-offset-2">
                        <Bot className="w-4 h-4 text-primary" />
                      </div>
                      <div className="max-w-[85%] bg-gradient-to-br from-white to-primary/5 border border-primary/20 shadow-lg rounded-2xl rounded-bl-md p-4">
                        <p className="text-sm text-gray-700 mb-4">
                          {renderContent(pendingSuggestion.content)}
                        </p>
                        
                        {/* Action Buttons */}
                        {pendingSuggestion.actionButtons && (
                          <div className="flex gap-2">
                            {pendingSuggestion.actionButtons.map((btn, i) => (
                              <motion.button
                                key={i}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => handleActionButton(btn.action)}
                                className={cn(
                                  "px-4 py-2 rounded-xl text-sm font-medium transition-all",
                                  btn.variant === "primary"
                                    ? "bg-primary text-white hover:bg-primary/90 shadow-md"
                                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                )}
                              >
                                {btn.label}
                              </motion.button>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {/* Loading indicator */}
                  {isLoading && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex gap-3"
                    >
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Sparkles className="w-4 h-4 text-primary" />
                      </div>
                      <div className="bg-white border border-gray-100 shadow-sm rounded-2xl rounded-bl-md px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Loader2 className="w-4 h-4 text-primary animate-spin" />
                          <span className="text-sm text-gray-500">Analyzing your data...</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  <div ref={chatEndRef} />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Input Area */}
            <div className="p-4 border-t bg-white">
              {/* Example Prompts - Show only when no messages */}
              {messages.length === 0 && (
                <div className="mb-4">
                  <p className="text-xs text-muted-foreground mb-2">💡 Try asking:</p>
                  <div className="flex flex-wrap gap-2">
                    {examplePrompts.map((prompt, index) => (
                      <motion.button
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 + index * 0.05 }}
                        onClick={() => handleSendMessage(prompt)}
                        className="text-xs px-3 py-2 rounded-xl bg-gray-50 text-gray-600 border border-gray-200 hover:border-primary/50 hover:bg-primary/5 hover:text-primary transition-all"
                      >
                        {prompt}
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input Bar */}
              <div className="flex items-center gap-3">
                <div className="flex-1 flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3 border border-gray-200 focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/10 transition-all">
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask about your customer segments..."
                    className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                <button 
                  onClick={handleSubmit}
                  disabled={isLoading || !query.trim()}
                  className="p-3 rounded-xl bg-primary text-white hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* AI Insights Cards - Compact version */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-gray-700">Quick Insights</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {agentInsights.map((insight, index) => {
            const Icon = insightIcons[insight.type];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.05 }}
                className={cn(
                  "p-3 rounded-xl border cursor-pointer hover:shadow-md transition-all",
                  insightColors[insight.type]
                )}
                onClick={() => handleSendMessage(`Tell me more about ${insight.title.toLowerCase()}`)}
              >
                <div className="flex items-start gap-2">
                  <Icon className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-xs">{insight.title}</p>
                    <p className="text-[10px] mt-0.5 opacity-80 line-clamp-2">{insight.content}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
