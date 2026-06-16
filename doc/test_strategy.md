# docs/test_strategy.md
<!-- version: 1.2.0 | date: 2026-06-16 | project: DevLearn Platform -->

## Unit Tests — Coverage Targets
- Next.js components: 85% (React Testing Library)
- API routes: 90% (Supertest)
- Prisma queries: 100% (prisma-mock)
- Evaluation prompt builder: 100%
- **SM-2 Engine: 100%**
  - `calculateNextReview(card, quality)`: all quality values 0-5
  - `mapAiScoreToQuality(score)`: edge cases 0, 39, 40, 59, 60, 74, 75, 89, 90, 100
- Failure block logic: 100%
  - `getConsecutiveFailures(attempts[], exerciseId)`
  - `isBlockActive(blockEvents[], exerciseId)`

## Integration Tests
- Lesson page route → correct module/lesson/exercises from test DB
- POST /api/attempt with passed:false × 3 → BlockEvent created
- POST /api/attempt with passed:true → consecutive counter reset
- POST /api/evaluate → Gemini returns structured EvaluationResult
- Lesson completion → ReviewCard created with SM-2 defaults
- POST /api/review-complete → ReviewCard updated with new interval

## E2E Tests (Playwright)
- First lesson visit: theory shown → click "Listo para practicar" → exercises appear
- Complete exercise: submit code → AI returns feedback → progress updates
- Fail 3 times on same exercise → IDE locked → countdown visible
- Review queue: complete lesson → advance date → review badge appears
- Full module flow: all exercises + capstone → graduation screen

## Security Tests
- Gemini API key not present in any client bundle (grep in CI)
- iframe sandbox attribute present on live preview (DOM assertion)
- Chat input with script injection: `<script>alert(1)</script>` → stripped server-side
- POST /api/attempt with active block → returns 423 Locked
- Chat rate limit: 21st message within 1 hour → returns 429 Too Many Requests
- ChatRateLimit table correctly prunes entries older than 1 hour

## Performance Tests
- LCP < 2.5s on first load (Vercel Analytics)
- IDE keystroke → preview < 100ms post-debounce
- AI evaluation p90 < 8s

## Tools
| Layer | Tool |
|---|---|
| Unit | Vitest + React Testing Library |
| Integration | Supertest + Prisma test DB |
| E2E | Playwright |
| Security | Custom CI grep + Playwright assertions |
| Performance | Vercel Analytics + Chrome Performance API |

## Risks
| Risk | Mitigation |
|---|---|
| Gemini latency in E2E | Mock Gemini in E2E; use real in integration only |
| Test DB drift | Reset with `prisma migrate reset` before each CI run |

## Changelog
| Version | Date | Description |
|---|---|---|
| 1.0.0 | 2026-04-06 | Initial |
| 1.1.0 | 2026-04-06 | Added SM-2 unit tests (100% coverage), failure block unit tests |
| 1.2.0 | 2026-06-16 | Added chat rate limiting security tests (429 response, pruning) |
