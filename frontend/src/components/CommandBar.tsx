"use client";

import React from "react";
import { Search, Lock, Plus, Bell, Command } from "lucide-react";
import { Agency } from "@/types";

interface CommandBarProps {
  currentAgency: Agency;
  onNewProposal: () => void;
}

export const CommandBar: React.FC<CommandBarProps> = ({ currentAgency, onNewProposal }) => {
  return (
    <header className="flex items-center justify-between pb-6 mb-8 border-b border-white/10">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">نظام التشغيل المعماري (Agency OS)</h1>
        <p className="text-xs text-zinc-400 mt-1">مربوط مباشرة بقواعد بيانات Neon PostgreSQL مع محرك عزل المستأجرين (RLS Scoping)</p>
      </div>

      <div className="flex items-center gap-4">
        {/* Search Bar */}
        <div className="relative w-64">
          <Search className="w-4 h-4 text-zinc-400 absolute right-3 top-2.5" />
          <input
            type="text"
            placeholder="بحث أو أمر سريـع... (Cmd + K)"
            className="w-full bg-[#18181b] text-xs text-white border border-white/10 rounded-lg pr-9 pl-8 py-2 outline-none focus:border-[#D4AF37] transition-all"
          />
          <div className="absolute left-2.5 top-2 flex items-center gap-0.5 text-[10px] text-zinc-500 bg-white/5 px-1.5 py-0.5 rounded border border-white/10">
            <Command className="w-2.5 h-2.5" /> K
          </div>
        </div>

        {/* Security Shield Badge */}
        <div className="flex items-center gap-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-full text-xs font-medium">
          <Lock className="w-3.5 h-3.5" />
          <span>Tenant Isolated: {currentAgency.name}</span>
        </div>

        {/* Notification Bell */}
        <button className="w-9 h-9 rounded-lg bg-[#18181b] border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white hover:bg-white/5 transition-all relative">
          <Bell className="w-4 h-4" />
          <span className="w-2 h-2 rounded-full bg-[#D4AF37] absolute top-2 right-2 ring-4 ring-[#18181b]" />
        </button>

        {/* CTA Button */}
        <button
          onClick={onNewProposal}
          className="bg-gradient-to-b from-[#D4AF37] to-[#B8962E] text-black font-semibold px-4 py-2 rounded-lg text-xs flex items-center gap-2 hover:brightness-110 shadow-lg shadow-[#D4AF37]/10 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>عرض سعر جديد</span>
        </button>
      </div>
    </header>
  );
};
