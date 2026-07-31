"use client";

import React, { useState } from "react";
import { Plus, ArrowRight, History, Mail, Calendar, FileText, X, GripVertical } from "lucide-react";
import { Agency } from "@/types";

interface CrmPipelineProps {
  currentAgency: Agency;
  onShowToast?: (message: string, type?: "success" | "info" | "warning" | "error") => void;
}

interface LeadItem {
  id: string;
  name: string;
  company: string;
  value: number;
  stage: "NEW" | "QUALIFIED" | "MEETING" | "PROPOSAL" | "WON";
}

export const CrmPipeline: React.FC<CrmPipelineProps> = ({ currentAgency, onShowToast }) => {
  const isAlpha = currentAgency.id === "11111111-1111-1111-1111-111111111111";

  const [leadsList, setLeadsList] = useState<LeadItem[]>(
    isAlpha
      ? [
          { id: "l1", name: "Bruce Wayne", company: "Wayne Enterprises", value: 120000, stage: "NEW" },
          { id: "l2", name: "Michael Scott", company: "Dunder Mifflin", value: 25000, stage: "PROPOSAL" },
        ]
      : [
          { id: "l3", name: "Tony Stark", company: "Stark Industries", value: 85000, stage: "WON" },
        ]
  );

  const [selectedLead, setSelectedLead] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // Drag & Drop States
  const [draggedLeadId, setDraggedLeadId] = useState<string | null>(null);
  const [dragOverColumnId, setDragOverColumnId] = useState<string | null>(null);

  // Form States
  const [newLeadName, setNewLeadName] = useState("");
  const [newLeadCompany, setNewLeadCompany] = useState("");
  const [newLeadValue, setNewLeadValue] = useState("50000");
  const [newLeadStage, setNewLeadStage] = useState<"NEW" | "QUALIFIED" | "MEETING" | "PROPOSAL" | "WON">("NEW");

  const baseUrl = process.env.NEXT_PUBLIC_AI_SERVICE_URL || "http://localhost:8000";

  const handleAddLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLeadName.trim() || !newLeadCompany.trim()) return;

    const val = parseFloat(newLeadValue) || 50000;
    const newLead: LeadItem = {
      id: `l-${Date.now()}`,
      name: newLeadName.trim(),
      company: newLeadCompany.trim(),
      value: val,
      stage: newLeadStage,
    };

    // Try API POST call
    try {
      await fetch(`${baseUrl}/api/v1/crm/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          agency_id: currentAgency.id,
          name: newLeadName,
          company: newLeadCompany,
          value: val,
          stage: newLeadStage,
        }),
      });
    } catch {
      console.log("Local API call fallback: lead added to local state");
    }

    setLeadsList((prev) => [newLead, ...prev]);
    setShowAddModal(false);
    if (onShowToast) {
      onShowToast(`Lead "${newLead.name}" added to ${newLeadStage} stage`, "success");
    }
    setNewLeadName("");
    setNewLeadCompany("");
  };

  // Drag Handlers
  const handleDragStart = (e: React.DragEvent, leadId: string) => {
    e.dataTransfer.setData("text/plain", leadId);
    e.dataTransfer.effectAllowed = "move";
    setDraggedLeadId(leadId);
  };

  const handleDragEnd = () => {
    setDraggedLeadId(null);
    setDragOverColumnId(null);
  };

  const handleDragOver = (e: React.DragEvent, colId: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (dragOverColumnId !== colId) {
      setDragOverColumnId(colId);
    }
  };

  const handleDragLeave = (colId: string) => {
    if (dragOverColumnId === colId) {
      setDragOverColumnId(null);
    }
  };

  const handleDrop = async (e: React.DragEvent, targetStage: LeadItem["stage"]) => {
    e.preventDefault();
    const leadId = e.dataTransfer.getData("text/plain") || draggedLeadId;
    setDragOverColumnId(null);
    setDraggedLeadId(null);

    if (!leadId) return;

    const lead = leadsList.find((l) => l.id === leadId);
    if (!lead || lead.stage === targetStage) return;

    // Update state
    setLeadsList((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, stage: targetStage } : l))
    );

    const colTitle = columns.find((c) => c.id === targetStage)?.title || targetStage;

    if (onShowToast) {
      onShowToast(`Moved ${lead.name} (${lead.company}) → ${colTitle}`, "info");
    }

    // Optionally notify API
    try {
      await fetch(`${baseUrl}/api/v1/crm/leads/${leadId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stage: targetStage }),
      });
    } catch {
      // Local fallback silently succeeds
    }
  };

  const columns: Array<{ id: LeadItem["stage"]; title: string; dotColor: string }> = [
    { id: "NEW", title: "NEW LEADS", dotColor: "bg-blue-400" },
    { id: "QUALIFIED", title: "QUALIFIED", dotColor: "bg-cyan-400" },
    { id: "MEETING", title: "MEETING", dotColor: "bg-purple-400" },
    { id: "PROPOSAL", title: "PROPOSAL SENT", dotColor: "bg-amber-400" },
    { id: "WON", title: "WON DEALS", dotColor: "bg-emerald-400" },
  ];

  return (
    <>
      <div className="saas-card p-5 mb-6 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
          <div>
            <h3 className="text-xs font-semibold text-zinc-100 tracking-tight">CRM Sales Pipeline & Client Timelines</h3>
            <p className="text-[11px] text-zinc-500 font-normal">Drag and drop lead cards to change stage, or click to view history timeline</p>
          </div>
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="text-xs font-sans text-black font-medium bg-white hover:bg-zinc-200 px-3.5 py-1.5 rounded flex items-center gap-1.5 transition-colors shadow-sm cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Lead</span>
          </button>
        </div>

        {/* Visual Pipeline Columns */}
        <div className="grid grid-cols-5 gap-3">
          {columns.map((col) => {
            const colLeads = leadsList.filter((l) => l.stage === col.id);
            const isDragOver = dragOverColumnId === col.id;

            return (
              <div
                key={col.id}
                onDragOver={(e) => handleDragOver(e, col.id)}
                onDragLeave={() => handleDragLeave(col.id)}
                onDrop={(e) => handleDrop(e, col.id)}
                className={`bg-[#09090b] border rounded p-2.5 space-y-2 transition-all duration-200 min-h-[300px] ${
                  isDragOver
                    ? "border-blue-500/80 bg-blue-500/[0.04] ring-1 ring-blue-500/40 scale-[1.01]"
                    : "border-white/[0.06]"
                }`}
              >
                {/* Column Header */}
                <div className="flex items-center justify-between pb-2 border-b border-white/[0.06] px-1">
                  <div className="flex items-center gap-1.5">
                    <div className={`w-1.5 h-1.5 rounded-full ${col.dotColor}`} />
                    <span className="text-[10px] font-mono text-zinc-400">{col.title}</span>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500 bg-white/[0.04] px-1.5 py-0.5 rounded">
                    {colLeads.length}
                  </span>
                </div>

                {/* Column Cards */}
                <div className="space-y-2">
                  {colLeads.map((lead) => {
                    const isDragging = draggedLeadId === lead.id;

                    return (
                      <div
                        key={lead.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, lead.id)}
                        onDragEnd={handleDragEnd}
                        onClick={() => setSelectedLead(lead.name)}
                        className={`bg-[#121215] border rounded p-2.5 transition-all cursor-grab active:cursor-grabbing group relative ${
                          isDragging ? "opacity-40 border-blue-400 scale-95" : ""
                        } ${
                          selectedLead === lead.name
                            ? "border-white/40 bg-white/[0.06]"
                            : "border-white/[0.06] hover:border-white/[0.18]"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex items-center gap-1.5">
                            <GripVertical className="w-3 h-3 text-zinc-600 group-hover:text-zinc-400 transition-colors" />
                            <span className="font-medium text-zinc-100 text-xs">{lead.name}</span>
                          </div>
                          <span className="font-mono text-xs text-zinc-100 font-bold">
                            ${lead.value.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-zinc-500 font-normal pl-4">
                          <span>{lead.company}</span>
                          <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 text-zinc-300 transition-opacity" />
                        </div>
                      </div>
                    );
                  })}

                  {colLeads.length === 0 && (
                    <div className="text-center py-10 text-[10px] font-mono text-zinc-600 border border-dashed border-zinc-800 rounded transition-colors">
                      {isDragOver ? "Drop lead here" : "EMPTY"}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Unified Client Timeline Drawer */}
        {selectedLead && (
          <div className="bg-[#09090b] border border-white/[0.08] rounded-lg p-4 space-y-3 mt-4">
            <div className="flex items-center justify-between text-xs border-b border-white/[0.06] pb-2">
              <div className="flex items-center gap-2 font-medium text-zinc-100">
                <History className="w-3.5 h-3.5 text-blue-400" />
                <span>Unified Client History Timeline: {selectedLead}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                className="text-[10px] font-mono text-zinc-400 hover:text-white bg-white/[0.04] px-2 py-0.5 rounded border border-white/[0.08]"
              >
                Close Timeline
              </button>
            </div>

            <div className="space-y-2 text-xs font-sans">
              <div className="flex items-center gap-3 text-zinc-300 bg-[#121215] p-2.5 rounded border border-white/[0.04]">
                <Calendar className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                <span>Sprint Kickoff Meeting completed • Audio transcribed by Faster-Whisper</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-300 bg-[#121215] p-2.5 rounded border border-white/[0.04]">
                <FileText className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Master Service Agreement Contract signed • Stored in pgvector</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-300 bg-[#121215] p-2.5 rounded border border-white/[0.04]">
                <Mail className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span>Invoice #INV-2026-001 issued ($15,000.00 USD) • Paid via Stripe</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add Lead Interactive Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[9999] flex items-center justify-center p-4">
          <div className="bg-[#121215] border border-white/[0.12] rounded-xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
              <h3 className="text-xs font-semibold text-zinc-100 font-mono tracking-wider">ADD NEW CRM LEAD</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddLeadSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="text-[10px] font-mono text-zinc-400 uppercase block mb-1">Lead Contact Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Elon Musk"
                  value={newLeadName}
                  onChange={(e) => setNewLeadName(e.target.value)}
                  className="w-full bg-[#09090b] border border-white/[0.08] rounded px-3 py-2 text-zinc-100 outline-none focus:border-zinc-500 font-sans"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono text-zinc-400 uppercase block mb-1">Company / Organization</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. X Corp"
                  value={newLeadCompany}
                  onChange={(e) => setNewLeadCompany(e.target.value)}
                  className="w-full bg-[#09090b] border border-white/[0.08] rounded px-3 py-2 text-zinc-100 outline-none focus:border-zinc-500 font-sans"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-mono text-zinc-400 uppercase block mb-1">Target Value ($ USD)</label>
                  <input
                    type="number"
                    required
                    value={newLeadValue}
                    onChange={(e) => setNewLeadValue(e.target.value)}
                    className="w-full bg-[#09090b] border border-white/[0.08] rounded px-3 py-2 text-zinc-100 outline-none focus:border-zinc-500 font-mono"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-mono text-zinc-400 uppercase block mb-1">Initial Stage</label>
                  <select
                    value={newLeadStage}
                    onChange={(e) => setNewLeadStage(e.target.value as any)}
                    className="w-full bg-[#09090b] border border-white/[0.08] rounded px-3 py-2 text-zinc-100 outline-none focus:border-zinc-500 font-mono"
                  >
                    <option value="NEW">NEW LEADS</option>
                    <option value="QUALIFIED">QUALIFIED</option>
                    <option value="MEETING">MEETING</option>
                    <option value="PROPOSAL">PROPOSAL SENT</option>
                    <option value="WON">WON DEALS</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-white/[0.06]">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3.5 py-1.5 rounded text-zinc-400 hover:text-zinc-200 font-mono text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-white text-black font-medium px-4 py-1.5 rounded text-xs hover:bg-zinc-200 transition-colors shadow-sm cursor-pointer"
                >
                  Create Lead
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
