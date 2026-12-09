AI Interview Coach — Project Requirements Document
Dec 9, 2026 · @Prithvi
Overview
AI Interview Coach is a web app that generates tech interview practice questions on demand. The user picks a topic and a difficulty (easy, medium or hard), and the app returns a fresh set of questions produced by an LLM served through the Groq API.
Problem. Candidates preparing for software interviews work from static question banks. Those banks run out, do not adapt to a chosen topic and level, and rarely cover design rounds well.
Stack. Next.js frontend, FastAPI backend, Groq for inference.
Goals for v1
• A user gets from landing page to a set of questions in two selections and one click.
• Questions match the chosen topic and difficulty, in a format suited to the round: coding problem for DSA, design brief for LLD and HLD, concept question for theory topics.
• The Groq API key never reaches the browser.
Success metrics (proposed targets)
Metric
Target
Time from clicking Generate to questions on screen, p95
under 8 s for 5 questions
Generation requests that return valid, schema-conforming questions
99% or more
Questions a reviewer rates as on-topic and at the right difficulty, on a 50-question sample per topic
90% or more
Backend 5xx rate
under 1%
Users and scope
The primary user is a software engineer or student preparing for technical interviews, practising alone in a browser. No login is required in v1.
Topic catalogue
Category
Example subtopics
Question format
Data structures and algorithms
Arrays, strings, trees, graphs, dynamic programming
Coding problem: statement, examples, constraints, hints, expected complexity
Low-level design
Parking lot, rate limiter, LRU cache, design patterns
Design brief: requirements, core entities, expected patterns, extension questions
High-level design
URL shortener, news feed, chat system, caching, sharding
Design brief: functional and non-functional requirements, scale assumptions, discussion points
Core tech topics
Operating systems, databases, networking, a chosen language or framework
Concept question with the key points a strong answer covers
Custom
Any tech topic the user types
Format chosen by the model from the three above
In scope for v1
• Topic and optional subtopic selection, including a free-text custom topic
• Difficulty selection: easy, medium, hard
• Question count per request: 1 to 10, default 5
• Question display with hints and a reference answer hidden until the user reveals them
• Regenerate, and copy a question to the clipboard
Out of scope for v1
• User accounts, saved history and progress tracking
• Evaluating or scoring the user's answers
• In-browser code editor and code execution
• Voice or mock-interview conversation mode
• Payments and usage plans
User flow
1.  The user opens the app and sees the topic categories.
2.  The user picks a category, then optionally a subtopic or types a custom topic.
3.  The user picks a difficulty: easy, medium or hard.
4.  The user optionally changes the question count, then clicks Generate.
5.  The app shows a loading state while the backend calls Groq.
6.  The questions appear as cards. Hints and the reference answer on each card stay collapsed until the user opens them.
7.  The user clicks Regenerate for a new set with the same selections, or changes the selections and generates again.
If generation fails, the card area shows a plain error message and a Retry button. The user's selections are kept.
Functional requirements
P0 is required for launch. P1 ships in v1 if time allows.
ID
Requirement
Priority
FR-1
The frontend loads the topic catalogue from the backend, so topics change without a frontend release.
P0
FR-2
The user selects one category and optionally one subtopic.
P0
FR-3
The user selects exactly one difficulty: easy, medium or hard.
P0
FR-4
Generate is disabled until a topic and a difficulty are selected.
P0
FR-5
The backend generates 1 to 10 questions per request, default 5, matching the topic and difficulty.
P0
FR-6
Each question carries a title, a body in Markdown, a format type, hints and a reference answer.
P0
FR-7
DSA questions include examples, constraints and expected time and space complexity.
P0
FR-8
LLD and HLD questions include requirements and the discussion points an interviewer would probe.
P0
FR-9
The frontend renders Markdown and code blocks with syntax highlighting.
P0
FR-10
Hints and reference answers are hidden until the user reveals them.
P0
FR-11
Loading, empty and error states are shown, with Retry on error.
P0
FR-12
The backend validates every model response against the question schema and retries once on failure.
P0
FR-13
The backend rate-limits generation per client IP.
P0
FR-14
The user types a custom topic of up to 80 characters. The backend rejects non-tech topics.
P1
FR-15
Regenerate avoids repeating questions already shown in the current session.
P1
FR-16
The user copies a question as Markdown.
P1
FR-17
The last generated set survives a page refresh, held in browser storage.
P1
Architecture
The browser talks only to the FastAPI backend, and the backend is the only component that holds the Groq key and calls Groq.
Component
Technology
Responsibility
Web app
Next.js (App Router), TypeScript, Tailwind CSS
Selection UI, question cards, Markdown rendering, client-side state
API service
FastAPI, Pydantic v2, Uvicorn, Python 3.12
Request validation, rate limiting, prompt building, response validation, error mapping
LLM client
Groq Python SDK (AsyncGroq) behind an LLMProvider interface
Calls Groq, handles timeouts and retries, hides the provider from the rest of the service
Cache and rate-limit store
Redis
Per-IP counters, and the topic catalogue cache
Service boundaries. v1 ships as one stateless API service with three internal modules: catalogue, generation and llm. Each module is written so it can be split into its own service later without changing the public API. The likely first split is generation into a worker service behind a queue, once answer evaluation or long-running generation is added. An auth and history service joins when accounts are in scope.
Backend layout
app/
  main.py              # app factory, middleware, exception handlers
  core/config.py       # pydantic-settings: GROQ_API_KEY, GROQ_MODEL, limits
  core/logging.py      # structured JSON logging, request id
  api/v1/topics.py     # GET /topics
  api/v1/questions.py  # POST /questions/generate
  schemas/             # request, response and question models
  services/catalogue.py
  services/generation.py   # prompt building, validation, retry
  llm/base.py          # LLMProvider protocol
  llm/groq_client.py   # Groq implementation
tests/
Deployment. The web app deploys to Vercel or any Node host. The API service runs as a container on Render, Railway, Fly.io or a cloud container service. Both read configuration from environment variables.
API contract
The backend exposes three JSON endpoints under /api/v1, plus the OpenAPI docs FastAPI generates.
Method
Path
Purpose
GET
/api/v1/health
Liveness check for the host platform
GET
/api/v1/topics
Topic catalogue: categories, subtopics, question format per category
POST
/api/v1/questions/generate
Generate questions for a topic and difficulty
Generate request
{
  "category": "dsa",
  "subtopic": "dynamic-programming",
  "custom_topic": null,
  "difficulty": "medium",
  "count": 5,
  "exclude_titles": ["Longest Increasing Subsequence"]
}
Validation rules: category is one of dsa, lld, hld, core, custom. difficulty is one of easy, medium, hard. count is 1 to 10. custom_topic is required when category is custom, 3 to 80 characters. exclude_titles holds at most 30 entries.
Generate response (200)
{
  "request_id": "b1f4c2e0-7a55-4c8e-9a1d-2f6e0c9d1a11",
  "model": "openai/gpt-oss-120b",
  "questions": [
    {
      "id": "q1",
      "type": "coding",
      "title": "Minimum Cost to Climb Stairs With Cooldown",
      "body_markdown": "Given an array `cost` ...",
      "examples": [{"input": "cost = [10, 15, 20]", "output": "15", "explanation": "..."}],
      "constraints": ["1 <= cost.length <= 10^5"],
      "hints": ["Define the state as ..."],
      "reference_answer_markdown": "...",
      "expected_complexity": {"time": "O(n)", "space": "O(1)"},
      "discussion_points": []
    }
  ]
}
type is coding, design or concept. Fields that do not apply to a type are returned as empty arrays or null, so every question has the same shape.
Error model
Every error uses one envelope: {"error": {"code": "...", "message": "...", "request_id": "..."}}.
HTTP status
code
When
422
validation_error
The request body fails validation
422
topic_rejected
A custom topic is not a tech topic
429
rate_limited
The client exceeded the per-IP limit. Retry-After header is set
502
llm_invalid_output
The model output failed schema validation after the retry
503
llm_unavailable
Groq returned a 5xx or its own rate limit after retries
504
llm_timeout
Groq did not answer within the timeout
Upstream error details are logged with the request id and never returned to the client.
Groq integration
The backend calls Groq's chat completions endpoint with openai/gpt-oss-120b and strict Structured Outputs, so every response parses into the question schema.
Model choice
Role
Model ID
Speed
Price per 1M tokens, input / output
Context / max output
Default
openai/gpt-oss-120b
about 500 tokens/s
$0.33 / $0.71
131,072 / 65,536
Fallback, and easy-difficulty option
openai/gpt-oss-20b
about 1,000 tokens/s
$0.17 / $0.36
131,072 / 65,536
Both are production models and both support strict Structured Outputs. The model ID is read from the GROQ_MODEL environment variable, never hard-coded. Groq shut down llama-3.3-70b-versatile and llama-3.1-8b-instant for free and developer-tier accounts on 16 August 2026, so older tutorials that use them no longer apply (changelog).
API key handling
• GROQ_API_KEY lives only in the backend's environment or secret manager. It is never committed, logged or sent to the browser.
• The Next.js app holds no Groq credentials. It knows only the backend base URL.
• A missing key fails the service at startup, not at first request.
Prompt design
• A system prompt sets the role (senior interviewer), the rules per question type, and a rubric that defines easy, medium and hard for each category.
• The user message carries only structured fields: category, subtopic or custom topic, difficulty, count and titles to exclude.
• The custom topic is treated as data. It is length-limited, stripped of control characters and wrapped in delimiters, and the system prompt tells the model to refuse non-tech topics by returning a rejected flag.
• Prompts are versioned in code. The prompt version is logged with each request.
Structured output
• Requests set response_format to json_schema with strict: true, using the JSON Schema generated from the Pydantic question models.
• Strict mode requires every property to be listed in required and every object to set additionalProperties: false. Optional fields are expressed as nullable types (Groq docs).
• Structured Outputs cannot be combined with streaming or tool use. v1 therefore returns the full set in one response and shows a loading state.
• The backend still validates the parsed JSON with Pydantic and checks the question count before responding.
Resilience
• Timeout of 30 s per Groq call. Up to 2 retries with exponential backoff and jitter on 429 and 5xx, honouring retry-after.
• One regeneration attempt if validation fails, then llm_invalid_output.
• If the default model stays unavailable, one attempt on the fallback model.
• Generation parameters: temperature 0.8 for variety, max_completion_tokens capped at 8,000.
Limits and cost
• Groq rate limits apply per organisation and per model. On the Developer plan both models are listed at 250K tokens per minute and 1K requests per minute. Free-tier limits are lower and shown on the account's Limits page.
• A 5-question request is estimated at 600 input and 4,000 output tokens, about $0.003 on the default model. This is an estimate to confirm in Milestone 1.
Non-functional requirements
Area
Requirement
Performance
p95 under 8 s for a 5-question request. Topic catalogue served in under 200 ms. All backend I/O is async.
Security
Groq key server-side only. CORS restricted to the web app's origin. Request body capped at 8 KB. All inputs validated by Pydantic. HTTPS only.
Abuse protection
Per-IP limit of 10 generate requests per minute and 100 per day, enforced in Redis. Custom topics are sanitised and screened for prompt injection.
Reliability
The API service is stateless and runs at least 2 instances. Timeouts on every outbound call. Errors map to the documented error model.
Observability
Structured JSON logs through Python's logging module, with a request id on every line. Metrics for request count, latency, Groq latency, token usage, validation failures and error codes. No question content or keys in logs at INFO level.
Testing
Unit tests for schemas, prompt building and error mapping. API tests with the Groq client mocked. One nightly contract test against the live Groq API. Frontend component tests and one end-to-end happy path.
Accessibility
Keyboard-operable selections, visible focus states, WCAG AA colour contrast, responsive from 360 px wide.
Configuration
All settings come from environment variables through pydantic-settings. A .env.example lists every variable.
Milestones
Four milestones take the project from an empty repository to a public v1. Durations are estimates for one full-time developer.
Milestone
Deliverables
Exit criteria
Estimate
M1: Backend core
FastAPI skeleton, config, logging, health endpoint, Groq client, generate endpoint with strict schema, prompt v1
Generate returns valid questions for all four categories at all three difficulties. Token usage measured.
1 week
M2: Frontend core
Next.js app, topic and difficulty selection, question cards with Markdown, loading and error states
The full user flow works locally against the backend.
1 week
M3: Hardening
Rate limiting, retries and fallback model, custom topic screening, test suite, CI
All P0 requirements pass. Error model verified by tests.
1 week
M4: Launch
Deployment of both apps, CORS and secrets set, metrics dashboard, quality review of 50 questions per category
Success metrics met on the deployed app.
3 to 4 days
Risks and open questions
Risks
Risk
Impact
Mitigation
Generated questions are wrong, ambiguous or off-difficulty
Users lose trust in the coach
Difficulty rubric in the prompt, reference answers, the 50-question review per category before launch, prompt versioning
Groq rate limits on a free or developer account
Generation fails under load
Per-IP limits below the account limit, backoff, fallback model, usage metrics with alerts
Groq retires or changes a model
Generation breaks
Model ID in configuration, provider hidden behind LLMProvider, nightly contract test
Prompt injection through the custom topic
Off-topic or abusive output
Treat the topic as data, length limit, sanitising, non-tech rejection flag
Repeated questions across generations
The app feels like a static bank
exclude_titles, temperature 0.8, subtopic rotation in the prompt
Open endpoint with no login
Cost run-up from abuse
Per-IP limits, daily cap, Groq spend limit set on the account
Open questions
[ ] Should answer evaluation, where the user submits an answer and the model scores it, follow directly after v1? The name "coach" suggests it.
[ ] Is the app for personal use or public launch? This decides whether accounts and a paid Groq tier are needed.
[ ] Which Groq tier will the key be on at launch? The per-IP limits must sit below that tier's limits.
[ ] Is the reference answer wanted on every question, or only hints? Reference answers roughly double output tokens.
[ ] Should DSA reference solutions be in one fixed language, or one the user picks?
Sources
• Groq supported models: model IDs, speed, pricing, context windows, Developer-plan rate limits
• Groq Structured Outputs: supported models, strict-mode schema rules, limitations
• Groq changelog: Llama 3.1 8B and Llama 3.3 70B shutdown for free and developer tiers