# ResearchForge
### Multi-Agent AI Research and Security Evaluation System

ResearchForge is an AI-powered multi-agent research automation platform designed to automate research planning, information retrieval, report generation, and quality evaluation.

It uses specialised AI agents that collaborate through a LangGraph workflow to produce structured research reports with automated evaluation, validation, and iterative improvement.

## Key Features

- **Automated Research Planning:** Generates structured research plans from user queries.
- **Intelligent Information Retrieval:** Collects relevant research sources using Tavily.
- **Multi-Stage Report Generation:** Generates comprehensive reports using an OpenAI language model.
- **AI-Powered Evaluation:** Evaluates reports based on relevance, coverage, source quality, evidence quality, and technical depth.
- **Automated Report Validation:** Performs structural and citation checks using Python.
- **Iterative Improvement:** Uses feedback and conditional routing to improve reports, with a maximum of three research cycles.
- **Backend API:** Provides research functionality through FastAPI.
- **Database Infrastructure:** PostgreSQL and Redis are configured for upcoming persistent storage and caching integration.

## System Architecture

ResearchForge consists of five specialised AI agents and an independent Python-based validator.

| Component | Responsibility |
|---|---|
| Planner Agent | Creates a structured research plan |
| Search Agent | Retrieves relevant information using Tavily |
| Writer Agent | Generates structured research reports |
| Evaluator Agent | Evaluates report quality using Groq |
| Report Validator | Checks report structure and citations |
| Orchestrator Agent | Makes approval or revision decisions |

### Workflow

```mermaid
flowchart TD
    A([START]) --> B[Initialize Research]
    B --> C[Planner Agent]
    C --> D[Search Agent]
    D --> E[Writer Agent]
    E --> F[Quality Checks]
    F --> G[Evaluator Agent]
    F --> H[Python Report Validator]
    G --> I[Orchestrator Agent]
    H --> I
    I --> J{Decision}
    J -->|APPROVE| K{Validation Passed?}
    K -->|Yes| L[Finalize Research]
    K -->|No| M[Complete with Warnings]
    J -->|REVISE| N[Iteration Counter]
    N --> O{Maximum 3 Iterations?}
    O -->|No| P[Update Feedback]
    P --> C
    O -->|Yes| M
    L --> Q([END])
    M --> Q
```

## Technology Stack

| Category | Technologies |
|---|---|
| Programming Language | Python |
| Agent Framework | LangChain, LangGraph |
| LLM Providers | OpenAI API, Groq API |
| Search | Tavily |
| Backend | FastAPI |
| Data Validation | Pydantic |
| Frontend (planned) | React, TypeScript, Vite |
| Database | PostgreSQL, pgvector |
| Caching | Redis |
| Containerisation | Docker |

## Project Structure

```text
ResearchForge/
│
├── agents/
│   ├── planner.py
│   ├── search.py
│   ├── writer.py
│   ├── evaluator.py
│   ├── orchestrator.py
│   └── llm_config.py
│
├── graph/
│   ├── workflow.py
│   └── state.py
│
├── security/
│   ├── input_guard.py
│   └── report_validator.py
│
├── database/
│   ├── postgres.py
│   ├── redis_client.py
│   └── models.py
│
├── api/
│   └── api.py
│
├── docker-compose.yml
├── .env
├── requirements.txt
└── README.md
```

*Note: The structure above represents the main project modules; individual filenames may vary as development continues.*

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/ResearchForge.git
cd ResearchForge
```

### 2. Create a Virtual Environment

```bash
uv venv
```

Activate it on Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

### 3. Install Dependencies

If the project uses `requirements.txt`:

```bash
uv pip install -r requirements.txt
```

### 4. Configure Environment Variables

Create a `.env` file in the project root:

```env
GROQ_API_KEY=your_groq_api_key
OPENAI_API_KEY=your_openai_api_key
TAVILY_API_KEY=your_tavily_api_key

DATABASE_URL=postgresql://researchforge:your_password@localhost:5432/researchforge
REDIS_URL=redis://localhost:6379/0
```

Use your own API keys and keep `.env` out of version control.

### 5. Start Database Services

Make sure Docker Desktop is running.

```bash
docker compose up -d
```

### 6. Start the FastAPI Backend

```bash
uvicorn api.api:app --reload
```

The backend will be available at:

`http://127.0.0.1:8000`

Interactive API documentation:

`http://127.0.0.1:8000/docs`

## API Usage

ResearchForge exposes a research endpoint through FastAPI.

**Endpoint:** `POST /research`

Submit a research query using the request schema displayed in Swagger UI.

A successful execution returns a JSON response containing:

```json
{
  "status": "completed",
  "decision": "APPROVE",
  "report": "Generated research report...",
  "sources": 12,
  "iteration": 1,
  "max_iterations": 3,
  "validation_passed": true,
  "validation_issues": []
}
```

The above is an illustrative response structure.

## Current Development Status

**Completed:**
- Multi-agent architecture using LangGraph.
- Research planning and Tavily-based information retrieval.
- Three-stage report generation.
- AI-powered evaluation and report validation.
- Iterative workflow and orchestration.
- FastAPI backend.
- PostgreSQL and Redis connectivity setup.

**In Progress:**
- PostgreSQL persistent storage integration.
- Redis caching integration.
- pgvector semantic retrieval.
- React and TypeScript frontend.
- Advanced security testing using PyRIT.
- Complete application deployment.

## Future Scope

- Develop an interactive frontend for research submission and report visualisation.
- Implement persistent research history and semantic retrieval.
- Strengthen source verification and evidence evaluation.
- Perform adversarial security testing against prompt injection and unsafe model behaviour.
- Deploy the complete application.

