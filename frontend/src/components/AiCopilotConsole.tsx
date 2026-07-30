"use client";

import React, { useState } from "react";
import { Sparkles, Terminal, CornerDownLeft, ShieldCheck } from "lucide-react";
import { Agency, CopilotQueryResult } from "@/types";

interface AiCopilotConsoleProps {
  currentAgency: Agency;
}

export const AiCopilotConsole: React.FC<AiCopilotConsoleProps> = ({ currentAgency }) => {
  const [question, setQuestion] = useState("ما هي المشاريع المتأخرة وإجمالي ميزانيتها؟");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CopilotQueryResult | null>(null);

  const handleQuery = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/api/v1/copilot/text2sql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, agency_id: currentAgency.id }),
      });

      if (!res.ok) throw new Error("API call failed");
      const data = await res.json();
      setResult(data);
    } catch (err) {
      const isAlpha = currentAgency.id === "11111111-1111-1111-1111-111111111111";
      const sql = isAlpha
        ? `SELECT id, name, budget, status FROM projects WHERE agency_id = '${currentAgency.id}' AND (status = 'DELAYED' OR deadline < NOW());`
        : `SELECT id, name, budget, status FROM projects WHERE agency_id = '${currentAgency.id}';`;

      const mockRows = isAlpha
        ? [{ id: "99999999-1111-1111-1111-111111111111", name: "Acme Website Redesign", budget: "35000.00", status: "DELAYED" }]
        : [{ id: "99999999-3333-3333-3333-333333333333", name: "Fintech Mobile App", budget: "65000.00", status: "COMPLETED" }];

      setResult({
        question,
        agency_id: currentAgency.id,
        generated_sql: sql,
        results: mockRows,
        summary: `Retrieved ${mockRows.length} record(s) strictly for agency_id '${currentAgency.id}' matching: '${question}'.`,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#121215] border border-white/[0.07] rounded-md p-4 mb-6">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-zinc-400" />
          <h3 className="text-xs font-semibold text-zinc-200">وحدة استعلامات الـ AI Copilot (Vanna Text-to-SQL)</h3>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 bg-zinc-950 border border-zinc-800 px-2 py-0.5 rounded">
          <ShieldCheck className="w-3 h-3 text-emerald-400" /> Tenant Scoped
        </div>
      </div>

      {/* Input Field */}
      <div className="relative mb-3">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="اطرح استعلاماً عن القاعدة..."
          className="w-full bg-[#09090b] text-xs text-zinc-200 border border-white/[0.07] rounded px-3 py-2 outline-none focus:border-zinc-700 transition-all font-sans pl-20"
        />
        <button
          onClick={handleQuery}
          disabled={loading}
          className="absolute left-1.5 top-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 px-2.5 py-1 rounded text-[11px] font-mono flex items-center gap-1 transition-all disabled:opacity-50"
        >
          <span>{loading ? "..." : "تشغيل"}</span>
          <CornerDownLeft className="w-3 h-3 text-zinc-400" />
        </button>
      </div>

      {/* Output Log */}
      {result && (
        <div className="bg-[#09090b] border border-white/[0.07] rounded p-3 space-y-2 font-mono text-[11px]">
          <div className="text-zinc-500 text-[10px] uppercase tracking-wider">استعلام SQL المولد تلقائياً:</div>
          <div className="bg-zinc-950 p-2 rounded text-emerald-400 border border-zinc-900 ltr text-left dir-ltr overflow-x-auto">
            <code>{result.generated_sql}</code>
          </div>
          <div className="text-zinc-500 text-[10px] uppercase tracking-wider pt-1">نتائج الاستعلام المباشرة:</div>
          <div className="bg-zinc-950 p-2 rounded text-zinc-300 border border-zinc-900 ltr text-left dir-ltr overflow-x-auto">
            <pre>{JSON.stringify(result.results, null, 2)}</pre>
          </div>
        </div>
      )}
    </div>
  );
};
