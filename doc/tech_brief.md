# docs/tech_brief.md
<!-- version: 1.2.0 | date: 2026-06-16 | project: DevLearn Platform -->

## Stack
| Layer | Technology | Version | Rationale |
|---|---|---|---|
| Framework | Next.js App Router | 15.x | Full-stack, SSR, API Routes, Vercel-native |
| Language | TypeScript | 5.x | Type safety, better DX |
| Styling | Tailwind CSS | v4 | Utility-first, zero runtime |
| IDE Component | Monaco Editor | latest | VS Code engine, best browser IDE |
| Database | Supabase (PostgreSQL) | — | Free tier, SDK, point-in-time recovery |
| ORM | Prisma | 6.x | Type-safe queries, migrations |
| Spaced Repetition | sm-2-ts (npm) | 0.2.x | SM-2 algorithm, TypeScript-native |
| AI Evaluator | Gemini 3.1 Pro | GA | Best code reasoning, structured JSON |
| AI Chatbot | Gemini 2.5 Flash | GA | Fast streaming, low first-token latency |
| Deployment | Vercel | — | Zero-config Next.js |

## Architecture Overview
```
Browser
  └── Next.js 15 App Router
        ├── RSC Pages     (lesson routing, curriculum from Supabase)
        ├── Client Components
        │     ├── Monaco Editor       (dynamic import ssr:false)
        │     ├── <iframe sandbox>    (live preview)
        │     ├── Chat Panel          (streaming)
        │     ├── Review Queue UI     (SM-2)
        │     └── Block Timer         (countdown)
        └── API Routes  (server-only — API keys never in browser)
              ├── POST /api/evaluate        → Gemini 3.1 Pro
              ├── POST /api/chat            → Gemini 2.5 Flash (stream)
              ├── POST /api/attempt         → record attempt + block logic
              ├── GET  /api/review-queue    → SM-2 due lessons
              ├── POST /api/review-complete → update SM-2 card
              ├── GET  /api/progress        → per-module completion
              └── POST /api/progress        → write completion record
```

## Prisma Schema

```prisma
model Module {
  id       String   @id @default(cuid())
  slug     String   @unique
  title    String
  order    Int
  color    String
  lessons  Lesson[]
}

model Lesson {
  id          String     @id @default(cuid())
  moduleId    String
  module      Module     @relation(fields: [moduleId], references: [id])
  slug        String     @unique
  title       String
  order       Int
  theory      String
  exercises   Exercise[]
  attempts    Attempt[]
  reviewCards ReviewCard[]
}

model Exercise {
  id               String       @id @default(cuid())
  lessonId         String
  lesson           Lesson       @relation(fields: [lessonId], references: [id])
  type             ExerciseType
  order            Int
  title            String
  description      String
  starterCode      String
  evaluationRubric String
  attempts         Attempt[]
}

enum ExerciseType {
  BUILD_FROM_SCRATCH
  DEBUG_CODE
  COMPLETE_PARTIAL
}

model Attempt {
  id         String   @id @default(cuid())
  exerciseId String
  exercise   Exercise @relation(fields: [exerciseId], references: [id])
  lessonId   String
  lesson     Lesson   @relation(fields: [lessonId], references: [id])
  code       String
  passed     Boolean
  aiScore    Int
  aiFeedback Json
  createdAt  DateTime @default(now())
}

model BlockEvent {
  id          String   @id @default(cuid())
  exerciseId  String
  triggeredAt DateTime @default(now())
  unlocksAt   DateTime
  reason      String
  dismissed   Boolean  @default(false)
}

model ReviewCard {
  id           String   @id @default(cuid())
  lessonId     String   @unique
  lesson       Lesson   @relation(fields: [lessonId], references: [id])
  repetitions  Int      @default(0)
  interval     Int      @default(1)
  easeFactor   Float    @default(2.5)
  nextReviewAt DateTime @default(now())
  lastReviewAt DateTime?
  updatedAt    DateTime @updatedAt
}

model ChatRateLimit {
  id        String   @id @default(cuid())
  userId    String
  createdAt DateTime @default(now())

  @@index([userId, createdAt])
}
```

## SM-2 Quality Mapping
| AI Score | SM-2 Quality (q) |
|---|---|
| 90–100 | 5 |
| 75–89 | 4 |
| 60–74 | 3 |
| 40–59 | 2 |
| < 40 | 1 |

## Architecture Decision Records

### ADR-1: Next.js 15 as Full-Stack Framework
- Context: Need unified frontend + backend
- Decision: Next.js 15 App Router
- Consequences: Single deploy, API Routes protect secrets, RSC reduces client bundle

### ADR-2: Monaco Editor over CodeMirror
- Context: Need professional IDE in browser
- Decision: Monaco Editor (dynamic import, ssr:false)
- Consequences: ~2MB bundle mitigated via lazy loading

### ADR-3: Dual Gemini Model Strategy
- Context: Evaluation needs reasoning; chat needs speed
- Decision: Gemini 3.1 Pro (evaluate) + Gemini 2.5 Flash (chat)
- Consequences: Optimal cost/quality tradeoff

### ADR-4: Supabase over Neon/PlanetScale
- Context: PostgreSQL free tier, single user
- Decision: Supabase — 500MB free, point-in-time recovery

### ADR-5: iframe Sandbox for Live Preview
- Decision: `<iframe srcdoc sandbox="allow-scripts allow-modals">`
- Consequences: Full DOM isolation, user code never runs server-side

### ADR-6: DB-Driven Curriculum
- Context: Content must be editable without redeployment
- Decision: Supabase DB + Prisma seed scripts
- Consequences: Editable, consistent, seedable. AI-generated rejected (non-deterministic).

### ADR-7: SM-2 via sm-2-ts
- Context: Combat Ebbinghaus forgetting curve
- Decision: SM-2 (sm-2-ts npm) for v1; FSRS upgrade path for v2

### ADR-8: Chat Rate Limiting (Server + Client)
- Context: Prevent Gemini API abuse and cost overrun
- Decision: Dual-layer rate limiting — server-side (Prisma ChatRateLimit table, 20 msgs/hour) + client-side (useRateLimit hook)
- Consequences: Protects against runaway costs; server-side is authoritative, client-side is UX optimization

## Performance Targets
| Metric | Target |
|---|---|
| LCP | < 2.5s |
| IDE keystroke → preview | < 100ms post-debounce |
| AI evaluation p90 | < 8s (20s for capstone) |
| AI chatbot first token | < 2s |
| DB curriculum query | < 100ms |
| SM-2 calculation | < 5ms |
| Block check on load | < 50ms |

## Tech Debt
| Item | Destination |
|---|---|
| Monaco ~2MB bundle | Mitigated via dynamic import |
| SM-2 → FSRS upgrade | Could in prd.md; ADR-7 documents path |
| No zod on API routes | Add in future enhancement |

## Rollback Plan
- Trigger: Prisma migration failure or Supabase data corruption
- Strategy: `prisma migrate resolve --rolled-back <id>` + Supabase point-in-time recovery
- Owner: Mario Estrella
- Recovery time: < 30 minutes

## Security Brief

### Vector-1: Gemini API Key Exposure
- Surface: Client JS bundle
- OWASP: A02 Cryptographic Failures
- Mitigation: Key in GEMINI_API_KEY env var, server-side only

### Vector-2: Arbitrary Code Execution via Live Preview
- Surface: `<iframe srcdoc>` rendering user code
- OWASP: A03 Injection
- Mitigation: sandbox="allow-scripts allow-modals" — blocks cross-origin

### Vector-3: Prompt Injection via Chatbot
- Surface: Chat input → Gemini
- OWASP: A03 Injection (LLM)
- Mitigation: Role-constraint system prompt; max 2000 chars; HTML stripped

### Vector-4: CORS Misconfiguration
- Surface: Next.js API Routes
- OWASP: A05 Security Misconfiguration
- Mitigation: Default Next.js same-origin policy; no wildcard CORS

## Bootstrap
Run `npx autoskills` BEFORE `sdd-apply`.
Required files: package.json · prisma/schema.prisma · .env.local.example

## Risks
| Risk | Probability | Mitigation |
|---|---|---|
| Gemini latency > 8s | Medium | 12s timeout + skeleton |
| Monaco 2MB blocks LCP | High | dynamic import |
| SM-2 reviews ignored | Medium | Nav badge + login reminder |

## Changelog
| Version | Date | Description |
|---|---|---|
| 1.0.0 | 2026-04-06 | Initial |
| 1.1.0 | 2026-04-06 | Added DB schema, SM-2, ADR-6/7, BlockEvent/ReviewCard models |
| 1.2.0 | 2026-06-16 | Added ChatRateLimit model, ADR-8 (rate limiting), removed auth from tech debt |
