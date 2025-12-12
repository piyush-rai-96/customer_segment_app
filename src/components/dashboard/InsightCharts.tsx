"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie,
  Treemap,
  Tooltip as RechartsTooltip,
  ReferenceLine,
  ZAxis,
} from "recharts";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Sparkles, UserPlus, Zap, Heart, DollarSign, Share2, ChevronRight } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  valueFrequencyData,
  lifecycleData,
  categoryEngagementData,
  promoSensitivityData,
  ValueFrequencyDataPoint,
} from "@/data/mockData";

const COLORS = ["#3b82f6", "#22c55e", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"];

// Segment type colors
const SEGMENT_COLORS: Record<string, string> = {
  "high-value": "#14b8a6",    // teal
  "mid-value": "#f59e0b",     // amber
  "promo-driven": "#f97316",  // orange
  "at-risk": "#f43f5e",       // coral/rose
};

interface ChartCardProps {
  title: string;
  insight: string;
  children: React.ReactNode;
  delay: number;
}

function ChartCard({ title, insight, children, delay }: ChartCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      <Card className="h-full">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="p-1 rounded-md hover:bg-muted transition-colors">
                    <Sparkles className="w-4 h-4 text-primary" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top" className="max-w-xs">
                  <div className="flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-sm">{insight}</p>
                  </div>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </CardHeader>
        <CardContent>{children}</CardContent>
      </Card>
    </motion.div>
  );
}

// Quadrant data for the behavioral map - Apple-like muted colors
const quadrantData = [
  {
    id: "topLeft",
    title: "High-Value Occasionals",
    subtitle: "High Value × Low Frequency",
    percentage: 12.8,
    bgColor: "bg-amber-50/80",
    titleColor: "text-amber-700",
    subtitleColor: "text-amber-600/70",
    percentColor: "text-amber-600",
  },
  {
    id: "topRight",
    title: "Champions",
    subtitle: "High Value × High Frequency",
    percentage: 17.6,
    bgColor: "bg-emerald-50/80",
    titleColor: "text-emerald-700",
    subtitleColor: "text-emerald-600/70",
    percentColor: "text-emerald-600",
  },
  {
    id: "bottomLeft",
    title: "Low-Value Infrequent",
    subtitle: "Low Value × Low Frequency",
    percentage: 47.1,
    bgColor: "bg-rose-50/80",
    titleColor: "text-rose-700",
    subtitleColor: "text-rose-600/70",
    percentColor: "text-rose-600",
  },
  {
    id: "bottomRight",
    title: "Loyal Low-Spenders",
    subtitle: "Low Value × High Frequency",
    percentage: 22.5,
    bgColor: "bg-sky-50/80",
    titleColor: "text-sky-700",
    subtitleColor: "text-sky-600/70",
    percentColor: "text-sky-600",
  },
];

// Clean 4-Quadrant Behavioral Map - Apple-like design
function ValueFrequencyChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group"
    >
      <div className="h-[340px] bg-white rounded-2xl border border-gray-100/80 transition-all duration-300 hover:shadow-lg hover:shadow-gray-200/50 hover:border-gray-200/80">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-3">
          <h3 className="text-[13px] font-semibold text-gray-900">4-Quadrant Behavioral Map</h3>
          <TooltipProvider delayDuration={200}>
            <Tooltip>
              <TooltipTrigger asChild>
                <button className="p-1.5 -mr-1 rounded-lg text-gray-400 hover:text-primary hover:bg-primary/5 transition-all duration-200">
                  <Sparkles className="w-3.5 h-3.5" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="top" className="max-w-[260px] bg-gray-900 text-white border-0 rounded-xl px-3 py-2.5 shadow-xl">
                <div className="flex items-start gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-blue-400 mt-0.5 flex-shrink-0" />
                  <p className="text-[13px] leading-relaxed">Champions quadrant showing 17.6% of high-value, high-frequency customers.</p>
                </div>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>

        {/* Axis Labels */}
        <div className="flex items-center justify-between px-5 mb-2">
          <span className="text-[10px] text-gray-400 font-medium">← Low Frequency</span>
          <span className="text-[10px] text-gray-400 font-medium">High Frequency →</span>
        </div>

        {/* Quadrant Grid */}
        <div className="px-5 pb-4">
          <div className="grid grid-cols-2 gap-[1px] bg-gray-200/60 rounded-xl overflow-hidden">
            {quadrantData.map((quadrant, index) => (
              <motion.div
                key={quadrant.id}
                className={`
                  ${quadrant.bgColor}
                  p-4
                  flex flex-col
                  ${index === 0 ? 'items-start justify-start' : ''}
                  ${index === 1 ? 'items-end justify-start' : ''}
                  ${index === 2 ? 'items-start justify-end' : ''}
                  ${index === 3 ? 'items-end justify-end' : ''}
                  cursor-pointer
                  transition-all duration-200
                  hover:brightness-[0.98]
                `}
                whileHover={{ scale: 1.005 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              >
                <div className={`${index === 1 || index === 3 ? 'text-right' : 'text-left'}`}>
                  <h4 className={`text-[12px] font-semibold ${quadrant.titleColor} leading-tight`}>
                    {quadrant.title}
                  </h4>
                  <p className={`text-[10px] ${quadrant.subtitleColor} mt-0.5`}>
                    {quadrant.subtitle}
                  </p>
                  <p className={`text-[22px] font-semibold ${quadrant.percentColor} mt-2 tracking-tight`}>
                    {quadrant.percentage}%
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom label */}
        <div className="text-center pb-3">
          <span className="text-[10px] text-gray-400 font-medium uppercase tracking-wide">Purchase Frequency</span>
        </div>
      </div>
    </motion.div>
  );
}

// Lifecycle Stages Data - Apple-like muted colors
const lifecycleStages = [
  {
    name: "Acquisition",
    icon: UserPlus,
    metric: "18k",
    delta: "+8%",
    deltaType: "positive" as const,
    definition: "New customers entering the brand",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-500",
  },
  {
    name: "Activation",
    icon: Zap,
    metric: "15k",
    delta: "+3%",
    deltaType: "positive" as const,
    definition: "First meaningful engagement",
    iconBg: "bg-violet-50",
    iconColor: "text-violet-500",
  },
  {
    name: "Retention",
    icon: Heart,
    metric: "45k",
    delta: "-6%",
    deltaType: "negative" as const,
    definition: "Repeat purchasing customers",
    iconBg: "bg-rose-50",
    iconColor: "text-rose-500",
  },
  {
    name: "Revenue",
    icon: DollarSign,
    metric: "29k",
    delta: "+2%",
    deltaType: "positive" as const,
    definition: "High-value spenders",
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-500",
  },
  {
    name: "Referral",
    icon: Share2,
    metric: "9k",
    delta: "-12%",
    deltaType: "negative" as const,
    definition: "Customers who refer others",
    iconBg: "bg-amber-50",
    iconColor: "text-amber-500",
  },
];

// Lifecycle Stages - Apple-like horizontal cards
function LifecycleChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group"
    >
      <div className="h-[340px] bg-white rounded-2xl border border-gray-100/80 transition-all duration-300 hover:shadow-lg hover:shadow-gray-200/50 hover:border-gray-200/80">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-4">
          <h3 className="text-[13px] font-semibold text-gray-900">Lifecycle Stages</h3>
          <TooltipProvider delayDuration={200}>
            <Tooltip>
              <TooltipTrigger asChild>
                <button className="p-1.5 -mr-1 rounded-lg text-gray-400 hover:text-primary hover:bg-primary/5 transition-all duration-200">
                  <Sparkles className="w-3.5 h-3.5" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="top" className="max-w-[260px] bg-gray-900 text-white border-0 rounded-xl px-3 py-2.5 shadow-xl">
                <div className="flex items-start gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-blue-400 mt-0.5 flex-shrink-0" />
                  <p className="text-[13px] leading-relaxed">Retention declining -6% WoW. Focus on loyalty programs.</p>
                </div>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>

        {/* Horizontal Flow - 5 Cards */}
        <div className="px-5 pb-5">
          <div className="flex items-stretch gap-2">
            {lifecycleStages.map((stage, index) => {
              const Icon = stage.icon;
              return (
                <div key={stage.name} className="flex items-center flex-1">
                  {/* Stage Card */}
                  <motion.div
                    className="flex-1 bg-gray-50/50 rounded-xl p-4 cursor-pointer transition-all duration-200 hover:bg-gray-50 min-h-[240px] flex flex-col items-center justify-center"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  >
                    {/* Icon */}
                    <div className={`w-10 h-10 ${stage.iconBg} rounded-xl flex items-center justify-center mb-3`}>
                      <Icon className={`w-5 h-5 ${stage.iconColor}`} />
                    </div>
                    
                    {/* Stage Name */}
                    <div className="text-[12px] font-medium text-gray-500 mb-2">{stage.name}</div>
                    
                    {/* Metric */}
                    <div className="text-[26px] font-semibold text-gray-900 tracking-tight leading-none">{stage.metric}</div>
                    
                    {/* Delta */}
                    <div className={`text-[13px] font-medium mt-1.5 ${
                      stage.deltaType === 'positive' ? 'text-emerald-600' : 'text-rose-500'
                    }`}>
                      {stage.delta}
                    </div>
                    
                    {/* Definition */}
                    <div className="text-[11px] text-gray-400 mt-3 text-center leading-snug max-w-[100px]">
                      {stage.definition}
                    </div>
                  </motion.div>
                  
                  {/* Arrow connector */}
                  {index < lifecycleStages.length - 1 && (
                    <div className="flex-shrink-0 px-0.5">
                      <ChevronRight className="w-4 h-4 text-gray-300" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Softer colors for TreeMap - Apple-like muted palette
const TREEMAP_COLORS = ["#60a5fa", "#34d399", "#fbbf24", "#f87171", "#a78bfa", "#f472b6"];

// Custom Treemap content component with proper typing
interface TreemapContentProps {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  name?: string;
  index?: number;
}

const CustomTreemapContent: React.FC<TreemapContentProps> = ({ x = 0, y = 0, width = 0, height = 0, name = '', index = 0 }) => {
  if (width < 30 || height < 20) return null;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill={TREEMAP_COLORS[index % TREEMAP_COLORS.length]}
        fillOpacity={0.85}
        rx={6}
        className="transition-all duration-200 hover:fill-opacity-100"
      />
      {width > 50 && height > 30 && (
        <text
          x={x + width / 2}
          y={y + height / 2}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#fff"
          fontSize={11}
          fontWeight={500}
          style={{ textShadow: '0 1px 2px rgba(0,0,0,0.2)' }}
        >
          {name}
        </text>
      )}
    </g>
  );
};

// Category Engagement TreeMap - Apple-like design
function CategoryTreeMap() {
  const flatData = categoryEngagementData.flatMap((cat) =>
    cat.children.map((child) => ({
      name: child.name,
      size: child.value,
      parent: cat.name,
    }))
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group"
    >
      <div className="h-full bg-white rounded-2xl border border-gray-100/80 transition-all duration-300 hover:shadow-lg hover:shadow-gray-200/50 hover:border-gray-200/80">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-3">
          <h3 className="text-[13px] font-semibold text-gray-900">Category Engagement TreeMap</h3>
          <TooltipProvider delayDuration={200}>
            <Tooltip>
              <TooltipTrigger asChild>
                <button className="p-1.5 -mr-1 rounded-lg text-gray-400 hover:text-primary hover:bg-primary/5 transition-all duration-200">
                  <Sparkles className="w-3.5 h-3.5" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="top" className="max-w-[260px] bg-gray-900 text-white border-0 rounded-xl px-3 py-2.5 shadow-xl">
                <div className="flex items-start gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-blue-400 mt-0.5 flex-shrink-0" />
                  <p className="text-[13px] leading-relaxed">Electronics dominates with 28% engagement. Beauty showing fastest growth.</p>
                </div>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>

        {/* TreeMap */}
        <div className="px-5 pb-5">
          <div className="h-52 rounded-xl overflow-hidden">
            <ResponsiveContainer width="100%" height="100%">
              <Treemap
                data={flatData}
                dataKey="size"
                aspectRatio={4 / 3}
                stroke="#fff"
                content={<CustomTreemapContent />}
              />
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Promo Sensitivity Data - Apple-like muted colors
const promoSegments = [
  {
    name: "High Sensitivity",
    value: 35,
    color: "bg-rose-400",
    textColor: "text-white",
    delta: "+3 pts",
    deltaType: "up",
    dotColor: "bg-rose-400",
  },
  {
    name: "Medium Sensitivity",
    value: 42,
    color: "bg-amber-400",
    textColor: "text-white",
    delta: "–2 pts",
    deltaType: "down",
    dotColor: "bg-amber-400",
  },
  {
    name: "Low Sensitivity",
    value: 23,
    color: "bg-emerald-400",
    textColor: "text-white",
    delta: "flat",
    deltaType: "flat",
    dotColor: "bg-emerald-400",
  },
];

// Promo Sensitivity Breakdown - Apple-like design
function PromoSensitivityChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group"
    >
      <div className="h-full bg-white rounded-2xl border border-gray-100/80 transition-all duration-300 hover:shadow-lg hover:shadow-gray-200/50 hover:border-gray-200/80">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-2">
          <div>
            <h3 className="text-[13px] font-semibold text-gray-900">Promo Sensitivity Breakdown</h3>
            <p className="text-[11px] text-gray-400 mt-0.5">Distribution of customers by promo responsiveness</p>
          </div>
          <TooltipProvider delayDuration={200}>
            <Tooltip>
              <TooltipTrigger asChild>
                <button className="p-1.5 -mr-1 rounded-lg text-gray-400 hover:text-primary hover:bg-primary/5 transition-all duration-200">
                  <Sparkles className="w-3.5 h-3.5" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="top" className="max-w-[260px] bg-gray-900 text-white border-0 rounded-xl px-3 py-2.5 shadow-xl">
                <div className="flex items-start gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-blue-400 mt-0.5 flex-shrink-0" />
                  <p className="text-[13px] leading-relaxed">High-sensitivity segment (35%) drives 52% of promo revenue.</p>
                </div>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>

        <div className="px-5 pb-5">
          {/* Horizontal Segmented Bar */}
          <div className="mb-5">
            <div className="flex w-full h-10 rounded-xl overflow-hidden">
              {promoSegments.map((segment, index) => (
                <motion.div
                  key={segment.name}
                  className={`${segment.color} flex items-center justify-center cursor-pointer hover:brightness-105 transition-all`}
                  style={{ width: `${segment.value}%` }}
                  initial={{ width: 0 }}
                  animate={{ width: `${segment.value}%` }}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                >
                  <span className={`text-[13px] font-semibold ${segment.textColor}`}>{segment.value}%</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Label List */}
          <div className="space-y-2">
            {promoSegments.map((segment, index) => (
              <motion.div
                key={segment.name}
                className="flex items-center justify-between py-2.5 px-3 rounded-xl bg-gray-50/80 hover:bg-gray-100/80 transition-colors"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.7 + index * 0.1 }}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`w-2.5 h-2.5 rounded-full ${segment.dotColor}`} />
                  <span className="text-[13px] font-medium text-gray-700">{segment.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[13px] font-semibold text-gray-900">{segment.value}%</span>
                  <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${
                    segment.deltaType === 'up' 
                      ? 'bg-rose-50 text-rose-600' 
                      : segment.deltaType === 'down'
                      ? 'bg-amber-50 text-amber-600'
                      : 'bg-gray-100 text-gray-500'
                  }`}>
                    {segment.deltaType === 'up' && '▲ '}
                    {segment.deltaType === 'down' && '▼ '}
                    {segment.deltaType === 'flat' && '→ '}
                    {segment.delta}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* AI Insight */}
          <div className="mt-4 pt-3 border-t border-gray-100">
            <div className="flex items-start gap-2 text-[12px] text-gray-500">
              <Sparkles className="w-3.5 h-3.5 text-gray-400 mt-0.5 flex-shrink-0" />
              <p>42% of customers show medium promo responsiveness — the largest group.</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function InsightCharts() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <ValueFrequencyChart />
      <LifecycleChart />
      <CategoryTreeMap />
      <PromoSensitivityChart />
    </div>
  );
}
