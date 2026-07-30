"use client";

import React from "react";
import { DollarSign, AlertTriangle, TrendingUp, Mic } from "lucide-react";
import { Agency } from "@/types";

interface DashboardStatsProps {
  currentAgency: Agency;
}

export const DashboardStats: React.FC<DashboardStatsProps> = ({ currentAgency }) => {
  const isAlpha = currentAgency.id === "11111111-1111-1111-1111-111111111111";

  const stats = [
    {
      title: "إجمالي الإيرادات المحصلة",
      value: isAlpha ? "$15,000" : "$30,000",
      change: "+12.5% هذا الشهر",
      icon: DollarSign,
      color: "text-[#D4AF37]",
    },
    {
      title: "المشاريع المعرضة للتأخير",
      value: isAlpha ? "1 مشروع" : "0 مشروع",
      change: isAlpha ? "يتطلب تدخل الـ AI PM" : "جميع العمليات منتظمة",
      icon: AlertTriangle,
      color: isAlpha ? "text-red-400" : "text-emerald-400",
    },
    {
      title: "صفقات الـ CRM النشطة",
      value: isAlpha ? "$145,000" : "$85,000",
      change: "2 صفقة قيد التفاوض",
      icon: TrendingUp,
      color: "text-blue-400",
    },
    {
      title: "مستندات RAG المفرغة",
      value: isAlpha ? "2 عقد / اجتماع" : "1 عقد",
      change: "مفهرسة بـ pgvector",
      icon: Mic,
      color: "text-purple-400",
    },
  ];

  return (
    <div className="grid grid-cols-4 gap-5 mb-8">
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <div
            key={i}
            className="bg-[#18181b] border border-white/10 rounded-xl p-5 relative overflow-hidden group hover:border-white/20 transition-all"
          >
            <div className="absolute top-0 right-0 left-0 h-[2px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-zinc-400">{stat.title}</span>
              <Icon className={`w-4 h-4 ${stat.color}`} />
            </div>
            <div className="text-2xl font-bold text-white tracking-tight mb-1">{stat.value}</div>
            <div className="text-[11px] text-zinc-500 font-mono">{stat.change}</div>
          </div>
        );
      })}
    </div>
  );
};
