# Proposal: Learning Analytics Dashboard

## Intent

Self-learners on DevLearn cannot answer "Am I improving?" — the homepage shows only a progress bar and review counts. Rich data already exists (`Attempt.aiScore`, `CapstoneAttempt`, `ChallengeAttempt`, `ReviewCard`, `BlockEvent`) but is never aggregated or visualized. This change surfaces that data as an interactive analytics dashboard so learners see their growth over time.

## Scope

### In Scope
- Score trend chart (line) over 7d / 30d / all-time windows using `Attempt.aiScore` + `CapstoneAttempt` history
- Activity heatmap (GitHub-style) — "learning day" = ≥1 attempt submitted OR ≥1 review rated OR ≥1 capstone/challenge submitted
- Topic mastery breakdown (per-module pass rate or average score)
- SM-2 review forecast (due today, upcoming 7 days — already computed by `getReviewStats()`)
- Static summary stat cards (total attempts, lessons completed, capstones passed, dominated cards)
- Time window selector (7d / 30d / all-time)
- Dashboard route (`/dashboard` or homepage integration)

### Out of Scope
- Public shareable profile or portfolio page
- Leaderboard / ranking / social features
- Adaptive learning pathways or recommendations
- Streaks, XP, achievements, gamification
- New analytics events table — derive everything from existing timestamps
- Instructor / admin / multi-user views (single-user, self-learner only)

## Capabilities

> Contract between proposal and specs phases.

### New Capabilities
- `learning-analytics`: Dashboard UI, data aggregation queries, chart components, and time-window filtering for learner progress visualization.

### Modified Capabilities
None — `openspec/specs/` does not exist yet; all capabilities are new.

## Approach

- **Charts**: `recharts` via `next/dynamic` (`ssr: false`) — line chart for score trends, custom SVG heatmap for activity calendar.
- **Static cards**: React Server Components for stat summaries (no client JS needed).
- **Data layer**: New `lib/data/analytics.ts` with Prisma queries aggregating existing models by date buckets. Server Actions in `app/actions/analytics.ts` for window-switching.
- **No new DB tables**: All metrics derived from `createdAt` on existing models. Add a composite index on `Attempt(userId, createdAt)` if query profiling warrants it.
- **Auth**: Existing Supabase Auth + RLS — no new roles or permissions.

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `app/page.tsx` or `app/dashboard/page.tsx` | New/Modified | Dashboard route with chart + stat layout |
| `lib/data/analytics.ts` | New | Aggregation queries over Attempt, ReviewCard, CapstoneAttempt |
| `app/actions/analytics.ts` | New | Server Actions for time-window data fetching |
| `components/charts/` | New | Score trend line chart, activity heatmap (client components) |
| `components/dashboard/` | New | Stat cards, topic mastery grid, review forecast widget |
| `prisma/schema.prisma` | Modified | Add index on `Attempt(userId, createdAt)` if needed |
| `app/layout.tsx` | Modified | Sidebar navigation link to dashboard |
| `middleware.ts` | Modified | Route matcher for `/dashboard` |
| `package.json` | Modified | Add `recharts` dependency |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| recharts bundle size (~50KB) | Medium | Dynamic import with `ssr: false`; loaded only on dashboard route |
| Slow aggregation queries on large attempt history | Low | Composite index on `(userId, createdAt)`; time-window limits reduce scan |
| No test framework installed — untested implementation | High | Recommend vitest + React Testing Library as prerequisite (decide at tasks phase) |
| Heatmap rendering complexity across time zones | Low | Use UTC dates from DB; normalize client-side for display |

## Rollback Plan

1. Remove `/dashboard` route and sidebar link — no existing functionality is altered.
2. Drop the `recharts` dependency from `package.json`.
3. Remove the composite index on `Attempt` if added (non-destructive Prisma migration).
4. Delete `lib/data/analytics.ts`, `app/actions/analytics.ts`, and `components/charts/`.

## Dependencies

- `recharts` (npm) — charting library for React
- **Recommended prerequisite**: vitest + React Testing Library (not installed; surface decision at tasks phase — install before this slice vs. defer)

## Success Criteria

- [ ] Dashboard renders score trend chart with real user attempt data across 7d/30d/all-time windows
- [ ] Activity heatmap correctly identifies learning days from existing timestamp data
- [ ] Topic mastery shows per-module pass rate or average score
- [ ] Review forecast matches existing `getReviewStats()` output (due today, upcoming 7 days)
- [ ] Dashboard loads without blocking other routes; recharts loaded only on dashboard
- [ ] No new database tables created; at most one additive index migration
