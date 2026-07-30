"use client";

import React from "react";
import { Plus } from "lucide-react";
import { Agency } from "@/types";

interface CrmPipelineProps {
  currentAgency: Agency;
}

export const CrmPipeline: React.FC<CrmPipelineProps> = ({ currentAgency }) => {
  const isAlpha = currentAgency.id === "11111111-1111-1111-1111-111111111111";

  const columns = [
    {
      id: "NEW",
      title: "جديد (NEW)",
      color: "bg-blue-500",
      leads: isAlpha
        ? [{ id: "l1", name: "Bruce Wayne", company: "Wayne Enterprises", value: 120000 }]
        : [],
    },
    {
      id: "PROPOSAL",
      title: "عرض مرسل (PROPOSAL)",
      color: "bg-amber-500",
      leads: isAlpha
        ? [{ id: "l2", name: "Michael Scott", company: "Dunder Mifflin", value: 25000 }]
        : [],
    },
    {
      id: "WON",
      title: "صفقة مغلقة (WON)",
      color: "bg-emerald-500",
      leads: !isAlpha
        ? [{ id: "l3", name: "Tony Stark", company: "Stark Industries", value: 85000 }]
        : [],
    },
  ];

  return (
    <div className="bg-[#121215] border border-white/[0.07] rounded-md p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-zinc-200">مسار المبيعات CRM</span>
          <span className="text-[10px] font-mono text-zinc-500">Pipeline View</span>
        </div>
        <button className="text-[11px] font-sans text-zinc-400 hover:text-zinc-200 bg-zinc-900 border border-zinc-800 px-2 py-1 rounded flex items-center gap-1 transition-all">
          <Plus className="w-3 h-3 text-zinc-400" />
          <span>إضافة صفقة</span>
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {columns.map((col) => (
          <div key={col.id} className="bg-[#09090b] border border-white/[0.07] rounded p-2.5">
            <div className="flex items-center justify-between mb-2 px-1">
              <div className="flex items-center gap-1.5">
                <div className={`w-1.5 h-1.5 rounded-full ${col.color}`} />
                <span className="text-[11px] font-mono text-zinc-400">{col.title}</span>
              </div>
              <span className="text-[10px] font-mono text-zinc-600">{col.leads.length}</span>
            </div>

            <div className="space-y-2">
              {col.leads.map((lead) => (
                <div
                  key={lead.id}
                  className="bg-[#121215] border border-white/[0.07] rounded p-2.5 hover:border-zinc-700 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs font-medium text-zinc-200 mb-1">
                    <span>{lead.name}</span>
                    <span className="text-[11px] font-mono text-emerald-400">${lead.value.toLocaleString()}</span>
                  </div>
                  <div className="text-[11px] text-zinc-500 font-sans">{lead.company}</div>
                </div>
              ))}

              {col.leads.length === 0 && (
                <div className="text-center py-6 text-[10px] font-mono text-zinc-700 border border-dashed border-zinc-900 rounded">
                  EMPTY
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
