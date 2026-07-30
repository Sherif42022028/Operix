"use client";

import React from "react";
import { Agency } from "@/types";

interface DashboardStatsProps {
  currentAgency: Agency;
}

export const DashboardStats: React.FC<DashboardStatsProps> = ({ currentAgency }) => {
  const isAlpha = currentAgency.id === "11111111-1111-1111-1111-111111111111";

  const stats = [
    {
      title: "إجمالي الإيرادات المحصلة",
      value: isAlpha ? "$15,000.00" : "$30,000.00",
      sub: "+12.5% الشهر الحالي",
      statusColor: "bg-emerald-500",
    },
    {
      title: "المشاريع المعرضة للتأخير",
      value: isAlpha ? "01" : "00",
      sub: isAlpha ? "يتطلب مراجعة المهام" : "جميع الجداول منتظمة",
      statusColor: isAlpha ? "bg-amber-500" : "bg-zinc-600",
    },
    {
      title: "قيمة صفقات الـ CRM",
      value: isAlpha ? "$145,000.00" : "$85,000.00",
      sub: "2 صفقات قيد التفاوض",
      statusColor: "bg-blue-500",
    },
    {
      title: "مستندات RAG المفرغة",
      value: isAlpha ? "02 Docs" : "01 Doc",
      sub: "مفهرسة بـ pgvector",
      statusColor: "bg-purple-500",
    },
  ];

  return (
    <div className="grid grid-cols-4 gap-3 mb-6">
      {stats.map((stat, i) => (
        <div
          key={i}
          className="bg-[#121215] border border-white/[0.07] rounded-md p-3 flex flex-col justify-between hover:border-white/[0.12] transition-colors"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">{stat.title}</span>
            <div className={`w-1.5 h-1.5 rounded-full ${stat.statusColor}`} />
          </div>
          <div className="text-xl font-bold font-mono text-zinc-100 tracking-tight mb-1">{stat.value}</div>
          <div className="text-[10px] text-zinc-500 font-sans">{stat.sub}</div>
        </div>
      ))}
    </div>
  );
};
