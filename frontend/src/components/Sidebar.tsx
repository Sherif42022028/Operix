"use client";

import React from "react";
import {
  LayoutDashboard,
  Sparkles,
  Kanban,
  FolderKanban,
  FileSpreadsheet,
  Mic,
  Bot,
  ShieldCheck,
  ChevronDown
} from "lucide-react";
import { Agency } from "@/types";

interface SidebarProps {
  currentAgency: Agency;
  agencies: Agency[];
  onAgencyChange: (agency: Agency) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentAgency,
  agencies,
  onAgencyChange,
  activeTab,
  setActiveTab
}) => {
  const navItems = [
    { id: "dashboard", label: "لوحة التحكم", icon: LayoutDashboard },
    { id: "copilot", label: "AI Copilot & SQL", icon: Sparkles },
    { id: "crm", label: "إدارة العملاء (CRM)", icon: Kanban },
    { id: "projects", label: "المشاريع والمهام", icon: FolderKanban },
    { id: "finance", label: "المالية والفواتير", icon: FileSpreadsheet },
    { id: "transcripts", label: "تفريغ الاجتماعات", icon: Mic },
    { id: "agents", label: "وكلاء CrewAI", icon: Bot },
  ];

  return (
    <aside className="w-64 bg-[#111113] border-l border-white/10 flex flex-col h-screen fixed top-0 right-0 z-50 p-4 select-none">
      {/* Brand Header */}
      <div className="flex items-center gap-3 pb-6 border-b border-white/10 mb-6">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#D4AF37] to-[#8A6D1C] flex items-center justify-center text-black font-bold text-lg shadow-lg shadow-[#D4AF37]/20">
          A
        </div>
        <div>
          <h2 className="font-semibold text-white text-base tracking-tight">Agency OS</h2>
          <span className="text-[10px] bg-[#D4AF37]/15 text-[#D4AF37] px-2 py-0.5 rounded border border-[#D4AF37]/30 uppercase font-mono">
            SaaS Enterprise
          </span>
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? "bg-white/10 text-white border-r-2 border-[#D4AF37] shadow-sm"
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? "text-[#D4AF37]" : "text-zinc-400"}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Multi-Tenant Switcher */}
      <div className="mt-auto bg-[#18181b] border border-white/10 rounded-xl p-3">
        <div className="flex items-center justify-between text-xs text-zinc-400 mb-2 font-mono">
          <span>الوكالة النشطة</span>
          <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
        </div>
        <div className="relative">
          <select
            value={currentAgency.id}
            onChange={(e) => {
              const selected = agencies.find((a) => a.id === e.target.value);
              if (selected) onAgencyChange(selected);
            }}
            className="w-full bg-[#09090b] text-white border border-white/10 rounded-lg px-3 py-2 text-xs font-medium appearance-none outline-none focus:border-[#D4AF37] cursor-pointer"
          >
            {agencies.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name} ({a.plan})
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-2.5 pointer-events-none" />
        </div>
      </div>
    </aside>
  );
};
