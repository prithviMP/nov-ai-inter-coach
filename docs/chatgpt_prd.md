I recommend building this as an **AI-powered Technical Interview Preparation Platform** where users can select an interview category, choose their difficulty level, and receive AI-generated interview questions tailored to their selection.

The architecture will use **Next.js + FastAPI + Groq API**, with a modular backend so you can expand the platform later to support mock interviews, answer evaluation, coding assessments, and interview analytics.

Below is a project requirement document (PRD) that you can use as the foundation for development.

# Product Requirement Document (PRD)

# AI Technical Interview Coach

**Version:** 1.0\
**Status:** Initial MVP Specification\
**Product Type:** AI-powered Technical Interview Preparation Platform

---

## 1. Product Overview

### 1.1 Introduction

The AI Technical Interview Coach is a web-based application that helps software engineers prepare for technical interviews using AI-generated questions.

Users can select a technical topic, choose a difficulty level, and generate relevant interview questions using an AI model powered by the Groq API.

The platform aims to simulate the question-selection experience of real technical interviews and help developers practice consistently across different technical domains.

### 1.2 Problem Statement

Preparing for technical interviews can be challenging because:

- Developers struggle to find relevant interview questions.
- Existing question platforms often provide predefined question sets.
- Finding questions according to specific difficulty levels takes time.
- Developers need a structured way to practice different technical subjects.
- Preparing for system design and programming interviews requires different approaches.

### 1.3 Proposed Solution

Build an AI-powered interview preparation platform that dynamically generates interview questions based on:

1. Selected technical topic.
2. Selected difficulty level.
3. Optional subtopic or technology.
4. Number of questions requested.

The AI will generate structured questions with relevant descriptions, constraints, expected concepts, and optional hints.

---

## 2. Product Goals

### Primary Goals

- Generate technical interview questions dynamically.
- Support multiple technical interview categories.
- Support Easy, Medium, and Hard difficulty levels.
- Provide a simple and intuitive user interface.
- Integrate Groq API for AI-powered question generation.
- Allow users to practice questions interactively.

### Future Goals

- AI-powered answer evaluation.
- AI mock interviews.
- Coding playground integration.
- Interview performance tracking.
- Personalized learning recommendations.
- Interview history and bookmarks.

---

## 3. Target Audience

The platform is intended for:

- Students preparing for placement interviews.
- Junior software engineers.
- Mid-level software engineers.
- Senior software engineers.
- Backend and frontend developers.
- Engineers preparing for product-based company interviews.
- Developers preparing for system design interviews.

---

## 4. Functional Requirements

### 4.1 Home Page

The home page should provide a simple dashboard where users can select their preferred interview category.

**Requirements:**

- Display the application name and description.
- Display available interview categories.
- Provide a difficulty selection option.
- Provide a Generate Questions button.
- Display the number of questions to generate.

### 4.2 Interview Categories

The application should initially support the following categories.

#### A. Data Structures and Algorithms (DSA)

Subtopics:

- Arrays
- Strings
- Linked Lists
- Stacks and Queues
- Trees
- Binary Search Trees
- Graphs
- Dynamic Programming
- Recursion and Backtracking
- Greedy Algorithms
- Binary Search
- Sliding Window
- Two Pointers
- Heaps and Priority Queues
- Tries
- Hashing
- Sorting and Searching

#### B. Low-Level Design (LLD)

Subtopics:

- Object-Oriented Programming
- SOLID Principles
- Design Patterns
- Class Diagrams
- UML
- Dependency Injection
- Concurrency
- Extensible Code Design
- Database Modeling
- Common LLD Problems

Example problems:

- Design Parking Lot
- Design Elevator System
- Design Library Management System
- Design Food Ordering System
- Design Splitwise
- Design Chess Game
- Design Logging Framework
- Design Rate Limiter

#### C. High-Level Design (HLD)

Subtopics:

- Distributed Systems
- Microservices Architecture
- API Gateway
- Load Balancing
- Caching
- Database Sharding
- Database Replication
- Message Queues
- Event-Driven Architecture
- Scalability
- Fault Tolerance
- Consistent Hashing
- CAP Theorem
- Database Selection
- System Reliability

Example problems:

- Design YouTube
- Design Instagram
- Design WhatsApp
- Design Uber
- Design Netflix
- Design URL Shortener
- Design Notification Service
- Design Distributed Cache
- Design E-commerce Platform

#### D. Backend Development

Subtopics:

- Python
- FastAPI
- Django
- REST APIs
- GraphQL
- Authentication and Authorization
- SQL
- PostgreSQL
- Redis
- MongoDB
- RabbitMQ
- Kafka
- Docker
- Kubernetes
- API Security
- Backend Architecture

#### E. Frontend Development

Subtopics:

- JavaScript
- TypeScript
- React
- Next.js
- HTML and CSS
- Browser Internals
- Web Performance
- State Management
- Component Architecture
- Frontend System Design

#### F. Programming Languages and Computer Science Fundamentals

Subtopics:

- Python
- Java
- C++
- JavaScript
- Operating Systems
- Computer Networks
- Database Management Systems
- Object-Oriented Programming
- Memory Management
- Multithreading
- Compiler Fundamentals

The application should also support a custom topic so users can prepare for technologies that are not included in the predefined categories.

### 4.3 Difficulty Selection

Users should be able to select one of three difficulty levels.

| Difficulty | Description                                                        |
| ---------- | ------------------------------------------------------------------ |
| Easy       | Fundamental concepts and basic implementation questions            |
| Medium     | Intermediate concepts, problem-solving, and practical scenarios    |
| Hard       | Advanced concepts, optimization, complex scenarios, and edge cases |

The AI should adjust question complexity according to the selected difficulty.

### 4.4 Question Generation

When the user clicks Generate Questions, the frontend should send the selected configuration to the FastAPI backend.

The backend should:

1. Validate the request.
2. Construct an appropriate AI prompt.
3. Send the prompt to Groq API.
4. Receive the generated response.
5. Validate and parse the AI response.
6. Return structured questions to the frontend.

**Question generation configuration:**

- Category: Required
- Topic: Optional
- Difficulty: Required
- Number of questions: Required
- Additional instructions: Optional

**Default number of questions:** 5

**Supported question formats:**

- Conceptual questions
- Coding questions
- Scenario-based questions
- Architecture questions
- Problem-solving questions
- Follow-up questions

### 4.5 Question Display

Generated questions should be displayed in an organized format.

Each question should contain:

- Question number
- Question title
- Question description
- Difficulty level
- Topic
- Question type
- Constraints (where applicable)
- Example input/output (where applicable)
- Expected concepts
- Optional hints
- Follow-up questions

For DSA questions, include:

- Problem statement
- Input and output format
- Constraints
- Examples
- Expected time complexity
- Expected space complexity

For LLD questions, include:

- Problem statement
- Functional requirements
- Non-functional requirements
- Design considerations
- Expected design patterns
- Follow-up questions

For HLD questions, include:

- System requirements
- Functional requirements
- Non-functional requirements
- Expected architecture considerations
- Scalability considerations
- Trade-offs
- Follow-up questions

### 4.6 Answer Practice

Users should be able to:

- Read generated questions.
- Write their answers.
- Request hints.
- Reveal suggested solutions.
- Ask AI to explain a concept.
- Move between questions.

For the MVP, answer practice can be implemented using a simple text editor or textarea.

### 4.7 AI Answer Evaluation

This feature can be introduced in the next development phase.

The user submits an answer, and the AI evaluates it.

Evaluation criteria:

- Technical correctness
- Problem-solving approach
- Code quality (where applicable)
- Time complexity
- Space complexity
- Design quality
- Missing edge cases
- Overall feedback

The AI should return a score out of 10 along with constructive feedback.

---

## 5. User Journey

### Main User Flow

1. User opens the application.
2. User selects an interview category.
3. User selects a subtopic or enters a custom topic.
4. User selects difficulty: Easy, Medium, or Hard.
5. User selects the number of questions.
6. User clicks Generate Questions.
7. Frontend sends the request to FastAPI.
8. FastAPI communicates with Groq API.
9. AI generates structured interview questions.
10. Backend validates the response.
11. Frontend displays the generated questions.
12. User starts practicing.

---

## 6. Technology Stack

### Frontend

| Technology      | Purpose              |
| --------------- | -------------------- |
| Next.js         | Frontend framework   |
| TypeScript      | Type safety          |
| Tailwind CSS    | Styling              |
| shadcn/ui       | UI components        |
| React Hook Form | Form management      |
| Zod             | Frontend validation  |
| TanStack Query  | API state management |

### Backend

| Technology | Purpose                                      |
| ---------- | -------------------------------------------- |
| Python     | Backend programming language                 |
| FastAPI    | REST API framework                           |
| Pydantic   | Request and response validation              |
| Groq API   | AI question generation                       |
| SQLAlchemy | Database ORM                                 |
| Alembic    | Database migrations                          |
| PostgreSQL | Persistent data storage                      |
| Redis      | Caching and rate limiting (optional for MVP) |

### AI Integration

**Provider:** Groq

Responsibilities:

- Generate interview questions.
- Generate hints.
- Generate explanations.
- Evaluate submitted answers (future phase).
- Generate follow-up questions.

The Groq API key must be stored securely on the backend and must never be exposed to the frontend.

The application should use a configurable Groq model rather than hardcoding the model name throughout the application.

---

## 7. System Architecture

### High-Level Architecture

```
                  USER
                    |
                    v
            NEXT.JS FRONTEND
                    |
                    | HTTP / REST API
                    v
              FASTAPI BACKEND
                    |
          +---------+----------+
          |         |          |
          v         v          v
       ROUTERS   SERVICES   VALIDATORS
                    |
                    v
             AI GENERATION
                    |
                    v
                GROQ API
                    |
                    v
            GENERATED QUESTIONS
                    |
                    v
             RESPONSE VALIDATION
                    |
                    v
             NEXT.JS FRONTEND
                    |
                    v
              USER INTERFACE
```

### Architecture Principles

- Keep frontend and backend independent.
- Use a service-oriented backend structure.
- Separate API routes from business logic.
- Keep AI prompts separate from service implementations.
- Use Pydantic schemas for strict request and response validation.
- Handle external AI API failures gracefully.
- Keep the AI provider integration replaceable.

---

## 8. Backend API Requirements

Base URL:

`/api/v1`

### 8.1 Generate Questions

**Endpoint:**

`POST /api/v1/questions/generate`

Request:

```
{
  "category": "DSA",
  "topic": "Dynamic Programming",
  "difficulty": "MEDIUM",
  "number_of_questions": 5,
  "additional_instructions": "Focus on interview questions asked at product-based companies"
}
```

Response:

```
{
  "success": true,
  "data": {
    "category": "DSA",
    "topic": "Dynamic Programming",
    "difficulty": "MEDIUM",
    "questions": [
      {
        "id": "q1",
        "title": "Longest Increasing Subsequence",
        "description": "Given an integer array, find the length of the longest strictly increasing subsequence.",
        "question_type": "CODING",
        "difficulty": "MEDIUM",
        "constraints": [
          "1 <= n <= 1000"
        ],
        "examples": [
          {
            "input": "[10,9,2,5,3,7,101,18]",
            "output": "4"
          }
        ],
        "hints": [
          "Think about dynamic programming.",
          "Consider the relationship between subsequences ending at different indices."
        ],
        "expected_concepts": [
          "Dynamic Programming",
          "Time Complexity Optimization"
        ],
        "follow_up_questions": [
          "Can you optimize the solution using binary search?"
        ]
      }
    ]
  }
}
```

The above is an illustrative response structure. Actual questions and constraints must be generated by the AI.

### 8.2 Generate Hints

**Endpoint:**

`POST /api/v1/questions/{question_id}/hints`

Purpose:

Generate progressive hints without immediately revealing the solution.

### 8.3 Generate Solution

**Endpoint:**

`POST /api/v1/questions/{question_id}/solution`

Purpose:

Generate a detailed solution with explanations.

### 8.4 Evaluate Answer (Future)

**Endpoint:**

`POST /api/v1/answers/evaluate`

Purpose:

Evaluate the user's submitted answer using AI.

### 8.5 Health Check

**Endpoint:**

`GET /api/v1/health`

Purpose:

Check backend service availability.

---

## 9. Database Requirements

PostgreSQL should be used for persistent storage.

### Initial Database Tables

#### users

| Column     | Type      |
| ---------- | --------- |
| id         | UUID      |
| email      | VARCHAR   |
| username   | VARCHAR   |
| created_at | TIMESTAMP |

#### interview_sessions

| Column          | Type                                  |
| --------------- | ------------------------------------- |
| id              | UUID                                  |
| user_id         | UUID, nullable for anonymous sessions |
| category        | VARCHAR                               |
| topic           | VARCHAR                               |
| difficulty      | VARCHAR                               |
| total_questions | INTEGER                               |
| created_at      | TIMESTAMP                             |

#### questions

| Column        | Type      |
| ------------- | --------- |
| id            | UUID      |
| session_id    | UUID      |
| title         | VARCHAR   |
| description   | TEXT      |
| question_type | VARCHAR   |
| difficulty    | VARCHAR   |
| question_data | JSONB     |
| created_at    | TIMESTAMP |

#### user_answers

| Column      | Type            |
| ----------- | --------------- |
| id          | UUID            |
| user_id     | UUID            |
| question_id | UUID            |
| answer      | TEXT            |
| evaluation  | JSONB, nullable |
| created_at  | TIMESTAMP       |

**MVP recommendation:** Authentication and persistent user history can be deferred. Initially, questions can be generated without requiring users to register. PostgreSQL persistence should be introduced when session history is implemented.

---

## 10. Frontend Page Requirements

### Page 1: Home Page

Components:

- Application header
- Hero section
- Interview category cards
- Difficulty selector
- Topic selector
- Number of questions selector
- Generate Questions button

### Page 2: Generated Questions Page

Components:

- Selected category and topic
- Selected difficulty
- Question list
- Question cards
- Expand/collapse functionality
- Hint button
- Solution button
- Next question navigation
- Regenerate questions button

### Page 3: Practice Page

Future functionality:

- Question description
- Answer editor
- Submit answer button
- AI feedback
- Score
- Suggested improvements

---

## 11. AI Prompt Engineering Requirements

AI prompts should be category-specific.

The system should maintain separate prompt templates for:

- DSA
- LLD
- HLD
- Backend development
- Frontend development
- Programming languages
- Computer science fundamentals
- Custom topics

### Example System Prompt

```
You are an experienced technical interviewer
at a top-tier technology company.

Your responsibility is to generate high-quality
technical interview questions.

Follow these rules:

1. Generate questions according to the selected topic.
2. Strictly follow the requested difficulty.
3. Avoid repetitive questions.
4. Ensure technical accuracy.
5. Prefer practical interview scenarios.
6. Include relevant constraints and examples.
7. Include follow-up questions.
8. Return valid structured JSON.
9. Do not include markdown outside the JSON response.
10. Do not invent incorrect technical constraints.
```

### Dynamic Prompt Parameters

```
Category: {category}
Topic: {topic}
Difficulty: {difficulty}
Number of Questions: {number_of_questions}
Additional Instructions: {additional_instructions}
```

### AI Response Validation

The backend must:

- Parse the AI-generated JSON.
- Validate it using Pydantic.
- Reject malformed responses.
- Retry generation when appropriate.
- Handle Groq API timeouts.
- Handle rate limits.
- Avoid returning incomplete question sets as successful responses.

Use structured output capabilities where supported by the selected Groq model.

---

## 12. Non-Functional Requirements

### Performance

- API responses should be optimized.
- Frontend pages should load quickly.
- AI requests should have configurable timeouts.
- Display loading indicators while generating questions.

AI generation latency depends on the selected model and response size, so avoid promising fixed generation times.

### Scalability

- Backend should support horizontal scaling.
- Keep the AI integration independent of API routes.
- Introduce Redis for caching and rate limiting when required.
- Use asynchronous FastAPI endpoints for external AI calls.

### Security

- Store Groq API keys in environment variables.
- Never expose secrets to Next.js client-side code.
- Validate all incoming requests.
- Implement API rate limiting.
- Configure CORS for trusted frontend origins.
- Avoid logging sensitive user data.
- Restrict maximum question counts and request sizes.
- Protect against prompt injection in user-provided instructions.

### Reliability

- Implement exception handling.
- Handle Groq API downtime.
- Handle invalid AI responses.
- Implement retry policies with exponential backoff.
- Provide meaningful frontend error messages.

---

## 13. Error Handling

The backend should handle the following scenarios:

| Scenario              | Expected Behavior                                 |
| --------------------- | ------------------------------------------------- |
| Invalid category      | Return HTTP 422                                   |
| Invalid difficulty    | Return HTTP 422                                   |
| Missing topic         | Return HTTP 422 when required                     |
| Groq API timeout      | Return controlled error                           |
| Groq rate limit       | Return HTTP 429                                   |
| Invalid AI response   | Retry and return controlled error if unsuccessful |
| Internal server error | Return HTTP 500 with generic message              |

Do not expose internal exceptions, prompts, or API credentials in error responses.

---

## 14. MVP Scope

The first version should remain focused on question generation and practice.

### In Scope

- Next.js frontend.
- FastAPI backend.
- Groq API integration.
- Interview category selection.
- Topic selection.
- Custom topic support.
- Difficulty selection.
- Question count selection.
- AI question generation.
- Category-specific question formats.
- Question display.
- Loading and error states.
- Progressive hints.
- Suggested solutions.
- Responsive UI.

### Out of Scope for MVP

- User authentication.
- Subscription management.
- Payment integration.
- Live voice interviews.
- Real-time interviewer simulation.
- Video interviews.
- Code execution environment.
- Advanced analytics.
- Leaderboards.
- Social features.

---

## 15. Future Enhancements

### Phase 2: AI Answer Evaluation

- Users submit answers.
- AI evaluates answers.
- Provide scores and feedback.
- Highlight missing concepts.
- Suggest better approaches.

### Phase 3: AI Mock Interviews

- AI acts as a technical interviewer.
- Ask one question at a time.
- Generate follow-up questions dynamically.
- Adapt difficulty according to user performance.
- Provide an interview summary.

### Phase 4: User Dashboard

- User authentication.
- Interview history.
- Bookmarked questions.
- Progress tracking.
- Performance analytics.
- Weak topic identification.

### Phase 5: Advanced Interview Preparation

- Company-specific interview preparation.
- Job-role-specific interview preparation.
- Voice-based interviews.
- Coding playground.
- System design diagram editor.
- Personalized preparation roadmaps.

---

## 16. Suggested Project Structure

### Frontend — Next.js

```
frontend/
├── public/
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── questions/
│   │   │   └── page.tsx
│   │   └── layout.tsx
│   │
│   ├── components/
│   │   ├── common/
│   │   ├── interview/
│   │   ├── questions/
│   │   └── ui/
│   │
│   ├── features/
│   │   ├── interview/
│   │   └── question-generation/
│   │
│   ├── services/
│   │   └── api.ts
│   │
│   ├── hooks/
│   ├── schemas/
│   ├── types/
│   └── lib/
│
├── .env.local
├── package.json
└── tsconfig.json
```

### Backend — FastAPI

```
backend/
├── app/
│   ├── main.py
│   │
│   ├── api/
│   │   └── v1/
│   │       ├── router.py
│   │       └── endpoints/
│   │           ├── questions.py
│   │           ├── answers.py
│   │           └── health.py
│   │
│   ├── core/
│   │   ├── config.py
│   │   ├── exceptions.py
│   │   └── logging.py
│   │
│   ├── schemas/
│   │   ├── question.py
│   │   └── answer.py
│   │
│   ├── services/
│   │   ├── question_service.py
│   │   ├── ai_service.py
│   │   └── answer_service.py
│   │
│   ├── ai/
│   │   ├── groq_client.py
│   │   └── prompts/
│   │       ├── dsa.py
│   │       ├── lld.py
│   │       ├── hld.py
│   │       └── general.py
│   │
│   ├── models/
│   ├── repositories/
│   └── db/
│       ├── session.py
│       └── base.py
│
├── tests/
├── alembic/
├── .env
├── requirements.txt
└── Dockerfile
```

---

## 17. Environment Configuration

### Backend `.env`

```
APP_NAME=AI Interview Coach
APP_ENV=development
DEBUG=true

GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=your_supported_groq_model

DATABASE_URL=postgresql+asyncpg://user:password@localhost:5432/interview_coach

FRONTEND_URL=http://localhost:3000

AI_REQUEST_TIMEOUT=60
MAX_QUESTIONS_PER_REQUEST=10
```

### Frontend `.env.local`

```
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api/v1
```

The Groq API key must only exist in the backend environment.

---

## 18. Testing Requirements

### Backend Testing

Use pytest and FastAPI TestClient or HTTPX.

Test cases:

- Valid question generation.
- Invalid difficulty.
- Invalid category.
- Invalid question count.
- Groq API timeout.
- Groq API rate limit.
- Malformed AI response.
- AI response validation.
- Unexpected internal exceptions.

Mock Groq API responses during automated tests.

### Frontend Testing

Use:

- Vitest or Jest.
- React Testing Library.
- Playwright for end-to-end testing.

Test cases:

- Category selection.
- Topic selection.
- Difficulty selection.
- Question generation.
- Loading states.
- Error handling.
- Question rendering.
- Responsive layouts.

---

## 19. Development Milestones

| Phase   | Deliverable                          |
| ------- | ------------------------------------ |
| Phase 1 | Project setup and architecture       |
| Phase 2 | Next.js home page and UI             |
| Phase 3 | FastAPI backend and API contracts    |
| Phase 4 | Groq API integration                 |
| Phase 5 | Category-specific prompt engineering |
| Phase 6 | Question generation and display      |
| Phase 7 | Hints and solution generation        |
| Phase 8 | Testing and bug fixing               |
| Phase 9 | Deployment                           |

---

## 20. MVP Acceptance Criteria

The MVP will be considered complete when:

1. A user can open the application without authentication.
2. A user can select DSA, LLD, HLD, or another supported category.
3. A user can select Easy, Medium, or Hard.
4. A user can select a specific subtopic or enter a custom topic.
5. A user can select the number of questions.
6. The application generates questions through the Groq API.
7. The generated questions follow the requested difficulty.
8. Questions are returned in a structured format.
9. Questions are displayed correctly on the frontend.
10. Users can request hints and suggested solutions.
11. Errors are handled gracefully.
12. The application works on desktop and mobile devices.
13. Groq credentials remain secure on the backend.

---

## 21. Final Product Vision

The long-term vision is to create a comprehensive AI-powered technical interview preparation platform.

Instead of being just another question bank, the application should become a personalized AI interviewer capable of:

- Generating interview questions.
- Understanding submitted answers.
- Evaluating technical knowledge.
- Asking intelligent follow-up questions.
- Identifying knowledge gaps.
- Adapting interview difficulty.
- Preparing developers for real-world technical interviews.

**Initial MVP focus:**

Build a simple, reliable, AI-powered question-generation experience using Next.js, FastAPI, and Groq. Keep the architecture modular so that AI answer evaluation and interactive mock interviews can be introduced without major architectural changes.

## **My architectural recommendations**

There are a few decisions I would make before starting implementation.

**1. Keep the AI integration provider-independent.**

Don't couple your business logic directly to Groq. Create an `AIProvider` abstraction and implement `GroqProvider` behind it. This allows you to integrate another LLM provider later without rewriting your question-generation services.

**2. Use different prompt templates for each interview category.**

DSA, LLD, and HLD questions need fundamentally different structures. Avoid using one generic prompt for everything.

**3. Use structured Pydantic response models.**

Never trust the raw LLM response. Validate it before returning it to Next.js.

**4. Don't introduce microservices prematurely.**

For the MVP, I'd recommend a modular monolith in FastAPI. Keep AI generation, question management, and answer evaluation separated into modules. Extract services only when there is a genuine scaling or deployment requirement.

## **Recommended implementation order**

1. **Project foundation**

   Set up Next.js, FastAPI, environment configuration, logging, and API communication.
2. **Frontend development**

   Build the home page, category cards, difficulty selector, topic selector, and question display.
3. **Groq integration**

   Implement the Groq client, prompt templates, structured response generation, and validation.
4. **Question generation**

   Connect the frontend to the backend and implement the complete generation flow.
5. **Practice functionality**

   Add hints, solutions, and answer submission.
6. **Testing and deployment**

   Add automated tests, Docker configuration, and deployment.

**My recommendation:** Start with a polished question-generation MVP rather than immediately building a complete mock-interview platform. Get the generation quality right first; that's the core value of the product.

The next logical step is to convert this PRD into a detailed technical implementation plan, including database schemas, Pydantic models, API contracts, Groq integration, and the actual Next.js/FastAPI starter code.