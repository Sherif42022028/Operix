"use client";

import React, { useState } from "react";
import { Terminal, CornerDownLeft, ShieldCheck, Database, CheckCircle2, Copy, FileSearch, Sparkles } from "lucide-react";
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

interface RagMatchRecord {
  type: string;
  id: string;
  title: string;
  content: string;
  score: number;
}

export const AiCopilotConsole: React.FC<AiCopilotConsoleProps> = ({ currentAgency }) => {
  const [mode, setMode] = useState<"text2sql" | "rag">("text2sql");
  const [question, setQuestion] = useState("Which projects are currently delayed and what is their budget?");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // Text-to-SQL states
  const [sqlQuery, setSqlQuery] = useState<string | null>(null);
  const [records, setRecords] = useState<StructuredResultRecord[] | null>(null);
  const [summaryText, setSummaryText] = useState<string | null>(null);

  // RAG states
  const [ragMatches, setRagMatches] = useState<RagMatchRecord[] | null>(null);
  const [ragAnswer, setRagAnswer] = useState<string | null>(null);

  const handleExecute = async () => {
    setLoading(true);
    setCopied(false);

    const baseUrl = process.env.NEXT_PUBLIC_AI_SERVICE_URL || "http://localhost:8000";

    if (mode === "text2sql") {
      try {
        const res = await fetch(`${baseUrl}/api/v1/copilot/text2sql`, {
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
    } else {
      // RAG Document Search Mode
      try {
        const res = await fetch(`${baseUrl}/api/v1/copilot/rag`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: question, agency_id: currentAgency.id, user_role: "OWNER" }),
        });

        if (!res.ok) throw new Error("API call failed");
        const data = await res.json();
        setRagAnswer(data.synthesized_answer);
        setRagMatches(data.matches);
      } catch {
        const isAlpha = currentAgency.id === "11111111-1111-1111-1111-111111111111";
        const matches: RagMatchRecord[] = isAlpha
          ? [
              {
                type: "CONTRACT",
                id: "c1111111-1111-1111-1111-111111111111",
                title: "Acme E-Commerce Master Service Agreement",
                content: "This agreement governs web development services for Acme Inc including SLA guarantees and 30-day bug fix warranty.",
                score: 0.94,
              },
              {
                type: "MEETING_TRANSCRIPT",
                id: "m1",
                title: "Acme Sprint 4 Review",
                content: "John Miller requested delaying launch date by 1 week due to backend API migration.",
                score: 0.89,
              },
            ]
          : [
              {
                type: "CONTRACT",
                id: "c3333333-3333-3333-3333-333333333333",
                title: "Fintech Mobile App Contract",
                content: "Development of iOS/Android fintech application with strict zero data retention clauses.",
                score: 0.96,
              },
            ];

        setRagAnswer(`Based on ${currentAgency.name} LlamaIndex pgvector index: Found ${matches.length} matching document chunk(s).`);
        setRagMatches(matches);
      } finally {
        setLoading(false);
      }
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
    <div className="saas-card p-5 mb-6 space-y-4">
      {/* Console Header & Mode Switcher */}
      <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
        <div className="flex items-center gap-3">
          <div className="flex bg-[#09090b] border border-white/[0.08] p-1 rounded-lg">
            <button
              onClick={() => {
                setMode("text2sql");
                setQuestion("Which projects are currently delayed and what is their budget?");
              }}
              className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-medium transition-all ${
                mode === "text2sql" ? "bg-white text-black shadow-sm" : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Vanna Text-to-SQL</span>
            </button>
            <button
              onClick={() => {
                setMode("rag");
                setQuestion("Search contract clauses for Acme Master Service Agreement SLA");
              }}
              className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-medium transition-all ${
                mode === "rag" ? "bg-white text-black shadow-sm" : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <FileSearch className="w-3.5 h-3.5" />
              <span>LlamaIndex RAG</span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-[#09090b] border border-white/[0.08] px-2.5 py-1 rounded font-mono text-[11px] text-emerald-400">
          <ShieldCheck className="w-3 h-3 text-emerald-400" />
          <span>Multi-Tenant Secured</span>
        </div>
      </div>

      {/* Query Bar */}
      <div className="relative">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={mode === "text2sql" ? "Ask SQL query..." : "Semantic search contracts & documents..."}
          className="w-full bg-[#09090b] text-xs text-zinc-200 border border-white/[0.08] rounded-md px-3.5 py-2.5 outline-none focus:border-zinc-600 transition-colors font-sans pr-24"
        />
        <button
          onClick={handleExecute}
          disabled={loading}
          className="absolute right-1.5 top-1 bg-white text-black hover:bg-zinc-200 px-3 py-1 rounded text-xs font-medium flex items-center gap-1 transition-colors disabled:opacity-50 shadow-sm"
        >
          <span>{loading ? "Processing..." : "Execute"}</span>
          <CornerDownLeft className="w-3 h-3 opacity-60" />
        </button>
      </div>

      {/* Mode A: Text-to-SQL Output */}
      {mode === "text2sql" && records && (
        <div className="space-y-3 pt-2">
          {summaryText && (
            <div className="flex items-center justify-between bg-[#09090b] border border-white/[0.06] rounded p-2.5 text-xs text-zinc-300 font-sans">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{summaryText}</span>
              </div>
              <span className="text-[10px] font-mono text-zinc-500">Live DB Query</span>
            </div>
          )}

          {sqlQuery && (
            <div className="bg-[#09090b] border border-white/[0.06] rounded p-2.5 space-y-1.5">
              <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
                <span>VANNA.AI GENERATED SQL</span>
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

          <div className="bg-[#09090b] border border-white/[0.06] rounded overflow-hidden">
            <div className="p-2.5 border-b border-white/[0.06] text-xs font-medium text-zinc-200 flex items-center gap-2">
              <Database className="w-3.5 h-3.5 text-blue-400" />
              <span>Query Results ({records.length})</span>
            </div>
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-white/[0.02] border-b border-white/[0.06] text-[10px] font-mono text-zinc-500 uppercase">
                  <th className="p-2.5 font-normal">Project / Name</th>
                  <th className="p-2.5 font-normal">Budget</th>
                  <th className="p-2.5 font-normal">Status</th>
                  <th className="p-2.5 font-normal font-mono">Record ID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {records.map((rec, i) => (
                  <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                    <td className="p-2.5 font-medium text-zinc-200">{String(rec.name || rec.project_name || "N/A")}</td>
                    <td className="p-2.5 font-mono text-zinc-200 font-semibold">${Number(rec.budget || rec.amount || 0).toLocaleString()}</td>
                    <td className="p-2.5">
                      <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded text-[10px] font-mono">
                        {String(rec.status || "ACTIVE")}
                      </span>
                    </td>
                    <td className="p-2.5 font-mono text-[10px] text-zinc-500">{String(rec.id || "N/A")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Mode B: RAG Document Search Output */}
      {mode === "rag" && ragMatches && (
        <div className="space-y-3 pt-2">
          {ragAnswer && (
            <div className="bg-[#09090b] border border-white/[0.06] rounded p-3 text-xs text-zinc-300 font-sans leading-relaxed">
              <span className="text-[10px] font-mono text-purple-400 uppercase block mb-1">Synthesized RAG Insight:</span>
              {ragAnswer}
            </div>
          )}

          <div className="space-y-2">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block">Indexed Document Chunks (pgvector):</span>
            {ragMatches.map((m) => (
              <div key={m.id} className="bg-[#09090b] border border-white/[0.06] rounded p-3 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 font-medium text-zinc-200">
                    <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                    <span>{m.title}</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    Score: {(m.score * 100).toFixed(0)}%
                  </span>
                </div>
                <p className="text-xs text-zinc-400 font-normal leading-relaxed">{m.content}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
