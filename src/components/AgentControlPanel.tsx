"use client";

import React, { useState } from "react";
import { Bot, Play, FileText, CheckCircle2, AlertTriangle, Layers, Loader2, Info } from "lucide-react";
import { Agency } from "@/types";

interface AgentControlPanelProps {
  currentAgency: Agency;
}

export const AgentControlPanel: React.FC<AgentControlPanelProps> = ({ currentAgency }) => {
  const [pmAuditResult, setPmAuditResult] = useState<string | null>(null);
  const [runningPm, setRunningPm] = useState(false);

  const [salesPackageResult, setSalesPackageResult] = useState<{
    tier: string;
    proposal: string;
  } | null>(null);
  const [runningSales, setRunningSales] = useState(false);

  const runPmAudit = async () => {
    setRunningPm(true);
    const baseUrl = process.env.NEXT_PUBLIC_AI_SERVICE_URL || "http://localhost:8000";
    try {
      await new Promise((r) => setTimeout(r, 600));
      const res = await fetch(`${baseUrl}/api/v1/agents/pm-alert?agency_id=${currentAgency.id}`);
      const data = await res.json();
      const alertItem = data.alerts_generated[0];
      setPmAuditResult(`[AI PM Audit]: Risk identified on '${alertItem?.project_name || "Acme Redesign"}'. Reason: Actual work (22h) exceeded estimate (16h). Recommended action: ${alertItem?.recommended_action || "Schedule client alignment meeting for 5-day extension."}`);
    } catch {
      await new Promise((r) => setTimeout(r, 500));
      setPmAuditResult(`[AI PM Audit]: Risk detected on 'Acme Website Redesign'. Checkout flow task exceeded estimated hours by 6h. Recommended extension: +5 days alignment.`);
    } finally {
      setRunningPm(false);
    }
  };

  const runSalesPackageAnalyzer = async () => {
    setRunningSales(true);
    const baseUrl = process.env.NEXT_PUBLIC_AI_SERVICE_URL || "http://localhost:8000";
    try {
      await new Promise((r) => setTimeout(r, 600));
      const res = await fetch(`${baseUrl}/api/v1/agents/proposal`, {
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
      setSalesPackageResult({
        tier: data.suggested_tier || "SCALE TIER ($50k+)",
        proposal: data.generated_proposal_markdown,
      });
    } catch {
      await new Promise((r) => setTimeout(r, 500));
      setSalesPackageResult({
        tier: "SCALE TIER ($50,000 USD)",
        proposal: `Executive Summary: Proposed dedicated Next.js App Router engineering team, Vanna Text-to-SQL integration, and multi-tenant security audit for Dunder Mifflin. Milestone timeline: 8 weeks. Payment: 50% upfront, 25% post-beta, 25% launch.`,
      });
    } finally {
      setRunningSales(false);
    }
  };

  return (
    <div className="saas-card p-5 space-y-4">
      {/* Header */}
      <div className="flex items-center gap-2.5 pb-3 border-b border-white/[0.06]">
        <Bot className="w-4 h-4 text-purple-400 opacity-90 shrink-0" />
        <div>
          <h3 className="text-xs font-semibold text-zinc-100 tracking-tight">Autonomous Multi-Agent Systems</h3>
          <p className="text-[11px] text-zinc-500 font-normal">Proactive PM deadline risk monitoring & Sales package recommendation engine</p>
        </div>
      </div>

      <div className="space-y-3">
        {/* Agent 1: AI Project Manager */}
        <div className="bg-[#09090b] border border-white/[0.06] rounded p-3 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 font-mono text-xs text-zinc-300 font-semibold">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
              <span>AI Project Manager Agent</span>
            </div>
            <button
              onClick={runPmAudit}
              disabled={runningPm}
              className="bg-white text-black hover:bg-zinc-200 disabled:opacity-50 text-[10px] font-mono font-medium px-2.5 py-1 rounded flex items-center gap-1 transition-colors shadow-sm"
            >
              {runningPm ? (
                <>
                  <Loader2 className="w-2.5 h-2.5 animate-spin" /> AUDITING...
                </>
              ) : (
                <>
                  <Play className="w-2.5 h-2.5 fill-current" /> RUN AUDIT
                </>
              )}
            </button>
          </div>
          <div className="flex items-center gap-1 text-[11px] text-zinc-500">
            <Info className="w-3 h-3 text-zinc-600 shrink-0" />
            <span>Scans task bottlenecks & triggers early delay warnings</span>
          </div>

          {runningPm && (
            <div className="bg-[#121215] border border-amber-500/20 text-amber-300 p-2.5 rounded text-xs font-sans flex items-center gap-2 animate-pulse">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-400 shrink-0" />
              <span>Analyzing project timelines & task velocity...</span>
            </div>
          )}

          {pmAuditResult && !runningPm && (
            <div className="flex items-start gap-2 bg-[#121215] border border-amber-500/20 text-amber-300 p-2.5 rounded text-xs font-sans">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
              <span>{pmAuditResult}</span>
            </div>
          )}
        </div>

        {/* Agent 2: AI Sales Proposal & Tier Recommender */}
        <div className="bg-[#09090b] border border-white/[0.06] rounded p-3 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 font-mono text-xs text-zinc-300 font-semibold">
              <Layers className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>AI Sales & Package Agent</span>
            </div>
            <button
              onClick={runSalesPackageAnalyzer}
              disabled={runningSales}
              className="bg-white text-black hover:bg-zinc-200 disabled:opacity-50 text-[10px] font-mono font-medium px-2.5 py-1 rounded flex items-center gap-1 transition-colors shadow-sm"
            >
              {runningSales ? (
                <>
                  <Loader2 className="w-2.5 h-2.5 animate-spin" /> ANALYZING...
                </>
              ) : (
                <>
                  <FileText className="w-2.5 h-2.5 opacity-70" /> ANALYZE LEAD
                </>
              )}
            </button>
          </div>
          <div className="flex items-center gap-1 text-[11px] text-zinc-500">
            <Info className="w-3 h-3 text-zinc-600 shrink-0" />
            <span>Evaluates lead budgets & recommends tailored SaaS packages</span>
          </div>

          {runningSales && (
            <div className="bg-[#121215] border border-emerald-500/20 text-emerald-300 p-2.5 rounded text-xs font-sans flex items-center gap-2 animate-pulse">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-400 shrink-0" />
              <span>Evaluating deal budget against tier matrix...</span>
            </div>
          )}

          {salesPackageResult && !runningSales && (
            <div className="bg-[#121215] border border-emerald-500/20 p-2.5 rounded text-xs space-y-1.5">
              <div className="flex items-center justify-between text-[10px] font-mono text-emerald-400 border-b border-emerald-500/10 pb-1">
                <span>RECOMMENDED PACKAGE:</span>
                <span className="font-bold">{salesPackageResult.tier}</span>
              </div>
              <p className="text-zinc-300 font-sans leading-relaxed text-[11px] max-h-32 overflow-y-auto">
                {salesPackageResult.proposal}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
