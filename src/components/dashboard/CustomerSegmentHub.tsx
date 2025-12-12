"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import KPICard from "./KPICard";
import InsightCharts from "./InsightCharts";
import SegmentTable from "./SegmentTable";
import AgenticPanel from "./AgenticPanel";
import { kpiData } from "@/data/mockData";

// Section header component for consistent styling
function SectionHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-5">
      <h2 className="text-[11px] font-semibold text-gray-400 uppercase tracking-[0.1em]">
        {title}
      </h2>
      {description && (
        <p className="text-[13px] text-gray-500 mt-1">{description}</p>
      )}
    </div>
  );
}

export default function CustomerSegmentHub() {
  const [selectedSegments, setSelectedSegments] = useState<string[]>([]);

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      <div className="max-w-[1600px] mx-auto px-6 py-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-10"
        >
          <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">
            Customer Segment Hub
          </h1>
          <p className="text-[14px] text-gray-500 mt-1">
            Comprehensive view of customer segments, behaviors, and AI-driven insights
          </p>
        </motion.div>

        {/* Section 1: KPI Cards */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-10"
        >
          <SectionHeader title="Customer Health Overview" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {kpiData.map((kpi, index) => (
              <KPICard key={kpi.title} data={kpi} index={index} />
            ))}
          </div>
        </motion.section>

        {/* Divider */}
        <div className="h-px bg-gray-200/60 mb-10" />

        {/* Section 2: Insight Plots */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-10"
        >
          <SectionHeader title="Behavior & Category Understanding" />
          <InsightCharts />
        </motion.section>

        {/* Divider */}
        <div className="h-px bg-gray-200/60 mb-10" />

        {/* Section 3: Segment Data Table */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-10"
        >
          <SectionHeader title="Deep-Dive Segmentation" />
          <SegmentTable
            selectedSegments={selectedSegments}
            onSelectionChange={setSelectedSegments}
          />
        </motion.section>

        {/* Divider */}
        <div className="h-px bg-gray-200/60 mb-10" />

        {/* Section 4: Agentic Experience Layer */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <AgenticPanel 
            selectedSegments={selectedSegments} 
            onClearSelection={() => setSelectedSegments([])}
          />
        </motion.section>
      </div>
    </div>
  );
}
