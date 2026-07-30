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
      sub: "+12.5% مقارنة بالشهر السابق",
      statusDot: "bg-emerald-400 shadow-emerald-400/50",
    },
    {
      title: "المشاريع المعرضة للتأخير",
      value: isAlpha ? "01" : "00",
      sub: isAlpha ? "يتطلب مراجعة مهام المشروع" : "جميع المواعيد منتظمة",
      statusDot: isAlpha ? "bg-amber-400 shadow-amber-400/50" : "bg-zinc-600",
    },
    {
      title: "قيمة صفقات الـ CRM",
      value: isAlpha ? "$145,000.00" : "$85,000.00",
      sub: "2 صفقات قيد التفاوض والتقديم",
      statusDot: "bg-blue-400 shadow-blue-400/50",
    },
    {
      title: "مستندات RAG المفرغة",
      value: isAlpha ? "02 Docs" : "01 Doc",
      sub: "مفهرسة بنجاح في pgvector",
      statusDot: "bg-purple-400 shadow-purple-400/50",
    },
  ];

  return (
    <div className="grid grid-cols-4 gap-5 mb-8">
      {stats.map((stat, i) => (
        <div
          key={i}
          className="saas-card p-5 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-widest">{stat.title}</span>
            <div className={`w-2 h-2 rounded-full ${stat.statusDot} shadow-sm`} />
          </div>
          <div className="text-2xl font-bold font-mono text-zinc-100 tracking-tight mb-1.5">{stat.value}</div>
          <div className="text-xs text-zinc-500 font-light leading-snug">{stat.sub}</div>
        </div>
      ))}
    </div>
  );
};
