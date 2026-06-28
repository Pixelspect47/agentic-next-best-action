# NextBestAI – Intelligent Next Best Action Platform

> **An Agentic AI enterprise platform transforming unstructured customer interactions and enterprise knowledge into actionable, data-driven revenue recommendations using LangGraph-based multi-agent orchestration.**

---

## Overview

### The Problem
Enterprise sales teams struggle with fragmented customer data, complex sales playbooks, and manual decision-making. Meeting transcripts and customer emails often contain critical buying signals, pricing hesitations, and security objections that go unaddressed, delaying deal cycles and risking lost revenue.

### The Next Best Action (NBA) Solution
**NextBestAI** automates revenue intelligence by analyzing raw customer meeting transcripts, retrieving relevant enterprise sales playbooks and SOC2 compliance guides, evaluating deal risks, and synthesizing executive-ready recommendations.

### Why Multi-Agent Architecture?
Traditional single-prompt LLM chatbots provide generic responses without deterministic execution guarantees. NextBestAI uses a **Planner-based Multi-Agent Architecture** powered by **LangGraph**. Each specialized agent performs a discrete business task operating on a shared, stateful computational DAG (`AgentState`), ensuring auditable reasoning, grounded RAG citations, and repeatable strategic outcomes.

---

## Features

- **Multi-Agent Decision Engine**: 8 specialized execution agents coordinated via LangGraph orchestration.
- **Enterprise RAG Pipeline**: Ingests internal sales playbooks and SOC2 security compliance guides for grounded evidence retrieval.
- **Real-Time Execution Observability**: Live monitoring of DAG node transitions, state updates, and agent thinking timelines.
- **Business Reasoning Hub**: Central synthesis node generating executive-level strategic insights.
- **Risk & Opportunity Detection**: Automated evaluation of deal blockers, pricing hesitations, and expansion opportunities.
- **Executive Strategy Cards**: Recommendations scored with confidence percentages, priority badges, timelines, and owners.
- **Human-in-the-Loop Review**: Human review gates to Accept or Reject AI recommendations before execution.
- **Light & Dark Theme Support**: First-class enterprise theme switching with smooth 300ms transitions.

---

## Architecture & Workflow

```
[ Customer Interaction Input ]
             │
             ▼
[ LangGraph Orchestrator (Planner) ]
             │
             ├──► 1. Interaction Analysis Agent  (Intent Signal Extraction)
             ├──► 2. Knowledge Retrieval Agent    (RAG Engine Query)
             ├──► 3. Customer Context Agent       (CRM State Lookup)
             ├──► 4. Business Reasoning Agent     (Orchestrator Synthesis Hub)
             ├──► 5. Risk & Opportunity Agent    (Deal Evaluation)
             ├──► 6. Next Best Action Generator   (Decision Scoring)
             ├──► 7. Explanation Agent           (Audit Trail & Evidence Citations)
             └──► 8. Memory & Persistence Agent   (State Checkpointing)
             │
             ▼
[ Executive Dashboard & Review Gate ]
```

### Component Responsibilities

| Agent Node | Responsibility |
| :--- | :--- |
| **01. Interaction Analysis** | Parses unstructured text, extracts buying signals, intent indicators, and pain points. |
| **02. Knowledge Retrieval** | Queries internal RAG corpus for relevant sales playbooks and compliance documentation. |
| **03. Customer Context** | Fetches CRM account tier, current pipeline stage, and historical deal context. |
| **04. Business Reasoning** | Synthesizes extracted signals and retrieved knowledge into core business strategy. |
| **05. Risk & Opportunity** | Evaluates deal risks (e.g. price sensitivity) and growth expansion opportunities. |
| **06. NBA Generator** | Generates prioritized, actionable recommendations with confidence scores. |
| **07. Explanation** | Attaches audit trails, reasoning traces, and expandable evidence citations. |
| **08. Memory & Persistence** | Persists state checkpoints and human review decisions across sessions. |

---

## Tech Stack

### Frontend
- **Framework**: React 18 (Vite)
- **Styling**: Tailwind CSS v3 (Clean Enterprise Design Tokens)
- **Icons**: Lucide React
- **HTTP Client**: Axios

### Backend & AI Engine
- **Framework**: FastAPI (Python 3.x)
- **Server**: Uvicorn ASGI
- **Agent Orchestration**: LangGraph
- **LLM Integration**: LangChain / OpenAI / Gemini API
- **RAG Architecture**: Custom Vector Retrieval Engine (Ingesting JSON & Text playbooks)
- **State Management**: In-Memory & File Checkpointing (`AgentState`)

---

## Folder Structure

```
next-best-action-platform/
├── backend/
│   ├── app/
│   │   ├── agents/            # 8 specialized agent implementations
│   │   ├── graph/             # LangGraph DAG workflow definition & compilation
│   │   ├── rag/               # Document loader & vector store retrieval engine
│   │   ├── state/             # Shared AgentState TypedDict definition
│   │   └── main.py            # FastAPI application routes & CORS setup
│   ├── data/                  # Enterprise RAG knowledge corpus (Playbooks & SOC2)
│   └── requirements.txt       # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── components/        # Dashboard cards, progress panels, strategy components
│   │   ├── services/          # Axios API communication services
│   │   ├── App.jsx            # Main dashboard layout assembly
│   │   ├── index.css          # Design system CSS tokens & theme overrides
│   │   └── main.jsx           # React entry point
│   ├── tailwind.config.js     # Tailwind CSS configuration (darkMode: 'class')
│   └── package.json           # Frontend dependencies
└── README.md
```

---

## Installation & Setup

### Prerequisites
- Python 3.10+ installed
- Node.js 18+ installed

### 1. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Create a virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install required packages
pip install -r requirements.txt

# Set your API Key (e.g. OpenAI or Gemini)
# On Windows PowerShell:
$env:OPENAI_API_KEY="your-api-key-here"
# On macOS/Linux:
export OPENAI_API_KEY="your-api-key-here"

# Start the FastAPI server
python app/main.py
```
*Backend runs locally on `http://localhost:8000`*

### 2. Frontend Setup
```bash
# Open a new terminal and navigate to frontend directory
cd frontend

# Install packages
npm install

# Start the Vite development server
npm run dev
```
*Frontend runs locally on `http://localhost:3000`*

---

## Usage Guide

1. Open `http://localhost:3000` in your browser.
2. Select or enter a **Customer Account Name** (e.g. *Acme Corp*).
3. Select the current **CRM Pipeline Stage** (e.g. *Product Demo*).
4. Paste customer meeting notes or click **Load Hackathon Sample Scenario**.
5. Click **Run Multi-Agent Decision Engine**.
6. Monitor live execution across the 8 agent nodes.
7. Review executive business reasoning, deal risks, and recommended actions.
8. Click **Accept** or **Reject** on recommendations to test Human-in-the-Loop review.
9. Toggle between **Light Mode** and **Dark Mode** using the top header button.

---

## Screenshots

*(Add your recorded demo screenshots below)*

| Component | Preview Placeholder |
| :--- | :--- |
| **Main Dashboard** | ![Dashboard Placeholder](https://via.placeholder.com/800x400?text=NextBestAI+Dashboard+Overview) |
| **Agent Workflow Panel** | ![Workflow Placeholder](https://via.placeholder.com/800x400?text=LangGraph+Multi-Agent+Orchestration) |
| **Recommendation Cards** | ![Recommendations Placeholder](https://via.placeholder.com/800x400?text=Executive+Next+Best+Action+Cards) |
| **Dark Theme** | ![Dark Mode Placeholder](https://via.placeholder.com/800x400?text=Enterprise+Dark+Mode+Theme) |

---

## Example Workflow Scenario

### Input Interaction
```text
Customer: Acme Corp
Summary: The customer liked the demo. They are interested in the Enterprise Plan. They are concerned about pricing. They requested SOC2 security documentation. They plan to make a decision next week.
```

### Multi-Agent Processing Trace
1. **Interaction Analysis Agent**: Extracts intent signals (`SOC2 Request`, `Pricing Concern`, `Enterprise Interest`).
2. **Knowledge Retrieval Agent**: Retrieves SOC2 compliance guides and Enterprise pricing playbook chunks.
3. **Customer Context Agent**: Identifies Enterprise Prospect status with $50k/year ARR potential.
4. **Business Reasoning Agent**: Synthesizes strategy: clear security audit blocker to protect deal velocity.
5. **Risk & Opportunity Agent**: Flags high price sensitivity risk & enterprise multi-department upsell opportunity.
6. **NBA Generator**: Recommends: *"Dispatch SOC2 Compliance Packet & Offer Executive Pricing Sync"*.
7. **Explanation Agent**: Attaches expandable evidence citations from internal knowledge files.
8. **Memory Agent**: Saves thread execution state for auditable review.

---

## Key Design Decisions

- **Why LangGraph?**: LangGraph provides cyclic graph orchestration with stateful persistence, essential for complex agent interactions beyond simple linear chains.
- **Why Specialized Agents?**: Breaking tasks into dedicated nodes guarantees predictable behavior, localized prompts, and clear debugging observability.
- **Why Explainability First?**: Enterprise decision-makers demand audit trails. Every recommendation includes confidence scores, strategic impact rationale, and RAG citations.
- **Why RAG Integration?**: Ingesting proprietary playbooks ensures recommendations strictly follow company policies rather than hallucinating generic advice.

---

## Future Enhancements

- **Dynamic Planner Routing**: Real-time conditional branching based on live LLM intent evaluation.
- **Native CRM Integrations**: Bi-directional syncing with Salesforce and HubSpot.
- **Collaboration Webhooks**: Automated dispatch of accepted actions to Slack and Microsoft Teams.
- **Executive Analytics Dashboard**: Aggregate reporting on team acceptance rates and deal acceleration metrics.
- **Multi-Tenant Architecture**: Role-based access control (RBAC) for enterprise teams.

---

<p align="center">
  <b>NextBestAI</b> • Built for Enterprise Sales Intelligence
</p>
