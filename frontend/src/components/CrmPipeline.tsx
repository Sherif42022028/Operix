"use client";

import React from "react";
import { UserPlus, ArrowRight, MoreHorizontal } from "lucide-react";
import { Agency, Lead } from "@/types";

interface CrmPipelineProps {
  currentAgency: Agency;
}

export const CrmPipeline: React.FC<CrmPipelineProps> = ({ currentAgency }) => {
  const isAlpha = currentAgency.id === "11111111-1111-1111-1111-111111111111";

  const columns = [
    {
      id: "NEW",
      title: "عملاء محتملون (New)",
      leads: isAlpha
        ? [{ id: "l1", name: "Bruce Wayne", company: "Wayne Enterprises", value: 120000 }]
        : [],
    },
    {
      id: "PROPOSAL",
      title: "عروض مرسلة (Proposal)",
      leads: isAlpha
        ? [{ id: "l2", name: "Michael Scott", company: "Dunder Mifflin", value: 25000 }]
        : [],
    },
    {
      id: "WON",
      title: "صفقات مغلقة (Won)",
      leads: !isAlpha
        ? [{ id: "l3", name: "Tony Stark", company: "Stark Industries", value: 85000 }]
        : [],
    },
  ];

  return (
    <div className="bg-[#18181b] border border-white/10 rounded-2xl p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white">مسار المبيعات والصفقات (CRM Pipeline)</h3>
          <p className="text-xs text-zinc-400 mt-1">تتبع مراحل العميل من الفكرة حتى التوقيع الإلكتروني</p>
        </div>
        <button className="text-xs bg-white/5 border border-white/10 hover:bg-white/10 text-white px-3 py-1.5 rounded-lg flex items-center gap-2">
          <UserPlus className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>إضافة عميل محتمل</span>
        </button>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {columns.map((col) => (
          <div key={col.id} className="bg-[#111113] border border-white/10 rounded-xl p-4">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-zinc-300">{col.title}</span>
              <span className="text-[10px] bg-white/10 text-zinc-400 px-2 py-0.5 rounded font-mono">
                {col.leads.length}
              </span>
            </div>

            <div className="space-y-3">
              {col.leads.map((lead) => (
                <div
                  key={lead.id}
                  className="bg-[#18181b] border border-white/10 rounded-lg p-3.5 hover:border-[#D4AF37]/50 transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-white text-sm">{lead.name}</span>
                    <MoreHorizontal className="w-4 h-4 text-zinc-500 group-hover:text-white" />
                  </div>
                  <div className="text-xs text-zinc-400 mb-2">{lead.company}</div>
                  <div className="flex items-center justify-between text-xs pt-2 border-t border-white/5 font-mono">
                    <span className="text-[#D4AF37] font-semibold">${lead.value.toLocaleString()}</span>
                    <span className="text-zinc-500 flex items-center gap-1">
                      تفاصيل <ArrowRight className="w-3 h-3 rotate-180" />
                    </span>
                  </div>
                </div>
              ))}

              {col.leads.length === 0 && (
                <div className="text-center py-8 text-xs text-zinc-600 border border-dashed border-white/5 rounded-lg">
                  لا توجد صفقات حالية
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
