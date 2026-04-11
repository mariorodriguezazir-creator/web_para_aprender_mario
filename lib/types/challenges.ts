import { type DifficultyLevel } from '@prisma/client'

export type ChallengeStatus = 'locked' | 'available' | 'in_progress' | 'passed'

export type ChallengeWithStatus = {
  id: string
  title: string
  description: string
  starterCode: string
  evaluationRubric: string
  language: string
  order: number
  difficulty: DifficultyLevel
  status: ChallengeStatus
  bestScore: number | null
  attempts: number
}

export type DifficultySection = {
  difficulty: DifficultyLevel
  isUnlocked: boolean
  total: number
  passed: number
  challenges: ChallengeWithStatus[]
}

export type ChallengeHubData = {
  module: { id: string; slug: string; title: string; color: string }
  sections: DifficultySection[]
}

export type ChallengeAttemptError =
  | 'auth_required'
  | 'empty_code'
  | 'challenge_not_found'
  | 'level_locked'
  | 'challenge_blocked'

export type ChallengeAttemptResult = {
  success: boolean
  passed?: boolean
  score?: number
  feedback?: unknown
  error?: ChallengeAttemptError
  unlocksAt?: Date
}
