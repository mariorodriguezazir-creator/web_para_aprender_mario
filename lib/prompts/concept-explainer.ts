export interface ConceptExplainerInput {
  exercise: {
    title: string
    description: string
    evaluationRubric: string
  }
  userCode: string
  technicalFeedback: string[]
  lessonTheory: string
  hint?: string
}

const MAX_LESSON_THEORY_LENGTH = 1500
const MAX_EXPLANATION_LENGTH = 2000
const TARGET_WORD_COUNT = 150

function truncateTheory(theory: string): string {
  if (theory.length <= MAX_LESSON_THEORY_LENGTH) {
    return theory
  }

  const truncated = theory.slice(0, MAX_LESSON_THEORY_LENGTH)
  const lastBreak = Math.max(truncated.lastIndexOf('.'), truncated.lastIndexOf('\n'))

  return lastBreak > 0 ? truncated.slice(0, lastBreak + 1) : truncated
}

export function buildConceptExplainerPrompt(input: ConceptExplainerInput): string {
  const { exercise, userCode, technicalFeedback, lessonTheory, hint } = input
  const truncatedTheory = truncateTheory(lessonTheory)

  return [
    'Sos un tutor de DevLearn. Tu objetivo es explicar el CONCEPTO que el estudiante no está aplicando bien, no describir errores de sintaxis específicos.',
    '',
    'Reglas obligatorias:',
    `- Respondé en español neutro y profesional, en aproximadamente ${TARGET_WORD_COUNT} palabras.`,
    '- Explicá la idea conceptual que subyace al problema, usando la teoría de la lección como base.',
    '- NO corrijas el código línea por línea ni reescribas la solución.',
    '- NO menciones errores sintácticos puntuales como "falta un punto y coma" o "falta una llave".',
    '- Conectá el feedback técnico con la teoría: qué concepto se esperaba que el estudiante entendiera.',
    '- Sé alentador pero directo. Usá un ejemplo mental o una analogía breve si ayuda a clarificar.',
    '- Respondé SOLO con la explicación, sin markdown extra ni encabezados.',
    '',
    `Ejercicio: ${exercise.title}`,
    `Descripción: ${exercise.description}`,
    '',
    'Rúbrica de evaluación:',
    exercise.evaluationRubric,
    '',
    'Código del estudiante:',
    '```',
    userCode,
    '```',
    '',
    'Feedback técnico de la evaluación:',
    ...technicalFeedback.map((item) => `- ${item}`),
    '',
    'Teoría de la lección (referencia conceptual):',
    '```',
    truncatedTheory,
    '```',
    ...(hint ? ['', `Pista disponible: ${hint}`] : []),
  ].join('\n')
}

export function validateExplanationResponse(raw: unknown): string {
  if (typeof raw !== 'string') {
    throw new Error('Explanation must be a string')
  }

  const trimmed = raw.trim()

  if (trimmed.length === 0) {
    throw new Error('Explanation must not be empty')
  }

  if (trimmed.length > MAX_EXPLANATION_LENGTH) {
    throw new Error(`Explanation exceeds maximum length of ${MAX_EXPLANATION_LENGTH} characters`)
  }

  return trimmed
}
