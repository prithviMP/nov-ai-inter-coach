## Project Requirements Document: AI Tech Interview Coach

**Document Version:** 1.0 (MVP)

**Target Stack:** Next.js (Frontend) | FastAPI (Backend) | Groq Cloud API (LLM Inference)

---

### 1. Executive Summary & Product Vision

The **AI Tech Interview Coach** is a lightweight, low-latency technical interview preparation platform. Users select a core technical domain (DSA, Low-Level Design, High-Level Design, or General Tech) and a difficulty tier (Easy, Medium, Hard). Leveraging Groq's ultra-fast LPU inference engine, the platform dynamically generates tailored interview questions, tracks user responses, and provides structured, rubric-based feedback.

#### Core Objectives

* **Sub-second Question Generation:** Utilize Groq's high-throughput models to eliminate loading friction.
* **Domain-Specific Structuring:** Deliver tailored prompt templates for coding problems (DSA), object-oriented schemas (LLD), architecture prompts (HLD), and conceptual trivia/debugging (General Tech).
* **Zero-Bloat MVP:** Focus on an immediate, frictionless "Select → Practice → Evaluate" loop without requiring complex user onboarding for v1.

---

### 2. System Architecture & Tech Stack

| Layer | Technology | Role & Justification |
| --- | --- | --- |
| **Frontend** | **Next.js (App Router)** | React Server Components for initial shell, Tailwind CSS + shadcn/ui for clean workspace layout, Monaco Editor (for DSA/LLD code), and Markdown/Mermaid.js rendering (for HLD). |
| **Backend** | **FastAPI (Python 3.11+)** | Asynchronous request handling (`async/await`), strict request/response validation via Pydantic v2, and native streaming support via SSE. |
| **AI Inference** | **Groq Cloud API** | Primary model: `openai/gpt-oss-120b` (~500 tokens/sec) for complex HLD/LLD reasoning and evaluation; fallback/fast model: `openai/gpt-oss-20b` (~1000 tokens/sec) for rapid DSA/trivia generation. |
| **State / Storage** | **LocalStorage (MVP) / PostgreSQL (v2)** | Session history stored client-side in v1 to avoid auth bottlenecks, with schema readiness for Supabase/PostgreSQL in v2. |

---

### 3. Functional Requirements

#### 3.1 Topic & Difficulty Selection

* **Supported Domains:**
1. **Data Structures & Algorithms (DSA):** Arrays, Trees, Graphs, Dynamic Programming, Sliding Window, etc.
2. **Low-Level Design (LLD):** Class diagrams, SOLID principles, Design Patterns (e.g., Parking Lot, Rate Limiter, Vending Machine).
3. **High-Level Design (HLD):** Distributed systems, scalability, caching, database sharding (e.g., Design YouTube, Distributed Key-Value Store).
4. **General Tech & Core CS:** Operating Systems, DBMS, Computer Networks, Language-specific internals (Python, JS, Java, Go).


* **Difficulty Tiers:** `Easy`, `Medium`, `Hard`—controlling problem constraints, edge-case depth, and expected system scale.
* **Custom Sub-topic Input (Optional):** A free-text field allowing users to narrow scope (e.g., *"DSA + Hard + Graph Shortest Path"*).

#### 3.2 Dynamic Question Generation

* **Structured Output:** The backend enforces JSON Schema via Groq's Structured Outputs so the UI reliably parses sections.
* **Question Anatomy:**
* **Title & Metadata:** Topic, difficulty badge, estimated time to solve.
* **Problem Statement:** Clear prompt with business context (for LLD/HLD) or input/output constraints (for DSA).
* **Hints (Progressive Disclosure):** 2–3 hidden hints the user can reveal one by one without spoiling the solution.
* **Follow-up Triggers:** 2 real-world interviewer follow-up questions (e.g., *"How does your HLD handle a 10x traffic spike?"*).



#### 3.3 Interactive Answer Workspace

* **Adaptive Input Area:**
* **DSA / LLD:** Embedded code editor supporting syntax highlighting (Python, Java, C++, TypeScript) and boilerplates.
* **HLD / General Tech:** Rich Markdown editor with structured prompts (Requirements, API Design, Data Model, Bottlenecks).


* **"Ask for a Hint" / "Clarify Requirements":** A lightweight side-chat where the AI acts as a real interviewer—answering clarifying questions without giving away the answer.

#### 3.4 AI Evaluation & Rubric Feedback

Upon submitting an answer, the backend streams a structured critique containing:

1. **Score (1–10)** and **Hire / No-Hire Signal** calibrated to the chosen difficulty.
2. **Strengths & Gaps:** What the candidate nailed vs. missed edge cases or bottlenecks.
3. **Complexity / Trade-off Analysis:** Time/Space complexity (DSA) or CAP theorem/latency trade-offs (HLD).
4. **Reference Solution:** Optimal code or architectural breakdown.

---

### 4. API Specification (FastAPI)

#### `POST /api/v1/questions/generate`

Generates a structured interview problem based on user parameters.

* **Request Body (Pydantic):**
```json
{
  "topic": "HLD",
  "difficulty": "Hard",
  "subtopic": "Distributed Rate Limiter",
  "previous_titles": ["Design URL Shortener"]
}

```


* **Response Body:**
```json
{
  "question_id": "uuid-v4",
  "title": "Design a Global Distributed Rate Limiter",
  "difficulty": "Hard",
  "estimated_minutes": 45,
  "problem_statement": "Design a rate-limiting service capable of handling 1M requests/sec across multiple regions...",
  "constraints": ["Latency overhead < 2ms", "Eventual vs strict consistency trade-offs"],
  "hints": [
    "Consider token bucket vs. sliding window log algorithms.",
    "How will you prevent race conditions in Redis?"
  ],
  "follow_ups": [
    "What happens if the Redis cluster partitions?"
  ]
}

```



#### `POST /api/v1/answers/evaluate` (Streaming SSE)

Accepts the user's solution and streams real-time evaluation feedback.

* **Request Body:**
```json
{
  "question_id": "uuid-v4",
  "problem_statement": "...",
  "user_solution": "...",
  "language": "python"
}

```


* **Response:** `text/event-stream` yielding Markdown chunks of the rubric evaluation.

#### `POST /api/v1/interview/clarify`

Handles mid-interview clarifying questions in character.

---

### 5. Non-Functional Requirements & Guardrails

* **Security:** The `GROQ_API_KEY` must reside strictly in FastAPI's `.env` file (`pydantic-settings`). Never expose the key to the Next.js client bundle.
* **Rate Limiting & Cost Control:**
* Implement IP-based rate limiting (`slowapi` in FastAPI) to stay within Groq's RPM / TPM ceilings.
* Leverage Groq's automatic prompt caching on `openai/gpt-oss-120b` by keeping system prompts static at the start of the message array (50% discount on cached input tokens).


* **Latency Targets:**
* Question generation: **< 1.5 seconds** end-to-end.
* Evaluation first-token latency (TTFT): **< 500 ms**.


* **Prompt Injection Defense:** Wrap user-submitted code/answers in explicit XML delimiters (`<candidate_solution>...</candidate_solution>`) so user text cannot override evaluation rubrics.

---

### 6. Phased Rollout Roadmap

1. **Phase 1: Core Loop (Week 1)**
* Set up FastAPI project with Groq Python SDK (`groq`) and Pydantic schemas.
* Build Next.js topic/difficulty selector and split-screen workspace.
* Implement `/generate` and `/evaluate` endpoints.


2. **Phase 2: Interviewer Realism (Week 2)**
* Add progressive hint reveals and `/clarify` interviewer Q&A chat.
* Add `previous_titles` deduplication so users never get repeat questions in a session.
* Store past attempts and scores in browser `localStorage`.


3. **Phase 3: Persistence & Sandbox (Week 3+)**
* Add user authentication (NextAuth / Clerk) and PostgreSQL history.
* Integrate code execution sandbox (e.g., Judge0 or Piston) to run DSA test cases before AI review.