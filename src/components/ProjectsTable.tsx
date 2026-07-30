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
          deadline: "منذ يومين (متأخر)",
          status: "DELAYED",
        },
        {
          id: "p2",
          name: "Luxuria Luxury Rebrand",
          client: "Luxuria Perfumes",
          budget: 50000,
          deadline: "بعد 30 يوم",
          status: "ACTIVE",
        },
      ]
    : [
        {
          id: "p3",
          name: "Fintech Mobile App",
          client: "Fintech Dynamics",
          budget: 65000,
          deadline: "مكتمل",
          status: "COMPLETED",
        },
      ];

  return (
    <div className="saas-card p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-sm font-semibold text-zinc-100 tracking-tight">إدارة المشاريع والعمليات</h3>
          <p className="text-xs text-zinc-400 font-light mt-0.5">متابعة دقيقة لميزانيات ومواعيد تسليم المشاريع النشطة</p>
        </div>
        <span className="text-xs font-mono text-zinc-400 bg-[#09090b] border border-white/[0.08] px-3 py-1 rounded-md">
          {projects.length} مشاريع
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-right text-xs">
          <thead>
            <tr className="border-b border-white/[0.06] text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
              <th className="pb-3 pr-3 font-medium">اسم المشروع</th>
              <th className="pb-3 font-medium">العميل النهائي</th>
              <th className="pb-3 font-medium">الميزانية الإجمالية</th>
              <th className="pb-3 font-medium">موعد التسليم</th>
              <th className="pb-3 pl-3 font-medium">الحالة</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.04]">
            {projects.map((proj) => {
              const isDelayed = proj.status === "DELAYED";
              const isCompleted = proj.status === "COMPLETED";

              return (
                <tr key={proj.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3.5 pr-3 font-medium text-zinc-100">{proj.name}</td>
                  <td className="py-3.5 text-zinc-300 font-light">{proj.client}</td>
                  <td className="py-3.5 text-zinc-200 font-mono font-semibold">
                    ${proj.budget.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </td>
                  <td className="py-3.5 text-zinc-400 font-mono text-xs">{proj.deadline}</td>
                  <td className="py-3.5 pl-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono font-medium ${
                        isDelayed
                          ? "bg-red-500/10 text-red-400 border border-red-500/20"
                          : isCompleted
                          ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                          : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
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
