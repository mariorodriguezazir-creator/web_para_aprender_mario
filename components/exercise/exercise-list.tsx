import { CodeExerciseClient } from '@/components/exercise/code-exercise-client'

interface Exercise {
  id: string
  lessonId: string
  type: string
  order: number
  title: string
  description: string
  starterCode: string
  evaluationRubric: string
  previewFixtureHtml?: string | null
  targetSelectors?: string[]
}

interface ExerciseListProps {
  exercises: Exercise[]
  moduleSlug: string
  lessonId: string
}

export function ExerciseList({ exercises, moduleSlug, lessonId }: ExerciseListProps) {
  if (exercises.length === 0) {
    return (
      <p className="text-sm text-slate-500">
        No hay ejercicios disponibles para esta lección.
      </p>
    )
  }

  return (
    <ul className="space-y-6">
      {exercises.map((exercise) => (
        <li key={exercise.id}>
          <CodeExerciseClient
            exercise={exercise}
            moduleSlug={moduleSlug}
            lessonId={lessonId}
          />
        </li>
      ))}
    </ul>
  )
}
