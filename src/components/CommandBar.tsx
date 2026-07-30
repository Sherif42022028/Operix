"use client";

import React from "react";
import { Search, Shield, Plus, Bell } from "lucide-react";
import { Agency } from "@/types";

interface CommandBarProps {
  currentAgency: Agency;
  onNewProposal: () => void;
}

export const CommandBar: React.FC<CommandBarProps> = ({ currentAgency, onNewProposal }) => {
  return (
    <header className="flex items-center justify-between pb-4 mb-6 border-b border-white/[0.06]">
      <div className="flex items-center gap-3">
        <h1 className="text-base font-semibold text-zinc-100 tracking-tight">Command Center</h1>
        <span className="text-[10px] font-mono bg-white/[0.04] border border-white/[0.08] text-zinc-400 px-2 py-0.5 rounded">
          {currentAgency.name}
        </span>
      </div>

      <div className="flex items-center gap-3">
        {/* Search Input */}
        <div className="relative w-64">
          <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-2.5 top-2.5 opacity-60" />
          <input
            type="text"
            placeholder="Search workspace..."
            className="w-full bg-[#121215] text-xs text-zinc-200 border border-white/[0.06] rounded-md pl-8 pr-12 py-1.5 outline-none focus:border-zinc-700 transition-colors font-sans"
          />
          <div className="absolute right-2 top-1.5">
            <span className="kbd-badge">⌘K</span>
          </div>
        </div>

        {/* RLS Status Badge */}
        <div className="flex items-center gap-1.5 bg-[#121215] border border-white/[0.06] text-zinc-300 px-2.5 py-1 rounded text-xs font-mono">
          <Shield className="w-3 h-3 text-emerald-400" />
          <span>RLS Active</span>
        </div>

        {/* Bell Button */}
        <button className="w-7 h-7 rounded bg-[#121215] border border-white/[0.06] flex items-center justify-center text-zinc-400 hover:text-zinc-200 transition-colors relative">
          <Bell className="w-3.5 h-3.5 opacity-70" />
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 absolute top-1.5 right-1.5" />
        </button>

        {/* New Proposal CTA */}
        <button
          onClick={onNewProposal}
          className="bg-white hover:bg-zinc-200 text-black font-medium px-3 py-1.5 rounded text-xs flex items-center gap-1.5 transition-colors shadow-sm"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Proposal</span>
        </button>
      </div>
    </header>
  );
};
