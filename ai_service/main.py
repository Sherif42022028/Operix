from fastapi import FastAPI, HTTPException, Header, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List

from ai_service.services.vanna_copilot import VannaCopilot
from ai_service.services.rag_service import LlamaIndexRAGService
from ai_service.services.crew_manager import CrewAIAgentManager
from ai_service.services.whisper_transcriber import FasterWhisperTranscriber
from ai_service.services.automation_engine import AutomationEngine

app = FastAPI(
    title="Agency OS AI Microservice",
    description="Python FastAPI engine powering Text-to-SQL (Vanna), Document RAG (LlamaIndex), Autonomous Agents (CrewAI), and Speech-to-Text (Faster-Whisper).",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Instantiate AI engines
vanna_copilot = VannaCopilot()
rag_service = LlamaIndexRAGService()
crew_manager = CrewAIAgentManager()
whisper_transcriber = FasterWhisperTranscriber()
automation_engine = AutomationEngine()

# Input Models
class CopilotQueryRequest(BaseModel):
    question: str
    agency_id: str

class RAGSearchRequest(BaseModel):
    query: str
    agency_id: str
    user_role: Optional[str] = "TEAM"

class ProposalRequest(BaseModel):
    agency_id: str
    lead_name: str
    company: str
    budget: float
    requirements: str

class TranscribeRequest(BaseModel):
    agency_id: str
    title: str
    transcript_text: str
    project_id: Optional[str] = None

class AutomationTriggerRequest(BaseModel):
    agency_id: str
    event_type: str
    payload: dict

# API Endpoints
@app.get("/health")
def health_check():
    return {"status": "HEALTHY", "service": "Agency OS AI Microservice", "version": "1.0.0"}

@app.post("/api/v1/copilot/text2sql")
def execute_text2sql(req: CopilotQueryRequest):
    """Vanna.ai Text-to-SQL endpoint scoped strictly by agency_id"""
    try:
        return vanna_copilot.execute_query(req.question, req.agency_id)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/v1/copilot/rag")
def search_documents(req: RAGSearchRequest):
    """LlamaIndex RAG document search endpoint with RBAC enforcement"""
    try:
        return rag_service.search_documents(req.query, req.agency_id, req.user_role)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/v1/agents/pm-alert")
def trigger_pm_agent(agency_id: str, project_id: Optional[str] = None):
    """CrewAI AI Project Manager Agent proactive delay alert generator"""
    try:
        return crew_manager.run_project_manager_agent(agency_id, project_id)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/v1/agents/proposal")
def generate_proposal(req: ProposalRequest):
    """CrewAI AI Sales Agent proposal generator"""
    try:
        return crew_manager.run_sales_proposal_agent(
            req.agency_id, req.lead_name, req.company, req.budget, req.requirements
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/v1/transcribe")
def process_transcript(req: TranscribeRequest):
    """Faster-Whisper audio transcript summary & action item extractor"""
    try:
        return whisper_transcriber.process_audio_transcript(
            req.agency_id, req.title, req.transcript_text, req.project_id
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/v1/automations/trigger")
def trigger_automation(req: AutomationTriggerRequest):
    """Event-driven automation engine endpoint"""
    try:
        return automation_engine.trigger_event(req.agency_id, req.event_type, req.payload)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
