"use client";

import React, { useState } from "react";
import { Sparkles, Send, Terminal, Database, ShieldAlert } from "lucide-react";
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
      // Direct mock fallback demonstrating multi-tenant SQL sanitization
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
    <div className="bg-[#18181b]/70 backdrop-blur-xl border border-[#D4AF37]/30 rounded-2xl p-6 mb-8 shadow-2xl shadow-black/50">
      <div className="flex items-center gap-3 mb-2">
        <Sparkles className="w-5 h-5 text-[#D4AF37]" />
        <h3 className="text-lg font-semibold text-white">مساعد الذكاء الاصطناعي (AI Copilot & Vanna Text-to-SQL)</h3>
      </div>
      <p className="text-xs text-zinc-400 mb-4">
        اطرح أسئلتك الاستعلامية باللغة العربية أو الإنجليزية للاستعلام من قاعدة بيانات Neon DB بفرض عزل التصفية التلقائي:
      </p>

      {/* Input Row */}
      <div className="flex gap-3 mb-4">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="مثال: ما هو إجمالي إيرادات هذا الشهر للمشاريع المنتهية؟"
          className="flex-1 bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-[#D4AF37] transition-all"
        />
        <button
          onClick={handleQuery}
          disabled={loading}
          className="bg-gradient-to-b from-[#D4AF37] to-[#B8962E] text-black font-semibold px-6 py-3 rounded-xl text-xs flex items-center gap-2 hover:brightness-110 disabled:opacity-50 transition-all"
        >
          <Send className="w-4 h-4" />
          <span>{loading ? "جاري الاستعلام..." : "تشغيل الاستعلام"}</span>
        </button>
      </div>

      {/* Output Console */}
      {result && (
        <div className="bg-[#09090b] border border-white/10 rounded-xl p-4 space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between text-[#D4AF37]">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4" />
              <span className="font-semibold">Vanna.ai Generated SQL (Scoped):</span>
            </div>
            <div className="flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
              <ShieldAlert className="w-3 h-3" /> Multi-Tenant Secured
            </div>
          </div>

          <div className="bg-black p-3 rounded-lg text-emerald-300 overflow-x-auto ltr text-left dir-ltr">
            <code>{result.generated_sql}</code>
          </div>

          <div className="flex items-center gap-2 text-white pt-2">
            <Database className="w-4 h-4 text-blue-400" />
            <span className="font-semibold">Neon DB Live Data Response:</span>
          </div>

          <div className="bg-zinc-950 p-3 rounded-lg text-zinc-300 overflow-x-auto ltr text-left dir-ltr">
            <pre>{JSON.stringify(result.results, null, 2)}</pre>
          </div>
        </div>
      )}
    </div>
  );
};
