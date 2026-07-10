# Learning Analytics Specification

## Purpose

Provide self-learners with a personal analytics dashboard that answers "Am I improving?" by visualizing score trends, activity patterns, topic mastery, and spaced-repetition forecast — all derived from existing attempt and review data.

## Requirements

### Requirement: Dashboard Access Control

The dashboard SHALL be accessible only to authenticated self-learners viewing their own data. Unauthenticated requests MUST be redirected to login.

#### Scenario: Authenticated learner accesses dashboard

- GIVEN an authenticated learner
- WHEN the learner navigates to the dashboard route
- THEN the dashboard displays the learner's own analytics data

#### Scenario: Unauthenticated user blocked

- GIVEN an unauthenticated user
- WHEN the user attempts to access the dashboard route
- THEN the system redirects the user to the login page

### Requirement: Time Window Selection

The dashboard MUST provide a time window selector with three options: 7 days, 30 days, and all-time. Selecting a window SHALL filter all time-dependent widgets.

#### Scenario: User selects 7-day window

- GIVEN the dashboard is displayed
- WHEN the user selects the 7-day time window
- THEN the score trend, activity heatmap, topic mastery, and summary cards reflect only the last 7 days of data

#### Scenario: User selects all-time window

- GIVEN the dashboard is displayed
- WHEN the user selects the all-time window
- THEN all widgets reflect the learner's complete history

### Requirement: Score Trend Visualization

The dashboard SHALL display a line chart of the learner's score trend over the selected time window. The chart MUST plot attempt scores and capstone scores over time.

#### Scenario: Score trend shows data over window

- GIVEN a learner with attempts spanning 30 days
- WHEN the 30-day window is selected
- THEN the line chart displays score values on the Y-axis against dates on the X-axis

#### Scenario: No attempts in window

- GIVEN a learner with no attempts in the selected window
- WHEN the window is selected
- THEN the score trend chart displays an empty state indicating no data

### Requirement: Activity Heatmap

The dashboard SHALL display an activity heatmap showing "learning days." A learning day is defined as a day on which the learner performed at least one of: submitted an attempt, rated a review card, submitted a capstone attempt, or submitted a challenge attempt. Reading theory or navigating lessons without performing these actions MUST NOT count as a learning day.

#### Scenario: Day with attempt submission counts as learning day

- GIVEN a learner submitted one exercise attempt on 2026-06-15
- WHEN the heatmap renders
- THEN 2026-06-15 is marked as a learning day

#### Scenario: Day with only theory reading does not count

- GIVEN a learner navigated to multiple lessons on 2026-06-16 but submitted no attempts, reviews, capstones, or challenges
- WHEN the heatmap renders
- THEN 2026-06-16 is NOT marked as a learning day

#### Scenario: No activity in window

- GIVEN a learner with no qualifying actions in the selected window
- WHEN the heatmap renders
- THEN all days in the window show no activity

### Requirement: Topic Mastery Breakdown

The dashboard SHALL display per-module mastery as either pass rate or average score for the selected time window.

#### Scenario: Module with mixed results

- GIVEN a learner has 4 attempts in a module with 3 passing
- WHEN the dashboard renders
- THEN the module shows a 75% pass rate or equivalent average score

#### Scenario: Module with no attempts

- GIVEN a learner has no attempts in a module
- WHEN the dashboard renders
- THEN the module shows zero activity or is omitted

### Requirement: SM-2 Review Forecast

The dashboard SHALL display a review forecast showing cards due today and cards due in the upcoming 7 days. The forecast values MUST align with the existing review statistics computation.

#### Scenario: Forecast with due cards

- GIVEN a learner has 3 review cards due today and 5 due within 7 days
- WHEN the dashboard renders
- THEN the forecast shows 3 due today and 5 upcoming within 7 days

#### Scenario: No cards due

- GIVEN a learner has no review cards due within 7 days
- WHEN the dashboard renders
- THEN the forecast shows zero due today and zero upcoming

### Requirement: Summary Stat Cards

The dashboard SHALL display summary cards showing: total attempts, lessons completed, capstones passed, and dominated review cards.

#### Scenario: Summary reflects totals

- GIVEN a learner with 50 attempts, 12 completed lessons, 3 passed capstones, and 8 dominated cards
- WHEN the dashboard renders
- THEN the stat cards display 50, 12, 3, and 8 respectively

#### Scenario: New learner with no activity

- GIVEN a learner who has just registered with no activity
- WHEN the dashboard renders
- THEN all stat cards display zero

### Requirement: Data Derivation Constraint

All dashboard metrics MUST be derivable from existing per-user attempt, review, capstone, and challenge data with timestamps. The system MUST NOT require new analytics-specific data tables or event streams.

#### Scenario: Metrics computed from existing models

- GIVEN the dashboard is rendering for a learner
- WHEN metrics are computed
- THEN all values are derived from Attempt, ReviewCard, CapstoneAttempt, and ChallengeAttempt records filtered by the learner's user ID
