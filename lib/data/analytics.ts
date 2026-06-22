import { cache } from 'react'

import { getAllPassedCapstoneModuleIds } from '@/lib/data/capstone'
import { getModules, getProgress } from '@/lib/data/curriculum'
import { prisma } from '@/lib/prisma'
import { getReviewStats, type ReviewStats } from './reviews'

export type DashboardWindow = '7d' | '30d' | 'all'

export interface ScoreTrendPoint {
  date: string
  avgAttemptScore: number | null
  capstoneScores: number[]
}

export interface ActivityHeatmapPoint {
  date: string
  count: number
}

export interface TopicMasteryRow {
  moduleId: string
  moduleSlug: string
  moduleTitle: string
  moduleColor: string
  attempts: number
  passed: number
  passRate: number
  avgScore: number
}

export interface DashboardSummary {
  totalAttempts: number
  lessonsCompleted: number
  capstonesPassed: number
  dominatedCards: number
}

export interface DashboardData {
  window: DashboardWindow
  scoreTrend?: ScoreTrendPoint[]
  heatmap?: ActivityHeatmapPoint[]
  topicMastery: TopicMasteryRow[]
  summary: DashboardSummary
  forecast: ReviewStats
}

const VALID_WINDOWS: DashboardWindow[] = ['7d', '30d', 'all']

export function parseWindow(value: string | undefined): DashboardWindow {
  if (value && VALID_WINDOWS.includes(value as DashboardWindow)) {
    return value as DashboardWindow
  }

  return '7d'
}

function getWindowStart(window: DashboardWindow): Date | null {
  if (window === 'all') {
    return null
  }

  const days = window === '7d' ? 7 : 30
  const start = new Date()
  start.setUTCDate(start.getUTCDate() - (days - 1))
  start.setUTCHours(0, 0, 0, 0)

  return start
}

function toUtcDateKey(date: Date): string {
  return date.toISOString().slice(0, 10)
}

function buildDateBuckets(window: DashboardWindow): Map<string, number> {
  const buckets = new Map<string, number>()

  if (window === 'all') {
    return buckets
  }

  const days = window === '7d' ? 7 : 30
  const today = new Date()

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today)
    date.setUTCDate(date.getUTCDate() - i)
    date.setUTCHours(0, 0, 0, 0)
    buckets.set(toUtcDateKey(date), 0)
  }

  return buckets
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
async function getScoreTrend(
  userId: string,
  window: DashboardWindow
): Promise<ScoreTrendPoint[]> {
  const since = getWindowStart(window)
  const dateFilter = since ? { gte: since } : undefined

  const [attempts, capstoneAttempts] = await Promise.all([
    prisma.attempt.findMany({
      where: { userId, createdAt: dateFilter },
      select: { createdAt: true, aiScore: true },
      orderBy: { createdAt: 'asc' },
    }),
    prisma.capstoneAttempt.findMany({
      where: { userId, createdAt: dateFilter },
      select: { createdAt: true, totalScore: true },
      orderBy: { createdAt: 'asc' },
    }),
  ])

  const attemptScoresByDate = new Map<string, number[]>()
  for (const attempt of attempts) {
    const key = toUtcDateKey(attempt.createdAt)
    const scores = attemptScoresByDate.get(key) ?? []
    scores.push(attempt.aiScore)
    attemptScoresByDate.set(key, scores)
  }

  const capstoneScoresByDate = new Map<string, number[]>()
  for (const attempt of capstoneAttempts) {
    const key = toUtcDateKey(attempt.createdAt)
    const scores = capstoneScoresByDate.get(key) ?? []
    scores.push(attempt.totalScore)
    capstoneScoresByDate.set(key, scores)
  }

  const dates = new Set([...attemptScoresByDate.keys(), ...capstoneScoresByDate.keys()])
  const sortedDates = [...dates].sort()

  return sortedDates.map((date) => {
    const scores = attemptScoresByDate.get(date) ?? []
    const avgAttemptScore = scores.length > 0
      ? Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length)
      : null

    return {
      date,
      avgAttemptScore,
      capstoneScores: capstoneScoresByDate.get(date) ?? [],
    }
  })
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
async function getActivityHeatmap(
  userId: string,
  window: DashboardWindow
): Promise<ActivityHeatmapPoint[]> {
  const since = getWindowStart(window)
  const dateFilter = since ? { gte: since } : undefined

  const [attempts, capstoneAttempts, challengeAttempts, reviewedCards] = await Promise.all([
    prisma.attempt.findMany({
      where: { userId, createdAt: dateFilter },
      select: { createdAt: true },
    }),
    prisma.capstoneAttempt.findMany({
      where: { userId, createdAt: dateFilter },
      select: { createdAt: true },
    }),
    prisma.challengeAttempt.findMany({
      where: { userId, createdAt: dateFilter },
      select: { createdAt: true },
    }),
    prisma.reviewCard.findMany({
      where: {
        userId,
        lastReviewAt: dateFilter,
      },
      select: { lastReviewAt: true },
    }),
  ])

  const buckets = buildDateBuckets(window)

  function increment(date: Date) {
    const key = toUtcDateKey(date)
    buckets.set(key, (buckets.get(key) ?? 0) + 1)
  }

  for (const attempt of attempts) increment(attempt.createdAt)
  for (const attempt of capstoneAttempts) increment(attempt.createdAt)
  for (const attempt of challengeAttempts) increment(attempt.createdAt)
  for (const card of reviewedCards) {
    if (card.lastReviewAt) {
      increment(card.lastReviewAt)
    }
  }

  return [...buckets.entries()]
    .map(([date, count]) => ({ date, count }))
    .sort((a, b) => a.date.localeCompare(b.date))
}

async function getTopicMastery(
  userId: string,
  window: DashboardWindow
): Promise<TopicMasteryRow[]> {
  const since = getWindowStart(window)
  const dateFilter = since ? { gte: since } : undefined

  const modules = await getModules()

  const attempts = await prisma.attempt.findMany({
    where: { userId, createdAt: dateFilter },
    select: {
      passed: true,
      aiScore: true,
      exercise: {
        select: {
          lesson: {
            select: {
              moduleId: true,
            },
          },
        },
      },
    },
  })

  const attemptsByModule = new Map<string, typeof attempts>()
  for (const attempt of attempts) {
    const moduleId = attempt.exercise.lesson.moduleId
    const list = attemptsByModule.get(moduleId) ?? []
    list.push(attempt)
    attemptsByModule.set(moduleId, list)
  }

  return modules.map((module) => {
    const moduleAttempts = attemptsByModule.get(module.id) ?? []
    const passed = moduleAttempts.filter((attempt) => attempt.passed).length
    const attempts = moduleAttempts.length
    const passRate = attempts > 0 ? passed / attempts : 0
    const avgScore = attempts > 0
      ? Math.round(moduleAttempts.reduce((sum, attempt) => sum + attempt.aiScore, 0) / attempts)
      : 0

    return {
      moduleId: module.id,
      moduleSlug: module.slug,
      moduleTitle: module.title,
      moduleColor: module.color,
      attempts,
      passed,
      passRate,
      avgScore,
    }
  })
}

async function getSummaryStats(userId: string): Promise<DashboardSummary> {
  const [modules, totalAttempts, dominatedCards, passedCapstoneModuleIds] = await Promise.all([
    getModules(),
    prisma.attempt.count({ where: { userId } }),
    prisma.reviewCard.count({ where: { userId, dominated: true } }),
    getAllPassedCapstoneModuleIds(userId),
  ])

  const progress = await getProgress(modules, userId)

  return {
    totalAttempts,
    lessonsCompleted: progress.totalCompleted,
    capstonesPassed: passedCapstoneModuleIds.size,
    dominatedCards,
  }
}

export const getDashboardData = cache(async (
  userId: string,
  window: DashboardWindow
): Promise<DashboardData> => {
  const [topicMastery, summary, forecast] = await Promise.all([
    getTopicMastery(userId, window),
    getSummaryStats(userId),
    getReviewStats(userId),
  ])

  return {
    window,
    topicMastery,
    summary,
    forecast,
  }
})
