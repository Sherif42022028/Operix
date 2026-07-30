"use client";

import React from "react";
import {
  LayoutDashboard,
  Sparkles,
  Kanban,
  FolderKanban,
  FileText,
  Mic,
  Bot,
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
    { id: "dashboard", label: "لوحة التحكم", icon: LayoutDashboard, kbd: "⌘1" },
    { id: "copilot", label: "مساعد الـ AI & SQL", icon: Sparkles, kbd: "⌘2" },
    { id: "crm", label: "إدارة العملاء CRM", icon: Kanban, kbd: "⌘3" },
    { id: "projects", label: "المشاريع والمهام", icon: FolderKanban, kbd: "⌘4" },
    { id: "finance", label: "المالية والفواتير", icon: FileText, kbd: "⌘5" },
    { id: "transcripts", label: "تفريغ الاجتماعات", icon: Mic, kbd: "⌘6" },
    { id: "agents", label: "وكلاء CrewAI", icon: Bot, kbd: "⌘7" },
  ];

  return (
    <aside className="w-64 bg-[#0c0c0e] border-l border-white/[0.06] flex flex-col h-screen fixed top-0 right-0 z-50 p-5 select-none font-sans">
      {/* Brand Header */}
      <div className="flex items-center justify-between pb-5 border-b border-white/[0.06] mb-6">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-md bg-zinc-100 flex items-center justify-center text-black font-semibold text-xs font-mono shadow-sm">
            OP
          </div>
          <div>
            <h2 className="font-semibold text-xs text-zinc-100 tracking-tight">Agency OS</h2>
            <p className="text-[10px] text-zinc-500 font-mono">Workspace Enterprise</p>
          </div>
        </div>
        <span className="text-[10px] font-mono text-zinc-400 bg-white/[0.04] border border-white/[0.08] px-2 py-0.5 rounded">
          v1.0
        </span>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 space-y-1">
        <div className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest text-zinc-500">
          بيئة العمل
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-normal transition-all ${
                isActive
                  ? "bg-white/[0.08] text-white font-medium shadow-sm"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.03]"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 transition-opacity ${isActive ? "opacity-100 text-white" : "opacity-50 text-zinc-400"}`} />
                <span>{item.label}</span>
              </div>
              <span className="kbd-badge opacity-70">{item.kbd}</span>
            </button>
          );
        })}
      </nav>

      {/* Multi-Tenant Switcher */}
      <div className="mt-auto bg-[#121215] border border-white/[0.06] rounded-xl p-3.5 space-y-2">
        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
          <span>الوكالة النشطة</span>
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400/50" />
        </div>
        <div className="relative">
          <select
            value={currentAgency.id}
            onChange={(e) => {
              const selected = agencies.find((a) => a.id === e.target.value);
              if (selected) onAgencyChange(selected);
            }}
            className="w-full bg-[#09090b] text-zinc-200 border border-white/[0.08] rounded-lg px-3 py-2 text-xs font-sans appearance-none outline-none focus:border-zinc-600 cursor-pointer"
          >
            {agencies.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name} ({a.plan})
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-zinc-500 absolute left-2.5 top-3 pointer-events-none" />
        </div>
      </div>
    </aside>
  );
};
