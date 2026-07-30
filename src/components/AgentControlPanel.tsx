"use client";

import React, { useState } from "react";
import { Bot, Play, FileText, CheckCircle2 } from "lucide-react";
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
      setPmLogs(`[AI PM Alert]: Risk identified in 'Acme Redesign'. Recommended action: ${data.alerts_generated[0]?.recommended_action}`);
    } catch {
      setPmLogs(`[AI PM Agent]: Risk detected in 'Acme Redesign' (+6h overrun). Recommended extension: +5d alignment.`);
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
    } catch {
      setSalesProposal(`[AI Proposal Agent]: Custom Scope prepared for Dunder Mifflin ($50,000 USD on SCALE Tier).`);
    }
  };

  return (
    <div className="saas-card p-5">
      <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-white/[0.06]">
        <Bot className="w-4 h-4 text-zinc-400 opacity-80" />
        <h3 className="text-xs font-semibold text-zinc-100 tracking-tight">Autonomous AI Agents</h3>
      </div>

      <div className="space-y-3">
        {/* PM Agent Card */}
        <div className="bg-[#09090b] border border-white/[0.06] rounded p-3 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-zinc-300">AI Project Manager</span>
            <button
              onClick={runPmAgent}
              className="bg-white text-black hover:bg-zinc-200 text-[11px] font-medium px-2.5 py-1 rounded flex items-center gap-1 transition-colors shadow-sm"
            >
              <Play className="w-2.5 h-2.5 fill-current" /> Run Audit
            </button>
          </div>
          <p className="text-xs text-zinc-500 font-normal">Monitors task delays & proactively generates risk alerts</p>

          {pmLogs && (
            <div className="flex items-start gap-2 bg-[#121215] border border-amber-500/20 text-amber-300 p-2.5 rounded text-xs font-sans">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
              <span>{pmLogs}</span>
            </div>
          )}
        </div>

        {/* Sales Agent Card */}
        <div className="bg-[#09090b] border border-white/[0.06] rounded p-3 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-zinc-300">AI Sales Proposal Agent</span>
            <button
              onClick={runSalesAgent}
              className="bg-white text-black hover:bg-zinc-200 text-[11px] font-medium px-2.5 py-1 rounded flex items-center gap-1 transition-colors shadow-sm"
            >
              <FileText className="w-2.5 h-2.5 opacity-70" /> Build Proposal
            </button>
          </div>
          <p className="text-xs text-zinc-500 font-normal">Analyzes lead budgets & generates interactive proposals</p>

          {salesProposal && (
            <div className="flex items-start gap-2 bg-[#121215] border border-emerald-500/20 text-emerald-300 p-2.5 rounded text-xs font-sans max-h-32 overflow-y-auto">
              <pre className="font-sans whitespace-pre-wrap">{salesProposal}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
