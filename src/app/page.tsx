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
    alert(`✨ [عرض سعر جديد] تم فتح مسودة عرض سعر للوكالة ${currentAgency.name}`);
  };

  return (
    <div className="flex min-h-screen bg-[#09090b] selection:bg-zinc-800 selection:text-zinc-100 font-sans">
      {/* 1. Executive Sidebar */}
      <Sidebar
        currentAgency={currentAgency}
        agencies={mockAgencies}
        onAgencyChange={setCurrentAgency}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Container */}
      <main className="flex-1 mr-64 p-8 max-w-7xl mx-auto w-full space-y-8">
        {/* 2. Top CommandBar */}
        <CommandBar currentAgency={currentAgency} onNewProposal={handleNewProposal} />

        {/* 3. Generous Whitespace Dashboard Stats */}
        <DashboardStats currentAgency={currentAgency} />

        {/* 4. Structured UI AI Copilot Console (Zero Raw JSON) */}
        <AiCopilotConsole currentAgency={currentAgency} />

        {/* 5. Executive CRM Sales Pipeline */}
        <CrmPipeline currentAgency={currentAgency} />

        {/* 6. Projects & CrewAI Agents Split Grid */}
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
