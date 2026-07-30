"use client";

import React from "react";
import { Plus, ArrowRight } from "lucide-react";
import { Agency } from "@/types";

interface CrmPipelineProps {
  currentAgency: Agency;
}

export const CrmPipeline: React.FC<CrmPipelineProps> = ({ currentAgency }) => {
  const isAlpha = currentAgency.id === "11111111-1111-1111-1111-111111111111";

  const columns = [
    {
      id: "NEW",
      title: "NEW LEADS",
      dotColor: "bg-blue-400",
      leads: isAlpha
        ? [{ id: "l1", name: "Bruce Wayne", company: "Wayne Enterprises", value: 120000 }]
        : [],
    },
    {
      id: "PROPOSAL",
      title: "PROPOSAL SENT",
      dotColor: "bg-amber-400",
      leads: isAlpha
        ? [{ id: "l2", name: "Michael Scott", company: "Dunder Mifflin", value: 25000 }]
        : [],
    },
    {
      id: "WON",
      title: "WON DEALS",
      dotColor: "bg-emerald-400",
      leads: !isAlpha
        ? [{ id: "l3", name: "Tony Stark", company: "Stark Industries", value: 85000 }]
        : [],
    },
  ];

  return (
    <div className="saas-card p-5 mb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-xs font-semibold text-zinc-100 tracking-tight">CRM Sales Pipeline</h3>
        </div>
        <button className="text-xs font-sans text-zinc-400 hover:text-white bg-[#09090b] border border-white/[0.08] px-2.5 py-1 rounded flex items-center gap-1.5 transition-colors">
          <Plus className="w-3 h-3 opacity-60" />
          <span>Add Deal</span>
        </button>
      </div>

      {/* Columns */}
      <div className="grid grid-cols-3 gap-4">
        {columns.map((col) => (
          <div key={col.id} className="bg-[#09090b] border border-white/[0.06] rounded p-3 space-y-2.5">
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.06] px-1">
              <div className="flex items-center gap-1.5">
                <div className={`w-1.5 h-1.5 rounded-full ${col.dotColor}`} />
                <span className="text-[11px] font-mono text-zinc-400">{col.title}</span>
              </div>
              <span className="text-[10px] font-mono text-zinc-500 bg-white/[0.04] px-1.5 py-0.5 rounded">
                {col.leads.length}
              </span>
            </div>

            <div className="space-y-2">
              {col.leads.map((lead) => (
                <div
                  key={lead.id}
                  className="bg-[#121215] border border-white/[0.06] hover:border-white/[0.12] rounded p-3 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-zinc-200 text-xs">{lead.name}</span>
                    <span className="font-mono text-xs text-zinc-100 font-bold">${lead.value.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-zinc-500 font-normal">
                    <span>{lead.company}</span>
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 text-zinc-400 transition-opacity" />
                  </div>
                </div>
              ))}

              {col.leads.length === 0 && (
                <div className="text-center py-6 text-[10px] font-mono text-zinc-600 border border-dashed border-white/[0.04] rounded">
                  NO DEALS
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
