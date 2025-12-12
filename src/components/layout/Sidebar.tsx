"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Gift,
  Lightbulb,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  name: string;
  icon: React.ElementType;
  path: string;
  children?: { name: string; path: string }[];
}

const navItems: NavItem[] = [
  {
    name: "Customer Hub",
    icon: Users,
    path: "/customer-hub",
    children: [
      { name: "Segment Repository", path: "/customer-hub/segment-repository" },
      { name: "Segment Insights", path: "/customer-hub/insights" },
    ],
  },
  {
    name: "Promotion Repository",
    icon: Gift,
    path: "/promotion-repository",
  },
  {
    name: "Recommendation",
    icon: Lightbulb,
    path: "/recommendation",
  },
  {
    name: "Campaign Asset Generator",
    icon: Sparkles,
    path: "/creative-generation",
  },
];

interface SidebarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export default function Sidebar({ currentPath, onNavigate }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>(["Customer Hub"]);

  const toggleExpanded = (name: string) => {
    setExpandedItems((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const isActive = (path: string) => currentPath === path;
  const isParentActive = (item: NavItem) =>
    item.children?.some((child) => currentPath === child.path) || currentPath === item.path;

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 72 : 320 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="h-screen bg-white border-r border-border flex flex-col shadow-sm"
    >
      {/* Logo Section */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-border">
        <AnimatePresence mode="wait">
          {!isCollapsed ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2 overflow-hidden"
            >
              <Image
                src="/Assets/impact_analytics_logo.jpeg"
                alt="Impact Analytics"
                width={40}
                height={40}
                className="object-contain flex-shrink-0"
                style={{ maxHeight: '32px', width: 'auto' }}
              />
              <span className="font-semibold text-foreground text-sm leading-tight">
                Promo & Creative Intelligence
              </span>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center"
            >
              <Image
                src="/Assets/impact_analytics_logo.jpeg"
                alt="Impact Analytics"
                width={40}
                height={40}
                className="object-contain"
                style={{ maxHeight: '40px', maxWidth: '40px' }}
              />
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 rounded-lg hover:bg-muted transition-colors"
        >
          {isCollapsed ? (
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          ) : (
            <ChevronLeft className="w-5 h-5 text-muted-foreground" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 overflow-y-auto">
        <ul className="space-y-1 px-3">
          {navItems.map((item) => (
            <li key={item.name}>
              <button
                onClick={() => {
                  if (item.children && !isCollapsed) {
                    toggleExpanded(item.name);
                  } else if (item.children) {
                    onNavigate(item.children[0].path);
                  } else {
                    onNavigate(item.path);
                  }
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200",
                  isParentActive(item)
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className={cn("w-5 h-5 flex-shrink-0", isParentActive(item) && "text-primary")} />
                <AnimatePresence mode="wait">
                  {!isCollapsed && (
                    <motion.div
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: "auto" }}
                      exit={{ opacity: 0, width: 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center justify-between flex-1 overflow-hidden"
                    >
                      <span className="font-medium whitespace-nowrap">{item.name}</span>
                      {item.children && (
                        <ChevronDown
                          className={cn(
                            "w-4 h-4 transition-transform duration-200",
                            expandedItems.includes(item.name) && "rotate-180"
                          )}
                        />
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>

              {/* Sub-items */}
              <AnimatePresence>
                {item.children && expandedItems.includes(item.name) && !isCollapsed && (
                  <motion.ul
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    {item.children.map((child) => (
                      <li key={child.path}>
                        <button
                          onClick={() => onNavigate(child.path)}
                          className={cn(
                            "w-full flex items-center gap-3 pl-11 pr-3 py-2 rounded-lg transition-all duration-200 text-sm",
                            isActive(child.path)
                              ? "bg-primary text-white font-medium"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground"
                          )}
                        >
                          {child.name}
                        </button>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <AnimatePresence mode="wait">
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-xs text-muted-foreground"
            >
              <p>Version 1.0.0</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.aside>
  );
}
