# 🚀 Operix — Enterprise Agency OS & Multi-Tenant AI Platform

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Python](https://img.shields.io/badge/Python-3.11-3776ab?style=for-the-badge&logo=python)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.110-009688?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon_Serverless-4169e1?style=for-the-badge&logo=postgresql)](https://neon.tech/)

---

### 📌 Summary / ملخص المشروع
**Operix** is an Enterprise SaaS Agency OS powered by multi-tenancy and row-level security (RLS). It combines a high-performance UI built with Next.js 15 and an AI microservice engine (Python/FastAPI) offering Natural Language Text-to-SQL querying, Semantic Contract RAG search, and Autonomous AI Agents for project monitoring and proposal generation.

**Operix** هي نظام تشغيل ذكي ومتقدم للشركات والوكالات البرمجية (Enterprise SaaS Agency OS)، يعتمد على معمارية متعددة المستأجرين (Multi-Tenancy) وعزل تام للبيانات على مستوى الأسطر (RLS). يدمج النظام بين واجهة مستخدم فاخرة مبنية بـ Next.js 15 ومحرك ذكاء اصطناعي مكتوب بـ Python/FastAPI يوفر استعلامات قواعد البيانات بلغة طبيعية (Text-to-SQL)، بحثاً دلالياً في العقود (RAG)، ووكلاء ذكاء اصطناعي مستقلين لمراقبة المشاريع وتوليد عروض المبيعات.

---

### 🌐 Official Project Links / روابط المشروع
* 🔗 **Live Demo / المعاينة الحية**: [https://operix-alpha.vercel.app/](https://operix-alpha.vercel.app/)
* 💻 **GitHub Repository / الكود المصدري**: [https://github.com/Sherif42022028/Operix](https://github.com/Sherif42022028/Operix)

---

### ✨ Key Features / أبرز المميزات التقنية

* 🎨 **Bento Grid & ⌘K Command Palette**:
  - Dark mode glassmorphic UI layout built for agency scalability.
  - Instant keyboard-first command palette (`⌘K / Ctrl+K`) for rapid navigation and search.
* 📊 **Drag & Drop CRM Pipeline**:
  - Interactive deal flow tracking with real-time optimistic updates and micro-toast feedback.
* 🧠 **Vanna Text-to-SQL Engine**:
  - Converts natural language queries into executable, optimized SQL statements over Neon PostgreSQL.
* 📜 **LlamaIndex RAG & Vector Search**:
  - Semantic document indexing, contract analysis, meeting minutes search powered by `pgvector`.
* 🤖 **CrewAI Multi-Agent System**:
  - Autonomous agents for proactive project risk detection and automated sales proposal creation.
* 🔒 **Multi-Tenant Row-Level Security (RLS)**:
  - Strict tenant data isolation enforced directly at the database engine level.

---

### 🛠️ Architecture & Tech Stack / البنية الهندسية

```text
[ Frontend Layer ]
├── Next.js 15 (App Router) + React 19 + TypeScript
├── TailwindCSS + Lucide Icons + Bento Layout System
└── Modern Custom Design Tokens & Keyboard Shortcuts (⌘K)

[ AI & Backend Microservices ]
├── Python 3.11 + FastAPI Engine
├── Vanna.ai (Text-to-SQL Natural Language Queries)
├── LlamaIndex + pgvector (Vector RAG Engine)
├── CrewAI Framework (Autonomous Multi-Agents System)
└── Faster-Whisper (Audio Transcription & Speech-to-Text)

[ Database & Cloud Infrastructure ]
├── Neon PostgreSQL (Serverless DB with RLS Policies)
└── Vercel Global Edge Deployment
```

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js 18+
- Python 3.11+
- PostgreSQL / Neon connection URI

### Frontend Setup
```bash
# Install dependencies
npm install

# Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to view the application.

### AI Engine Setup
```bash
# Navigate to AI service directory
cd ai_service

# Install dependencies
pip install -r requirements.txt

# Launch FastAPI server
uvicorn main:app --reload --port 8000
```
