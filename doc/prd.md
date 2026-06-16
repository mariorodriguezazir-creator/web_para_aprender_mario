# docs/prd.md
<!-- version: 4.1.0 | date: 2026-06-16 | project: DevLearn Platform -->

## Summary
DevLearn is a single-user, full-stack web learning platform that teaches HTML, CSS,
and JavaScript vanilla through a practice-first methodology. Mario learns by writing
real code in an embedded IDE, receiving AI-powered evaluation, and is supported by a
spaced repetition engine that combats the Ebbinghaus forgetting curve. The curriculum
lives in a database — fully editable without redeployment.

## Problem
Mario Estrella is a kinesthetic-contextual learner: he retains knowledge when it has
real context and immediate application. Existing platforms are theory-heavy, have weak
feedback loops, and no mechanism to prevent forgetting. His profile shows a predictable
Ebbinghaus forgetting pattern (70% loss within 24h without reinforcement) — the app
must address this architecturally.

## Users
| User | Description |
|---|---|
| Primary | Mario Estrella — Software Engineering student, kinesthetic-contextual learner |
| Future v2 | Other students — multi-user is explicitly out of scope for v1 |

## Requirements

### Must (MVP)
    - Challenge Hub: ejercicios junior/mid/senior por módulo (10 cada uno, desbloqueable post-capstone)
    - Capstone escalable: cada módulo tiene proyecto integrador que construye sobre el anterior
    - Sistema de progreso de lecciones: LessonProgress, ModuleProgress, desbloqueo de capstone y challenges
    - DB-driven curriculum: modules, lessons, theory, exercises stored in Supabase
- 3 exercise types per lesson: Build from Scratch, Debug Broken Code, Complete Partial Code
- Theory-first flow: absorb theory → unlock practice
- In-browser IDE (Monaco Editor) with live preview
- AI code evaluator (Gemini 3.1 Pro) with structured feedback
- AI chatbot (Gemini 2.5 Flash) context-aware
- Module completion: 100% exercises + capstone (≥ 7/8 rubric criteria)
- Failure block: 3 consecutive fails on same exercise → 2-hour cooldown
- SM-2 spaced repetition engine: lessons resurface at calculated intervals
- Progress tracker: per-module %, 100% + capstone = graduated

### Should
- Exercise difficulty per lesson: Complete Partial → Debug → Build from Scratch
- Review queue dashboard
- Cooldown countdown timer visible during block
- AI chatbot aware of failure context
- Exercise history with AI feedback
- Chat rate limiting (20 messages/hour per user, server-side + client-side)

### Could
- Keyboard shortcuts (Ctrl+Enter = evaluate)
- Dark/light mode
- FSRS upgrade (v2 path)

## KPIs
| KPI | Target | Measurement |
|---|---|---|
| Module completion | 100% exercises + capstone ≥7/8 criteria | Supabase |
| Capstone pass threshold | ≥ 7/8 rubric criteria met | AI score |
| Spaced repetition | Review queue cleared weekly | ReviewCard.nextReviewAt |
| LCP | < 2.5s | Vercel Analytics |
| IDE keystroke → preview | < 100ms post 300ms debounce | Performance API |
| AI evaluation (p90) | < 8s | Server-side timing |
| AI chatbot first token | < 2s | Streaming timing |
| Failure block | 3 fails → 2h block | BlockEvent records |

## Out-of-Scope (v1)

- Gamification (badges, leaderboards)
- Video content
- Mobile app / PWA
- Payments / subscriptions
- Community features
- FSRS algorithm (v2 path documentado)
- OAuth providers (Google, GitHub) — Auth v2
- Password reset / email verification — Auth v2
- MFA — Auth v2

---

## Roadmap — Curriculum (seed data)

12 módulos fullstack — **TODOS COMPLETADOS** ✅

> **Orden pedagógico deliberado**: Terminal antes de Git, JS Avanzado antes de TypeScript.

| # | Módulo | Slug | Lecciones | Epic | Estado |
|---|---|---|---|---|---|
| 1 | HTML Basics | html-basics | 12 | Epic-7 | ✅ Completado |
| 2 | CSS Basics | css-basics | 14 | Epic-7 | ✅ Completado |
| 3 | JS Basics | js-basics | 14 | Epic-7 | ✅ Completado |
| 4 | Terminal | terminal-basics | 8 | Epic-7 | ✅ Completado |
| 5 | Git | git-basics | 10 | Epic-7 | ✅ Completado |
| 6 | JS Avanzado | js-advanced | 10 | Epic-8 | ✅ Completado |
| 7 | TypeScript | typescript-basics | 12 | Epic-9 | ✅ Completado |
| 8 | React | react-fundamentals | 12 | Epic-10 | ✅ Completado |
| 9 | Next.js | nextjs-fundamentals | 12 | Epic-11 | ✅ Completado |
| 10 | Node.js | nodejs-basics | 12 | Epic-12 | ✅ Completado |
| 11 | Databases | databases-basics | 10 | Epic-13 | ✅ Completado |
| 12 | Auth | auth-basics | 8 | Epic-14 | ✅ Completado |

**Totales curriculum:** 134 lecciones · 402 ejercicios · 12 módulos

## Roadmap — Plataforma (features)

| Epic | Feature | Estado | Delivery |
|------|---------|--------|----------|
| Epic-1 | Core App Shell & Navigation | ✅ Completado | 2026-04-08 |
| Epic-2 | DB-driven Curriculum (Supabase) | ✅ Completado | 2026-04-08 |
| Epic-3 | In-Browser IDE + Live Preview (Monaco) | ✅ Completado | 2026-04-09 |
| Epic-4 | AI Code Evaluator (Gemini 2.5-flash) | ✅ Completado | 2026-04-09 |
| Epic-5 | User Progress Tracking | ✅ Completado | 2026-04-09 |
| Epic-6 | Auth con Supabase Auth + SSR | ✅ Completado | 2026-04-10 |
| Epic-7 | Expansión Curriculum (7→12 módulos) | ✅ Completado | 2026-04-09/10 |
| Epic-8 | JS Avanzado (módulo 6) | ✅ Completado | 2026-04-09 |
| Epic-9 | TypeScript (módulo 7) | ✅ Completado | 2026-04-10 |
| Epic-10 | React Fundamentals (módulo 8) | ✅ Completado | 2026-04-10 |
| Epic-11 | Next.js (módulo 9) | ✅ Completado | 2026-04-10 |
| Epic-12 | Node.js (módulo 10) | ✅ Completado | 2026-04-10 |
| Epic-13 | Databases + Prisma (módulo 11) | ✅ Completado | 2026-04-10 |
| Epic-14 | Auth Basics (módulo 12) | ✅ Completado | 2026-04-10 |
| Epic-P1 | Challenge Hub | ✅ Completado | 2026-04-10 |
| Epic-P2 | Capstone Escalable | ✅ Completado | 2026-04-10 |
| Epic-P3 | Failure Block (3 fails → 2h cooldown) | ✅ Completado | 2026-04-10 |
| Epic-P4 | Spaced Repetition SM-2 | ✅ Completado | 2026-04-10 |
| Epic-P5 | AI Chatbot Assistant | ✅ Completado | 2026-04-10 |

---

## Open Questions
- Should the failure block notify via browser notification when it expires?
- Should capstone project briefs be AI-generated or fixed per module in DB?

## Risks
| Risk | Mitigation |
|---|---|
| Gemini 3.1 Pro latency spikes on capstone | Raise timeout to 20s for capstone evaluation |
| Monaco ~2MB bundle pressures LCP | dynamic import + ssr:false |
| SM-2 reviews ignored long-term | Review queue badge on nav; reminder on login |

## Changelog
| Version | Date | Description |
|---|---|---|
| 1.0.0 | 2026-04-06 | Initial |
| 1.1.0 | 2026-04-06 | DB curriculum, 3 exercise types, failure block, SM-2, Epic-7/8 |
| 1.2.0 | 2026-04-06 | Capstone pass threshold ≥7/8 criteria. Updated KPIs. |
| 3.0.0 | 2026-04-09 | Roadmap v3: 12 módulos fullstack. Terminal (módulo 4), JS Avanzado (módulo 6) como prerequisitos pedagógicos. Epics 7-14 redefinidas. |
| 3.1.0 | 2026-04-09 | Epic-7 ✅ — 5 módulos (58L, 174E). HTML/CSS/JS expandidos. Terminal y Git creados. |
| 3.2.0 | 2026-04-09 | Epic-8 ✅ — JS Avanzado (10L, 30E). seed: js-advanced.ts. |
| 3.3.0 | 2026-04-10 | Epic-9 ✅ — TypeScript Basics (12L, 36E). seed: typescript.ts. |
| 3.4.0 | 2026-04-10 | Epic-10 ✅ — React Fundamentals (12L, 36E). seed: react.ts. |
| 3.5.0 | 2026-04-10 | Epic-11 ✅ — Next.js (12L, 36E). seed: nextjs.ts. |
| 3.6.0 | 2026-04-10 | Epic-12 ✅ — Node.js Basics (12L, 36E). seed: nodejs.ts. |
| 3.7.0 | 2026-04-10 | Epic-13 ✅ — Databases Basics (10L, 30E). seed: databases.ts. |
| 3.8.0 | 2026-04-10 | Epic-14 ✅ — Auth Basics (8L, 24E). seed: auth.ts. Curriculum COMPLETO: 134L, 402E, 12 módulos. |
| 4.0.0 | 2026-04-10 | Epic-6 ✅ — Supabase Auth SSR. Login/Register UI, middleware, protección /lessons/**, userId real en Attempt, RLS activo. @supabase/ssr. 20/20 ACs verificados. Pendientes: Challenge Hub, Capstone, Failure Block, SM-2, Chatbot. |
