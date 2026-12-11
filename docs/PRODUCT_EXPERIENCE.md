# EVO Product Experience

## Product contract
Agent is the default destination. Navigation order: Workspace, Agent, Profile. Ghost Titanium, minimal centered composer, responsive accessible controls. No decorative or nonfunctional controls.

## Agent
P0: authenticated conversation, streaming, cancellation, history, explicit learning modes (Auto, Learn, Plan, Practise, Analyse), error recovery. P1: attachments, interactive exercises, proposed workspace actions with approval. Never present rule-based task creation as AI conversation.

## Workspace
P0: resume learning, goals, tasks, roadmap, actual activity. P1: durable notes/resources, projects, calendar, evidence-based knowledge map. Distinguish task completion from mastery. Significant agent changes require learner approval.

## Profile
P0: editable identity, education level, subjects, goals, language, pace and explanation preferences; account, privacy, review/correct/delete remembered context. P1: evidence-based knowledge map and session history. Collect only necessary information; avoid sensitive details, inferred personality labels, competitive rankings and compulsive engagement mechanics.

## Delivery
1. Foundation: accessible components, authentication lifecycle, schema migrations, profile preferences, tests.
2. Agent: server-side model integration, streaming, cancellation, durable conversations, safety and authorization.
3. Learner intelligence: explicit preferences and evidence with provenance, uncertainty and correction.
4. Workspace: durable resources, roadmaps and authorized realtime synchronization.
5. Cognitive loop: understand, analyse, process, evaluate, execute, adapt.
6. Production: accessibility, security, reliability, performance and student usability tests.

## Technology decisions
Retain React, TypeScript, Vite, Tailwind, Lucide, FastAPI, PostgreSQL and Supabase. Evaluate Radix, TanStack Query, Tiptap, React Flow, Recharts and testing tools when their features require them. SSE for model streaming; authenticated realtime subscriptions only after authorization design. Never expose provider secrets in frontend.

## Acceptance
Every visible action works or is explicitly unavailable. Build and type checks pass before deployment. Test mobile and desktop, keyboard navigation, reduced motion, network failure, session expiry, cross-account isolation and deletion. No fabricated metrics, memory or AI activity. Validate usability with voluntary student feedback.
