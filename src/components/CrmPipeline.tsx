"use client";

import React from "react";
import { UserPlus, ArrowLeft } from "lucide-react";
import { Agency } from "@/types";

interface CrmPipelineProps {
  currentAgency: Agency;
}

export const CrmPipeline: React.FC<CrmPipelineProps> = ({ currentAgency }) => {
  const isAlpha = currentAgency.id === "11111111-1111-1111-1111-111111111111";

  const columns = [
    {
      id: "NEW",
      title: "عملاء محتملون (NEW)",
      dotColor: "bg-blue-400 shadow-blue-400/50",
      leads: isAlpha
        ? [{ id: "l1", name: "Bruce Wayne", company: "Wayne Enterprises", value: 120000 }]
        : [],
    },
    {
      id: "PROPOSAL",
      title: "عروض مرسلة (PROPOSAL)",
      dotColor: "bg-amber-400 shadow-amber-400/50",
      leads: isAlpha
        ? [{ id: "l2", name: "Michael Scott", company: "Dunder Mifflin", value: 25000 }]
        : [],
    },
    {
      id: "WON",
      title: "صفقات مغلقة (WON)",
      dotColor: "bg-emerald-400 shadow-emerald-400/50",
      leads: !isAlpha
        ? [{ id: "l3", name: "Tony Stark", company: "Stark Industries", value: 85000 }]
        : [],
    },
  ];

  return (
    <div className="saas-card p-6 mb-8">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-sm font-semibold text-zinc-100 tracking-tight">مسار المبيعات والصفقات (CRM Pipeline)</h3>
          <p className="text-xs text-zinc-400 font-light mt-0.5">تتبع دورة حياة العميل من الاتصال الأول حتى إغلاق الصفقة</p>
        </div>
        <button className="text-xs font-sans text-zinc-300 hover:text-white bg-[#09090b] border border-white/[0.08] hover:border-white/[0.15] px-3.5 py-2 rounded-lg flex items-center gap-2 transition-all">
          <UserPlus className="w-3.5 h-3.5 opacity-70" />
          <span>إضافة عميل جديد</span>
        </button>
      </div>

      {/* Pipeline Columns */}
      <div className="grid grid-cols-3 gap-5">
        {columns.map((col) => (
          <div key={col.id} className="bg-[#09090b] border border-white/[0.06] rounded-xl p-4 space-y-3">
            {/* Column Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.06] px-1">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${col.dotColor}`} />
                <span className="text-xs font-mono text-zinc-300 font-medium">{col.title}</span>
              </div>
              <span className="text-xs font-mono text-zinc-500 bg-white/[0.04] px-2 py-0.5 rounded">
                {col.leads.length}
              </span>
            </div>

            {/* Leads Cards */}
            <div className="space-y-3">
              {col.leads.map((lead) => (
                <div
                  key={lead.id}
                  className="bg-[#121215] border border-white/[0.06] hover:border-white/[0.12] rounded-lg p-4 transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-semibold text-zinc-100 text-xs">{lead.name}</span>
                    <span className="font-mono text-xs text-zinc-200 font-bold">${lead.value.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-zinc-400 font-light">
                    <span>{lead.company}</span>
                    <ArrowLeft className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-zinc-300 transition-opacity" />
                  </div>
                </div>
              ))}

              {col.leads.length === 0 && (
                <div className="text-center py-8 text-xs font-mono text-zinc-600 border border-dashed border-white/[0.04] rounded-lg">
                  لا توجد صفقات في هذه المرحلة
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
