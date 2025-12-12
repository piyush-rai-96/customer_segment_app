"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Users,
  Layers,
  Target,
  Eye,
  Trash2,
  Edit3,
  CheckCircle,
  Clock,
  XCircle,
  Search,
  Calendar,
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

interface DraftPlan {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  segments: string[];
  categories: string[];
  promoCount: number;
  status: "draft" | "approved" | "declined" | "pending";
  predictedLift: number;
  predictedMargin: number;
  createdBy: string;
}

// Mock Data
const mockDrafts: DraftPlan[] = [
  {
    id: "DRAFT-001",
    name: "Holiday Premium Campaign",
    createdAt: "2024-12-01",
    updatedAt: "2024-12-03",
    segments: ["Premium Shoppers", "Brand Loyalists"],
    categories: ["Electronics", "Beauty"],
    promoCount: 4,
    status: "draft",
    predictedLift: 26.5,
    predictedMargin: 1.8,
    createdBy: "John Smith",
  },
  {
    id: "DRAFT-002",
    name: "Deal Seeker Blitz",
    createdAt: "2024-11-28",
    updatedAt: "2024-11-30",
    segments: ["Deal Seekers", "Occasional Buyers"],
    categories: ["Apparel", "Home & Garden"],
    promoCount: 3,
    status: "pending",
    predictedLift: 32.1,
    predictedMargin: -0.5,
    createdBy: "Sarah Johnson",
  },
  {
    id: "DRAFT-003",
    name: "Q1 Grocery Push",
    createdAt: "2024-11-25",
    updatedAt: "2024-11-27",
    segments: ["Value Shoppers"],
    categories: ["Grocery"],
    promoCount: 2,
    status: "approved",
    predictedLift: 15.8,
    predictedMargin: 0.3,
    createdBy: "Mike Chen",
  },
  {
    id: "DRAFT-004",
    name: "Winter Clearance",
    createdAt: "2024-11-20",
    updatedAt: "2024-11-22",
    segments: ["Deal Seekers"],
    categories: ["Apparel", "Sports"],
    promoCount: 5,
    status: "declined",
    predictedLift: 28.4,
    predictedMargin: -2.1,
    createdBy: "Emily Davis",
  },
];

const statusConfig = {
  draft: { label: "Draft", icon: Clock, color: "bg-gray-100 text-gray-600" },
  pending: { label: "Pending Review", icon: Clock, color: "bg-amber-100 text-amber-700" },
  approved: { label: "Approved", icon: CheckCircle, color: "bg-emerald-100 text-emerald-700" },
  declined: { label: "Declined", icon: XCircle, color: "bg-red-100 text-red-700" },
};

export default function DraftsTab({ filters }: { filters: FilterProps }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [drafts, setDrafts] = useState<DraftPlan[]>(mockDrafts);
  const [selectedDraft, setSelectedDraft] = useState<DraftPlan | null>(null);

  const filteredDrafts = drafts.filter(
    (draft) =>
      !searchQuery ||
      draft.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      draft.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDeleteDraft = (draftId: string) => {
    setDrafts((prev) => prev.filter((d) => d.id !== draftId));
  };

  const draftStats = {
    total: drafts.length,
    pending: drafts.filter((d) => d.status === "pending").length,
    approved: drafts.filter((d) => d.status === "approved").length,
    declined: drafts.filter((d) => d.status === "declined").length,
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-gray-500 text-xs mb-2">
              <FileText className="w-4 h-4 text-blue-500" />
              Total Drafts
            </div>
            <p className="text-2xl font-bold text-gray-900">{draftStats.total}</p>
            <p className="text-xs text-gray-500 mt-1">All saved plans</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-gray-500 text-xs mb-2">
              <Clock className="w-4 h-4 text-amber-500" />
              Pending Review
            </div>
            <p className="text-2xl font-bold text-amber-600">{draftStats.pending}</p>
            <p className="text-xs text-amber-600 mt-1">Awaiting approval</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-gray-500 text-xs mb-2">
              <CheckCircle className="w-4 h-4 text-emerald-500" />
              Approved
            </div>
            <p className="text-2xl font-bold text-emerald-600">{draftStats.approved}</p>
            <p className="text-xs text-emerald-600 mt-1">Ready to deploy</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-gray-500 text-xs mb-2">
              <XCircle className="w-4 h-4 text-red-500" />
              Declined
            </div>
            <p className="text-2xl font-bold text-red-600">{draftStats.declined}</p>
            <p className="text-xs text-red-500 mt-1">Needs revision</p>
          </CardContent>
        </Card>
      </div>

      {/* Drafts Table */}
      <Card>
        <CardContent className="p-0">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gray-500 to-gray-600 flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-[15px] font-semibold text-gray-900">Saved Drafts</h3>
                <p className="text-[12px] text-gray-500">{filteredDrafts.length} plans</p>
              </div>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search drafts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg w-56"
              />
            </div>
          </div>

          {filteredDrafts.length === 0 ? (
            <div className="p-12 text-center">
              <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 mb-2">No drafts found</p>
              <p className="text-sm text-gray-400">Create a new recommendation to get started</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="py-3 px-4 text-left text-[11px] font-semibold text-gray-500 uppercase">Plan Name</th>
                    <th className="py-3 px-4 text-left text-[11px] font-semibold text-gray-500 uppercase">Status</th>
                    <th className="py-3 px-4 text-left text-[11px] font-semibold text-gray-500 uppercase">Segments</th>
                    <th className="py-3 px-4 text-left text-[11px] font-semibold text-gray-500 uppercase">Categories</th>
                    <th className="py-3 px-4 text-center text-[11px] font-semibold text-gray-500 uppercase">Promos</th>
                    <th className="py-3 px-4 text-center text-[11px] font-semibold text-gray-500 uppercase">Pred. Lift</th>
                    <th className="py-3 px-4 text-center text-[11px] font-semibold text-gray-500 uppercase">Pred. Margin</th>
                    <th className="py-3 px-4 text-center text-[11px] font-semibold text-gray-500 uppercase">Updated</th>
                    <th className="py-3 px-4 text-center text-[11px] font-semibold text-gray-500 uppercase w-28">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDrafts.map((draft, idx) => {
                    const StatusIcon = statusConfig[draft.status].icon;
                    return (
                      <tr
                        key={draft.id}
                        className={cn(
                          "border-b border-gray-50 hover:bg-blue-50/30 transition-colors",
                          idx % 2 === 1 && "bg-gray-50/30"
                        )}
                      >
                        <td className="py-3 px-4">
                          <p className="text-[13px] font-semibold text-gray-900">{draft.name}</p>
                          <p className="text-[11px] text-gray-500">{draft.id} · {draft.createdBy}</p>
                        </td>
                        <td className="py-3 px-4">
                          <span className={cn(
                            "inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-medium rounded-full",
                            statusConfig[draft.status].color
                          )}>
                            <StatusIcon className="w-3 h-3" />
                            {statusConfig[draft.status].label}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex flex-wrap gap-1">
                            {draft.segments.map((seg, i) => (
                              <span key={i} className="px-2 py-0.5 text-[10px] bg-blue-50 text-blue-700 rounded-full">
                                {seg}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex flex-wrap gap-1">
                            {draft.categories.map((cat, i) => (
                              <span key={i} className="px-2 py-0.5 text-[10px] bg-purple-50 text-purple-700 rounded-full">
                                {cat}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className="inline-flex items-center justify-center w-8 h-8 text-[12px] font-semibold bg-gray-100 text-gray-700 rounded-full">
                            {draft.promoCount}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className="text-[13px] font-semibold text-emerald-600">+{draft.predictedLift}%</span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className={cn(
                            "text-[13px] font-semibold",
                            draft.predictedMargin >= 0 ? "text-emerald-600" : "text-red-600"
                          )}>
                            {draft.predictedMargin > 0 ? "+" : ""}{draft.predictedMargin} pts
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className="text-[11px] text-gray-500">{draft.updatedAt}</span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center justify-center gap-1">
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-blue-50">
                              <Eye className="w-4 h-4 text-gray-400 hover:text-blue-600" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-blue-50">
                              <Edit3 className="w-4 h-4 text-gray-400 hover:text-blue-600" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 hover:bg-red-50"
                              onClick={() => handleDeleteDraft(draft.id)}
                            >
                              <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-500" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
