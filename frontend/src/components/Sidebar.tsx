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
  ShieldCheck,
  ChevronDown,
  Command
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
    { id: "dashboard", label: "لوحة التحكم", icon: LayoutDashboard, kbd: "G D" },
    { id: "copilot", label: "AI Copilot & SQL", icon: Sparkles, kbd: "G S" },
    { id: "crm", label: "إدارة العملاء CRM", icon: Kanban, kbd: "G C" },
    { id: "projects", label: "المشاريع والمهام", icon: FolderKanban, kbd: "G P" },
    { id: "finance", label: "المالية والفواتير", icon: FileText, kbd: "G F" },
    { id: "transcripts", label: "تفريغ الاجتماعات", icon: Mic, kbd: "G M" },
    { id: "agents", label: "وكلاء CrewAI", icon: Bot, kbd: "G A" },
  ];

  return (
    <aside className="w-60 bg-[#0c0c0e] border-l border-white/[0.07] flex flex-col h-screen fixed top-0 right-0 z-50 p-3 select-none">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-2 py-2.5 border-b border-white/[0.07] mb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded bg-zinc-100 flex items-center justify-center text-black font-bold text-xs font-mono">
            OP
          </div>
          <span className="font-medium text-xs text-zinc-200 tracking-tight">Agency OS</span>
        </div>
        <span className="text-[10px] font-mono text-zinc-500 bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded">
          v1.0
        </span>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-0.5">
        <div className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-zinc-500">
          القائمة الرئيسية
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded text-xs font-normal transition-colors ${
                isActive
                  ? "bg-zinc-800/80 text-white font-medium shadow-sm"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-zinc-500"}`} />
                <span>{item.label}</span>
              </div>
              <span className="text-[10px] font-mono text-zinc-600">{item.kbd}</span>
            </button>
          );
        })}
      </nav>

      {/* Multi-Tenant Switcher */}
      <div className="mt-auto bg-[#121215] border border-white/[0.07] rounded-lg p-2.5">
        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 mb-1.5">
          <span>الوكالة النشطة</span>
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
        </div>
        <div className="relative">
          <select
            value={currentAgency.id}
            onChange={(e) => {
              const selected = agencies.find((a) => a.id === e.target.value);
              if (selected) onAgencyChange(selected);
            }}
            className="w-full bg-zinc-950 text-zinc-200 border border-zinc-800 rounded px-2.5 py-1.5 text-xs font-sans appearance-none outline-none focus:border-zinc-700 cursor-pointer"
          >
            {agencies.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name} • {a.plan}
              </option>
            ))}
          </select>
          <ChevronDown className="w-3 h-3 text-zinc-500 absolute left-2 top-2.5 pointer-events-none" />
        </div>
      </div>
    </aside>
  );
};
