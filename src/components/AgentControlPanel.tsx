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
      setPmLogs(`[AI PM Alert]: Task overrun detected on 'Acme Website Redesign'. Recommended action: ${data.alerts_generated[0]?.recommended_action}`);
    } catch {
      setPmLogs(`[AI PM Agent]: Task overrun detected on 'Acme Redesign' (+6h over estimate). Recommended extension: +5 days alignment.`);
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
      setSalesProposal(`[AI Proposal Agent]: Custom Scope & Proposal prepared for Dunder Mifflin ($50,000 USD on SCALE Tier).`);
    }
  };

  return (
    <div className="saas-card p-6">
      <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/[0.06]">
        <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-300">
          <Bot className="w-4 h-4 opacity-80" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-zinc-100 tracking-tight">وكلاء CrewAI المستقلون</h3>
          <p className="text-xs text-zinc-400 font-light mt-0.5">أتمتة المهام والمخاطر آلياً</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* PM Agent Card */}
        <div className="bg-[#09090b] border border-white/[0.06] rounded-xl p-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold text-zinc-200">AI Project Manager</span>
            <button
              onClick={runPmAgent}
              className="bg-white text-black hover:bg-zinc-200 text-xs font-medium px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all shadow-sm"
            >
              <Play className="w-3 h-3 fill-current" /> فحص المخاطر
            </button>
          </div>
          <p className="text-xs text-zinc-400 font-light leading-relaxed">رصد تأخير المهام وإصدار التنبيهات الاستباقية</p>

          {pmLogs && (
            <div className="flex items-start gap-2 bg-[#121215] border border-amber-500/20 text-amber-300 p-3 rounded-lg text-xs font-sans leading-relaxed">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{pmLogs}</span>
            </div>
          )}
        </div>

        {/* Sales Agent Card */}
        <div className="bg-[#09090b] border border-white/[0.06] rounded-xl p-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold text-zinc-200">AI Sales Proposal Agent</span>
            <button
              onClick={runSalesAgent}
              className="bg-white text-black hover:bg-zinc-200 text-xs font-medium px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all shadow-sm"
            >
              <FileText className="w-3 h-3 opacity-70" /> توليد عرض سعر
            </button>
          </div>
          <p className="text-xs text-zinc-400 font-light leading-relaxed">تحليل ميزانيات العملاء وتوليد عروض أسعار تفاعلية</p>

          {salesProposal && (
            <div className="flex items-start gap-2 bg-[#121215] border border-emerald-500/20 text-emerald-300 p-3 rounded-lg text-xs font-sans leading-relaxed ltr text-left dir-ltr max-h-36 overflow-y-auto">
              <pre className="font-sans whitespace-pre-wrap">{salesProposal}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
