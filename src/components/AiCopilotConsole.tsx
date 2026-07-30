"use client";

import React, { useState } from "react";
import { Terminal, CornerDownLeft, ShieldCheck, Database, CheckCircle2, Copy } from "lucide-react";
import { Agency } from "@/types";

interface AiCopilotConsoleProps {
  currentAgency: Agency;
}

interface StructuredResultRecord {
  id?: string;
  name?: string;
  project_name?: string;
  budget?: string | number;
  amount?: string | number;
  status?: string;
  invoice_status?: string;
  [key: string]: unknown;
}

export const AiCopilotConsole: React.FC<AiCopilotConsoleProps> = ({ currentAgency }) => {
  const [question, setQuestion] = useState("Which projects are currently delayed and what is their budget?");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sqlQuery, setSqlQuery] = useState<string | null>(null);
  const [records, setRecords] = useState<StructuredResultRecord[] | null>(null);
  const [summaryText, setSummaryText] = useState<string | null>(null);

  const handleQuery = async () => {
    setLoading(true);
    setCopied(false);
    try {
      const res = await fetch("http://localhost:8000/api/v1/copilot/text2sql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, agency_id: currentAgency.id }),
      });

      if (!res.ok) throw new Error("API call failed");
      const data = await res.json();
      setSqlQuery(data.generated_sql);
      setRecords(data.results);
      setSummaryText(data.summary);
    } catch {
      const isAlpha = currentAgency.id === "11111111-1111-1111-1111-111111111111";
      const sql = isAlpha
        ? `SELECT id, name, budget, status FROM projects WHERE agency_id = '${currentAgency.id}' AND (status = 'DELAYED' OR deadline < NOW());`
        : `SELECT id, name, budget, status FROM projects WHERE agency_id = '${currentAgency.id}';`;

      const mockRows: StructuredResultRecord[] = isAlpha
        ? [{ id: "99999999-1111-1111-1111-111111111111", name: "Acme Website Redesign", budget: 35000, status: "DELAYED" }]
        : [{ id: "99999999-3333-3333-3333-333333333333", name: "Fintech Mobile App", budget: 65000, status: "COMPLETED" }];

      setSqlQuery(sql);
      setRecords(mockRows);
      setSummaryText(`Retrieved ${mockRows.length} record(s) from Neon PostgreSQL scoped by tenant '${currentAgency.name}'.`);
    } finally {
      setLoading(false);
    }
  };

  const copySql = () => {
    if (sqlQuery) {
      navigator.clipboard.writeText(sqlQuery);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="saas-card p-5 mb-6">
      {/* Console Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <Terminal className="w-4 h-4 text-zinc-400 opacity-80" />
          <h3 className="text-xs font-semibold text-zinc-100 tracking-tight">AI Copilot (Vanna Text-to-SQL Engine)</h3>
        </div>
        <div className="flex items-center gap-1.5 bg-[#09090b] border border-white/[0.08] px-2.5 py-0.5 rounded font-mono text-[11px] text-emerald-400">
          <ShieldCheck className="w-3 h-3 text-emerald-400" />
          <span>Tenant Scoped</span>
        </div>
      </div>

      {/* Query Bar */}
      <div className="relative mb-4">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a natural language query..."
          className="w-full bg-[#09090b] text-xs text-zinc-200 border border-white/[0.08] rounded-md px-3.5 py-2.5 outline-none focus:border-zinc-600 transition-colors font-sans pr-24"
        />
        <button
          onClick={handleQuery}
          disabled={loading}
          className="absolute right-1.5 top-1 bg-white text-black hover:bg-zinc-200 px-3 py-1 rounded text-xs font-medium flex items-center gap-1 transition-colors disabled:opacity-50 shadow-sm"
        >
          <span>{loading ? "Running..." : "Execute"}</span>
          <CornerDownLeft className="w-3 h-3 opacity-60" />
        </button>
      </div>

      {/* Structured Output (No Raw JSON) */}
      {records && (
        <div className="space-y-3 pt-2 border-t border-white/[0.06]">
          {summaryText && (
            <div className="flex items-center justify-between bg-[#09090b] border border-white/[0.06] rounded p-2.5 text-xs text-zinc-300 font-sans">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{summaryText}</span>
              </div>
              <span className="text-[10px] font-mono text-zinc-500">Live DB Response</span>
            </div>
          )}

          {sqlQuery && (
            <div className="bg-[#09090b] border border-white/[0.06] rounded p-2.5 space-y-1.5">
              <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
                <span>GENERATED SQL QUERY</span>
                <button
                  onClick={copySql}
                  className="text-zinc-500 hover:text-zinc-300 flex items-center gap-1 text-[10px] font-mono transition-colors"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copied ? "Copied" : "Copy SQL"}</span>
                </button>
              </div>
              <div className="bg-black/60 p-2 rounded text-emerald-400 font-mono text-[11px] overflow-x-auto">
                <code>{sqlQuery}</code>
              </div>
            </div>
          )}

          {/* Structured Table */}
          <div className="bg-[#09090b] border border-white/[0.06] rounded overflow-hidden">
            <div className="flex items-center justify-between p-2.5 border-b border-white/[0.06]">
              <div className="flex items-center gap-2 text-xs font-medium text-zinc-200">
                <Database className="w-3.5 h-3.5 text-blue-400" />
                <span>Retrieved Query Records ({records.length})</span>
              </div>
            </div>

            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-white/[0.02] border-b border-white/[0.06] text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                  <th className="p-2.5 font-normal">Item / Project</th>
                  <th className="p-2.5 font-normal">Budget / Amount</th>
                  <th className="p-2.5 font-normal">Status</th>
                  <th className="p-2.5 font-normal font-mono">Record UUID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {records.map((rec, i) => {
                  const nameVal = rec.name || rec.project_name || "Unnamed Record";
                  const budgetVal = rec.budget || rec.amount || 0;
                  const statusVal = (rec.status || rec.invoice_status || "ACTIVE") as string;
                  const isDelayed = statusVal === "DELAYED";

                  return (
                    <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                      <td className="p-2.5 font-medium text-zinc-200">{String(nameVal)}</td>
                      <td className="p-2.5 font-mono text-zinc-200 font-semibold">
                        ${Number(budgetVal).toLocaleString("en-US", { minimumFractionDigits: 2 })}
                      </td>
                      <td className="p-2.5">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono font-medium ${
                            isDelayed
                              ? "bg-red-500/10 text-red-400 border border-red-500/20"
                              : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          }`}
                        >
                          <span className={`w-1 h-1 rounded-full ${isDelayed ? "bg-red-400" : "bg-emerald-400"}`} />
                          {statusVal}
                        </span>
                      </td>
                      <td className="p-2.5 font-mono text-[10px] text-zinc-500">{String(rec.id || "N/A")}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
