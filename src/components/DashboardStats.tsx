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
      title: "TOTAL REVENUE",
      value: isAlpha ? "$15,000.00" : "$30,000.00",
      sub: "+12.5% vs last month",
      statusDot: "bg-emerald-400",
    },
    {
      title: "AT-RISK PROJECTS",
      value: isAlpha ? "01" : "00",
      sub: isAlpha ? "Requires PM review" : "All schedules on time",
      statusDot: isAlpha ? "bg-amber-400" : "bg-zinc-600",
    },
    {
      title: "CRM PIPELINE VALUE",
      value: isAlpha ? "$145,000.00" : "$85,000.00",
      sub: "2 active deals",
      statusDot: "bg-blue-400",
    },
    {
      title: "INDEXED DOCUMENTS",
      value: isAlpha ? "02 Docs" : "01 Doc",
      sub: "Vector RAG enabled",
      statusDot: "bg-purple-400",
    },
  ];

  return (
    <div className="grid grid-cols-4 gap-4 mb-6">
      {stats.map((stat, i) => (
        <div
          key={i}
          className="saas-card p-4 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">{stat.title}</span>
            <div className={`w-1.5 h-1.5 rounded-full ${stat.statusDot}`} />
          </div>
          <div className="text-xl font-bold font-mono text-zinc-100 tracking-tight mb-1">{stat.value}</div>
          <div className="text-xs text-zinc-500 font-normal">{stat.sub}</div>
        </div>
      ))}
    </div>
  );
};
