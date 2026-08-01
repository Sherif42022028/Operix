"use client";

import React, { useState } from "react";
import {
  LayoutDashboard,
  Sparkles,
  Kanban,
  FolderKanban,
  FileText,
  Mic,
  Bot,
  ChevronDown,
  Menu,
  X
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
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: "dashboard", label: "Overview", icon: LayoutDashboard },
    { id: "copilot", label: "AI Copilot", icon: Sparkles },
    { id: "crm", label: "CRM Pipeline", icon: Kanban },
    { id: "projects", label: "Projects", icon: FolderKanban },
    { id: "finance", label: "Finance", icon: FileText },
    { id: "transcripts", label: "Transcripts", icon: Mic },
    { id: "agents", label: "AI Agents", icon: Bot },
  ];

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Top Header (Visible on screens < md) */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-14 bg-[#0c0c0e] border-b border-white/[0.06] z-40 px-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded bg-zinc-100 flex items-center justify-center text-black font-bold text-[11px] font-mono shadow-sm shrink-0">
            OP
          </div>
          <span className="font-semibold text-xs text-zinc-100 tracking-tight">Agency OS</span>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-1.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-zinc-300 hover:text-white"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="md:hidden fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
        />
      )}

      {/* Main Sidebar Container */}
      <aside
        className={`w-60 bg-[#0c0c0e] border-r border-white/[0.06] flex flex-col h-screen fixed top-0 left-0 z-50 p-4 select-none transition-transform duration-200 ease-in-out ${
          mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/[0.06] mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded bg-zinc-100 flex items-center justify-center text-black font-bold text-[11px] font-mono shadow-sm shrink-0">
              OP
            </div>
            <span className="font-semibold text-xs text-zinc-100 tracking-tight">Agency OS</span>
          </div>
          <span className="text-[10px] font-mono text-zinc-500 bg-white/[0.04] border border-white/[0.08] px-1.5 py-0.5 rounded">
            v1.0
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1 overflow-y-auto">
          <div className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-1">
            Workspace
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-xs transition-all ${
                  isActive
                    ? "bg-white/[0.08] text-white font-medium shadow-sm"
                    : "text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.03]"
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? "opacity-100 text-white" : "opacity-50 text-zinc-400"}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Active Agency Switcher */}
        <div className="mt-auto bg-[#121215] border border-white/[0.06] rounded-lg p-3">
          <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 mb-2">
            <span>Active Tenant</span>
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
          </div>
          <div className="relative">
            <select
              value={currentAgency.id}
              onChange={(e) => {
                const selected = agencies.find((a) => a.id === e.target.value);
                if (selected) onAgencyChange(selected);
              }}
              className="w-full bg-[#09090b] text-zinc-200 border border-white/[0.08] rounded pl-2.5 pr-8 py-2 text-[11px] font-sans appearance-none outline-none focus:border-zinc-700 cursor-pointer truncate"
            >
              {agencies.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name} ({a.plan})
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-zinc-400 absolute right-2.5 top-2.5 pointer-events-none" />
          </div>
        </div>
      </aside>
    </>
  );
};
