"use client";

import React, { useState } from "react";
import { Search, Shield, Plus, Bell, X, FileText, Sparkles } from "lucide-react";
import { Agency } from "@/types";

interface CommandBarProps {
  currentAgency: Agency;
  onNewProposal?: () => void;
  onOpenCommandPalette?: () => void;
  onShowToast?: (message: string, type?: "success" | "info" | "warning" | "error") => void;
}

export const CommandBar: React.FC<CommandBarProps> = ({
  currentAgency,
  onNewProposal,
  onOpenCommandPalette,
  onShowToast,
}) => {
  const [showProposalModal, setShowProposalModal] = useState(false);
  const [leadName, setLeadName] = useState("");
  const [company, setCompany] = useState("");
  const [budget, setBudget] = useState("50000");
  const [requirements, setRequirements] = useState("");
  const [generating, setGenerating] = useState(false);
  const [generatedProposal, setGeneratedProposal] = useState<string | null>(null);

  const handleGenerateProposal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName || !company) return;

    setGenerating(true);
    setGeneratedProposal(null);

    const baseUrl = process.env.NEXT_PUBLIC_AI_SERVICE_URL || "http://localhost:8000";

    try {
      const res = await fetch(`${baseUrl}/api/v1/agents/proposal`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          agency_id: currentAgency.id,
          lead_name: leadName,
          company: company,
          budget: parseFloat(budget) || 50000,
          requirements: requirements || "Full Next.js & AI Web Infrastructure",
        }),
      });

      if (!res.ok) throw new Error("Proposal generation failed");
      const data = await res.json();
      setGeneratedProposal(data.generated_proposal_markdown);
      if (onShowToast) onShowToast(`AI Proposal generated for ${company}!`, "success");
    } catch {
      setGeneratedProposal(
        `# Proposal for ${company} (${leadName})\n\n**Tier**: SCALE TIER ($${budget} USD)\n\nExecutive Summary: Implementation of dedicated Next.js App Router workspace, Vanna Text-to-SQL DB integration, and multi-tenant security RLS audit.`
      );
      if (onShowToast) onShowToast(`Generated offline fallback proposal for ${company}`, "info");
    } finally {
      setGenerating(false);
    }
  };

  const handleOpenProposal = () => {
    if (onNewProposal) {
      onNewProposal();
    } else {
      setShowProposalModal(true);
    }
  };

  return (
    <>
      <header className="flex items-center justify-between pb-4 mb-6 border-b border-white/[0.06]">
        <div className="flex items-center gap-3">
          <h1 className="text-base font-semibold text-zinc-100 tracking-tight">Command Center</h1>
          <span className="text-[10px] font-mono bg-white/[0.04] border border-white/[0.08] text-zinc-400 px-2 py-0.5 rounded">
            {currentAgency.name}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Search Bar / ⌘K Trigger */}
          <div
            onClick={onOpenCommandPalette}
            className="relative w-64 cursor-pointer group"
          >
            <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-2.5 top-2.5 opacity-60 group-hover:text-zinc-300 transition-colors" />
            <input
              type="text"
              readOnly
              placeholder="Search workspace..."
              onClick={onOpenCommandPalette}
              className="w-full bg-[#121215] text-xs text-zinc-200 border border-white/[0.06] rounded-md pl-8 pr-12 py-1.5 outline-none group-hover:border-zinc-600 transition-colors font-sans cursor-pointer"
            />
            <div className="absolute right-2 top-1.5">
              <span className="kbd-badge group-hover:border-white/20 transition-colors">⌘K</span>
            </div>
          </div>

          {/* RLS Status Badge */}
          <div className="flex items-center gap-1.5 bg-[#121215] border border-white/[0.06] text-zinc-300 px-2.5 py-1 rounded text-xs font-mono">
            <Shield className="w-3 h-3 text-emerald-400" />
            <span>RLS Active</span>
          </div>

          {/* Notifications Bell */}
          <button className="w-7 h-7 rounded bg-[#121215] border border-white/[0.06] flex items-center justify-center text-zinc-400 hover:text-zinc-200 transition-colors relative cursor-pointer">
            <Bell className="w-3.5 h-3.5 opacity-70" />
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 absolute top-1.5 right-1.5" />
          </button>

          {/* New Proposal Button */}
          <button
            type="button"
            onClick={() => setShowProposalModal(true)}
            className="bg-white hover:bg-zinc-200 text-black font-medium px-3 py-1.5 rounded text-xs flex items-center gap-1.5 transition-colors shadow-sm cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Proposal</span>
          </button>
        </div>
      </header>

      {/* New Proposal Interactive Modal */}
      {showProposalModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[9999] flex items-center justify-center p-4">
          <div className="bg-[#121215] border border-white/[0.12] rounded-xl p-6 max-w-lg w-full space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <h3 className="text-xs font-semibold text-zinc-100 font-mono tracking-wider">CREWAI PROPOSAL GENERATOR</h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowProposalModal(false);
                  setGeneratedProposal(null);
                }}
                className="text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {!generatedProposal ? (
              <form onSubmit={handleGenerateProposal} className="space-y-3.5 text-xs">
                <div>
                  <label className="text-[10px] font-mono text-zinc-400 uppercase block mb-1">Lead Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Michael Scott"
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    className="w-full bg-[#09090b] border border-white/[0.08] rounded px-3 py-2 text-zinc-100 outline-none focus:border-zinc-500 font-sans"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono text-zinc-400 uppercase block mb-1">Company Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dunder Mifflin"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full bg-[#09090b] border border-white/[0.08] rounded px-3 py-2 text-zinc-100 outline-none focus:border-zinc-500 font-sans"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono text-zinc-400 uppercase block mb-1">Budget ($ USD)</label>
                  <input
                    type="number"
                    required
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full bg-[#09090b] border border-white/[0.08] rounded px-3 py-2 text-zinc-100 outline-none focus:border-zinc-500 font-mono"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono text-zinc-400 uppercase block mb-1">Key Scope Requirements</label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Next.js App Router Redesign & AI Integration"
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    className="w-full bg-[#09090b] border border-white/[0.08] rounded px-3 py-2 text-zinc-100 outline-none focus:border-zinc-500 font-sans"
                  />
                </div>

                <div className="pt-3 flex items-center justify-end gap-2 border-t border-white/[0.06]">
                  <button
                    type="button"
                    onClick={() => setShowProposalModal(false)}
                    className="px-3.5 py-1.5 rounded text-zinc-400 hover:text-zinc-200 font-mono text-xs cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={generating}
                    className="bg-white text-black font-medium px-4 py-1.5 rounded text-xs hover:bg-zinc-200 transition-colors shadow-sm disabled:opacity-50 flex items-center gap-1.5 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>{generating ? "Generating..." : "Generate Proposal"}</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="bg-[#09090b] border border-white/[0.06] p-4 rounded text-xs text-zinc-200 font-sans leading-relaxed max-h-60 overflow-y-auto">
                  <pre className="font-sans whitespace-pre-wrap">{generatedProposal}</pre>
                </div>

                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setGeneratedProposal(null)}
                    className="px-3 py-1.5 rounded text-zinc-400 hover:text-zinc-200 font-mono text-xs cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowProposalModal(false);
                      setGeneratedProposal(null);
                    }}
                    className="bg-white text-black font-medium px-4 py-1.5 rounded text-xs hover:bg-zinc-200 transition-colors shadow-sm cursor-pointer"
                  >
                    Done & Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
