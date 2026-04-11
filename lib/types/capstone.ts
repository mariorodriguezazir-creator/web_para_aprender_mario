import { type Prisma } from '@prisma/client'

export type CriterionResult = {
  score: number
  passed: boolean
  feedback: string
}

export type CapstoneEvaluationResult = {
  functionality: CriterionResult
  codeQuality: CriterionResult
  architecture: CriterionResult
  bestPractices: CriterionResult
  errorHandling: CriterionResult
  documentation: CriterionResult
  performance: CriterionResult
  accessibility: CriterionResult
  totalScore: number
  overallFeedback: string
  passed: boolean
}

export type CapstoneWithModule = Prisma.CapstoneGetPayload<{
  include: {
    module: true
  }
}>

export type CapstoneAttemptWithDetails = Prisma.CapstoneAttemptGetPayload<{
  include: {
    capstone: {
      include: {
        module: true
      }
    }
  }
}>
