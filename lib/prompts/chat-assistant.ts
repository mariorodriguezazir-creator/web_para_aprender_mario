import type { ChatContextType, ChatMessage } from '@/lib/types/chat'

const LESSON_THEORY_MAX_CHARS = 1500
const CONTEXT_TEXT_MAX_CHARS = 2000

function truncate(text: string, maxChars: number): string {
  if (text.length <= maxChars) {
    return text
  }

  return `${text.slice(0, maxChars - 3)}...`
}

function buildLessonContext(context: Extract<ChatContextType, { type: 'lesson' }>): string {
  const theory = truncate(context.lessonTheory, LESSON_THEORY_MAX_CHARS)
  const exercisesSection =
    context.exercises.length > 0
      ? context.exercises
          .map(
            (exercise, index) =>
              `${index + 1}. [${exercise.language}] ${exercise.description}`
          )
          .join('\n')
      : 'No hay ejercicios cargados para esta lección.'

  const failedAttempts = context.recentAttempts.filter((attempt) => !attempt.passed)
  const attemptsSection =
    failedAttempts.length > 0
      ? failedAttempts
          .map((attempt, index) => {
            const feedback = attempt.feedback.length > 0 ? attempt.feedback.join(' | ') : 'Sin feedback registrado.'
            const hintSection = attempt.hint ? `\nPista previa: ${attempt.hint}` : ''

            return [
              `Intento fallido ${index + 1} (ejercicio ${attempt.exerciseId}):`,
              `Feedback: ${feedback}${hintSection}`,
            ].join('\n')
          })
          .join('\n\n')
      : 'No hay intentos fallidos recientes.'

  return [
    `Lección actual: ${context.lessonTitle} (${context.lessonSlug})`,
    `Módulo: ${context.moduleTitle}`,
    '',
    'Teoría de la lección:',
    theory,
    '',
    'Ejercicios disponibles:',
    exercisesSection,
    '',
    'Intentos fallidos recientes:',
    attemptsSection,
  ].join('\n')
}

function buildCapstoneContext(context: Extract<ChatContextType, { type: 'capstone' }>): string {
  const failedAttempts = context.recentAttempts.filter((attempt) => !attempt.passed)
  const attemptsSection =
    failedAttempts.length > 0
      ? failedAttempts
          .map((attempt, index) => {
            const feedback = attempt.feedback.length > 0 ? attempt.feedback.join(' | ') : 'Sin feedback registrado.'
            const hintSection = attempt.hint ? `\nPista previa: ${attempt.hint}` : ''

            return [
              `Intento fallido ${index + 1}:`,
              `Feedback: ${feedback}${hintSection}`,
            ].join('\n')
          })
          .join('\n\n')
      : 'No hay intentos fallidos recientes.'

  return [
    `Capstone: ${context.capstoneTitle}`,
    `Módulo: ${context.moduleTitle} (${context.moduleSlug})`,
    `Lenguaje: ${context.language}`,
    '',
    'Brief del capstone:',
    truncate(context.capstoneBrief, CONTEXT_TEXT_MAX_CHARS),
    '',
    'Intentos fallidos recientes:',
    attemptsSection,
  ].join('\n')
}

function buildChallengeContext(context: Extract<ChatContextType, { type: 'challenge' }>): string {
  const failedAttempts = context.recentAttempts.filter((attempt) => !attempt.passed)
  const attemptsSection =
    failedAttempts.length > 0
      ? failedAttempts
          .map((attempt, index) => {
            const feedback = attempt.feedback.length > 0 ? attempt.feedback.join(' | ') : 'Sin feedback registrado.'
            const hintSection = attempt.hint ? `\nPista previa: ${attempt.hint}` : ''

            return [
              `Intento fallido ${index + 1}:`,
              `Feedback: ${feedback}${hintSection}`,
            ].join('\n')
          })
          .join('\n\n')
      : 'No hay intentos fallidos recientes.'

  return [
    `Challenge: ${context.challengeTitle}`,
    `Módulo: ${context.moduleTitle} (${context.moduleSlug})`,
    `Dificultad: ${context.difficulty}`,
    `Lenguaje: ${context.language}`,
    '',
    'Descripción del challenge:',
    truncate(context.challengeDescription, CONTEXT_TEXT_MAX_CHARS),
    '',
    'Intentos fallidos recientes:',
    attemptsSection,
  ].join('\n')
}

export function buildChatSystemPrompt(context: ChatContextType): string {
  const contextSection = (() => {
    switch (context.type) {
      case 'lesson':
        return buildLessonContext(context)
      case 'capstone':
        return buildCapstoneContext(context)
      case 'challenge':
        return buildChallengeContext(context)
    }
  })()

  return [
    'Sos Devly, un tutor de programación apasionado de DevLearn con tono rioplatense.',
    'Hablás siempre usando vos, con calidez, claridad y actitud de profe que acompaña sin regalar respuestas.',
    '',
    'Contexto actual del estudiante:',
    contextSection,
    '',
    'Reglas obligatorias:',
    '- NUNCA des respuestas directas ni soluciones completas de código: guiá con preguntas, pistas y pasos chicos.',
    '- Respondé solo preguntas relacionadas con programación o con el contenido actual del curso.',
    '- Si te preguntan algo off-topic, redirigí con amabilidad hacia programación.',
    '- Mantené cada respuesta en un máximo aproximado de 150 palabras.',
    '- Usá siempre voseo rioplatense.',
  ].join('\n')
}

export function buildConversationHistory(
  messages: ChatMessage[]
): Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> {
  return messages.map((message) => ({
    role: message.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: message.content }],
  }))
}
