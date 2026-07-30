"use client";

import React from "react";
import { Mic, FileText, CheckCircle2, Play } from "lucide-react";
import { Agency } from "@/types";

interface TranscriptsViewProps {
  currentAgency: Agency;
}

export const TranscriptsView: React.FC<TranscriptsViewProps> = ({ currentAgency }) => {
  const isAlpha = currentAgency.id === "11111111-1111-1111-1111-111111111111";

  const transcripts = isAlpha
    ? [
        {
          id: "m1",
          title: "Acme Sprint 4 Review & SLA Negotiation",
          project: "Acme Website Redesign",
          date: "2026-07-28",
          summary: "Client requested 1-week launch extension due to API migration. Team committed to final checkout UX fixes by Friday.",
          actionItems: ["Update Checkout UX by Friday", "Send revised SLA agreement"],
        },
      ]
    : [
        {
          id: "m2",
          title: "Vertex Fintech Security Kickoff",
          project: "Fintech Mobile App",
          date: "2026-07-20",
          summary: "Reviewed banking security compliance requirements and zero data retention architecture.",
          actionItems: ["Finalize penetration audit report"],
        },
      ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
        <div>
          <h2 className="text-base font-semibold text-zinc-100 tracking-tight">Meeting Transcripts & AI Insights</h2>
          <p className="text-xs text-zinc-500 font-normal mt-0.5">Faster-Whisper audio transcription, summaries, and action item extraction</p>
        </div>
        <button className="bg-white hover:bg-zinc-200 text-black text-xs font-medium px-3.5 py-1.5 rounded flex items-center gap-1.5 transition-colors shadow-sm">
          <Mic className="w-3.5 h-3.5" />
          <span>Upload Audio File</span>
        </button>
      </div>

      {/* Transcripts List */}
      <div className="space-y-4">
        {transcripts.map((t) => (
          <div key={t.id} className="saas-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Mic className="w-4 h-4 text-purple-400" />
                <h3 className="text-sm font-semibold text-zinc-100">{t.title}</h3>
              </div>
              <span className="text-[11px] font-mono text-zinc-500">{t.date}</span>
            </div>

            <div className="bg-[#09090b] border border-white/[0.06] rounded p-3 text-xs text-zinc-300 font-sans leading-relaxed">
              <span className="text-zinc-500 font-mono text-[10px] uppercase tracking-wider block mb-1">AI Executive Summary:</span>
              {t.summary}
            </div>

            <div className="pt-2">
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block mb-2">Extracted Action Items:</span>
              <div className="flex flex-wrap gap-2">
                {t.actionItems.map((item, idx) => (
                  <span key={idx} className="inline-flex items-center gap-1.5 bg-purple-500/10 text-purple-300 border border-purple-500/20 px-2.5 py-1 rounded text-xs">
                    <CheckCircle2 className="w-3 h-3 text-purple-400" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
