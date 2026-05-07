import { fallbackEvaluate } from '@/lib/evaluation/fallback'
import { GEMINI_MODEL, getGeminiClient, withTimeout } from '@/lib/gemini'
import {
  buildEvaluationPrompt,
  EVALUATION_SCHEMA,
  VISUAL_VERIFICATION_DISCLAIMER,
  validateEvaluationResponse,
} from '@/lib/prompts/code-evaluation'

export interface EvaluateCodeInput {
  code: string
  exercise: {
    title: string
    description: string
    evaluationRubric: string
    previewFixtureHtml?: string | null
    targetSelectors?: string[] | null
  }
}

export interface EvaluateCodeResult {
  score: number
  feedback: string[]
  hint?: string
  passed: boolean
  fallback?: boolean
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function fixtureContainsSelector(fixtureHtml: string, selector: string): boolean {
  const normalizedSelector = selector.trim()

  if (!normalizedSelector) {
    return true
  }

  const selectorParts = normalizedSelector.split(/\s+/)
  const targetSelector = selectorParts[selectorParts.length - 1]

  const classMatch = targetSelector.match(/\.([a-zA-Z0-9_-]+)/)
  if (classMatch) {
    const className = escapeRegExp(classMatch[1])
    return new RegExp(`class=["'][^"']*(^|\\s)${className}(\\s|$)[^"']*["']`).test(fixtureHtml)
  }

  const idMatch = targetSelector.match(/#([a-zA-Z0-9_-]+)/)
  if (idMatch) {
    const id = escapeRegExp(idMatch[1])
    return new RegExp(`id=["']${id}["']`).test(fixtureHtml)
  }

  const attributeMatch = targetSelector.match(/^\[([a-zA-Z0-9_-]+)(?:=["']?([^"'\]]+)["']?)?\]$/)
  if (attributeMatch) {
    const attribute = escapeRegExp(attributeMatch[1])
    const value = attributeMatch[2] ? escapeRegExp(attributeMatch[2]) : null
    return value
      ? new RegExp(`${attribute}=["']${value}["']`).test(fixtureHtml)
      : new RegExp(`\s${attribute}(\s|=|>)`).test(fixtureHtml)
  }

  const tagName = targetSelector.replace(/[^a-zA-Z0-9-]/g, '')
  return tagName.length > 0 && new RegExp(`<${escapeRegExp(tagName)}(\\s|>|/)`, 'i').test(fixtureHtml)
}

function getMissingTargetSelectors(
  fixtureHtml: string | null | undefined,
  targetSelectors: string[] | null | undefined
): string[] {
  const normalizedFixture = fixtureHtml?.trim()
  const normalizedSelectors = targetSelectors?.filter((selector) => selector.trim().length > 0) ?? []

  if (!normalizedFixture) {
    return normalizedSelectors
  }

  return normalizedSelectors.filter(
    (selector) => !fixtureContainsSelector(normalizedFixture, selector)
  )
}

function shouldApplyVisualDisclaimer(input: EvaluateCodeInput): boolean {
  const hasFixtureMetadata = hasVisualFixtureMetadata(input)
  const hasFixture = Boolean(input.exercise.previewFixtureHtml?.trim())
  const hasTargetSelectors = Boolean(input.exercise.targetSelectors?.some((selector) => selector.trim().length > 0))

  return hasFixtureMetadata && (!hasFixture || !hasTargetSelectors)
}

function hasVisualFixtureMetadata(input: EvaluateCodeInput): boolean {
  return 'previewFixtureHtml' in input.exercise || 'targetSelectors' in input.exercise
}

function appendVisualDisclaimer(feedback: string[], shouldAppend: boolean): string[] {
  if (!shouldAppend || feedback.includes(VISUAL_VERIFICATION_DISCLAIMER)) {
    return feedback
  }

  return [...feedback, VISUAL_VERIFICATION_DISCLAIMER]
}

export async function evaluateCode(input: EvaluateCodeInput): Promise<EvaluateCodeResult> {
  const missingTargetSelectors = getMissingTargetSelectors(
    input.exercise.previewFixtureHtml,
    input.exercise.targetSelectors
  )
  const requiresDisclaimer =
    shouldApplyVisualDisclaimer(input) || missingTargetSelectors.length > 0
  const visualContext = hasVisualFixtureMetadata(input)
    ? {
        previewFixtureHtml: input.exercise.previewFixtureHtml,
        targetSelectors: input.exercise.targetSelectors,
        missingTargetSelectors,
      }
    : undefined

  try {
    const prompt = buildEvaluationPrompt(input.exercise, input.code, visualContext)
    const client = getGeminiClient()
    const model = client.getGenerativeModel({ model: GEMINI_MODEL })
    const result = await withTimeout(
      model.generateContent({
        contents: [
          {
            role: 'user',
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          responseMimeType: 'application/json',
          responseSchema: EVALUATION_SCHEMA,
        },
      })
    )

    const parsedResponse = JSON.parse(result.response.text()) as unknown
    const evaluation = validateEvaluationResponse(parsedResponse)

    return {
      score: evaluation.score,
      feedback: appendVisualDisclaimer(evaluation.feedback, requiresDisclaimer),
      hint: evaluation.hint,
      passed: evaluation.passed,
      fallback: false,
    }
  } catch {
    const fallbackResult = fallbackEvaluate(input.code, input.exercise.evaluationRubric)

    return {
      score: fallbackResult.score,
      feedback: appendVisualDisclaimer(fallbackResult.feedback, requiresDisclaimer),
      hint: fallbackResult.hint,
      passed: fallbackResult.passed,
      fallback: true,
    }
  }
}
