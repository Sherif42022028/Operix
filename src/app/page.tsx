"use client";

import React, { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { CommandBar } from "@/components/CommandBar";
import { DashboardStats } from "@/components/DashboardStats";
import { AiCopilotConsole } from "@/components/AiCopilotConsole";
import { CrmPipeline } from "@/components/CrmPipeline";
import { ProjectsTable } from "@/components/ProjectsTable";
import { AgentControlPanel } from "@/components/AgentControlPanel";
import { FinanceView } from "@/components/FinanceView";
import { TranscriptsView } from "@/components/TranscriptsView";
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

  const handleNewProposal = () => {
    alert(`✨ Opened new proposal draft for ${currentAgency.name}`);
  };

  return (
    <div className="flex min-h-screen bg-[#09090b] selection:bg-zinc-800 selection:text-zinc-100 font-sans">
      {/* 1. Left Sidebar Navigation */}
      <Sidebar
        currentAgency={currentAgency}
        agencies={mockAgencies}
        onAgencyChange={setCurrentAgency}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Workspace Container */}
      <main className="flex-1 ml-60 p-6 max-w-7xl mx-auto w-full space-y-6">
        {/* 2. Command Center Header */}
        <CommandBar currentAgency={currentAgency} onNewProposal={handleNewProposal} />

        {/* 3. Dynamic Tabbed Views */}
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            <DashboardStats currentAgency={currentAgency} />
            <div className="grid grid-cols-3 gap-6">
              <div className="col-span-2">
                <ProjectsTable currentAgency={currentAgency} />
              </div>
              <div className="col-span-1">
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
            <CrmPipeline currentAgency={currentAgency} />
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
    </div>
  );
}
