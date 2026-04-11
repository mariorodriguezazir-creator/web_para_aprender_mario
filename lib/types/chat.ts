export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  createdAt: Date
}

export interface ExerciseSummary {
  id: string
  description: string
  language: string
}

export interface AttemptSummary {
  exerciseId: string
  passed: boolean
  feedback: string[]
  hint?: string
}

export type ChatContextType =
  | {
      type: 'lesson'
      lessonTitle: string
      lessonSlug: string
      moduleTitle: string
      lessonTheory: string
      exercises: ExerciseSummary[]
      recentAttempts: AttemptSummary[]
    }
  | {
      type: 'capstone'
      capstoneTitle: string
      moduleTitle: string
      moduleSlug: string
      capstoneBrief: string
      language: string
      recentAttempts: AttemptSummary[]
    }
  | {
      type: 'challenge'
      challengeTitle: string
      moduleTitle: string
      moduleSlug: string
      challengeDescription: string
      difficulty: string
      language: string
      recentAttempts: AttemptSummary[]
    }

export interface RateLimitEntry {
  timestamp: number
}

export interface RateLimitState {
  timestamps: number[]
}
