"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Search,
  LayoutDashboard,
  Bot,
  Kanban,
  FolderKanban,
  DollarSign,
  FileText,
  Cpu,
  Building2,
  Plus,
  ArrowRight,
  X,
  Sparkles,
  Receipt,
  UserPlus
} from "lucide-react";
import { Agency } from "@/types";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTab: (tabId: string) => void;
  onSelectAgency: (agency: Agency) => void;
  agencies: Agency[];
  currentAgency: Agency;
  onNewProposal: () => void;
  onAddLead?: () => void;
  onShowToast?: (message: string, type?: "success" | "info" | "warning" | "error") => void;
}

interface CommandItem {
  id: string;
  category: "Navigation" | "Tenants" | "Quick Actions";
  label: string;
  sublabel?: string;
  icon: React.ReactNode;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectTab,
  onSelectAgency,
  agencies,
  currentAgency,
  onNewProposal,
  onAddLead,
  onShowToast,
}) => {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus search input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery("");
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Construct items
  const items: CommandItem[] = [
    // Navigation
    {
      id: "nav-dashboard",
      category: "Navigation",
      label: "Dashboard Overview",
      sublabel: "Metrics, active projects & agent status",
      icon: <LayoutDashboard className="w-4 h-4 text-blue-400" />,
      action: () => {
        onSelectTab("dashboard");
        onClose();
      },
    },
    {
      id: "nav-copilot",
      category: "Navigation",
      label: "AI Copilot Console",
      sublabel: "Interactive RAG query & Text-to-SQL",
      icon: <Bot className="w-4 h-4 text-purple-400" />,
      action: () => {
        onSelectTab("copilot");
        onClose();
      },
    },
    {
      id: "nav-crm",
      category: "Navigation",
      label: "CRM Sales Pipeline",
      sublabel: "Kanban deal stages & client timeline",
      icon: <Kanban className="w-4 h-4 text-amber-400" />,
      action: () => {
        onSelectTab("crm");
        onClose();
      },
    },
    {
      id: "nav-projects",
      category: "Navigation",
      label: "Projects & Tasks",
      sublabel: "Active deliverables & client scope",
      icon: <FolderKanban className="w-4 h-4 text-emerald-400" />,
      action: () => {
        onSelectTab("projects");
        onClose();
      },
    },
    {
      id: "nav-finance",
      category: "Navigation",
      label: "Financial Analytics",
      sublabel: "Revenue, invoices & budget utilization",
      icon: <DollarSign className="w-4 h-4 text-green-400" />,
      action: () => {
        onSelectTab("finance");
        onClose();
      },
    },
    {
      id: "nav-transcripts",
      category: "Navigation",
      label: "Meeting Transcripts",
      sublabel: "Audio transcripts & action items",
      icon: <FileText className="w-4 h-4 text-cyan-400" />,
      action: () => {
        onSelectTab("transcripts");
        onClose();
      },
    },
    {
      id: "nav-agents",
      category: "Navigation",
      label: "AI Agent Orchestration",
      sublabel: "Autonomous CrewAI workforce logs",
      icon: <Cpu className="w-4 h-4 text-rose-400" />,
      action: () => {
        onSelectTab("agents");
        onClose();
      },
    },

    // Agencies / Tenants
    ...agencies.map((agency) => ({
      id: `agency-${agency.id}`,
      category: "Tenants" as const,
      label: `Switch to ${agency.name}`,
      sublabel: `${agency.domain} • ${agency.plan} PLAN ${currentAgency.id === agency.id ? "(Current)" : ""}`,
      icon: <Building2 className="w-4 h-4 text-zinc-400" />,
      action: () => {
        onSelectAgency(agency);
        if (onShowToast) onShowToast(`Switched active tenant to ${agency.name}`, "info");
        onClose();
      },
    })),

    // Quick Actions
    {
      id: "action-proposal",
      category: "Quick Actions",
      label: "Generate New Proposal",
      sublabel: "Launch AI Proposal Generator",
      icon: <Sparkles className="w-4 h-4 text-purple-400" />,
      action: () => {
        onClose();
        onNewProposal();
      },
    },
    {
      id: "action-lead",
      category: "Quick Actions",
      label: "Add New CRM Lead",
      sublabel: "Open deal creation modal",
      icon: <UserPlus className="w-4 h-4 text-blue-400" />,
      action: () => {
        onSelectTab("crm");
        onClose();
        if (onAddLead) onAddLead();
      },
    },
    {
      id: "action-invoice",
      category: "Quick Actions",
      label: "Issue New Invoice",
      sublabel: "Create quick billing item for client",
      icon: <Receipt className="w-4 h-4 text-emerald-400" />,
      action: () => {
        onSelectTab("finance");
        onClose();
        if (onShowToast) onShowToast("Navigated to Financial Analytics to issue invoice", "success");
      },
    },
  ];

  // Filter items
  const filteredItems = items.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      (item.sublabel && item.sublabel.toLowerCase().includes(query.toLowerCase())) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  // Reset selected index when query changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Key navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < filteredItems.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : filteredItems.length - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        filteredItems[selectedIndex].action();
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    }
  };

  if (!isOpen) return null;

  // Group items by category
  const categories = Array.from(new Set(filteredItems.map((i) => i.category)));

  return (
    <div
      className="fixed inset-0 bg-black/75 backdrop-blur-md z-[99999] flex items-start justify-center pt-20 p-4 transition-opacity"
      onClick={onClose}
    >
      <div
        className="bg-[#121215] border border-white/[0.12] rounded-xl max-w-xl w-full shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Search Header */}
        <div className="flex items-center px-4 py-3 border-b border-white/[0.08] bg-[#09090b]">
          <Search className="w-4 h-4 text-zinc-400 mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command or search workspace..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-500 outline-none font-sans"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="text-zinc-500 hover:text-zinc-300 mr-2"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <span className="kbd-badge text-[10px]">ESC</span>
        </div>

        {/* Command Results */}
        <div className="max-h-96 overflow-y-auto p-2 space-y-3">
          {filteredItems.length === 0 ? (
            <div className="py-12 text-center text-xs text-zinc-500 font-mono">
              No matching commands or actions found
            </div>
          ) : (
            categories.map((category) => {
              const categoryItems = filteredItems.filter((i) => i.category === category);
              return (
                <div key={category} className="space-y-1">
                  <div className="px-3 py-1 text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                    {category}
                  </div>
                  {categoryItems.map((item) => {
                    const globalIndex = filteredItems.findIndex((fi) => fi.id === item.id);
                    const isSelected = globalIndex === selectedIndex;

                    return (
                      <div
                        key={item.id}
                        onClick={item.action}
                        onMouseEnter={() => setSelectedIndex(globalIndex)}
                        className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs cursor-pointer transition-colors ${
                          isSelected
                            ? "bg-white/[0.08] text-white"
                            : "text-zinc-300 hover:bg-white/[0.04]"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-1.5 rounded bg-white/[0.04] border border-white/[0.06]">
                            {item.icon}
                          </div>
                          <div>
                            <div className="font-medium text-zinc-100">{item.label}</div>
                            {item.sublabel && (
                              <div className="text-[11px] text-zinc-400 font-normal">
                                {item.sublabel}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {isSelected && (
                            <ArrowRight className="w-3.5 h-3.5 text-zinc-400 animate-pulse" />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 border-t border-white/[0.06] bg-[#09090b] flex items-center justify-between text-[11px] text-zinc-500 font-mono">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="kbd-badge text-[9px] mr-1">↑↓</kbd> Navigate
            </span>
            <span>
              <kbd className="kbd-badge text-[9px] mr-1">↵</kbd> Select
            </span>
          </div>
          <div>Agency OS Command Center</div>
        </div>
      </div>
    </div>
  );
};
