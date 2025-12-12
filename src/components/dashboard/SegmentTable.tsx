"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle,
  TrendingUp,
  X,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import { LineChart, Line, ResponsiveContainer } from "recharts";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { cn, formatCurrency } from "@/lib/utils";
import { segmentData, type SegmentData } from "@/data/mockData";

interface SegmentTableProps {
  selectedSegments: string[];
  onSelectionChange: (segments: string[]) => void;
}

const valueTierColors: Record<string, string> = {
  Premium: "bg-violet-50 text-violet-600",
  High: "bg-blue-50 text-blue-600",
  Medium: "bg-amber-50 text-amber-600",
  Low: "bg-gray-100 text-gray-500",
};

const sensitivityColors: Record<string, string> = {
  High: "text-rose-500",
  Medium: "text-amber-500",
  Low: "text-emerald-500",
};

export default function SegmentTable({
  selectedSegments,
  onSelectionChange,
}: SegmentTableProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedSegment, setSelectedSegment] = useState<SegmentData | null>(null);

  const handleCheckboxChange = (segmentId: string, checked: boolean) => {
    if (checked) {
      onSelectionChange([...selectedSegments, segmentId]);
    } else {
      onSelectionChange(selectedSegments.filter((id) => id !== segmentId));
    }
  };

  const openDrawer = (segment: SegmentData) => {
    setSelectedSegment(segment);
    setDrawerOpen(true);
  };

  // Check if all segments are selected
  const allSelected = segmentData.length > 0 && selectedSegments.length === segmentData.length;
  const someSelected = selectedSegments.length > 0 && selectedSegments.length < segmentData.length;

  // Handle select all / deselect all
  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      onSelectionChange(segmentData.map(s => s.id));
    } else {
      onSelectionChange([]);
    }
  };

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-100/80 overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-gray-200/50 hover:border-gray-200/80">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h3 className="text-[13px] font-semibold text-gray-900">Segment Deep-Dive</h3>
          {selectedSegments.length > 0 && (
            <span className="text-[11px] font-medium text-primary bg-primary/10 px-2.5 py-1 rounded-full">
              {selectedSegments.length} selected for comparison
            </span>
          )}
        </div>
        
        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-[13px] table-fixed">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-100">
                <th className="py-3 px-3 text-left w-[44px]">
                  <Checkbox
                    checked={allSelected}
                    onCheckedChange={(checked) => handleSelectAll(checked as boolean)}
                    className="border-gray-300"
                  />
                </th>
                <th className="py-3 px-3 text-left font-medium text-gray-400 text-[11px] uppercase tracking-wider w-[160px]">Segment</th>
                <th className="py-3 px-3 text-left font-medium text-gray-400 text-[11px] uppercase tracking-wider w-[90px]">Avg Spend</th>
                <th className="py-3 px-3 text-left font-medium text-gray-400 text-[11px] uppercase tracking-wider w-[85px]">Frequency</th>
                <th className="py-3 px-3 text-left font-medium text-gray-400 text-[11px] uppercase tracking-wider w-[95px]">% Customers</th>
                <th className="py-3 px-3 text-left font-medium text-gray-400 text-[11px] uppercase tracking-wider w-[80px]">Value Tier</th>
                <th className="py-3 px-3 text-left font-medium text-gray-400 text-[11px] uppercase tracking-wider w-[90px]">Promo Sens.</th>
                <th className="py-3 px-3 text-left font-medium text-gray-400 text-[11px] uppercase tracking-wider w-[70px]">Channel</th>
                <th className="py-3 px-3 text-left font-medium text-gray-400 text-[11px] uppercase tracking-wider w-[110px]">Category</th>
                <th className="py-3 px-3 text-left font-medium text-gray-400 text-[11px] uppercase tracking-wider w-[85px]">Conversion</th>
                <th className="py-3 px-3 text-left font-medium text-gray-400 text-[11px] uppercase tracking-wider w-[70px]">Loyalty</th>
                <th className="py-3 px-3 text-left font-medium text-gray-400 text-[11px] uppercase tracking-wider w-[70px]">Trend</th>
                <th className="py-3 px-3 text-left font-medium text-gray-400 text-[11px] uppercase tracking-wider w-[100px]">Status</th>
                <th className="py-3 px-3 text-left w-[40px]"></th>
              </tr>
            </thead>
            <tbody>
              {segmentData.map((segment, index) => (
                <motion.tr
                  key={segment.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.03 }}
                  className={cn(
                    "border-b border-gray-100/80 hover:bg-gray-50/50 transition-colors duration-150",
                    selectedSegments.includes(segment.id) && "bg-primary/5"
                  )}
                >
                  <td className="py-3 px-3">
                    <Checkbox
                      checked={selectedSegments.includes(segment.id)}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(segment.id, checked as boolean)
                      }
                      className="border-gray-300"
                    />
                  </td>
                  <td className="py-3 px-3">
                    <div className="min-w-0">
                      <p className="font-medium text-gray-900 truncate">{segment.persona}</p>
                      <p className="text-[11px] text-gray-400 truncate">
                        {segment.description}
                      </p>
                    </div>
                  </td>
                  <td className="py-3 px-3">
                    <span className="font-semibold text-gray-900">{formatCurrency(segment.avgAnnualSpend)}</span>
                  </td>
                  <td className="py-3 px-3 text-gray-600">{segment.avgPurchaseFrequency}/yr</td>
                  <td className="py-3 px-3 text-gray-600">{segment.percentOfCustomers}%</td>
                  <td className="py-3 px-3">
                    <span
                      className={cn(
                        "inline-block px-2 py-0.5 rounded text-[11px] font-medium",
                        valueTierColors[segment.valueTier]
                      )}
                    >
                      {segment.valueTier}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span className={cn("font-medium text-[13px]", sensitivityColors[segment.promoSensitivity])}>
                      {segment.promoSensitivity}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-gray-600">{segment.channelBehavior}</td>
                  <td className="py-3 px-3 text-gray-600 truncate">{segment.dominantCategory}</td>
                  <td className="py-3 px-3 text-gray-600">{segment.visitToPurchase}%</td>
                  <td className="py-3 px-3">
                    <span className="text-[12px] font-medium text-gray-600">{segment.loyaltyTier}</span>
                  </td>
                  <td className="py-3 px-3">
                    <div className="w-14 h-5">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={segment.spendTrend.map((v, i) => ({ v, i }))}>
                          <Line
                            type="monotone"
                            dataKey="v"
                            stroke={
                              segment.spendTrend[segment.spendTrend.length - 1] >
                              segment.spendTrend[0]
                                ? "#22c55e"
                                : "#ef4444"
                            }
                            strokeWidth={1.5}
                            dot={false}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </td>
                  <td className="py-3 px-3">
                    {segment.opportunity && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 text-emerald-600 text-[11px] font-medium whitespace-nowrap">
                        <TrendingUp className="w-3 h-3" />
                        Opportunity
                      </span>
                    )}
                    {segment.risk && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-50 text-rose-600 text-[11px] font-medium whitespace-nowrap">
                        <AlertTriangle className="w-3 h-3" />
                        Risk
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3">
                    <button
                      onClick={() => openDrawer(segment)}
                      className="p-1 rounded-md hover:bg-gray-100 transition-colors"
                    >
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </button>
                  </td>
                </motion.tr>
              ))}
              </tbody>
            </table>
          </div>
      </div>

      {/* Explain Segment Drawer */}
      <AnimatePresence>
        {drawerOpen && selectedSegment && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-40"
              onClick={() => setDrawerOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-96 bg-white shadow-xl z-50 overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold">Explain Segment</h2>
                  <button
                    onClick={() => setDrawerOpen(false)}
                    className="p-2 rounded-lg hover:bg-muted transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-foreground">
                      {selectedSegment.persona}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {selectedSegment.description}
                    </p>
                  </div>

                  <div className="p-4 bg-primary/5 rounded-xl">
                    <div className="flex items-start gap-3">
                      <Sparkles className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <p className="font-medium text-sm mb-2">AI Summary</p>
                        <p className="text-sm text-muted-foreground">
                          This segment represents {selectedSegment.percentOfCustomers}% of your
                          customer base with an average annual spend of{" "}
                          {formatCurrency(selectedSegment.avgAnnualSpend)}. They show{" "}
                          {selectedSegment.promoSensitivity.toLowerCase()} sensitivity to
                          promotions and prefer {selectedSegment.channelBehavior.toLowerCase()}{" "}
                          channels. Primary category interest is {selectedSegment.dominantCategory}.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-muted/50 rounded-lg">
                      <p className="text-xs text-muted-foreground">Annual Spend</p>
                      <p className="text-lg font-bold">
                        {formatCurrency(selectedSegment.avgAnnualSpend)}
                      </p>
                    </div>
                    <div className="p-3 bg-muted/50 rounded-lg">
                      <p className="text-xs text-muted-foreground">Purchase Freq.</p>
                      <p className="text-lg font-bold">
                        {selectedSegment.avgPurchaseFrequency}/yr
                      </p>
                    </div>
                    <div className="p-3 bg-muted/50 rounded-lg">
                      <p className="text-xs text-muted-foreground">Conversion Rate</p>
                      <p className="text-lg font-bold">{selectedSegment.visitToPurchase}%</p>
                    </div>
                    <div className="p-3 bg-muted/50 rounded-lg">
                      <p className="text-xs text-muted-foreground">Loyalty Tier</p>
                      <p className="text-lg font-bold">{selectedSegment.loyaltyTier}</p>
                    </div>
                  </div>

                  {selectedSegment.opportunity && (
                    <div className="p-4 bg-green-50 rounded-xl border border-green-200">
                      <div className="flex items-start gap-3">
                        <TrendingUp className="w-5 h-5 text-green-600 mt-0.5" />
                        <div>
                          <p className="font-medium text-sm text-green-800">Opportunity</p>
                          <p className="text-sm text-green-700 mt-1">
                            {selectedSegment.opportunity}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedSegment.risk && (
                    <div className="p-4 bg-red-50 rounded-xl border border-red-200">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
                        <div>
                          <p className="font-medium text-sm text-red-800">Risk Alert</p>
                          <p className="text-sm text-red-700 mt-1">{selectedSegment.risk}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
