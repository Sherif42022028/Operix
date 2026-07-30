"use client";

import React, { useState } from "react";
import { Plus, ArrowRight, History, Mail, Calendar, FileText } from "lucide-react";
import { Agency } from "@/types";

interface CrmPipelineProps {
  currentAgency: Agency;
}

export const CrmPipeline: React.FC<CrmPipelineProps> = ({ currentAgency }) => {
  const isAlpha = currentAgency.id === "11111111-1111-1111-1111-111111111111";
  const [selectedLead, setSelectedLead] = useState<string | null>(null);

  const columns = [
    {
      id: "NEW",
      title: "NEW LEADS",
      dotColor: "bg-blue-400",
      leads: isAlpha
        ? [{ id: "l1", name: "Bruce Wayne", company: "Wayne Enterprises", value: 120000, stage: "New Lead" }]
        : [],
    },
    {
      id: "QUALIFIED",
      title: "QUALIFIED",
      dotColor: "bg-cyan-400",
      leads: [],
    },
    {
      id: "MEETING",
      title: "MEETING",
      dotColor: "bg-purple-400",
      leads: [],
    },
    {
      id: "PROPOSAL",
      title: "PROPOSAL SENT",
      dotColor: "bg-amber-400",
      leads: isAlpha
        ? [{ id: "l2", name: "Michael Scott", company: "Dunder Mifflin", value: 25000, stage: "Proposal Review" }]
        : [],
    },
    {
      id: "WON",
      title: "WON DEALS",
      dotColor: "bg-emerald-400",
      leads: !isAlpha
        ? [{ id: "l3", name: "Tony Stark", company: "Stark Industries", value: 85000, stage: "Closed Won" }]
        : [],
    },
  ];

  return (
    <div className="saas-card p-5 mb-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
        <div>
          <h3 className="text-xs font-semibold text-zinc-100 tracking-tight">CRM Sales Pipeline & Client Timelines</h3>
        </div>
        <button className="text-xs font-sans text-zinc-400 hover:text-white bg-[#09090b] border border-white/[0.08] px-2.5 py-1 rounded flex items-center gap-1.5 transition-colors">
          <Plus className="w-3 h-3 opacity-60" />
          <span>Add Lead</span>
        </button>
      </div>

      {/* Visual Pipeline Grid */}
      <div className="grid grid-cols-5 gap-3">
        {columns.map((col) => (
          <div key={col.id} className="bg-[#09090b] border border-white/[0.06] rounded p-2.5 space-y-2">
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.06] px-1">
              <div className="flex items-center gap-1.5">
                <div className={`w-1.5 h-1.5 rounded-full ${col.dotColor}`} />
                <span className="text-[10px] font-mono text-zinc-400">{col.title}</span>
              </div>
              <span className="text-[10px] font-mono text-zinc-500 bg-white/[0.04] px-1.5 py-0.5 rounded">
                {col.leads.length}
              </span>
            </div>

            <div className="space-y-2">
              {col.leads.map((lead) => (
                <div
                  key={lead.id}
                  onClick={() => setSelectedLead(lead.name)}
                  className={`bg-[#121215] border rounded p-2.5 transition-all cursor-pointer group ${
                    selectedLead === lead.name ? "border-white/30 bg-white/[0.04]" : "border-white/[0.06] hover:border-white/[0.12]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-zinc-200 text-xs">{lead.name}</span>
                    <span className="font-mono text-xs text-zinc-100 font-bold">${lead.value.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-zinc-500 font-normal">
                    <span>{lead.company}</span>
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 text-zinc-400 transition-opacity" />
                  </div>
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

      {/* Unified Client Timeline Drawer */}
      {selectedLead && (
        <div className="bg-[#09090b] border border-white/[0.06] rounded p-3.5 space-y-3 mt-4">
          <div className="flex items-center justify-between text-xs border-b border-white/[0.06] pb-2">
            <div className="flex items-center gap-2 font-medium text-zinc-200">
              <History className="w-3.5 h-3.5 text-blue-400" />
              <span>Unified Client History Timeline: {selectedLead}</span>
            </div>
            <button onClick={() => setSelectedLead(null)} className="text-[10px] font-mono text-zinc-500 hover:text-zinc-300">
              Close Timeline
            </button>
          </div>

          <div className="space-y-2 text-xs font-sans">
            <div className="flex items-center gap-3 text-zinc-400 bg-[#121215] p-2 rounded border border-white/[0.04]">
              <Calendar className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              <span>Sprint Kickoff Meeting completed • Audio transcribed by Faster-Whisper</span>
            </div>
            <div className="flex items-center gap-3 text-zinc-400 bg-[#121215] p-2 rounded border border-white/[0.04]">
              <FileText className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Master Service Agreement Contract signed • Stored in pgvector</span>
            </div>
            <div className="flex items-center gap-3 text-zinc-400 bg-[#121215] p-2 rounded border border-white/[0.04]">
              <Mail className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span>Invoice #INV-2026-001 issued ($15,000.00 USD) • Paid via Stripe</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
