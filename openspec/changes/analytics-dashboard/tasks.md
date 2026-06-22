# Tasks: Learning Analytics Dashboard

## Review Workload Forecast

Decision needed before apply: Yes
Chained PRs recommended: Yes
Chain strategy: feature-branch-chain
400-line budget risk: Medium

| Field | Value |
|-------|-------|
| Estimated changed lines | ~420 |
| 400-line budget risk | Medium |
| Chained PRs recommended | Yes |
| Suggested split | PR #1 (T1–T4+T7, ~280 LoC): foundation + server widgets. PR #2 (T5–T6, ~114 LoC): client charts. |
| Delivery strategy | ask-always |
| Chain strategy | feature-branch-chain (feature/analytics-dashboard accumulates; PRs target the previous branch) |

### Suggested Work Units

| Unit | Tasks | PR | Base Branch | Scope |
|------|-------|----|-------------|-------|
| 1 | T1, T2, T3, T4, T7 | #1 | `feature/analytics-dashboard` | Route + data + server widgets + page — fully functional dashboard without charts |
| 2 | T5, T6 | #2 | PR #1 branch | Client-side visualizations (heatmap + score trend) |

## Phase 1: Foundation

- [x] **T1** — Scaffold dashboard route protection and sidebar link. `package.json` (+recharts), `middleware.ts` (add `/dashboard` to protectedRoutes + matcher), `app/layout.tsx` (sidebar `<Link>` to `/dashboard`). Deps: —. LoC: ~8. Done: `/dashboard` redirects unauth to `/auth/login?redirectTo=/dashboard`; nav link visible in sidebar. `feat(dashboard): add route scaffolding, middleware protection, and sidebar link`
- [x] **T2** — Create analytics data layer. `lib/data/analytics.ts` — types (`DashboardWindow`, `ScoreTrendPoint`, `ActivityHeatmapPoint`, `TopicMasteryRow`, `DashboardSummary`, `DashboardData`), queries (`getScoreTrend`, `getActivityHeatmap`, `getTopicMastery`, `getSummaryStats`), and `getDashboardData(userId, window)` orchestrator with `cache()`. Reuses `getReviewStats()` from `lib/data/reviews.ts`. Deps: —. LoC: ~105. Done: calling `getDashboardData()` with a seed user returns correctly typed values for all time windows. `feat(analytics): add data layer with cached aggregation queries`

## Phase 2: Server Components

- [x] **T3** — Build dashboard shell, stat cards, window selector. `DashboardShell.tsx` (responsive grid layout), `StatCards.tsx` (4 all-time cards: total attempts, lessons completed, capstones passed, dominated cards), `WindowSelector.tsx` (3 `<Link>`s to `?window=7d|30d|all`, marks active). Deps: T2. LoC: ~80. Done: stat cards show correct all-time totals; window links update URL and re-render. `feat(dashboard): add shell, stat cards, and window selector`
- [x] **T4** — Build topic mastery grid and review forecast. `TopicMasteryGrid.tsx` (per-module pass-rate bar + avg score, muted for zero-attempt modules), `ReviewForecastWidget.tsx` (dueToday + upcoming7Days from `getReviewStats()`). Deps: T2. LoC: ~55. Done: module rows render with correct pass rate; forecast numbers match the existing Reviews page output. `feat(dashboard): add topic mastery grid and review forecast widget`

## Phase 3: Client Charts

- [ ] **T5** — Build activity heatmap. `ActivityHeatmap.tsx` (pure SVG, GitHub-style 7-row × N-column grid, color scale 0–4+ based on daily learning-action count), `ActivityHeatmapDynamic.tsx` (next/dynamic wrapper with ssr:false). Deps: T2. LoC: ~52. Done: heatmap grid renders with colored cells for learning days; empty windows show sparse grid. `feat(dashboard): add activity heatmap (custom SVG)`
- [ ] **T6** — Build score trend chart. `ScoreTrendChart.tsx` (recharts `LineChart` with daily avg attempt score line + `Scatter` dots for capstone scores, 0–100 Y-axis, date X-axis, empty state "Sin intentos todavía"), `ScoreTrendChartDynamic.tsx` (next/dynamic wrapper with ssr:false + `<Skeleton>` loading). Deps: T1 (recharts), T2 (types). LoC: ~62. Done: chart renders with attempt/capstone data for each window; empty window shows placeholder. `feat(dashboard): add score trend chart (recharts)`

## Phase 4: Integration

- [x] **T7** — Wire dashboard page. `app/dashboard/page.tsx` — RSC, reads `searchParams.window` (default `'7d'`), calls `getCurrentUser()`, `redirect('/auth/login?redirectTo=/dashboard')` if unauth, fetches `getDashboardData(userId, window)`, renders `<DashboardShell>` with `<StatCards>`, `<WindowSelector>`, `<TopicMasteryGrid>`, `<ReviewForecastWidget>`, `<ScoreTrendChartDynamic>`, `<ActivityHeatmapDynamic>`. Deps: T1–T6. LoC: ~40. Done: navigating to `/dashboard` shows all widgets; `?window=30d` filters time-dependent charts and mastery; unauth visit redirects. `feat(dashboard): wire RSC page with auth guard and data fetch`
