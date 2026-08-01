"use client";

import React, { useState } from "react";
import { Play, Pause, Clock, LayoutGrid, Table as TableIcon } from "lucide-react";
import { Agency } from "@/types";

interface ProjectsTableProps {
  currentAgency: Agency;
}

export const ProjectsTable: React.FC<ProjectsTableProps> = ({ currentAgency }) => {
  const isAlpha = currentAgency.id === "11111111-1111-1111-1111-111111111111";
  const [subTab, setSubTab] = useState<"overview" | "tasks">("overview");
  const [viewMode, setViewMode] = useState<"auto" | "table" | "cards">("auto");
  
  // Time Tracking State
  const [timerRunning, setTimerRunning] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(22 * 3600); // 22 hours logged

  const toggleTimer = () => {
    setTimerRunning(!timerRunning);
  };

  const formatTime = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const projects = isAlpha
    ? [
        {
          id: "p1",
          name: "Acme Website Redesign",
          client: "Acme E-Commerce",
          budget: 35000,
          deadline: "-2 days (Delayed)",
          status: "DELAYED",
        },
        {
          id: "p2",
          name: "Luxuria Luxury Rebrand",
          client: "Luxuria Perfumes",
          budget: 50000,
          deadline: "+30 days",
          status: "ACTIVE",
        },
      ]
    : [
        {
          id: "p3",
          name: "Fintech Mobile App",
          client: "Fintech Dynamics",
          budget: 65000,
          deadline: "Completed",
          status: "COMPLETED",
        },
      ];

  const tasksList = [
    { title: "Finalize Checkout Flow UX", est: "16h", act: "22h", priority: "URGENT", status: "IN_PROGRESS" },
    { title: "Mobile Responsiveness QA Audit", est: "8h", act: "0h", priority: "HIGH", status: "TODO" },
    { title: "3D Perfume Shader Blender Setup", est: "24h", act: "20h", priority: "MEDIUM", status: "DONE" },
  ];

  return (
    <div className="saas-card p-4 md:p-5 space-y-4">
      {/* Sub-navigation Tabs & Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-white/[0.06]">
        <div className="flex items-center gap-2">
          <div className="flex bg-[#09090b] border border-white/[0.08] p-1 rounded-lg">
            <button
              onClick={() => setSubTab("overview")}
              className={`px-3 py-1 rounded text-xs font-medium transition-all ${
                subTab === "overview" ? "bg-white text-black shadow-sm" : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setSubTab("tasks")}
              className={`px-3 py-1 rounded text-xs font-medium transition-all ${
                subTab === "tasks" ? "bg-white text-black shadow-sm" : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Tasks & Time
            </button>
          </div>

          {/* Mobile Display Mode Toggle */}
          <div className="flex bg-[#09090b] border border-white/[0.08] p-1 rounded-lg sm:hidden">
            <button
              onClick={() => setViewMode("table")}
              title="Table view"
              className={`p-1 rounded transition-all ${
                viewMode === "table" ? "bg-white text-black" : "text-zinc-400"
              }`}
            >
              <TableIcon className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewMode("cards")}
              title="Card view"
              className={`p-1 rounded transition-all ${
                viewMode === "cards" || viewMode === "auto" ? "bg-white text-black" : "text-zinc-400"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Time Tracker Controls */}
        <div className="flex items-center gap-2 bg-[#09090b] border border-white/[0.08] px-2.5 py-1 rounded font-mono text-xs text-zinc-300 self-end sm:self-auto">
          <Clock className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-semibold">{formatTime(elapsedSeconds)}</span>
          <button
            onClick={toggleTimer}
            className={`p-1 rounded text-black transition-colors ${timerRunning ? "bg-amber-400" : "bg-emerald-400"}`}
          >
            {timerRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          </button>
        </div>
      </div>

      {/* SubTab 1: Overview Projects View */}
      {subTab === "overview" && (
        <>
          {/* Card View Layout (Visible on mobile or when viewMode === 'cards') */}
          <div className={`space-y-3 ${viewMode === "table" ? "hidden" : "block sm:hidden"}`}>
            {projects.map((proj) => {
              const isDelayed = proj.status === "DELAYED";
              const isCompleted = proj.status === "COMPLETED";

              return (
                <div key={proj.id} className="bg-[#09090b] border border-white/[0.08] p-3.5 rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-xs text-zinc-100">{proj.name}</span>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-medium ${
                        isDelayed
                          ? "bg-red-500/10 text-red-400 border border-red-500/20"
                          : isCompleted
                          ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                          : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      }`}
                    >
                      {proj.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[11px] pt-1 border-t border-white/[0.04]">
                    <div>
                      <span className="text-zinc-500 text-[10px] font-mono block uppercase">Client</span>
                      <span className="text-zinc-300">{proj.client}</span>
                    </div>
                    <div>
                      <span className="text-zinc-500 text-[10px] font-mono block uppercase">Budget</span>
                      <span className="text-zinc-200 font-mono font-semibold">
                        ${proj.budget.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-zinc-500 text-[10px] font-mono block uppercase">Deadline</span>
                      <span className="text-zinc-400 font-mono">{proj.deadline}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop Table View (Sticky headers & smooth horizontal scrolling) */}
          <div className={`overflow-x-auto ${viewMode === "cards" ? "hidden" : "hidden sm:block"}`}>
            <table className="w-full text-left text-xs min-w-[550px]">
              <thead>
                <tr className="border-b border-white/[0.06] text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                  <th className="pb-2.5 pl-2 font-normal">Project Name</th>
                  <th className="pb-2.5 font-normal">Client</th>
                  <th className="pb-2.5 font-normal">Total Budget</th>
                  <th className="pb-2.5 font-normal">Deadline</th>
                  <th className="pb-2.5 pr-2 font-normal">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {projects.map((proj) => {
                  const isDelayed = proj.status === "DELAYED";
                  const isCompleted = proj.status === "COMPLETED";

                  return (
                    <tr key={proj.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-3 pl-2 font-medium text-zinc-100">{proj.name}</td>
                      <td className="py-3 text-zinc-400 font-normal">{proj.client}</td>
                      <td className="py-3 text-zinc-200 font-mono font-semibold">
                        ${proj.budget.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                      </td>
                      <td className="py-3 text-zinc-500 font-mono text-xs">{proj.deadline}</td>
                      <td className="py-3 pr-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono font-medium ${
                            isDelayed
                              ? "bg-red-500/10 text-red-400 border border-red-500/20"
                              : isCompleted
                              ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                              : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          }`}
                        >
                          <span
                            className={`w-1 h-1 rounded-full ${
                              isDelayed ? "bg-red-400" : isCompleted ? "bg-blue-400" : "bg-emerald-400"
                            }`}
                          />
                          {proj.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* SubTab 2: Tasks & Workload Time Audit */}
      {subTab === "tasks" && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Project Tasks & Estimated vs Actual Hours</span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
              Idle Detection Active
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs min-w-[500px]">
              <thead>
                <tr className="border-b border-white/[0.06] text-[10px] font-mono text-zinc-500 uppercase">
                  <th className="pb-2 font-normal">Task Title</th>
                  <th className="pb-2 font-normal">Priority</th>
                  <th className="pb-2 font-normal">Estimated</th>
                  <th className="pb-2 font-normal">Actual Logged</th>
                  <th className="pb-2 font-normal">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {tasksList.map((t, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-2.5 font-medium text-zinc-200">{t.title}</td>
                    <td className="py-2.5">
                      <span className={`text-[10px] font-mono font-semibold ${t.priority === "URGENT" ? "text-red-400" : "text-zinc-400"}`}>
                        {t.priority}
                      </span>
                    </td>
                    <td className="py-2.5 font-mono text-zinc-400">{t.est}</td>
                    <td className="py-2.5 font-mono font-semibold text-amber-400">{t.act}</td>
                    <td className="py-2.5">
                      <span className="bg-white/[0.04] text-zinc-300 border border-white/[0.08] px-2 py-0.5 rounded text-[10px] font-mono">
                        {t.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
