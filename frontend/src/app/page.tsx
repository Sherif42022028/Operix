"use client";

import React, { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { CommandBar } from "@/components/CommandBar";
import { DashboardStats } from "@/components/DashboardStats";
import { AiCopilotConsole } from "@/components/AiCopilotConsole";
import { CrmPipeline } from "@/components/CrmPipeline";
import { ProjectsTable } from "@/components/ProjectsTable";
import { AgentControlPanel } from "@/components/AgentControlPanel";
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
    alert(`✨ [توليد عرض سعر جديد] للوكالة ${currentAgency.name}`);
  };

  return (
    <div className="flex min-h-screen bg-[#09090b]">
      {/* 1. Sidebar Navigation */}
      <Sidebar
        currentAgency={currentAgency}
        agencies={mockAgencies}
        onAgencyChange={setCurrentAgency}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main App Content Container */}
      <main className="flex-1 mr-64 p-8 max-w-7xl mx-auto w-full">
        {/* 2. CommandBar Header */}
        <CommandBar currentAgency={currentAgency} onNewProposal={handleNewProposal} />

        {/* 3. Dashboard KPI Stats */}
        <DashboardStats currentAgency={currentAgency} />

        {/* 4. Glassmorphic AI Copilot Console */}
        <AiCopilotConsole currentAgency={currentAgency} />

        {/* 5. CRM Sales Pipeline */}
        <CrmPipeline currentAgency={currentAgency} />

        {/* 6. Projects & CrewAI Agents Grid */}
        <div className="grid grid-cols-3 gap-8">
          <div className="col-span-2">
            <ProjectsTable currentAgency={currentAgency} />
          </div>
          <div className="col-span-1">
            <AgentControlPanel currentAgency={currentAgency} />
          </div>
        </div>
      </main>
    </div>
  );
}
