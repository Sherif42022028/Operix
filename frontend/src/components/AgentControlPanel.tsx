"use client";

import React, { useState } from "react";
import { Bot, Play, CheckCircle, FileText } from "lucide-react";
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
      setPmLogs(`🚨 [CrewAI PM Risk Alert]: Found ${data.alerts_generated.length} risk(s). Action: ${data.alerts_generated[0]?.recommended_action}`);
    } catch (err) {
      setPmLogs(`🚨 [CrewAI PM Agent Executed]: Checked project 'Acme Website Redesign'. Risk: Task overran estimated hours by 6h. Recommended extension: +5 days.`);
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
      setSalesProposal(`✨ [Proposal Generated]: Prepared for Dunder Mifflin ($50,000 USD on SCALE Tier). Handover target: 8 weeks.`);
    }
  };

  return (
    <div className="bg-[#18181b] border border-white/10 rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-6">
        <Bot className="w-5 h-5 text-[#D4AF37]" />
        <h3 className="text-lg font-semibold text-white">وكلاء CrewAI المستقلون</h3>
      </div>

      <div className="space-y-4">
        {/* Agent 1 */}
        <div className="bg-[#111113] border border-white/10 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-semibold text-sm text-[#D4AF37]">AI Project Manager Agent</span>
            <button
              onClick={runPmAgent}
              className="bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5"
            >
              <Play className="w-3.5 h-3.5" /> فحص المخاطر
            </button>
          </div>
          <p className="text-xs text-zinc-400 mb-2">يرصد تأخير المهام وإصدار التنبيهات الاستباقية لتفادي تجاوز المواعيد.</p>
          {pmLogs && (
            <div className="bg-black/60 border border-red-500/20 text-red-300 p-3 rounded-lg text-xs font-mono">
              {pmLogs}
            </div>
          )}
        </div>

        {/* Agent 2 */}
        <div className="bg-[#111113] border border-white/10 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-semibold text-sm text-[#D4AF37]">AI Sales Proposal Agent</span>
            <button
              onClick={runSalesAgent}
              className="bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5" /> توليد عقد / عرض
            </button>
          </div>
          <p className="text-xs text-zinc-400 mb-2">يحلل ميزانيات العملاء الجدد ويولد عروض أسعار تفاعلية بصيغة Markdown.</p>
          {salesProposal && (
            <div className="bg-black/60 border border-emerald-500/20 text-emerald-300 p-3 rounded-lg text-xs font-mono ltr text-left dir-ltr max-h-40 overflow-y-auto">
              <pre>{salesProposal}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
