# docs/requirements/learning-ecosystem.md
<!-- version: 2.0.0 | date: 2026-04-09 | feature: learning-ecosystem | epic: Epic-1 to Epic-11 -->

---
depends-on: none (foundational)
---

## Overview
Defines the app shell infrastructure: navigation, IDE, AI evaluator, chatbot, and progress tracker. These are the technical components that host the curriculum.

---

## Story 1 — Core Navigation Shell
**As Mario, I want a clean sidebar navigation so I can move between modules and lessons.**

### AC-1
Given the app loads, the sidebar shows all 3 modules with their lessons listed. Clicking a lesson navigates to /learn/[module]/[lesson].

### AC-2
Active lesson is visually highlighted. Completed lessons show a ✅ indicator.

### Definition of Done
- [ ] Sidebar renders all modules/lessons from DB
- [ ] Active state and completion indicators working
- [ ] Navigation works without full page reload (Next.js routing)

### A11y AC
- Sidebar uses `<nav>` with `aria-label="Curriculum"`
- Active link has `aria-current="page"`

### Changelog
| Version | Date | Description |
|---|---|---|
| 1.0.0 | 2026-04-06 | Initial |

---

## Story 2 — Monaco IDE + Live Preview
**As Mario, I want a code editor with live preview so I can see results instantly.**

### AC-1
Monaco Editor loads in the IDE panel (dynamic import, no SSR). Live preview updates after 300ms debounce.

### AC-2
Reset button restores `exercise.starterCode`. Editor is read-only when a BlockEvent is active.

### Definition of Done
- [ ] Monaco dynamic import working
- [ ] iframe sandbox preview with 300ms debounce
- [ ] Reset restores starterCode
- [ ] Read-only mode on active block

### Security AC
iframe uses `sandbox="allow-scripts allow-modals"` — no cross-origin access.

### A11y AC
Editor region has `aria-label="Code editor"`. Reset button has descriptive aria-label.

### Changelog
| Version | Date | Description |
|---|---|---|
| 1.0.0 | 2026-04-06 | Initial |

---

## Story 3 — AI Code Evaluator
**As Mario, I want AI to evaluate my code and tell me what's right and wrong.**

### AC-1
POST /api/evaluate sends code + exercise rubric to Gemini 3.1 Pro. Returns `{passed, score, feedback[]}` within 8s (p90).

### AC-2
Feedback panel shows each rubric criterion with pass/fail and AI explanation. Score displayed as 0-100.

### Definition of Done
- [ ] /api/evaluate implemented, Gemini key server-side only
- [ ] EvaluationResult schema validated (zod)
- [ ] Feedback rendered per criterion
- [ ] Loading skeleton shown during evaluation
- [ ] 12s timeout with error state

### Security AC
GEMINI_API_KEY never in client bundle. Verified by CI grep on build output.

### Changelog
| Version | Date | Description |
|---|---|---|
| 1.0.0 | 2026-04-06 | Initial |

---

## Story 4 — AI Chatbot Assistant
**As Mario, I want a context-aware chatbot so I can ask questions without leaving the lesson.**

### AC-1
Chat panel available on all lesson pages. Sends lesson title + current exercise as context.

### AC-2
Gemini 2.5 Flash streams response token-by-token. First token visible < 2s.

### AC-3
If a BlockEvent is active, chatbot context includes block state and suggests theory review.

### Definition of Done
- [ ] /api/chat streaming endpoint using Gemini 2.5 Flash
- [ ] Context injection: module, lesson, exercise, block state
- [ ] Token streaming renders progressively in UI
- [ ] Input capped at 2000 chars; HTML stripped server-side

### Security AC
User chat input HTML-stripped before Gemini call. System prompt constrains role to coding tutor only.

### Changelog
| Version | Date | Description |
|---|---|---|
| 1.0.0 | 2026-04-06 | Initial |

---

## Story 5 — Progress Tracker
**As Mario, I want to see my progress per module so I know how far I've come.**

### AC-1
Progress bar per module = completed_exercises / total_exercises × 100.

### AC-2
Module marked as graduated when: all exercises passed + capstone score ≥ 7/8 criteria.

### Definition of Done
- [ ] Progress calculated from Attempt records
- [ ] Module graduation condition: 100% exercises + capstone ≥ 7/8
- [ ] Graduation screen shown on module completion
- [ ] Progress persists across sessions (DB-backed)

### Changelog
| Version | Date | Description |
|---|---|---|
| 1.0.0 | 2026-04-06 | Initial |

---

## Story 6 — Challenge Hub
**Como Mario, quiero acceder a ejercicios adicionales por nivel (junior/mid/senior) después de completar cada módulo para seguir practicando en profundidad.**

### AC-1
Challenge Hub visible y accesible solo después de aprobar el capstone del módulo (score ≥ 7/8 criterios). Antes del capstone, la sección existe pero está bloqueada con mensaje explicativo.

### AC-2
3 niveles disponibles: Junior (10 ejercicios), Mid (10 ejercicios), Senior (10 ejercicios). Los niveles se muestran en orden; los bloqueados son visibles pero no interactuables.

### AC-3
Progresión entre niveles: Mid se desbloquea al completar ≥7/10 ejercicios Junior; Senior se desbloquea al completar ≥7/10 ejercicios Mid.

### AC-4
Cada ejercicio del Challenge Hub usa el mismo flujo de evaluación AI (Gemini 3.1 Pro + rubric JSON) que los ejercicios de lecciones. El resultado se guarda en DB.

### Definition of Done
- [ ] Capstone score gatekeeping server-side (no solo client-side)
- [ ] 3 niveles renderizados con estado correcto (bloqueado/disponible/completado)
- [ ] Lógica de desbloqueo ≥7/10 implementada y testeada
- [ ] /api/evaluate acepta ejercicios de Challenge Hub sin cambios de contrato

### Changelog
| Version | Date | Description |
|---|---|---|
| 2.0.0 | 2026-04-09 | Initial — Challenge Hub post-capstone con 3 niveles y progresión |

---

## Story 7 — Sistema de Progreso de Lecciones
**Como Mario, quiero ver mis lecciones completadas marcadas visualmente y mi progreso por módulo para saber dónde estoy.**

### AC-1
Una lección se marca como completada automáticamente cuando todos sus ejercicios tienen al menos un intento pasado (passed: true) en DB.

### AC-2
El sidebar muestra ✅ en cada lección completada. El marcador se actualiza sin reload de página (después de cada evaluación exitosa).

### AC-3
Barra de progreso por módulo: (lecciones completadas / total lecciones) × 100%. Visible en la vista del módulo y en el sidebar de nivel superior.

### AC-4
El capstone del módulo se desbloquea automáticamente cuando el 100% de las lecciones del módulo están completadas. Antes del 100%, el capstone es visible pero no accesible.

### AC-5
El progreso persiste en DB. Tabla `LessonProgress` con columnas: `userId`, `lessonId`, `completedAt`, `exercisesPassed`. `ModuleProgress` agregado por módulo.

### Definition of Done
- [ ] Tabla `LessonProgress` y `ModuleProgress` en schema Prisma
- [ ] Cálculo de completado: todos los ejercicios de la lección con passed:true
- [ ] Sidebar actualiza ✅ reactivamente post-evaluación
- [ ] Barra de progreso de módulo calculada desde DB
- [ ] Capstone lock/unlock basado en 100% lecciones (server-side)
- [ ] Progreso correcto tras refrescar la página (DB-backed)

### Changelog
| Version | Date | Description |
|---|---|---|
| 2.0.0 | 2026-04-09 | Initial — LessonProgress, ModuleProgress, desbloqueo de capstone al 100% |

---

## Dependencies
- Epic-2 (DB curriculum) must exist before stories 2-5
- Epic-3 (IDE) before Epic-4 (AI evaluator)
- Epic-6 (Progress Tracker) before Story 6 (Challenge Hub) y Story 7 (Progreso de Lecciones)

## Risks
| Risk | Mitigation |
|---|---|
| Monaco SSR crash | dynamic import with ssr:false |
| Gemini latency > 8s | Skeleton + 12s timeout + error state |
| Challenge Hub desbloqueo incorrecto | Gate server-side via capstone score en DB, no solo client-side |
| LessonProgress desincronizado | Recalcular progreso desde Attempt records en cada request, no cachear en client |

## Changelog
| Version | Date | Description |
|---|---|---|
| 1.0.0 | 2026-04-06 | Initial — 5 stories covering app shell |
| 2.0.0 | 2026-04-09 | Story 6 (Challenge Hub): ejercicios junior/mid/senior por módulo, desbloqueo post-capstone, progresión entre niveles. Story 7 (Progreso de Lecciones): LessonProgress en DB, barra de progreso, marcado ✅, desbloqueo de capstone al 100%. |
