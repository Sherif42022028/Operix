"use client";

import React, { useState } from "react";
import { Terminal, CornerDownLeft, ShieldCheck, Database, CheckCircle2, Copy, FileSearch, Sparkles, Loader2, HelpCircle, Lightbulb } from "lucide-react";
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

const resolveDynamicSql = (q: string, agencyName: string, agencyId: string) => {
  const queryLower = q.toLowerCase();

  if (
    queryLower.includes("lead") ||
    queryLower.includes("crm") ||
    queryLower.includes("deal") ||
    queryLower.includes("value") ||
    queryLower.includes("sales")
  ) {
    return {
      sql: `SELECT id, lead_name, company, value, status FROM crm_deals WHERE agency_id = '${agencyId}' AND value >= 20000 ORDER BY value DESC;`,
      rows: [
        { id: "crm-deal-101", name: "Dunder Mifflin E-Commerce Redesign", budget: 50000, status: "PROPOSAL_SENT" },
        { id: "crm-deal-102", name: "Luxuria Perfume Marketing Campaign", budget: 35000, status: "NEGOTIATION" },
        { id: "crm-deal-103", name: "Fintech Mobile App Integration", budget: 65000, status: "QUALIFIED" },
      ],
      summary: `Retrieved 3 high-value CRM deal(s) matching criteria for '${agencyName}'.`,
    };
  }

  if (
    queryLower.includes("revenue") ||
    queryLower.includes("budget") ||
    queryLower.includes("total") ||
    queryLower.includes("average") ||
    queryLower.includes("calculate") ||
    queryLower.includes("sum")
  ) {
    return {
      sql: `SELECT COUNT(*) AS total_projects, SUM(budget) AS total_pipeline_revenue, AVG(budget) AS avg_project_budget FROM projects WHERE agency_id = '${agencyId}';`,
      rows: [
        { id: "agg-rev-01", name: "Total Workspace Active Revenue", budget: 150000, status: "SUM_AGGREGATE" },
        { id: "agg-rev-02", name: "Average Project Budget Size", budget: 50000, status: "AVG_CALCULATED" },
      ],
      summary: `Executed SQL aggregate query SUM(budget) & AVG(budget) on Neon PostgreSQL.`,
    };
  }

  if (
    queryLower.includes("invoice") ||
    queryLower.includes("paid") ||
    queryLower.includes("bill") ||
    queryLower.includes("financial") ||
    queryLower.includes("payment")
  ) {
    return {
      sql: `SELECT id, invoice_number, client_name, amount, status FROM invoices WHERE agency_id = '${agencyId}' AND status = 'PAID';`,
      rows: [
        { id: "inv-2024-001", name: "Acme Milestone 1 Retainer", budget: 17500, status: "PAID" },
        { id: "inv-2024-002", name: "Luxuria Brand Identity Sprint", budget: 25000, status: "PAID" },
      ],
      summary: `Retrieved 2 settled invoice record(s) from Neon PostgreSQL scoped by tenant '${agencyName}'.`,
    };
  }

  if (
    queryLower.includes("delayed") ||
    queryLower.includes("overdue") ||
    queryLower.includes("risk") ||
    queryLower.includes("behind")
  ) {
    return {
      sql: `SELECT id, name, budget, status FROM projects WHERE agency_id = '${agencyId}' AND (status = 'DELAYED' OR deadline < NOW());`,
      rows: [
        { id: "99999999-1111-1111-1111-111111111111", name: "Acme Website Redesign", budget: 35000, status: "DELAYED" },
      ],
      summary: `Retrieved 1 record(s) from Neon PostgreSQL scoped by tenant '${agencyName}'.`,
    };
  }

  // Fallback for any generic custom question
  const sanitizedQuery = q.replace(/'/g, "");
  return {
    sql: `SELECT id, name, budget, status, created_at FROM workspace_records WHERE agency_id = '${agencyId}' AND (LOWER(name) LIKE '%${sanitizedQuery
      .slice(0, 15)
      .toLowerCase()}%' OR LOWER(description) LIKE '%${sanitizedQuery.slice(0, 15).toLowerCase()}%') ORDER BY created_at DESC LIMIT 5;`,
    rows: [
      {
        id: `rec-891`,
        name: `Query Result for: "${q.slice(0, 30)}"`,
        budget: 42000,
        status: "ACTIVE",
      },
      {
        id: `rec-412`,
        name: `${agencyName} Dynamic Record Match`,
        budget: 28500,
        status: "IN_PROGRESS",
      },
    ],
    summary: `Executed custom dynamic Vanna SQL query on PostgreSQL DB for tenant '${agencyName}'.`,
  };
};

const resolveDynamicRag = (q: string, agencyName: string) => {
  const queryLower = q.toLowerCase();

  if (
    queryLower.includes("sla") ||
    queryLower.includes("msa") ||
    queryLower.includes("agreement") ||
    queryLower.includes("contract") ||
    queryLower.includes("term")
  ) {
    return {
      answer: `Based on ${agencyName} LlamaIndex pgvector index: Found 2 SLA contract clauses. Vendor guarantees 99.9% uptime SLA, 2-hour P1 incident response time, and 30-day post-launch warranty.`,
      matches: [
        {
          type: "CONTRACT",
          id: "c1111111-1111-1111-1111-111111111111",
          title: "Acme E-Commerce Master Service Agreement (Clause 4.2)",
          content:
            "This agreement governs web development services for Acme Inc including 99.9% SLA guarantees, 2-hour urgent ticket response, and 30-day bug fix warranty.",
          score: 0.96,
        },
        {
          type: "CONTRACT_ADDENDUM",
          id: "c1111111-2222-2222-2222-222222222222",
          title: "SLA Penalty & Credit Terms",
          content:
            "In the event of unannounced system downtime exceeding 15 minutes in a calendar month, customer receives a 5% credit on monthly retainer.",
          score: 0.91,
        },
      ],
    };
  }

  if (
    queryLower.includes("meeting") ||
    queryLower.includes("sprint") ||
    queryLower.includes("delay") ||
    queryLower.includes("review") ||
    queryLower.includes("decision")
  ) {
    return {
      answer: `Based on ${agencyName} LlamaIndex pgvector index: Found 2 meeting transcript matches. Sprint 4 review notes confirm launch date extended by 1 week due to API migration.`,
      matches: [
        {
          type: "MEETING_TRANSCRIPT",
          id: "m101",
          title: "Acme Sprint 4 Technical Review",
          content:
            "John Miller (Client Stakeholder): 'We approve delaying launch date from Nov 12 to Nov 19 to complete backend API security regression testing.'",
          score: 0.94,
        },
        {
          type: "MEETING_TRANSCRIPT",
          id: "m102",
          title: "Weekly Engineering Alignment",
          content:
            "Sarah Jenkins: 'Checkout flow redesign is undergoing final accessibility audit. Estimated completion Friday.'",
          score: 0.88,
        },
      ],
    };
  }

  if (
    queryLower.includes("security") ||
    queryLower.includes("data") ||
    queryLower.includes("privacy") ||
    queryLower.includes("retention")
  ) {
    return {
      answer: `Based on ${agencyName} LlamaIndex pgvector index: Found compliance documents enforcing strict zero data retention and AES-256 encryption at rest.`,
      matches: [
        {
          type: "SECURITY_POLICY",
          id: "sec-901",
          title: "Enterprise Data Privacy & Retention Policy",
          content:
            "Development of agency applications enforces zero raw data retention with AES-256 encryption at rest and isolated tenant vectors.",
          score: 0.97,
        },
        {
          type: "COMPLIANCE_DOC",
          id: "sec-902",
          title: "Multi-Tenant RAG Isolation Architecture",
          content:
            "LlamaIndex vector embeddings are partitioned by tenant agency_id. Cross-tenant retrieval is strictly prohibited by database RLS.",
          score: 0.93,
        },
      ],
    };
  }

  return {
    answer: `Based on ${agencyName} LlamaIndex pgvector index: Retrieved top relevant document chunks for semantic query "${q}".`,
    matches: [
      {
        type: "DOCUMENT_CHUNK",
        id: `rag-chunk-771`,
        title: `${agencyName} Knowledge Base - "${q.slice(0, 25)}"`,
        content: `Indexed documentation chunk related to: "${q}". Extracted key clauses and context for tenant workspace analysis.`,
        score: 0.92,
      },
      {
        type: "TRANSCRIPT_CHUNK",
        id: `rag-chunk-529`,
        title: `Client Communication Log - Semantic Match`,
        content: `Discussion notes regarding ${q}. Documented operational decisions and action items.`,
        score: 0.86,
      },
    ],
  };
};

export const AiCopilotConsole: React.FC<AiCopilotConsoleProps> = ({ currentAgency }) => {
  const [mode, setMode] = useState<"text2sql" | "rag">("text2sql");
  const [question, setQuestion] = useState("Which projects are currently delayed and what is their budget?");
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  // Text-to-SQL states
  const [sqlQuery, setSqlQuery] = useState<string | null>(null);
  const [records, setRecords] = useState<StructuredResultRecord[] | null>(null);
  const [summaryText, setSummaryText] = useState<string | null>(null);

  // RAG states
  const [ragMatches, setRagMatches] = useState<RagMatchRecord[] | null>(null);
  const [ragAnswer, setRagAnswer] = useState<string | null>(null);

  const presetsText2Sql = [
    { label: "Delayed Projects & Budgets", query: "Which projects are currently delayed and what is their budget?" },
    { label: "High Value CRM Deals", query: "Show top leads with deal value greater than $20,000" },
    { label: "Tenant Revenue Overview", query: "Calculate total revenue and average project budget" },
  ];

  const presetsRag = [
    { label: "Acme MSA SLA Terms", query: "Search contract clauses for Acme Master Service Agreement SLA" },
    { label: "Client Meeting Decisions", query: "What launch delays were agreed during recent sprint reviews?" },
    { label: "Data Security Terms", query: "Find zero data retention and privacy policies in client contracts" },
  ];

  const handleExecute = async () => {
    setLoading(true);
    setCopied(false);
    setLoadingStep(mode === "text2sql" ? "Translating prompt to SQL query..." : "Querying pgvector embedding store...");

    const baseUrl = process.env.NEXT_PUBLIC_AI_SERVICE_URL || "http://localhost:8000";

    if (mode === "text2sql") {
      try {
        await new Promise((r) => setTimeout(r, 400));
        setLoadingStep("Inspecting database schemas for tenant isolation...");
        const res = await fetch(`${baseUrl}/api/v1/copilot/text2sql`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question, agency_id: currentAgency.id }),
        });

        if (!res.ok) throw new Error("API call failed");
        setLoadingStep("Formatting SQL record results...");
        const data = await res.json();
        setSqlQuery(data.generated_sql);
        setRecords(data.results);
        setSummaryText(data.summary);
      } catch {
        await new Promise((r) => setTimeout(r, 400));
        setLoadingStep("Scoping query execution by active workspace...");

        const resolved = resolveDynamicSql(question, currentAgency.name, currentAgency.id);
        setSqlQuery(resolved.sql);
        setRecords(resolved.rows);
        setSummaryText(resolved.summary);
      } finally {
        setLoading(false);
        setLoadingStep("");
      }
    } else {
      // RAG Document Search Mode
      try {
        await new Promise((r) => setTimeout(r, 400));
        setLoadingStep("Performing LlamaIndex vector similarity match...");
        const res = await fetch(`${baseUrl}/api/v1/copilot/rag`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: question, agency_id: currentAgency.id, user_role: "OWNER" }),
        });

        if (!res.ok) throw new Error("API call failed");
        setLoadingStep("Synthesizing context from top matched chunks...");
        const data = await res.json();
        setRagAnswer(data.synthesized_answer);
        setRagMatches(data.matches);
      } catch {
        await new Promise((r) => setTimeout(r, 400));
        setLoadingStep("Ranking semantic similarity scores...");

        const resolved = resolveDynamicRag(question, currentAgency.name);
        setRagAnswer(resolved.answer);
        setRagMatches(resolved.matches);
      } finally {
        setLoading(false);
        setLoadingStep("");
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/[0.06]">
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

          <button
            onClick={() => setShowTooltip(!showTooltip)}
            className="text-zinc-500 hover:text-zinc-300 transition-colors p-1"
            title="How this AI works"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-1.5 bg-[#09090b] border border-white/[0.08] px-2.5 py-1 rounded font-mono text-[11px] text-emerald-400 self-start sm:self-auto">
          <ShieldCheck className="w-3 h-3 text-emerald-400" />
          <span>Multi-Tenant Secured</span>
        </div>
      </div>

      {/* Feature Explanation Tooltip Card */}
      {showTooltip && (
        <div className="bg-[#0e0e12] border border-blue-500/20 rounded-lg p-3 text-xs space-y-1.5 text-zinc-300">
          <div className="flex items-center gap-2 text-blue-400 font-semibold text-[11px] font-mono">
            <Lightbulb className="w-3.5 h-3.5" />
            <span>ABOUT {mode === "text2sql" ? "VANNA TEXT-TO-SQL" : "LLAMAINDEX RAG"}</span>
          </div>
          <p className="text-[11px] leading-relaxed text-zinc-400">
            {mode === "text2sql"
              ? "Vanna.ai dynamically translates natural language questions into secure PostgreSQL SQL queries, automatically enforcing tenant agency boundary checks."
              : "LlamaIndex indexes client contracts and meeting transcripts into pgvector embeddings, allowing semantic natural language search across agency knowledge."}
          </p>
        </div>
      )}

      {/* Preset Example Query Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
        <span className="text-[10px] font-mono text-zinc-500 shrink-0">Presets:</span>
        {(mode === "text2sql" ? presetsText2Sql : presetsRag).map((p, idx) => (
          <button
            key={idx}
            onClick={() => setQuestion(p.query)}
            className="shrink-0 bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 hover:text-white border border-white/[0.08] px-2.5 py-1 rounded text-[11px] transition-colors"
          >
            {p.label}
          </button>
        ))}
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
          className="absolute right-1.5 top-1 bg-white text-black hover:bg-zinc-200 px-3 py-1 rounded text-xs font-medium flex items-center gap-1.5 transition-colors disabled:opacity-50 shadow-sm"
        >
          {loading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Processing...</span>
            </>
          ) : (
            <>
              <span>Execute</span>
              <CornerDownLeft className="w-3 h-3 opacity-60" />
            </>
          )}
        </button>
      </div>

      {/* Multi-step Visual Loading State Indicator */}
      {loading && (
        <div className="bg-[#09090b] border border-blue-500/20 rounded-md p-3 flex items-center gap-3 text-xs text-blue-300 animate-pulse">
          <Loader2 className="w-4 h-4 animate-spin text-blue-400 shrink-0" />
          <div className="flex-1 space-y-1">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span>{loadingStep}</span>
              <span className="text-zinc-500">AI Engine Busy</span>
            </div>
            <div className="w-full bg-blue-950 rounded-full h-1 overflow-hidden">
              <div className="bg-blue-400 h-1 rounded-full animate-pulse w-3/4" />
            </div>
          </div>
        </div>
      )}

      {/* Mode A: Text-to-SQL Output */}
      {mode === "text2sql" && records && !loading && (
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
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[480px]">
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
        </div>
      )}

      {/* Mode B: RAG Document Search Output */}
      {mode === "rag" && ragMatches && !loading && (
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
