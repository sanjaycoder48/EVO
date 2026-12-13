# EVO Component Architecture

Keep Workspace / Agent / Profile as the only primary navigation. Agent remains the default. Preserve Ghost Titanium. P0 = required for initial functional release; P1 = after core validation; P2 = optional, evidence-driven. Existing partial features must not be presented as complete.

## Product components
| Area | P0 | P1 | P2 |
|---|---|---|---|
| Agent | Composer, conversation list, message renderer, streaming/cancel, retry, context controls, approved action cards, safe tutoring | Attachments, interactive exercises, learning modes, retrieval citations | Voice where safe and useful |
| Workspace | Resume learning, goals, task queue, roadmap milestones, durable study notes, real activity | Resource library, projects, evidence-based progress, calendar, authorized realtime sync | Knowledge graph |
| Profile | Identity, editable context, preferences, account/session, privacy, memory review/correction/deletion, export | Evidence-based knowledge profile, learning history | Optional integrations |
| Access | Sign-in, registration, recovery, optional two-question onboarding, isolated demo | Configured OAuth | Additional providers only on demand |

## Shared frontend
App shell, responsive floating navigation, accessible buttons/forms/dialogs, status and error states, skeletons, empty states, confirmation dialogs, keyboard focus, reduced motion, route boundaries, typed API client and query cache. No fake metrics or nonfunctional controls.

## Backend modules
Authentication and authorization; learner profile; goals/tasks; notes/resources; conversation/message persistence; agent orchestration; provider adapter; streaming/cancellation; action registry with explicit approval; assessment/evidence; memory lifecycle; roadmap; privacy/export/deletion; rate limits and quotas; structured logs and health; migrations and tests.

## Intelligence engines
Student Intelligence: evidence-backed learner state.
Analytical: prerequisites, gaps and uncertainty.
Reasoning & Planning: candidate next steps and roadmaps.
Evaluation: explicit criteria and learning evidence.
Execution: tutoring and approved scoped actions.
Adaptive Learning: feedback-driven adjustments.
Memory: relevant, reviewable and deletable context.
Start with modules in one backend; do not create seven microservices.

## Data components
Existing profiles/tasks; add conversations/messages, goals/milestones, notes/resources, competencies/evidence, learning sessions, memory records and action approvals incrementally. Every private record must have verified owner scope, retention and deletion rules. No sensitive inference or unnecessary personal data.

## Dependency decisions
Retain React/TypeScript/Vite/Tailwind/Lucide and FastAPI/SQLAlchemy/PostgreSQL. P0 candidates: official Supabase JS SDK, React Router, TanStack Query, accessible Radix primitives where needed, Vitest/Testing Library/Playwright, pytest. P1 candidates: safe Markdown rendering, editor, charting, Supabase Realtime, pgvector when retrieval requires it. Evaluate versions, licensing, security and compatibility before installation. No package installation solely for appearance.

## Release gates
Build and automated tests pass; verified login/recovery and cross-account isolation; no secrets in browser; model provider terms permit intended student audience; age-appropriate safeguards and privacy review; bounded model usage; explicit action approvals; accessible mobile/desktop; data export/deletion; documented deployment and rollback. Model integration requires a configured suitable provider. No public student rollout until safety and privacy gates pass.

## Delivery order
1. Stabilize authentication, CI, data isolation and shared components.
2. Build persistent agent conversation and safe streaming.
3. Connect learner context, assessment and memory.
4. Add approved roadmap/actions and durable workspace.
5. Validate adaptive behavior and realtime sync.
6. Production security, accessibility and student usability review.

This is a specification, not a claim that all listed features exist.
