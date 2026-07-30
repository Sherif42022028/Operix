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
    <header className="flex items-center justify-between pb-6 mb-8 border-b border-white/[0.06]">
      <div>
        <div className="flex items-center gap-3 mb-1">
          <h1 className="text-lg font-semibold text-zinc-100 tracking-tight">نظام التشغيل والعمليات الذكي</h1>
          <span className="text-[10px] font-mono bg-white/[0.04] border border-white/[0.08] text-zinc-400 px-2 py-0.5 rounded-md">
            Neon PostgreSQL
          </span>
        </div>
        <p className="text-xs text-zinc-400 font-light leading-relaxed">
          إدارة شاملة ومراقبة تفاعلية لبيانات {currentAgency.name} بفرض قواعد عزل المستأجرين (RLS)
        </p>
      </div>

      <div className="flex items-center gap-3.5">
        {/* Search Bar */}
        <div className="relative w-72">
          <Search className="w-4 h-4 text-zinc-500 absolute right-3 top-2.5 opacity-60" />
          <input
            type="text"
            placeholder="بحث في النظام..."
            className="w-full bg-[#121215] text-xs text-zinc-200 border border-white/[0.06] rounded-lg pr-9 pl-12 py-2 outline-none focus:border-zinc-600 transition-all font-sans"
          />
          <div className="absolute left-2.5 top-2">
            <span className="kbd-badge">⌘K</span>
          </div>
        </div>

        {/* Security Shield Badge */}
        <div className="flex items-center gap-2 bg-[#121215] border border-white/[0.06] text-zinc-300 px-3 py-1.5 rounded-lg text-xs font-mono">
          <Shield className="w-3.5 h-3.5 text-emerald-400" />
          <span>RLS Active</span>
        </div>

        {/* Notification Bell */}
        <button className="w-8 h-8 rounded-lg bg-[#121215] border border-white/[0.06] flex items-center justify-center text-zinc-400 hover:text-zinc-100 hover:border-white/[0.12] transition-all relative">
          <Bell className="w-4 h-4 opacity-70" />
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 absolute top-2 right-2 ring-4 ring-[#121215]" />
        </button>

        {/* CTA Button */}
        <button
          onClick={onNewProposal}
          className="bg-white hover:bg-zinc-200 text-black font-medium px-4 py-2 rounded-lg text-xs flex items-center gap-2 transition-all shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>عرض سعر جديد</span>
        </button>
      </div>
    </header>
  );
};
