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
          budget: "$35,000.00",
          deadline: "-2 days",
          status: "DELAYED",
          statusDot: "bg-red-500",
        },
        {
          id: "p2",
          name: "Luxuria Luxury Rebrand",
          client: "Luxuria Perfumes",
          budget: "$50,000.00",
          deadline: "+30 days",
          status: "ACTIVE",
          statusDot: "bg-emerald-500",
        },
      ]
    : [
        {
          id: "p3",
          name: "Fintech Mobile App",
          client: "Fintech Dynamics",
          budget: "$65,000.00",
          deadline: "Completed",
          status: "COMPLETED",
          statusDot: "bg-blue-500",
        },
      ];

  return (
    <div className="bg-[#121215] border border-white/[0.07] rounded-md p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-zinc-200">جدول المشاريع والعمليات</span>
        <span className="text-[10px] font-mono text-zinc-500">{projects.length} Entries</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-right text-xs">
          <thead>
            <tr className="border-b border-white/[0.07] text-[10px] font-mono uppercase tracking-wider text-zinc-500">
              <th className="pb-2 pr-2 font-normal">اسم المشروع</th>
              <th className="pb-2 font-normal">العميل</th>
              <th className="pb-2 font-normal">الميزانية</th>
              <th className="pb-2 font-normal">التسليم</th>
              <th className="pb-2 pl-2 font-normal">الحالة</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.04]">
            {projects.map((proj) => (
              <tr key={proj.id} className="hover:bg-zinc-900/50 transition-colors">
                <td className="py-2 pr-2 font-medium text-zinc-200">{proj.name}</td>
                <td className="py-2 text-zinc-400 font-sans">{proj.client}</td>
                <td className="py-2 text-zinc-300 font-mono">{proj.budget}</td>
                <td className="py-2 text-zinc-500 font-mono text-[11px]">{proj.deadline}</td>
                <td className="py-2 pl-2">
                  <div className="flex items-center gap-1.5 font-mono text-[11px]">
                    <div className={`w-1.5 h-1.5 rounded-full ${proj.statusDot}`} />
                    <span className="text-zinc-400">{proj.status}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
