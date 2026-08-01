"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Sidebar } from "@/components/Sidebar";
import { CommandBar } from "@/components/CommandBar";
import { DashboardStats } from "@/components/DashboardStats";
import { AiCopilotConsole } from "@/components/AiCopilotConsole";
import { CrmPipeline } from "@/components/CrmPipeline";
import { ProjectsTable } from "@/components/ProjectsTable";
import { AgentControlPanel } from "@/components/AgentControlPanel";
import { FinanceView } from "@/components/FinanceView";
import { TranscriptsView } from "@/components/TranscriptsView";
import { CommandPalette } from "@/components/CommandPalette";
import { ToastContainer, ToastItem } from "@/components/Toast";
import { Agency } from "@/types";

const mockAgencies: Agency[] = [
  {
    id: "11111111-1111-1111-1111-111111111111",
    name: "Alpha Creative Agency",
    domain: "alphacreative.io",
    plan: "SCALE",
  },
  {
    id: "22222222-2222-2222-2222-222222222222",
    name: "Vertex Media Tech",
    domain: "vertexmedia.com",
    plan: "GROWTH",
  },
];

export default function Home() {
  const [currentAgency, setCurrentAgency] = useState<Agency>(mockAgencies[0]);
  const [activeTab, setActiveTab] = useState("dashboard");

  // Command Palette State
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  // Toast System State
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const addToast = useCallback(
    (message: string, type: "success" | "info" | "warning" | "error" = "info") => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
      setToasts((prev) => [...prev, { id, message, type }]);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Dynamic Document Title based on Active Tab
  useEffect(() => {
    const titles: Record<string, string> = {
      dashboard: "Agency OS | Overview & Command Center",
      copilot: "Agency OS | AI Copilot (Text-to-SQL & RAG)",
      crm: "Agency OS | CRM Pipeline & Lead Flow",
      projects: "Agency OS | Projects & Time Tracking",
      finance: "Agency OS | Financial Analytics & Invoicing",
      transcripts: "Agency OS | AI Transcripts & Meeting RAG",
      agents: "Agency OS | Autonomous AI Agents",
    };
    document.title = titles[activeTab] || "Agency OS | Command Center";
  }, [activeTab]);

  // Global Keyboard Listener for ⌘K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleNewProposal = () => {
    addToast(`✨ Opened proposal draft generator for ${currentAgency.name}`, "info");
  };

  return (
    <div className="flex min-h-screen bg-[#09090b] selection:bg-zinc-800 selection:text-zinc-100 font-sans relative">
      {/* 1. Left Sidebar Navigation */}
      <Sidebar
        currentAgency={currentAgency}
        agencies={mockAgencies}
        onAgencyChange={(agency) => {
          setCurrentAgency(agency);
          addToast(`Active workspace: ${agency.name}`, "info");
        }}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Workspace Container */}
      <main className="flex-1 ml-0 md:ml-60 pt-16 md:pt-6 p-4 md:p-6 max-w-7xl mx-auto w-full space-y-6 min-w-0">
        {/* 2. Command Center Header */}
        <CommandBar
          currentAgency={currentAgency}
          onNewProposal={handleNewProposal}
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
          onShowToast={addToast}
        />

        {/* 3. Dynamic Tabbed Views */}
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            <DashboardStats currentAgency={currentAgency} />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <ProjectsTable currentAgency={currentAgency} />
              </div>
              <div className="lg:col-span-1">
                <AgentControlPanel currentAgency={currentAgency} />
              </div>
            </div>
            <AiCopilotConsole currentAgency={currentAgency} />
          </div>
        )}

        {activeTab === "copilot" && (
          <div className="space-y-6">
            <AiCopilotConsole currentAgency={currentAgency} />
          </div>
        )}

        {activeTab === "crm" && (
          <div className="space-y-6">
            <CrmPipeline currentAgency={currentAgency} onShowToast={addToast} />
          </div>
        )}

        {activeTab === "projects" && (
          <div className="space-y-6">
            <ProjectsTable currentAgency={currentAgency} />
          </div>
        )}

        {activeTab === "finance" && (
          <div className="space-y-6">
            <FinanceView currentAgency={currentAgency} />
          </div>
        )}

        {activeTab === "transcripts" && (
          <div className="space-y-6">
            <TranscriptsView currentAgency={currentAgency} />
          </div>
        )}

        {activeTab === "agents" && (
          <div className="space-y-6">
            <AgentControlPanel currentAgency={currentAgency} />
          </div>
        )}
      </main>

      {/* Global ⌘K Command Palette Modal */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          addToast(`Navigated to ${tab.toUpperCase()}`, "info");
        }}
        onSelectAgency={(agency) => {
          setCurrentAgency(agency);
        }}
        agencies={mockAgencies}
        currentAgency={currentAgency}
        onNewProposal={handleNewProposal}
        onShowToast={addToast}
      />

      {/* Micro-Toast Notification Container */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
