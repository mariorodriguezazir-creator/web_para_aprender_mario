# docs/requirements/content-governance.md
<!-- version: 2.0.0 | date: 2026-04-09 | feature: content-governance | epic: Epic-2 -->

---
depends-on: curriculum-syllabus.md
---

## Overview
Rules, authoritative sources, update process, and quality standards for all DevLearn curriculum content. No content may be invented or added without passing this checklist.

---

## Authoritative Sources

### HTML
| Source | URL | Cadence |
|---|---|---|
| HTML Living Standard (WHATWG) | https://html.spec.whatwg.org | Continuous (living standard) |
| MDN HTML Reference | https://developer.mozilla.org/en-US/docs/Web/HTML | Continuous |
Current version in v1: HTML Living Standard as of 2026-04-01.
Rule: No HTML4/XHTML elements. No deprecated elements: b, i, center, font, marquee, frameset.

### CSS
| Source | URL | Cadence |
|---|---|---|
| CSS Snapshot 2026 (W3C) | https://www.w3.org/TR/css-2026 | Published 2026-02-26 |
| MDN CSS Reference | https://developer.mozilla.org/en-US/docs/Web/CSS | Continuous |
Current version in v1: CSS Snapshot 2026. Stable modules in scope: Box Model, Color L4, Flexbox, Grid L1, Custom Properties, Selectors L4, Media Queries L4, Positioning, Fonts L4, Values+Units L4.
Rule: No preprocessors (Sass, Less). No proprietary prefixes unless MDN marks them required.

### JavaScript
| Source | URL | Cadence |
|---|---|---|
| ECMAScript spec (TC39) | https://tc39.es/ecma262 | Annual (June) |
| MDN JavaScript Reference | https://developer.mozilla.org/en-US/docs/Web/JavaScript | Continuous |
Current version in v1: ECMAScript 2024 baseline + select ES2025 features.
In scope: let/const, template literals, arrow functions, destructuring, spread/rest, Promises, async/await, fetch, classList, querySelector, addEventListener.
Out of scope for v1: ES2026 Temporal, using/await using, Error.isError(), WeakRef, TypeScript features.
Rule: No var in seed content (only in DEBUG_CODE as antipattern). Always ===, never ==.

---

## Explicitly Out of Scope

> Nota: Las tecnologías marcadas con * eran out of scope en v1. Son **in scope a partir de Epic-9+** (ver curriculum-syllabus.md v3).

| Technology / Pattern | Reason |
|---|---|
| jQuery | Obsolete; teaches abstractions instead of the web platform |
| React / Vue / Angular / Svelte * | Out of scope en v1. React 19 in scope desde Módulo 6 (Epic-14). Vue/Angular/Svelte siguen fuera de scope. |
| Bootstrap / Tailwind (in lessons) | CSS frameworks hide fundamentals |
| Node.js / npm * | Out of scope en v1. Node.js 22 LTS in scope desde Módulo 8 (Epic-15). |
| TypeScript * | Out of scope en v1. TypeScript 5.x in scope desde Módulo 5 (Epic-13). |
| Sass / Less | Same reason as Bootstrap |
| document.write() | Deprecated antipattern |
| innerHTML with user input | Security antipattern — taught as what NOT to do (JS-L6) |
| eval() | Never used, never taught |
| ES2026 Temporal API | Too new for beginner track v1 |

---

## In-Scope Technologies (v2+)

Tecnologías incorporadas en el roadmap v2+. Disponibles a partir de Epic-9+ (ver curriculum-syllabus.md v3 para detalle de módulos y lecciones).

| Technology | Version | Módulo | Authoritative Source |
|---|---|---|---|
| Git / GitHub | Git 2.x | Módulo 4 — git-basics | https://git-scm.com/docs · https://docs.github.com |
| TypeScript | 5.x | Módulo 5 — typescript-basics | https://www.typescriptlang.org/docs |
| React | 19 | Módulo 6 — react-basics | https://react.dev/reference |
| Next.js | 15 App Router | Módulo 7 — nextjs-basics | https://nextjs.org/docs |
| Node.js + Express | 22 LTS + Express 5 | Módulo 8 — nodejs-basics | https://nodejs.org/en/docs · https://expressjs.com/en/5x/api.html |
| PostgreSQL + Supabase + Prisma | PG 16 + Prisma 5 | Módulo 9 — databases-basics | https://www.postgresql.org/docs/16 · https://www.prisma.io/docs · https://supabase.com/docs |
| JWT + OAuth + Supabase Auth | JWT RFC 7519 + OAuth 2.0 RFC 6749 | Módulo 10 — auth-basics | https://jwt.io/introduction · https://supabase.com/docs/guides/auth |

---

## Content Quality Checklist

### Theory content
- [ ] Accurate per authoritative source (MDN or spec — not Stack Overflow alone)
- [ ] Written in simple Spanish
- [ ] ≥1 code example in pre/code format
- [ ] No deprecated elements or patterns
- [ ] No var, no ==, no jQuery
- [ ] < 400 words

### Exercise content
- [ ] COMPLETE_PARTIAL: gaps marked // TODO: or /* COMPLETA AQUÍ */
- [ ] DEBUG_CODE: bugs are realistic beginner mistakes
- [ ] BUILD_FROM_SCRATCH: spec is unambiguous
- [ ] Rubric: 4-8 binary criteria stored as JSON array
- [ ] No exercise requires knowledge beyond current or prior lessons

### Capstone content
- [ ] Completable in 1-2 focused sessions
- [ ] Uses concepts from ALL module lessons
- [ ] Rubric: 7-10 criteria, pass = ≥7/8

---

## Rubric Storage Format

Exercise.evaluationRubric stored as JSON string:
[
  {"id": "r1", "criterion": "DOCTYPE declaration is correct", "required": true},
  {"id": "r2", "criterion": "meta charset=UTF-8 in head", "required": true}
]

Gemini prompt structure:
"Evaluate this [exerciseType] exercise.
Return JSON: {passed:boolean, score:0-100, results:[{id,passed,note}], explanation:string}
Criteria: [rubric JSON]
Student code: [code]"

---

## Update Process

Trigger conditions:
| Trigger | Action |
|---|---|
| New ECMAScript release (June) | Review JS module for new stable features |
| New CSS Snapshot published | Check for new stable modules |
| MDN marks feature deprecated | Update affected lessons within 30 days |
| Exercise bug found | Fix within 7 days via Supabase admin (no redeploy) |

No-redeploy path (theory/exercise text):
1. Log in to Supabase dashboard
2. Edit Lesson.theory or Exercise.starterCode / evaluationRubric field
3. Change takes effect on next page load

Adding new lesson (requires redeploy):
1. Update prisma/seed.ts with new Lesson and Exercise entries
2. Run npx prisma db seed on production DB
3. Update curriculum-syllabus.md (minor version bump)

Review cadence:
| Review | Frequency | Owner |
|---|---|---|
| Full curriculum audit | Quarterly (April, July, October, January) | Mario Estrella |
| ECMAScript new release review | Annual (June) | Mario Estrella |
| Individual exercise bug | As found | Mario Estrella |

---

## Dependencies
- curriculum-syllabus.md: defines what content exists
- curriculum-content.md: defines DB schema that stores it
- tech_brief.md: defines how content is fetched (RSC + Prisma)

## Risks
| Risk | Mitigation |
|---|---|
| External APIs go down (jsonplaceholder, picsum) | Document offline fallback in exercise instructions |
| Content becomes stale | Quarterly review cycle |
| Rubric JSON malformed in seed | Validate with JSON.parse in seed script; throw on invalid |

## Changelog
| Version | Date | Description |
|---|---|---|
| 1.0.0 | 2026-04-06 | Initial — sources, out-of-scope, quality checklist, update process, rubric format |
| 2.0.0 | 2026-04-09 | React, Node.js, TypeScript removidos de out-of-scope (in scope v2+). Agregada sección "In-Scope Technologies (v2+)" con Git, TypeScript, React, Next.js, Node.js, Databases, Auth. Nota de contexto histórico en out-of-scope table. |
