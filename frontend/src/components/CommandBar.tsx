"use client";

import React from "react";
import { Search, Shield, Plus, Bell, Command } from "lucide-react";
import { Agency } from "@/types";

interface CommandBarProps {
  currentAgency: Agency;
  onNewProposal: () => void;
}

export const CommandBar: React.FC<CommandBarProps> = ({ currentAgency, onNewProposal }) => {
  return (
    <header className="flex items-center justify-between pb-4 mb-6 border-b border-white/[0.07]">
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-base font-semibold text-zinc-100 tracking-tight">لوحة العمليات والتحكم</h1>
          <span className="text-[10px] font-mono bg-zinc-900 border border-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded">
            PostgreSQL Neon
          </span>
        </div>
        <p className="text-xs text-zinc-500 mt-0.5 font-sans">
          بيئة معزولة برمجياً لقاعدة البيانات لقراءة ومتابعة مؤشرات الأداء والعملاء
        </p>
      </div>

      <div className="flex items-center gap-3">
        {/* Search Bar */}
        <div className="relative w-64">
          <Search className="w-3.5 h-3.5 text-zinc-500 absolute right-2.5 top-2.5" />
          <input
            type="text"
            placeholder="بحث سريـع..."
            className="w-full bg-[#121215] text-xs text-zinc-200 border border-white/[0.07] rounded-md pr-8 pl-14 py-1.5 outline-none focus:border-zinc-700 transition-all font-sans"
          />
          <div className="absolute left-2 top-1.5 flex items-center gap-0.5 text-[10px] font-mono text-zinc-500 bg-zinc-900 px-1.5 py-0.5 rounded border border-zinc-800">
            <span>⌘K</span>
          </div>
        </div>

        {/* Security Shield Badge */}
        <div className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 text-zinc-300 px-2.5 py-1 rounded text-xs font-mono">
          <Shield className="w-3 h-3 text-emerald-400" />
          <span>RLS Active</span>
        </div>

        {/* Notification Bell */}
        <button className="w-7 h-7 rounded bg-[#121215] border border-white/[0.07] flex items-center justify-center text-zinc-400 hover:text-zinc-200 transition-all relative">
          <Bell className="w-3.5 h-3.5" />
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 absolute top-1.5 right-1.5" />
        </button>

        {/* CTA Button */}
        <button
          onClick={onNewProposal}
          className="bg-zinc-100 hover:bg-white text-black font-medium px-3 py-1.5 rounded text-xs flex items-center gap-1.5 transition-all shadow-sm"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>عرض سعر</span>
        </button>
      </div>
    </header>
  );
};
