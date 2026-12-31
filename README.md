# TicketAI — AI-Powered IT Support Ticket Classifier

![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Pydantic](https://img.shields.io/badge/Pydantic-E92063?logo=pydantic&logoColor=white)
![OpenRouter](https://img.shields.io/badge/OpenRouter-LLM%20Integration-blue)

## Overview

TicketAI is a full-stack AI-powered application designed to automate the initial classification and triage of IT support tickets.

The application uses a Large Language Model (LLM) to analyse natural language descriptions of technical issues, determine their category and priority, recommend an appropriate support team, and generate a suggested response.

Validated classifications are stored in a SQLite database, allowing users to retrieve and review previously submitted tickets through a React-based interface.

The project explores practical AI engineering concepts, including LLM integration, prompt engineering, structured output validation, automated evaluation and performance benchmarking against a traditional rule-based classifier.

## Features

- AI-powered IT support ticket classification
- Automatic priority assignment
- Intelligent support team routing
- AI-generated ticket summaries and suggested responses
- Structured JSON output generation
- Input and output validation using Pydantic
- Persistent ticket storage using SQLite
- Ticket history with detailed record views
- REST API built with FastAPI
- Responsive React frontend
- Automated AI evaluation pipeline
- Rule-based classification baseline
- Separate application and evaluation databases
- API error and rate-limit handling

## Technology Stack

| Technology | Purpose |
|---|---|
| Python | Backend development and evaluation |
| FastAPI | REST API development |
| React | Frontend user interface |
| Vite | Frontend development and build tooling |
| SQLite | Persistent ticket storage |
| SQL | Database creation and queries |
| OpenRouter | LLM API integration |
| Pydantic | Structured output validation |
| HTTPX | HTTP communication |
| Python-dotenv | Environment variable management |
| CSS | Frontend styling |
| Git and GitHub | Version control and feature branching |

## System Architecture

```mermaid
flowchart TD
    U[User] --> F[React Frontend]
    F --> A[FastAPI Backend]

    A --> I[Input Validation]
    I --> P[System Prompt and Ticket Description]
    P --> L[OpenRouter LLM API]
    L --> V[Pydantic Output Validation]

    V -->|Valid Output| D[(SQLite Database)]
    V -->|Invalid Output| E[Error Response]

    D --> R[Classification Response]
    R --> F
    E --> F

    F -->|GET /tickets| H[Ticket History Endpoint]
    H --> D
    D --> H
    H --> F
```

The frontend communicates exclusively with the FastAPI backend. The backend manages AI requests, validation, database operations and error handling.

Tickets are only persisted after the AI-generated response successfully passes schema validation.

API credentials are stored on the backend using environment variables and are never exposed to the frontend.

## Ticket Classification

TicketAI classifies support tickets into six categories.

| Category | Assigned Team |
|---|---|
| Network | Network Support |
| Hardware | IT Support |
| Software | Application Support |
| Database | Database Administration |
| Security | Security Operations |
| Other | IT Support |

The application also assigns one of four priority levels.

| Priority | Description |
|---|---|
| Critical | Widespread outage or active serious security incident |
| High | Major disruption to business operations |
| Medium | Significant issue affecting an individual user |
| Low | Minor issue or general request |


## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/DenisMiculescu/TicketAI.git
cd TicketAI
```

### 2. Configure the Backend

Navigate to the backend directory.

```bash
cd backend
```

Create a Python virtual environment.

```bash
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Alternatively, on macOS or Linux:

```bash
source venv/bin/activate
```

Install the required dependencies.

```bash
python -m pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend directory.

```env
OPENROUTER_API_KEY=your_api_key_here
OPENROUTER_MODEL=openrouter/free
```

An API key can be obtained from [OpenRouter](https://openrouter.ai/).

Never commit your API key or `.env` file to GitHub.

### 4. Start the Backend

```bash
python -m uvicorn main:app --reload
```

The backend will be available at:

- API: http://127.0.0.1:8000
- Swagger documentation: http://127.0.0.1:8000/docs

### 5. Start the Frontend

Open a separate terminal from the project root.

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at:

http://localhost:5173

## API Documentation

### Analyse a Support Ticket

**Endpoint:** `POST /tickets/analyse`

Example request:

```json
{
  "description": "All employees are unable to access the production database."
}
```

Example response:

```json
{
  "description": "All employees are unable to access the production database.",
  "classification": {
    "category": "Database",
    "priority": "Critical",
    "team": "Database Administration",
    "summary": "Production database outage affecting all employees.",
    "suggested_response": "This issue should be escalated to the database administration team for immediate investigation."
  }
}
```

The example illustrates the expected response structure. Generated summaries and suggested responses may vary between requests.

## AI Evaluation and Benchmarking

An automated evaluation pipeline was developed to measure classification accuracy, request reliability and response latency.

The evaluation dataset contains 20 manually labelled synthetic IT support tickets covering six categories and four priority levels.

Each AI-generated classification is compared against the expected category, priority and assigned support team.

A deterministic rule-based classifier was also implemented using Python keyword matching and predefined priority rules.

Both approaches were evaluated using the same dataset.

### Evaluation Results

| Metric | LLM Classifier | Rule-Based Classifier |
|---|---:|---:|
| Category accuracy | 100% | 100% |
| Priority accuracy | 90% | 95% |
| Team accuracy | 100% | 100% |
| Exact match accuracy | 90% | 95% |
| End-to-end accuracy | 90% | 95% |
| Request success rate | 100% | 100% |
| Average response time | 7.42 seconds | Below displayed precision |

Exact match accuracy measures the percentage of successfully processed tickets where the category, priority and assigned team are all correct.

The LLM correctly classified all three fields for 18 out of 20 tickets, while the rule-based classifier correctly classified 19 out of 20.

### Key Findings

- Both classifiers achieved 100% category and team accuracy on the initial dataset.
- The rule-based classifier achieved five percentage points higher exact match accuracy.
- Local rule-based classification was considerably faster than classification through an external LLM API.
- The LLM provides additional functionality through natural language summaries and suggested responses.
- The results demonstrate that AI is not necessarily the most effective solution for every classification task.

### Running the Evaluation

Start the FastAPI backend before running the AI evaluation.

From the backend directory, with the virtual environment activated:

```bash
python evaluation/evaluate.py
```

Run the rule-based baseline:

```bash
python evaluation/baseline.py
```

Compare both approaches:

```bash
python evaluation/compare.py
```

The evaluation scripts generate JSON reports containing performance metrics and individual predictions.

## Limitations

- The evaluation dataset contains only 20 synthetic support tickets.
- The rule-based classifier was developed with knowledge of the evaluation dataset, potentially favouring its performance.
- OpenRouter's free model router may select different models, affecting reproducibility.
- External API availability and rate limits may affect application reliability.
- The quality of generated summaries and suggested responses has not been formally evaluated.
- AI-generated classifications should be reviewed by support staff before being used for operational decisions.