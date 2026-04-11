import { type CapstoneEvaluationResult } from '@/lib/types/capstone'

export type CapstoneCriterionKey = Exclude<keyof CapstoneEvaluationResult, 'totalScore' | 'overallFeedback' | 'passed'>

export const CAPSTONE_CRITERIA: Array<{
  key: CapstoneCriterionKey
  name: string
  description: string
  icon: string
}> = [
  {
    key: 'functionality',
    name: 'Funcionalidad',
    description: 'Cumple los requisitos del brief',
    icon: '🧩',
  },
  {
    key: 'codeQuality',
    name: 'Calidad de Código',
    description: 'Limpio, legible y consistente',
    icon: '🧼',
  },
  {
    key: 'architecture',
    name: 'Arquitectura',
    description: 'Estructura organizada, separación de concerns',
    icon: '🏗️',
  },
  {
    key: 'bestPractices',
    name: 'Buenas Prácticas',
    description: 'Patrones, DRY, principios SOLID',
    icon: '📐',
  },
  {
    key: 'errorHandling',
    name: 'Manejo de Errores',
    description: 'Validaciones y edge cases cubiertos',
    icon: '🛡️',
  },
  {
    key: 'documentation',
    name: 'Documentación',
    description: 'Comentarios útiles y claros',
    icon: '📝',
  },
  {
    key: 'performance',
    name: 'Performance',
    description: 'Eficiencia y optimizaciones básicas',
    icon: '⚡',
  },
  {
    key: 'accessibility',
    name: 'Accesibilidad',
    description: 'Semántica HTML y ARIA donde aplica',
    icon: '♿',
  },
]
