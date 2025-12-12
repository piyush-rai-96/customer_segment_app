"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer } from "recharts";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export interface PromoKPIData {
  title: string;
  value: string;
  subtitle?: string;
  change: number;
  changeLabel: string;
  sparklineData: number[];
  insight: string;
}

interface PromoKPICardProps {
  data: PromoKPIData;
  index: number;
}

export default function PromoKPICard({ data, index }: PromoKPICardProps) {
  const isPositive = data.change >= 0;
  const sparklineData = data.sparklineData.map((value, i) => ({ value, index: i }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group"
    >
      <div className="relative h-full bg-white rounded-2xl border border-gray-100/80 p-5 transition-all duration-300 ease-out hover:shadow-lg hover:shadow-gray-200/50 hover:border-gray-200/80 hover:-translate-y-0.5">
        {/* Subtle gradient overlay on hover */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gray-50/0 to-gray-50/0 group-hover:from-gray-50/50 group-hover:to-white transition-all duration-300" />
        
        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <h3 className="text-[13px] font-medium text-gray-500 tracking-tight">{data.title}</h3>
            <TooltipProvider delayDuration={200}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="p-1.5 -mr-1 -mt-1 rounded-lg text-gray-400 hover:text-primary hover:bg-primary/5 transition-all duration-200">
                    <Sparkles className="w-3.5 h-3.5" />
                  </button>
                </TooltipTrigger>
                <TooltipContent 
                  side="top" 
                  className="max-w-[240px] bg-gray-900 text-white border-0 rounded-xl px-3 py-2.5 shadow-xl"
                >
                  <div className="flex items-start gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-blue-400 mt-0.5 flex-shrink-0" />
                    <p className="text-[13px] leading-relaxed">{data.insight}</p>
                  </div>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>

          {/* Value */}
          <div className="mb-3">
            <p className="text-[28px] font-semibold text-gray-900 tracking-tight leading-none">
              {data.value}
            </p>
            {data.subtitle && (
              <p className="text-[11px] text-gray-400 mt-1">{data.subtitle}</p>
            )}
          </div>

          {/* Sparkline */}
          <div className="h-10 -mx-1 mb-3">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sparklineData}>
                <defs>
                  <linearGradient id={`promo-gradient-${index}`} x1="0" y1="0" x2="0" y2="1">
                    <stop 
                      offset="0%" 
                      stopColor={isPositive ? "#22c55e" : "#ef4444"} 
                      stopOpacity={0.2} 
                    />
                    <stop 
                      offset="100%" 
                      stopColor={isPositive ? "#22c55e" : "#ef4444"} 
                      stopOpacity={0} 
                    />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke={isPositive ? "#22c55e" : "#ef4444"}
                  strokeWidth={1.5}
                  fill={`url(#promo-gradient-${index})`}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Delta indicator */}
          <div className="flex items-center gap-1.5">
            <span
              className={cn(
                "text-[13px] font-medium",
                isPositive ? "text-emerald-600" : "text-red-500"
              )}
            >
              {isPositive ? "↑" : "↓"} {isPositive ? "+" : ""}{data.change}%
            </span>
            <span className="text-[13px] text-gray-400">{data.changeLabel}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
