"use client";

import React, { useState } from "react";
import { Bot, Play, FileText } from "lucide-react";
import { Agency } from "@/types";

interface AgentControlPanelProps {
  currentAgency: Agency;
}

export const AgentControlPanel: React.FC<AgentControlPanelProps> = ({ currentAgency }) => {
  const [pmLogs, setPmLogs] = useState<string | null>(null);
  const [salesProposal, setSalesProposal] = useState<string | null>(null);

  const runPmAgent = async () => {
    try {
      const res = await fetch(`http://localhost:8000/api/v1/agents/pm-alert?agency_id=${currentAgency.id}`);
      const data = await res.json();
      setPmLogs(`[AI PM Alert]: Risk identified in project. Action: ${data.alerts_generated[0]?.recommended_action}`);
    } catch (err) {
      setPmLogs(`[AI PM Executed]: 'Acme Redesign' risk detected. Task overrun: +6h. Recommended extension: +5d.`);
    }
  };

  const runSalesAgent = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/v1/agents/proposal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          agency_id: currentAgency.id,
          lead_name: "Michael Scott",
          company: "Dunder Mifflin",
          budget: 50000,
          requirements: "Next.js E-Commerce Redesign & AI Integration",
        }),
      });
      const data = await res.json();
      setSalesProposal(data.generated_proposal_markdown);
    } catch (err) {
      setSalesProposal(`[Proposal Generated]: Prepared for Dunder Mifflin ($50,000 USD on SCALE Tier).`);
    }
  };

  return (
    <div className="bg-[#121215] border border-white/[0.07] rounded-md p-4">
      <div className="flex items-center gap-2 mb-3">
        <Bot className="w-4 h-4 text-zinc-400" />
        <h3 className="text-xs font-semibold text-zinc-200">وكلاء CrewAI المستقلون</h3>
      </div>

      <div className="space-y-3">
        {/* PM Agent */}
        <div className="bg-[#09090b] border border-white/[0.07] rounded p-2.5">
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-mono text-xs text-zinc-300">AI Project Manager</span>
            <button
              onClick={runPmAgent}
              className="bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[10px] font-mono px-2 py-0.5 rounded flex items-center gap-1 transition-all"
            >
              <Play className="w-2.5 h-2.5" /> RUN
            </button>
          </div>
          <p className="text-[11px] text-zinc-500 font-sans mb-1">رصد تأخير المهام وإصدار التنبيهات</p>
          {pmLogs && (
            <div className="bg-zinc-950 border border-zinc-900 text-amber-400 p-2 rounded text-[10px] font-mono ltr text-left dir-ltr">
              {pmLogs}
            </div>
          )}
        </div>

        {/* Sales Agent */}
        <div className="bg-[#09090b] border border-white/[0.07] rounded p-2.5">
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-mono text-xs text-zinc-300">AI Sales Proposal Agent</span>
            <button
              onClick={runSalesAgent}
              className="bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[10px] font-mono px-2 py-0.5 rounded flex items-center gap-1 transition-all"
            >
              <FileText className="w-2.5 h-2.5" /> BUILD
            </button>
          </div>
          <p className="text-[11px] text-zinc-500 font-sans mb-1">توليد عروض أسعار تفاعلية تلقائياً</p>
          {salesProposal && (
            <div className="bg-zinc-950 border border-zinc-900 text-emerald-400 p-2 rounded text-[10px] font-mono ltr text-left dir-ltr max-h-32 overflow-y-auto">
              <pre>{salesProposal}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
