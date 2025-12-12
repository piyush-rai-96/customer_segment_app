"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Send,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Lightbulb,
  BarChart3,
  Target,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  Zap,
  PieChart,
  Calendar,
  Bot,
  Loader2,
  ChevronRight,
  Trash2,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface PromoAgenticPanelProps {
  activeTab?: string;
}

// Insights for Past Performance tab
const pastPerformanceInsights = [
  {
    type: "trend",
    icon: TrendingDown,
    iconColor: "text-orange-500",
    bgColor: "bg-orange-50",
    title: "Lift Softening Detected",
    description: "Promo lift has declined 4.5pts over the past 3 weeks. Consider refreshing offer mechanics.",
    priority: "medium",
  },
  {
    type: "margin",
    icon: AlertTriangle,
    iconColor: "text-red-500",
    bgColor: "bg-red-50",
    title: "Margin Erosion Alert",
    description: "Deep markdowns in Grocery are eroding margin by -3.1 pts. Review discount depth strategy.",
    priority: "high",
  },
  {
    type: "category",
    icon: BarChart3,
    iconColor: "text-blue-500",
    bgColor: "bg-blue-50",
    title: "Category Anomaly",
    description: "Electronics outperforming by +28% lift while Grocery underperforms at +8%. Rebalance promo mix.",
    priority: "medium",
  },
  {
    type: "offer",
    icon: PieChart,
    iconColor: "text-purple-500",
    bgColor: "bg-purple-50",
    title: "Offer-Type Shift",
    description: "% Off share increased +12pts WoW. BOGO and Bundle mechanics showing stronger margin retention.",
    priority: "low",
  },
  {
    type: "success",
    icon: CheckCircle,
    iconColor: "text-green-500",
    bgColor: "bg-green-50",
    title: "Top Performer",
    description: "PROMO-2024-002 (BOGO Apparel) achieved +32% lift with strong segment reach. Replicate for Q1.",
    priority: "low",
  },
];

// Insights for Upcoming Promotions tab
const upcomingInsights = [
  {
    type: "forecast",
    icon: TrendingUp,
    iconColor: "text-purple-500",
    bgColor: "bg-purple-50",
    title: "Forecast Summary",
    description: "Upcoming promos expected to deliver +14.2% average lift. Week 3 has highest concentration.",
    priority: "low",
  },
  {
    type: "risk",
    icon: AlertTriangle,
    iconColor: "text-red-500",
    bgColor: "bg-red-50",
    title: "High Risk Promo",
    description: "PROMO-2024-013 (Grocery Markdown) flagged for -3.2 pts margin risk. Consider reducing depth.",
    priority: "high",
  },
  {
    type: "overlap",
    icon: Calendar,
    iconColor: "text-orange-500",
    bgColor: "bg-orange-50",
    title: "Overlap Detected",
    description: "3 promos scheduled Dec 18-22 may cannibalize each other. Stagger timing recommended.",
    priority: "medium",
  },
  {
    type: "segment",
    icon: Target,
    iconColor: "text-blue-500",
    bgColor: "bg-blue-50",
    title: "Segment Alignment",
    description: "Beauty Gift Sets (95% fit) and Electronics Sale (92% fit) are well-targeted. Grocery needs adjustment.",
    priority: "low",
  },
  {
    type: "suggestion",
    icon: Lightbulb,
    iconColor: "text-green-500",
    bgColor: "bg-green-50",
    title: "Optimization Tip",
    description: "Shift 2 promos from Week 3 to Week 4 to reduce overlap and improve individual performance.",
    priority: "medium",
  },
];

// Example prompts for promo-related questions
const examplePrompts = [
  "Which promos show the best ROI?",
  "What makes BOGO different from % Off?",
  "Which categories need promo optimization?",
  "What patterns do our best promos share?",
];

// Pre-defined AI responses for promo queries
const aiResponses: Record<string, { response: string; followUps: string[] }> = {
  "Which promos show the best ROI?": {
    response: "**Bundle promos** show the highest ROI with +28.4% lift and +0.5 pts margin impact. They drive basket size increases without deep discounting.\n\n📈 **Key Finding:** Bundle mechanics outperform % Off by 15% on margin retention.\n\n💡 **Recommendation:** Shift 10-15% of promo budget from Markdown to Bundle offers for improved profitability.",
    followUps: ["How do we create effective bundles?", "What's the ideal bundle discount depth?", "Show me top bundle promos"]
  },
  "What makes BOGO different from % Off?": {
    response: "**BOGO vs % Off Comparison:**\n\n✅ **BOGO Strengths:**\n• Higher perceived value\n• +32% avg lift (vs +24% for % Off)\n• Better for inventory clearance\n• Drives trial of new products\n\n⚠️ **% Off Strengths:**\n• Simpler to communicate\n• Works across all categories\n• Lower operational complexity\n\n🎯 **Best Practice:** Use BOGO for Apparel/Beauty, % Off for Electronics/Home.",
    followUps: ["When should we use BOGO?", "What's the margin impact comparison?", "Show me category recommendations"]
  },
  "Which categories need promo optimization?": {
    response: "🚨 **Categories Needing Attention:**\n\n**Grocery:**\n• Lift: +8.2% (lowest)\n• Margin: -3.1 pts (worst)\n• Issue: Over-reliance on deep markdowns\n\n**Pet Supplies:**\n• Lift: +11.2%\n• Margin: +0.1 pts\n• Issue: Low customer reach\n\n💡 **Quick Wins:**\n1. Reduce Grocery discount depth to 25%\n2. Test Bundle mechanics in Pet Supplies\n3. Increase promo frequency in Electronics",
    followUps: ["How do we fix Grocery promos?", "What's working in Electronics?", "Show me category benchmarks"]
  },
  "What patterns do our best promos share?": {
    response: "🏆 **Top Promo DNA:**\n\n• **Offer Type:** BOGO or Bundle (not deep markdowns)\n• **Discount Depth:** 20-30% (not 40%+)\n• **Duration:** 10-14 days optimal\n• **Timing:** Avoid overlap with other promos\n• **Category:** Electronics, Apparel, Beauty\n• **Channel:** Omni-channel distribution\n\n📊 These patterns predict 2.5x higher ROI vs average promos.",
    followUps: ["How do we replicate success?", "What's the ideal promo calendar?", "Show me promo timing analysis"]
  },
};

interface ChatMessage {
  id: string;
  type: "user" | "agent";
  content: string;
  timestamp: Date;
  followUps?: string[];
}

// Insight colors mapping
const insightColors: Record<string, string> = {
  trend: "bg-orange-50 border-orange-200 text-orange-700",
  margin: "bg-red-50 border-red-200 text-red-700",
  category: "bg-blue-50 border-blue-200 text-blue-700",
  offer: "bg-purple-50 border-purple-200 text-purple-700",
  success: "bg-green-50 border-green-200 text-green-700",
  forecast: "bg-purple-50 border-purple-200 text-purple-700",
  risk: "bg-red-50 border-red-200 text-red-700",
  overlap: "bg-orange-50 border-orange-200 text-orange-700",
  segment: "bg-blue-50 border-blue-200 text-blue-700",
  suggestion: "bg-green-50 border-green-200 text-green-700",
};

export default function PromoAgenticPanel({ activeTab = "past-performance" }: PromoAgenticPanelProps) {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const insights = activeTab === "past-performance" ? pastPerformanceInsights : upcomingInsights;

  // Auto-scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Generate response based on query
  const generateResponse = (userQuery: string): { response: string; followUps: string[] } => {
    const exactMatch = aiResponses[userQuery];
    if (exactMatch) return exactMatch;

    const lowerQuery = userQuery.toLowerCase();
    for (const [key, value] of Object.entries(aiResponses)) {
      if (lowerQuery.includes(key.toLowerCase().split(' ').slice(0, 3).join(' '))) {
        return value;
      }
    }

    return {
      response: "Based on your promo data, I can see interesting patterns. Let me analyze this further...\n\n📊 Your promos show diverse performance across offer types and categories. For detailed insights, try asking about specific topics like ROI, category performance, or promo patterns.",
      followUps: ["Which promos show the best ROI?", "Which categories need promo optimization?", "What patterns do our best promos share?"]
    };
  };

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

  const renderContent = (content: string) => {
    return content.split('\n').map((line, i) => {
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
      {/* Chat Container - Matching Customer Hub Style */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="bg-white rounded-2xl border border-gray-100/80 overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-gray-200/50 hover:border-gray-200/80">
          {/* Chat Header */}
          <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-r from-blue-50/80 to-indigo-50/50 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-100 flex items-center justify-center">
                <Bot className="w-5 h-5 text-blue-600" />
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
                  {showChat && (messages.length > 0 || isLoading) && (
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
                          {message.type === "agent" && (
                            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                              <Sparkles className="w-4 h-4 text-blue-600" />
                            </div>
                          )}
                          
                          <div className={cn(
                            "rounded-2xl",
                            message.type === "user" 
                              ? "max-w-[80%] bg-blue-600 text-white rounded-br-md px-4 py-3" 
                              : "max-w-[80%] bg-white border border-gray-100 shadow-sm rounded-bl-md px-4 py-3"
                          )}>
                            <p className={cn(
                              "text-sm leading-relaxed",
                              message.type === "user" ? "text-white" : "text-gray-700"
                            )}>
                              {message.type === "agent" ? renderContent(message.content) : message.content}
                            </p>
                            
                            {/* Follow-up suggestions */}
                            {message.type === "agent" && message.followUps && message.followUps.length > 0 && (
                              <div className="mt-4 pt-3 border-t border-gray-100">
                                <p className="text-xs text-gray-500 mb-2">Continue exploring:</p>
                                <div className="flex flex-wrap gap-1.5">
                                  {message.followUps.map((followUp, i) => (
                                    <button
                                      key={i}
                                      onClick={() => handleFollowUp(followUp)}
                                      className="text-xs px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors flex items-center gap-1 border border-blue-200"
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
                            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                              <User className="w-4 h-4 text-white" />
                            </div>
                          )}
                        </motion.div>
                      ))}

                      {/* Loading indicator */}
                      {isLoading && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="flex gap-3"
                        >
                          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                            <Sparkles className="w-4 h-4 text-blue-600" />
                          </div>
                          <div className="bg-white border border-gray-100 shadow-sm rounded-2xl rounded-bl-md px-4 py-3">
                            <div className="flex items-center gap-2">
                              <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />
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
                      <p className="text-xs text-gray-500 mb-2">💡 Try asking:</p>
                      <div className="flex flex-wrap gap-2">
                        {examplePrompts.map((prompt, index) => (
                          <motion.button
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.1 + index * 0.05 }}
                            onClick={() => handleSendMessage(prompt)}
                            className="text-xs px-3 py-2 rounded-xl bg-gray-50 text-gray-600 border border-gray-200 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 transition-all"
                          >
                            {prompt}
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Input Bar */}
                  <div className="flex items-center gap-3">
                    <div className="flex-1 flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3 border border-gray-200 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
                      <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Ask about your promo performance..."
                        className="flex-1 bg-transparent outline-none text-sm text-gray-900 placeholder:text-gray-400"
                      />
                    </div>
                    <button 
                      onClick={handleSubmit}
                      disabled={isLoading || !query.trim()}
                      className="p-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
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

      {/* AI Insights Cards - Compact version like Customer Hub */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-blue-600" />
          <span className="text-sm font-medium text-gray-700">Quick Insights</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {insights.slice(0, 4).map((insight, index) => (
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
                <insight.icon className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-xs">{insight.title}</p>
                  <p className="text-[10px] mt-0.5 opacity-80 line-clamp-2">{insight.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
