"use client";

import React from "react";
import { FolderKanban, Clock, CheckCircle2, AlertCircle } from "lucide-react";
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
          budget: "$35,000",
          deadline: "منذ يومين (متأخر)",
          status: "DELAYED",
        },
        {
          id: "p2",
          name: "Luxuria Luxury Rebrand",
          client: "Luxuria Perfumes",
          budget: "$50,000",
          deadline: "بعد 30 يوم",
          status: "ACTIVE",
        },
      ]
    : [
        {
          id: "p3",
          name: "Fintech Mobile App",
          client: "Fintech Dynamics",
          budget: "$65,000",
          deadline: "مكتمل",
          status: "COMPLETED",
        },
      ];

  return (
    <div className="bg-[#18181b] border border-white/10 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <FolderKanban className="w-5 h-5 text-[#D4AF37]" />
          <h3 className="text-lg font-semibold text-white">إدارة المشاريع النشطة</h3>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-right text-xs">
          <thead>
            <tr className="border-b border-white/10 text-zinc-400 font-medium">
              <th className="pb-3 pr-4">اسم المشروع</th>
              <th className="pb-3">العميل</th>
              <th className="pb-3">الميزانية</th>
              <th className="pb-3">موعد التسليم</th>
              <th className="pb-3 pl-4">الحالة</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {projects.map((proj) => (
              <tr key={proj.id} className="hover:bg-white/5 transition-all">
                <td className="py-3.5 pr-4 font-semibold text-white">{proj.name}</td>
                <td className="py-3.5 text-zinc-300">{proj.client}</td>
                <td className="py-3.5 text-[#D4AF37] font-mono font-semibold">{proj.budget}</td>
                <td className="py-3.5 text-zinc-400">{proj.deadline}</td>
                <td className="py-3.5 pl-4">
                  {proj.status === "DELAYED" && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-400 bg-red-500/10 border border-red-500/20 px-2.5 py-1 rounded-full">
                      <AlertCircle className="w-3 h-3" /> DELAYED
                    </span>
                  )}
                  {proj.status === "ACTIVE" && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                      <Clock className="w-3 h-3" /> ACTIVE
                    </span>
                  )}
                  {proj.status === "COMPLETED" && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2.5 py-1 rounded-full">
                      <CheckCircle2 className="w-3 h-3" /> COMPLETED
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
