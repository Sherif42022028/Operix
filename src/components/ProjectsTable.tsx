"use client";

import React from "react";
import { Agency } from "@/types";

interface ProjectsTableProps {
  currentAgency: Agency;
}

export const ProjectsTable: React.FC<ProjectsTableProps> = ({ currentAgency }) => {
  const isAlpha = currentAgency.id === "11111111-1111-1111-1111-111111111111";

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

  return (
    <div className="saas-card p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xs font-semibold text-zinc-100 tracking-tight">Active Operations & Projects</h3>
        <span className="text-[10px] font-mono text-zinc-500 bg-[#09090b] border border-white/[0.08] px-2 py-0.5 rounded">
          {projects.length} Entries
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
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
    </div>
  );
};
