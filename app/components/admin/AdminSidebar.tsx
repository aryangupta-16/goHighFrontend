"use client";

import React from "react";

export type AdminTab = "dashboard" | "operators" | "travellers" | "requests";

interface AdminSidebarProps {
  active: AdminTab;
  onSelect: (tab: AdminTab) => void;
}

const tabs: { key: AdminTab; label: string }[] = [
  { key: "dashboard", label: "Dashboard" },
  { key: "operators", label: "Operators" },
  { key: "travellers", label: "Travellers" },
  { key: "requests", label: "Pending Requests" },
];

export function AdminSidebar({ active, onSelect }: AdminSidebarProps) {
  return (
    <aside className="w-full sm:w-64 border-r border-[#E5E7EB] bg-white">
      <div className="px-4 py-4">
        <h2 className="text-lg font-bold text-[#1C1E1A]">Admin</h2>
        <p className="text-sm text-[#6B7280]">Manage GoHigh platform</p>
      </div>
      <nav className="space-y-1 px-2 py-2">
        {tabs.map((t) => {
          const isActive = t.key === active;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => onSelect(t.key)}
              className={`w-full text-left px-3 py-2 rounded-md font-semibold transition-all ${
                isActive
                  ? "bg-[#E6F2EC] text-[#1C1E1A]"
                  : "text-[#374151] hover:bg-[#F5FBF8]"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
