"use client";

import React, { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import CustomerSegmentHub from "@/components/dashboard/CustomerSegmentHub";
import SegmentRepository from "@/components/dashboard/SegmentRepository";
import PromoRepositoryHub from "@/components/promo/PromoRepositoryHub";
import PromoRecommendationHub from "@/components/recommendation/PromoRecommendationHub";
import CreativeGenerationHub from "@/components/creative/CreativeGenerationHub";

export default function Home() {
  const [currentPath, setCurrentPath] = useState("/customer-hub/segment-repository");

  const renderContent = () => {
    switch (currentPath) {
      case "/customer-hub/segment-repository":
        return <SegmentRepository />;
      case "/customer-hub":
      case "/customer-hub/insights":
        return <CustomerSegmentHub />;
      case "/promotion-repository":
        return <PromoRepositoryHub />;
      case "/recommendation":
        return <PromoRecommendationHub />;
      case "/creative-generation":
        return <CreativeGenerationHub />;
      default:
        return <SegmentRepository />;
    }
  };

  // These screens have their own full-height layout
  const isFullHeightLayout = currentPath === "/promotion-repository" || currentPath === "/recommendation" || currentPath === "/creative-generation";

  return (
    <div className="flex h-screen bg-background">
      <Sidebar currentPath={currentPath} onNavigate={setCurrentPath} />
      <main className="flex-1 overflow-hidden">
        {isFullHeightLayout ? (
          renderContent()
        ) : (
          <div className="h-full overflow-auto">
            {renderContent()}
          </div>
        )}
      </main>
    </div>
  );
}
